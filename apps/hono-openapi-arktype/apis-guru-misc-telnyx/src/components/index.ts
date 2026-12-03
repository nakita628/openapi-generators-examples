import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ActivationStatusSchema = type(
  "'New' | 'Pending' | 'Conflict' | 'Cancel Pending' | 'Failed' | 'Concurred' | 'Activate RDY' | 'Disconnect Pending' | 'Concurrence Sent' | 'Old' | 'Sending' | 'Active' | 'Canceled'",
)
  .describe('Activation status')
  .configure({ ref: 'ActivationStatus' })

export type ActivationStatus = typeof ActivationStatusSchema.infer

export const AddressBookSchema = type('boolean')
  .describe(
    'Indicates whether or not the address should be considered part of your list of addresses that appear for regular use.',
  )
  .configure({ ref: 'address_book' })

export type AddressBook = typeof AddressBookSchema.infer

export const AdministrativeAreaSchema = type('string')
  .describe(
    'The locality of the address. For US addresses, this corresponds to the state of the address.',
  )
  .configure({ ref: 'administrative_area' })

export type AdministrativeArea = typeof AdministrativeAreaSchema.infer

export const BoroughSchema = type('string')
  .describe(
    'The borough of the address. This field is not used for addresses in the US but is used for some international addresses.',
  )
  .configure({ ref: 'borough' })

export type Borough = typeof BoroughSchema.infer

export const BusinessNameSchema = type('string')
  .describe(
    'The business name associated with the address. An address must have either a first last name or a business name.',
  )
  .configure({ ref: 'business_name' })

export type BusinessName = typeof BusinessNameSchema.infer

export const CountryCodeSchema = type('string')
  .describe('The two-character (ISO 3166-1 alpha-2) country code of the address.')
  .configure({ ref: 'country_code' })

export type CountryCode = typeof CountryCodeSchema.infer

export const CustomerReferenceSchema = type('string')
  .describe('A customer reference string for customer look ups.')
  .configure({ ref: 'customer_reference' })

export type CustomerReference = typeof CustomerReferenceSchema.infer

export const ExtendedAddressSchema = type('string')
  .describe(
    'Additional street address information about the address such as, but not limited to, unit number or apartment number.',
  )
  .configure({ ref: 'extended_address' })

export type ExtendedAddress = typeof ExtendedAddressSchema.infer

export const FirstNameSchema = type('string')
  .describe(
    'The first name associated with the address. An address must have either a first last name or a business name.',
  )
  .configure({ ref: 'first_name' })

export type FirstName = typeof FirstNameSchema.infer

export const LastNameSchema = type('string')
  .describe(
    'The last name associated with the address. An address must have either a first last name or a business name.',
  )
  .configure({ ref: 'last_name' })

export type LastName = typeof LastNameSchema.infer

export const LocalitySchema = type('string')
  .describe(
    'The locality of the address. For US addresses, this corresponds to the city of the address.',
  )
  .configure({ ref: 'locality' })

export type Locality = typeof LocalitySchema.infer

export const NeighborhoodSchema = type('string')
  .describe(
    'The neighborhood of the address. This field is not used for addresses in the US but is used for some international addresses.',
  )
  .configure({ ref: 'neighborhood' })

export type Neighborhood = typeof NeighborhoodSchema.infer

export const PhoneNumber2Schema = type('string')
  .describe('The phone number associated with the address.')
  .configure({ ref: 'phone_number' })

export type PhoneNumber2 = typeof PhoneNumber2Schema.infer

export const PostalCodeSchema = type('string')
  .describe('The postal code of the address.')
  .configure({ ref: 'postal_code' })

export type PostalCode = typeof PostalCodeSchema.infer

export const StreetAddressSchema = type('string')
  .describe('The primary street address information about the address.')
  .configure({ ref: 'street_address' })

export type StreetAddress = typeof StreetAddressSchema.infer

export const ValidateAddress2Schema = type('boolean')
  .describe(
    'Indicates whether or not the address should be validated for emergency use upon creation or not. This should be left with the default value of `true` unless you have used the `/addresses/actions/validate` endpoint to validate the address separately prior to creation. If an address is not validated for emergency use upon creation and it is not valid, it will not be able to be used for emergency services.',
  )
  .configure({ ref: 'validate_address' })

export type ValidateAddress2 = typeof ValidateAddress2Schema.infer

export const AddressSchema = type({
  'address_book?': AddressBookSchema,
  'administrative_area?': AdministrativeAreaSchema,
  'borough?': BoroughSchema,
  'business_name?': BusinessNameSchema,
  'country_code?': CountryCodeSchema,
  'created_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was created.',
  ),
  'customer_reference?': CustomerReferenceSchema,
  'extended_address?': ExtendedAddressSchema,
  'first_name?': FirstNameSchema,
  'id?': type('string').describe('Uniquely identifies the address.'),
  'last_name?': LastNameSchema,
  'locality?': LocalitySchema,
  'neighborhood?': NeighborhoodSchema,
  'phone_number?': PhoneNumber2Schema,
  'postal_code?': PostalCodeSchema,
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'street_address?': StreetAddressSchema,
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was updated.',
  ),
  'validate_address?': ValidateAddress2Schema,
}).configure({ ref: 'Address' })

export type Address = typeof AddressSchema.infer

export const AddressCreateSchema = type({
  'address_book?': AddressBookSchema,
  'administrative_area?': AdministrativeAreaSchema,
  'borough?': BoroughSchema,
  business_name: BusinessNameSchema,
  country_code: CountryCodeSchema,
  'customer_reference?': CustomerReferenceSchema,
  'extended_address?': ExtendedAddressSchema,
  first_name: FirstNameSchema,
  last_name: LastNameSchema,
  locality: LocalitySchema,
  'neighborhood?': NeighborhoodSchema,
  'phone_number?': PhoneNumber2Schema,
  'postal_code?': PostalCodeSchema,
  street_address: StreetAddressSchema,
  'validate_address?': ValidateAddress2Schema,
}).configure({ ref: 'AddressCreate' })

export type AddressCreate = typeof AddressCreateSchema.infer

export const AnchorsiteOverrideSchema = type(
  "'Latency' | 'Chicago, IL' | 'Ashburn, VA' | 'San Jose, CA' | 'Sydney, Australia' | 'Amsterdam, Netherlands' | 'London, UK' | 'Toronto, Canada' | 'Vancouver, Canada' | 'Frankfurt, Germany'",
)
  .describe(
    "`Latency` directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.",
  )
  .configure({ ref: 'AnchorsiteOverride' })

export type AnchorsiteOverride = typeof AnchorsiteOverrideSchema.infer

export const AnswerRequestSchema = type({
  'billing_group_id?': type('string.uuid').describe(
    'Use this field to set the Billing Group ID for the call. Must be a valid and existing Billing Group ID.',
  ),
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
  'webhook_url?': type('string').describe(
    'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
  ),
  'webhook_url_method?': type("'POST' | 'GET'").describe(
    'HTTP request type used for `webhook_url`.',
  ),
}).configure({ ref: 'AnswerRequest' })

export type AnswerRequest = typeof AnswerRequestSchema.infer

export const ApplicationNameSchema = type('string')
  .describe('A user-assigned name to help manage the application.')
  .configure({ ref: 'ApplicationName' })

export type ApplicationName = typeof ApplicationNameSchema.infer

export const AudioSchema = type({
  'id?': type('string').describe(
    'The media object ID returned when the media is successfully uploaded to the media endpoint.',
  ),
  'link?': type('string').describe(
    'The protocol and URL of the media to be sent. Use only with HTTP/HTTPS URLs. Either id or link must be provided, not both.',
  ),
})
  .describe('The media object containing audio details.')
  .configure({ ref: 'Audio' })

export type Audio = typeof AudioSchema.infer

export const ActiveSchema = type('boolean')
  .describe('The active status of the authentication provider')
  .configure({ ref: 'active' })

export type Active = typeof ActiveSchema.infer

export const Name2Schema = type('string')
  .describe('The name associated with the authentication provider.')
  .configure({ ref: 'name' })

export type Name2 = typeof Name2Schema.infer

export const OrganizationIdSchema = type('string.uuid')
  .describe('The id from the Organization the authentication provider belongs to.')
  .configure({ ref: 'organization_id' })

export type OrganizationId = typeof OrganizationIdSchema.infer

export const ShortNameSchema = type('string')
  .describe(
    "The short name associated with the authentication provider. This must be unique and URL-friendly, as it's going to be part of the login URL.",
  )
  .configure({ ref: 'short_name' })

export type ShortName = typeof ShortNameSchema.infer

export const AuthenticationProviderSchema = type({
  'active?': ActiveSchema,
  'created_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was created.',
  ),
  'id?': type('string.uuid').describe('Uniquely identifies the authentication provider.'),
  'name?': Name2Schema,
  'organization_id?': OrganizationIdSchema,
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'settings?': type({
    'assertion_consumer_service_url?': type('string').describe(
      'The Assertion Consumer Service URL for the service provider (Telnyx).',
    ),
    'idp_cert_fingerprint?': type('string').describe(
      'The certificate fingerprint for the identity provider (IdP)',
    ),
    'idp_cert_fingerprint_algorithm?': type("'sha1' | 'sha256' | 'sha384' | 'sha512'").describe(
      "The algorithm used to generate the identity provider's (IdP) certificate fingerprint",
    ),
    'idp_entity_id?': type('string').describe('The Entity ID for the identity provider (IdP).'),
    'idp_sso_target_url?': type('string').describe(
      'The SSO target url for the identity provider (IdP).',
    ),
    'name_identifier_format?': type('string').describe(
      'The name identifier format associated with the authentication provider. This must be the same for both the Identity Provider (IdP) and the service provider (Telnyx).',
    ),
    'service_provider_entity_id?': type('string').describe(
      'The Entity ID for the service provider (Telnyx).',
    ),
  }).describe('The settings associated with the authentication provider.'),
  'short_name?': ShortNameSchema,
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was updated.',
  ),
}).configure({ ref: 'AuthenticationProvider' })

export type AuthenticationProvider = typeof AuthenticationProviderSchema.infer

export const SettingsSchema = type({
  idp_cert_fingerprint: type('string').describe(
    'The certificate fingerprint for the identity provider (IdP)',
  ),
  'idp_cert_fingerprint_algorithm?': type("'sha1' | 'sha256' | 'sha384' | 'sha512'").describe(
    "The algorithm used to generate the identity provider's (IdP) certificate fingerprint",
  ),
  idp_entity_id: type('string').describe('The Entity ID for the identity provider (IdP).'),
  idp_sso_target_url: type('string').describe(
    'The SSO target url for the identity provider (IdP).',
  ),
})
  .describe('The settings associated with the authentication provider.')
  .configure({ ref: 'settings' })

export type Settings = typeof SettingsSchema.infer

export const SettingsUrlSchema = type('string')
  .describe(
    'The URL for the identity provider metadata file to populate the settings automatically. If the settings attribute is provided, that will be used instead.',
  )
  .configure({ ref: 'settings_url' })

export type SettingsUrl = typeof SettingsUrlSchema.infer

export const AuthenticationProviderCreateSchema = type({
  'active?': ActiveSchema,
  name: Name2Schema,
  settings: SettingsSchema,
  'settings_url?': SettingsUrlSchema,
  short_name: ShortNameSchema,
}).configure({ ref: 'AuthenticationProviderCreate' })

export type AuthenticationProviderCreate = typeof AuthenticationProviderCreateSchema.infer

export const CostInformationSchema = type({
  'currency?': type('string').describe('The ISO 4217 code for the currency.'),
  'monthly_cost?': 'string',
  'upfront_cost?': 'string',
}).configure({ ref: 'CostInformation' })

export type CostInformation = typeof CostInformationSchema.infer

export const FeatureSchema = type({ 'name?': 'string' }).configure({ ref: 'Feature' })

export type Feature = typeof FeatureSchema.infer

export const RegionInformationSchema = type({
  'region_name?': 'string',
  'region_type?': "'country_code' | 'rate_center' | 'state' | 'location'",
}).configure({ ref: 'RegionInformation' })

export type RegionInformation = typeof RegionInformationSchema.infer

export const AvailablePhoneNumberSchema = type({
  'best_effort?': type('boolean').describe(
    'Specifies whether the phone number is an exact match based on the search criteria or not.',
  ),
  'cost_information?': CostInformationSchema,
  'features?': type(FeatureSchema).array(),
  'phone_number?': 'string',
  'quickship?': type('boolean').describe(
    'Specifies whether the phone number can receive calls immediately after purchase or not.',
  ),
  'record_type?': "'available_phone_number'",
  'region_information?': type(RegionInformationSchema).array(),
  'reservable?': type('boolean').describe(
    'Specifies whether the phone number can be reserved before purchase or not.',
  ),
  'vanity_format?': 'string',
}).configure({ ref: 'AvailablePhoneNumber' })

export type AvailablePhoneNumber = typeof AvailablePhoneNumberSchema.infer

export const AvailablePhoneNumberBlockSchema = type({
  'cost_information?': CostInformationSchema,
  'features?': type(FeatureSchema).array(),
  'range?': 'number.integer',
  'record_type?': "'available_phone_number_block'",
  'region_information?': type(RegionInformationSchema).array(),
  'starting_number?': 'string',
}).configure({ ref: 'AvailablePhoneNumberBlock' })

export type AvailablePhoneNumberBlock = typeof AvailablePhoneNumberBlockSchema.infer

export const AvailablePhoneNumbersMetadataSchema = type({
  'best_effort_results?': 'number.integer',
  'total_results?': 'number.integer',
}).configure({ ref: 'AvailablePhoneNumbersMetadata' })

export type AvailablePhoneNumbersMetadata = typeof AvailablePhoneNumbersMetadataSchema.infer

export const BillingGroupSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was created.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was removed.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'name?': type('string').describe('A user-specified name for the billing group'),
  'organization_id?': type('string.uuid').describe(
    'Identifies the organization that owns the resource.',
  ),
  'record_type?': type("'billing_group'").describe('Identifies the type of the resource.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was updated.'),
}).configure({ ref: 'BillingGroup' })

export type BillingGroup = typeof BillingGroupSchema.infer

export const BridgeRequestSchema = type({
  call_control_id: type('string').describe(
    'The Call Control ID of the call you want to bridge with.',
  ),
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
  'park_after_unbridge?': type('string').describe(
    'Specifies behavior after the bridge ends (i.e. the opposite leg either hangs up or is transferred). If supplied with the value `self`, the current leg will be parked after unbridge. If not set, the default behavior is to hang up the leg.',
  ),
  'queue?': type('string').describe(
    "The name of the queue you want to bridge with, can't be used together with call_control_id parameter. Bridging with a queue means bridging with the first call in the queue. The call will always be removed from the queue regardless of whether bridging succeeds. Returns an error when the queue is empty.",
  ),
}).configure({ ref: 'BridgeRequest' })

export type BridgeRequest = typeof BridgeRequestSchema.infer

export const BulkCredentialRequestSchema = type({
  'amount?': type('number.integer').describe(
    'Amount of credentials to be created. A single tag can hold at maximum 1000 credentials',
  ),
  connection_id: type('string').describe(
    'Identifies the connection this credential is associated with.',
  ),
  'name?': type('string').describe('A default name for all credentials.'),
  tag: type('string').describe(
    'Tags a credential for bulk operations. A single tag can hold at maximum 1000 credentials.',
  ),
}).configure({ ref: 'BulkCredentialRequest' })

export type BulkCredentialRequest = typeof BulkCredentialRequestSchema.infer

export const CallSchema = type({
  call_control_id: type('string').describe('Unique identifier and token for controlling the call.'),
  call_leg_id: type('string').describe(
    'ID that is unique to the call and can be used to correlate webhook events',
  ),
  call_session_id: type('string').describe(
    'ID that is unique to the call session and can be used to correlate webhook events',
  ),
  is_alive: type('boolean').describe(
    'Indicates whether the call is alive or not. For Dial command it will always be `false` (dialing is asynchronous).',
  ),
  record_type: "'call'",
}).configure({ ref: 'Call' })

export type Call = typeof CallSchema.infer

export const CallAnsweredSchema = type({
  'event_type?': type("'call.answered'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      'Call ID used to issue commands via Call Control API.',
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'from?': type('string').describe('Number or SIP URI placing the call.'),
    'state?': type("'answered'").describe('State received from a command.'),
    'to?': type('string').describe('Destination number or SIP URI of the call.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'CallAnswered' })

export type CallAnswered = typeof CallAnsweredSchema.infer

export const CallAnsweredEventSchema = type({ 'data?': CallAnsweredSchema }).configure({
  ref: 'CallAnsweredEvent',
})

export type CallAnsweredEvent = typeof CallAnsweredEventSchema.infer

export const CallBridgedSchema = type({
  'event_type?': type("'call.bridged'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      'Call ID used to issue commands via Call Control API.',
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'from?': type('string').describe('Number or SIP URI placing the call.'),
    'state?': type("'bridged'").describe('State received from a command.'),
    'to?': type('string').describe('Destination number or SIP URI of the call.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'CallBridged' })

export type CallBridged = typeof CallBridgedSchema.infer

export const CallBridgedEventSchema = type({ 'data?': CallBridgedSchema }).configure({
  ref: 'CallBridgedEvent',
})

export type CallBridgedEvent = typeof CallBridgedEventSchema.infer

export const CallControlApplicationInboundSchema = type({
  'channel_limit?': type('number.integer').describe(
    'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
  ),
  'sip_subdomain?': type('string').describe(
    'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
  ),
  'sip_subdomain_receive_settings?': type("'only_my_connections' | 'from_anyone'").describe(
    'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
  ),
}).configure({ ref: 'CallControlApplicationInbound' })

export type CallControlApplicationInbound = typeof CallControlApplicationInboundSchema.infer

export const CallControlApplicationOutboundSchema = type({
  'channel_limit?': type('number.integer').describe(
    'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
  ),
  'outbound_voice_profile_id?': type('string').describe(
    'Identifies the associated outbound voice profile.',
  ),
}).configure({ ref: 'CallControlApplicationOutbound' })

export type CallControlApplicationOutbound = typeof CallControlApplicationOutboundSchema.infer

export const CallControlApplicationSchema = type({
  'active?': type('boolean').describe('Specifies whether the connection can be used.'),
  'anchorsite_override?': type
    .enumerated('"Latency"', '"Chicago, IL"', '"Ashburn, VA"', '"San Jose, CA"')
    .describe(
      "`Latency` directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
    ),
  'application_name?': type('string').describe(
    'A user-assigned name to help manage the application.',
  ),
  'created_at?': type('string').describe(
    'ISO 8601 formatted date of when the resource was created',
  ),
  'dtmf_type?': type("'RFC 2833' | 'Inband' | 'SIP INFO'").describe(
    'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
  ),
  'first_command_timeout?': type('boolean').describe(
    'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
  ),
  'first_command_timeout_secs?': type('number.integer').describe(
    'Specifies how many seconds to wait before timing out a dial command.',
  ),
  'id?': 'string',
  'inbound?': CallControlApplicationInboundSchema,
  'outbound?': CallControlApplicationOutboundSchema,
  'record_type?': "'call_control_application'",
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date of when the resource was last updated',
  ),
  'webhook_api_version?': type("'1' | '2'").describe(
    'Determines which webhook format will be used, Telnyx API v1 or v2.',
  ),
  'webhook_event_failover_url?': type('string.url | null').describe(
    'The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as `https`.',
  ),
  'webhook_event_url?': type('string.url').describe(
    'The URL where webhooks related to this connection will be sent. Must include a scheme, such as `https`.',
  ),
  'webhook_timeout_secs?': 'number.integer >= 0 & number.integer <= 30 | null',
}).configure({ ref: 'CallControlApplication' })

export type CallControlApplication = typeof CallControlApplicationSchema.infer

export const CallControlCommandResultSchema = type({ 'result?': 'string' }).configure({
  ref: 'CallControlCommandResult',
})

export type CallControlCommandResult = typeof CallControlCommandResultSchema.infer

export const CallDtmfReceivedSchema = type({
  'event_type?': type("'call.dtmf.received'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      'Call ID used to issue commands via Call Control API.',
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'connection_id?': type('string').describe('Identifies the type of resource.'),
    'digit?': type('string').describe('The received DTMF digit or symbol.'),
    'from?': type('string').describe('Number or SIP URI placing the call.'),
    'to?': type('string').describe('Destination number or SIP URI of the call.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'CallDtmfReceived' })

export type CallDtmfReceived = typeof CallDtmfReceivedSchema.infer

export const CallDtmfReceivedEventSchema = type({ 'data?': CallDtmfReceivedSchema }).configure({
  ref: 'CallDtmfReceivedEvent',
})

export type CallDtmfReceivedEvent = typeof CallDtmfReceivedEventSchema.infer

export const CallEnqueuedSchema = type({
  'event_type?': type("'call.enqueued'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      'Call ID used to issue commands via Call Control API.',
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'connection_id?': type('string').describe('Telnyx connection ID used in the call.'),
    'current_position?': type('number.integer').describe(
      'Current position of the call in the queue.',
    ),
    'queue?': type('string').describe('The name of the queue'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'CallEnqueued' })

export type CallEnqueued = typeof CallEnqueuedSchema.infer

export const CallEnqueuedEventSchema = type({ 'data?': CallEnqueuedSchema }).configure({
  ref: 'CallEnqueuedEvent',
})

export type CallEnqueuedEvent = typeof CallEnqueuedEventSchema.infer

export const CallEventSchema = type({
  call_leg_id: type('string').describe('Uniquely identifies an individual call leg.'),
  call_session_id: type('string').describe(
    'Uniquely identifies the call control session. A session may include multiple call leg events.',
  ),
  event_timestamp: type('string').describe('Event timestamp'),
  metadata: type({}).describe(
    'Event metadata, which includes raw event, and extra information based on event type',
  ),
  name: type('string').describe('Event name'),
  record_type: "'call_event'",
  type: type("'command' | 'webhook'").describe('Event type'),
}).configure({ ref: 'CallEvent' })

export type CallEvent = typeof CallEventSchema.infer

export const CallForkStartedSchema = type({
  'event_type?': type("'call.fork.started'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'CallForkStarted' })

export type CallForkStarted = typeof CallForkStartedSchema.infer

export const CallForkStartedEventSchema = type({ 'data?': CallForkStartedSchema }).configure({
  ref: 'CallForkStartedEvent',
})

export type CallForkStartedEvent = typeof CallForkStartedEventSchema.infer

export const CallForkStoppedSchema = type({
  'event_type?': type("'call.fork.stopped'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'CallForkStopped' })

export type CallForkStopped = typeof CallForkStoppedSchema.infer

export const CallForkStoppedEventSchema = type({ 'data?': CallForkStoppedSchema }).configure({
  ref: 'CallForkStoppedEvent',
})

export type CallForkStoppedEvent = typeof CallForkStoppedEventSchema.infer

export const CallForwardingSchema = type({
  'call_forwarding_enabled?': type('boolean').describe(
    'Indicates if call forwarding will be enabled for this number if forwards_to and forwarding_type are filled in. Defaults to true for backwards compatibility with APIV1 use of numbers endpoints.',
  ),
  'forwarding_type?': type("'always' | 'on_failure'").describe(
    "Call forwarding type. 'forwards_to' must be set for this to have an effect.",
  ),
  'forwards_to?': type('string').describe(
    'The phone number to which inbound calls to this number are forwarded. Inbound calls will not be forwarded if this field is left blank. If set, must be a +E.164-formatted phone number.',
  ),
})
  .describe('The call forwarding settings for a phone number.')
  .configure({ ref: 'CallForwarding' })

export type CallForwarding = typeof CallForwardingSchema.infer

export const CallGatherEndedSchema = type({
  'event_type?': type("'call.gather.ended'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      'Call ID used to issue commands via Call Control API.',
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'digits?': type('string').describe('The received DTMF digit or symbol.'),
    'from?': type('string').describe('Number or SIP URI placing the call.'),
    'status?': type("'valid' | 'invalid' | 'call_hangup' | 'cancelled' | 'cancelled_amd'").describe(
      'Reflects how command ended.',
    ),
    'to?': type('string').describe('Destination number or SIP URI of the call.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'CallGatherEnded' })

export type CallGatherEnded = typeof CallGatherEndedSchema.infer

export const CallGatherEndedEventSchema = type({ 'data?': CallGatherEndedSchema }).configure({
  ref: 'CallGatherEndedEvent',
})

export type CallGatherEndedEvent = typeof CallGatherEndedEventSchema.infer

export const CallHangupSchema = type({
  'event_type?': type("'call.hangup'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      'Call ID used to issue commands via Call Control API.',
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'from?': type('string').describe('Number or SIP URI placing the call.'),
    'hangup_cause?': type(
      "'call_rejected' | 'normal_clearing' | 'originator_cancel' | 'timeout' | 'time_limit' | 'user_busy' | 'not_found' | 'unspecified'",
    ).describe(
      'The reason the call was ended (`call_rejected`, `normal_clearing`, `originator_cancel`, `timeout`, `time_limit`, `user_busy`, `not_found` or `unspecified`).',
    ),
    'hangup_source?': type("'caller' | 'callee' | 'unknown'").describe(
      'The party who ended the call (`callee`, `caller`, `unknown`).',
    ),
    'sip_hangup_cause?': type('string').describe(
      'The reason the call was ended (SIP response code). If the SIP response is unavailable (in inbound calls for example) this is set to `unspecified`.',
    ),
    'start_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('ISO 8601 datetime of when the call started.'),
    'state?': type("'hangup'").describe('State received from a command.'),
    'to?': type('string').describe('Destination number or SIP URI of the call.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'CallHangup' })

export type CallHangup = typeof CallHangupSchema.infer

export const CallHangupEventSchema = type({ 'data?': CallHangupSchema }).configure({
  ref: 'CallHangupEvent',
})

export type CallHangupEvent = typeof CallHangupEventSchema.infer

export const CallInitiatedSchema = type({
  'event_type?': type("'call.initiated'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      'Call ID used to issue commands via Call Control API.',
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'direction?': type("'incoming' | 'outgoing'").describe(
      'Whether the call is `incoming` or `outgoing`.',
    ),
    'from?': type('string').describe('Number or SIP URI placing the call.'),
    'state?': type("'parked' | 'bridging'").describe('State received from a command.'),
    'to?': type('string').describe('Destination number or SIP URI of the call.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'CallInitiated' })

export type CallInitiated = typeof CallInitiatedSchema.infer

export const CallInitiatedEventSchema = type({ 'data?': CallInitiatedSchema }).configure({
  ref: 'CallInitiatedEvent',
})

export type CallInitiatedEvent = typeof CallInitiatedEventSchema.infer

export const CallLeftQueueSchema = type({
  'event_type?': type("'call.left.queue'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      'Call ID used to issue commands via Call Control API.',
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'connection_id?': type('string').describe('Telnyx connection ID used in the call.'),
    'queue?': type('string').describe('The name of the queue'),
    'reason?': type("'bridged' | 'bridging-in-process' | 'hangup' | 'leave' | 'timeout'").describe(
      'The reason for leaving the queue',
    ),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'CallLeftQueue' })

export type CallLeftQueue = typeof CallLeftQueueSchema.infer

export const CallLeftQueueEventSchema = type({ 'data?': CallLeftQueueSchema }).configure({
  ref: 'CallLeftQueueEvent',
})

export type CallLeftQueueEvent = typeof CallLeftQueueEventSchema.infer

export const CallMachineDetectionEndedSchema = type({
  'event_type?': type("'call.machine.detection.ended'").describe(
    'The type of event being delivered.',
  ),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      'Call ID used to issue commands via Call Control API.',
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'from?': type('string').describe('Number or SIP URI placing the call.'),
    'result?': type("'human' | 'machine' | 'not_sure'").describe(
      'Answering machine detection result.',
    ),
    'to?': type('string').describe('Destination number or SIP URI of the call.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'CallMachineDetectionEnded' })

export type CallMachineDetectionEnded = typeof CallMachineDetectionEndedSchema.infer

export const CallMachineDetectionEndedEventSchema = type({
  'data?': CallMachineDetectionEndedSchema,
}).configure({ ref: 'CallMachineDetectionEndedEvent' })

export type CallMachineDetectionEndedEvent = typeof CallMachineDetectionEndedEventSchema.infer

export const CallMachineGreetingEndedSchema = type({
  'event_type?': type("'call.machine.greeting.ended'").describe(
    'The type of event being delivered.',
  ),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      'Call ID used to issue commands via Call Control API.',
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'from?': type('string').describe('Number or SIP URI placing the call.'),
    'result?': type("'ended' | 'not_sure'").describe('Answering machine greeting ended result.'),
    'to?': type('string').describe('Destination number or SIP URI of the call.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'CallMachineGreetingEnded' })

export type CallMachineGreetingEnded = typeof CallMachineGreetingEndedSchema.infer

export const CallMachineGreetingEndedEventSchema = type({
  'data?': CallMachineGreetingEndedSchema,
}).configure({ ref: 'CallMachineGreetingEndedEvent' })

export type CallMachineGreetingEndedEvent = typeof CallMachineGreetingEndedEventSchema.infer

export const CallPlaybackEndedSchema = type({
  'event_type?': type("'call.playback.ended'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      'Call ID used to issue commands via Call Control API.',
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'media_name?': type('string').describe(
      'The name of the audio media file being played back, if media_name has been used to start.',
    ),
    'media_url?': type('string').describe(
      'The audio URL being played back, if audio_url has been used to start.',
    ),
    'overlay?': type('boolean').describe(
      'Whether the audio is going to be played in overlay mode or not.',
    ),
    'status?': type("'valid' | 'invalid' | 'call_hangup'").describe('Reflects how command ended.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'CallPlaybackEnded' })

export type CallPlaybackEnded = typeof CallPlaybackEndedSchema.infer

export const CallPlaybackEndedEventSchema = type({ 'data?': CallPlaybackEndedSchema }).configure({
  ref: 'CallPlaybackEndedEvent',
})

export type CallPlaybackEndedEvent = typeof CallPlaybackEndedEventSchema.infer

export const CallPlaybackStartedSchema = type({
  'event_type?': type("'call.playback.started'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      'Call ID used to issue commands via Call Control API.',
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'media_name?': type('string').describe(
      'The name of the audio media file being played back, if media_name has been used to start.',
    ),
    'media_url?': type('string').describe(
      'The audio URL being played back, if audio_url has been used to start.',
    ),
    'overlay?': type('boolean').describe(
      'Whether the audio is going to be played in overlay mode or not.',
    ),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'CallPlaybackStarted' })

export type CallPlaybackStarted = typeof CallPlaybackStartedSchema.infer

export const CallPlaybackStartedEventSchema = type({
  'data?': CallPlaybackStartedSchema,
}).configure({ ref: 'CallPlaybackStartedEvent' })

export type CallPlaybackStartedEvent = typeof CallPlaybackStartedEventSchema.infer

export const CallRecordingSchema = type({
  'inbound_call_recording_channels?': type("'single' | 'dual'").describe(
    "When using 'dual' channels, final audio file will be stereo recorded with the first leg on channel A, and the rest on channel B.",
  ),
  'inbound_call_recording_enabled?': type('boolean').describe(
    'When enabled, any inbound call to this number will be recorded.',
  ),
  'inbound_call_recording_format?': type("'wav' | 'mp3'").describe(
    'The audio file format for calls being recorded.',
  ),
})
  .describe('The call recording settings for a phone number.')
  .configure({ ref: 'CallRecording' })

export type CallRecording = typeof CallRecordingSchema.infer

export const CallRecordingSavedSchema = type({
  'event_type?': type("'call.recording.saved'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'channels?': type("'single' | 'dual'").describe(
      'Whether recording was recorded in `single` or `dual` channel.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'public_recording_urls?': type({
      'mp3?': type('string | null').describe('Recording URL in requested `mp3` format.'),
      'wav?': type('string | null').describe('Recording URL in requested `wav` format.'),
    }).describe(
      'Recording URLs in requested format. The URL is valid for as long as the file exists. For security purposes, this feature is activated on a per request basis.  Please contact customer support with your Account ID to request activation.',
    ),
    'recording_ended_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('ISO 8601 datetime of when recording ended.'),
    'recording_started_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('ISO 8601 datetime of when recording started.'),
    'recording_urls?': type({
      'mp3?': type('string | null').describe('Recording URL in requested `mp3` format.'),
      'wav?': type('string | null').describe('Recording URL in requested `wav` format.'),
    }).describe(
      'Recording URLs in requested format. These URLs are valid for 10 minutes. After 10 minutes, you may retrieve recordings via API using Reports -> Call Recordings documentation, or via Mission Control under Reporting -> Recordings.',
    ),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'CallRecordingSaved' })

export type CallRecordingSaved = typeof CallRecordingSavedSchema.infer

export const CallRecordingSavedEventSchema = type({ 'data?': CallRecordingSavedSchema }).configure({
  ref: 'CallRecordingSavedEvent',
})

export type CallRecordingSavedEvent = typeof CallRecordingSavedEventSchema.infer

export const CallReferCompletedSchema = type({
  'event_type?': type("'call.refer.completed'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_control_id?': type('string').describe('Unique ID for controlling the call.'),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'from?': type('string').describe('Number or SIP URI placing the call.'),
    'sip_notify_response?': type('number.integer').describe(
      'SIP NOTIFY event status for tracking the REFER attempt.',
    ),
    'to?': type('string').describe('Destination number or SIP URI of the call.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'CallReferCompleted' })

export type CallReferCompleted = typeof CallReferCompletedSchema.infer

export const CallReferCompletedEventSchema = type({ 'data?': CallReferCompletedSchema }).configure({
  ref: 'CallReferCompletedEvent',
})

export type CallReferCompletedEvent = typeof CallReferCompletedEventSchema.infer

export const CallReferFailedSchema = type({
  'event_type?': type("'call.refer.failed'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_control_id?': type('string').describe('Unique ID for controlling the call.'),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'from?': type('string').describe('Number or SIP URI placing the call.'),
    'sip_notify_response?': type('number.integer').describe(
      'SIP NOTIFY event status for tracking the REFER attempt.',
    ),
    'to?': type('string').describe('Destination number or SIP URI of the call.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'CallReferFailed' })

export type CallReferFailed = typeof CallReferFailedSchema.infer

export const CallReferFailedEventSchema = type({ 'data?': CallReferFailedSchema }).configure({
  ref: 'CallReferFailedEvent',
})

export type CallReferFailedEvent = typeof CallReferFailedEventSchema.infer

export const CallReferStartedSchema = type({
  'event_type?': type("'call.refer.started'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_control_id?': type('string').describe('Unique ID for controlling the call.'),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'from?': type('string').describe('Number or SIP URI placing the call.'),
    'sip_notify_response?': type('number.integer').describe(
      'SIP NOTIFY event status for tracking the REFER attempt.',
    ),
    'to?': type('string').describe('Destination number or SIP URI of the call.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'CallReferStarted' })

export type CallReferStarted = typeof CallReferStartedSchema.infer

export const CallReferStartedEventSchema = type({ 'data?': CallReferStartedSchema }).configure({
  ref: 'CallReferStartedEvent',
})

export type CallReferStartedEvent = typeof CallReferStartedEventSchema.infer

export const CustomSipHeaderSchema = type({
  name: type('string').describe('The name of the header to add.'),
  value: type('string').describe('The value of the header.'),
}).configure({ ref: 'CustomSipHeader' })

export type CustomSipHeader = typeof CustomSipHeaderSchema.infer

export const CallRequestSchema = type({
  'answering_machine_detection?': type(
    "'detect' | 'detect_beep' | 'detect_words' | 'greeting_end' | 'disabled'",
  ).describe(
    "Enables Answering Machine Detection. When a call is answered, Telnyx runs real-time detection to determine if it was picked up by a human or a machine and sends an `call.machine.detection.ended` webhook with the analysis result. If 'greeting_end' or 'detect_words' is used and a 'machine' is detected, you will receive another 'call.machine.greeting.ended' webhook when the answering machine greeting ends with a beep or silence. If `detect_beep` is used, you will only receive 'call.machine.greeting.ended' if a beep is detected.",
  ),
  'answering_machine_detection_config?': type({
    'after_greeting_silence_millis?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe(
      'Silence duration threshold after a greeting message or voice for it be considered human.',
    ),
    'between_words_silence_millis?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Maximum threshold for silence between words.'),
    'greeting_duration_millis?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe(
      'Maximum threshold of a human greeting. If greeting longer than this value, considered machine.',
    ),
    'greeting_silence_duration_millis?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe(
      'If machine already detected, maximum threshold for silence between words. If exceeded, the greeting is considered ended.',
    ),
    'greeting_total_analysis_time_millis?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe(
      'If machine already detected, maximum timeout threshold to determine the end of the machine greeting.',
    ),
    'initial_silence_millis?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('If initial silence duration is greater than this value, consider it a machine.'),
    'maximum_number_of_words?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('If number of detected words is greater than this value, consder it a machine.'),
    'maximum_word_length_millis?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('If a single word lasts longer than this threshold, consider it a machine.'),
    'silence_threshold?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Minimum noise threshold for any analysis.'),
    'total_analysis_time_millis?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Maximum timeout threshold for overall detection.'),
  }).describe(
    "Optional configuration parameters to modify 'answering_machine_detection' performance.",
  ),
  'audio_url?': type('string').describe(
    'The URL of a file to be played back to the callee when the call is answered. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
  ),
  'billing_group_id?': type('string.uuid').describe(
    'Use this field to set the Billing Group ID for the call. Must be a valid and existing Billing Group ID.',
  ),
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
  connection_id: type('string').describe(
    'The ID of the Call Control App (formerly ID of the connection) to be used when dialing the destination.',
  ),
  'custom_headers?': type(CustomSipHeaderSchema)
    .array()
    .describe('Custom headers to be added to the SIP INVITE.'),
  from: type('string').describe(
    'The `from` number to be used as the caller id presented to the destination (`to` number). The number should be in +E164 format. This attribute will default to the `from` number of the original call if omitted.',
  ),
  'from_display_name?': type('string').describe(
    'The `from_display_name` string to be used as the caller id name (SIP From Display Name) presented to the destination (`to` number). The string should have a maximum of 128 characters, containing only letters, numbers, spaces, and -_~!.+ special characters. If ommited, the display name will be the same as the number in the `from` field.',
  ),
  'link_to?': type('string').describe(
    "Use another call's control id for sharing the same call session id",
  ),
  'media_name?': type('string').describe(
    'The media_name of a file to be played back to the callee when the call is answered. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
  ),
  'sip_auth_password?': type('string').describe(
    'SIP Authentication password used for SIP challenges.',
  ),
  'sip_auth_username?': type('string').describe(
    'SIP Authentication username used for SIP challenges.',
  ),
  'time_limit_secs?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Sets the maximum duration of a Call Control Leg in seconds. If the time limit is reached, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `time_limit` will be sent. For example, by setting a time limit of 120 seconds, a Call Leg will be automatically terminated two minutes after being answered. The default time limit is 14400 seconds or 4 hours and this is also the maximum allowed call length.',
  ),
  'timeout_secs?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of seconds that Telnyx will wait for the call to be answered by the destination to which it is being called. If the timeout is reached before an answer is received, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `timeout` will be sent. Minimum value is 5 seconds. Maximum value is 120 seconds.',
  ),
  to: type('string').describe('The DID or SIP URI to dial out to.'),
  'webhook_url?': type('string').describe(
    'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
  ),
  'webhook_url_method?': type("'POST' | 'GET'").describe(
    'HTTP request type used for `webhook_url`.',
  ),
}).configure({ ref: 'CallRequest' })

export type CallRequest = typeof CallRequestSchema.infer

export const CallSpeakEndedSchema = type({
  'event_type?': type("'call.speak.ended'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      'Call ID used to issue commands via Call Control API.',
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'status?': type("'completed' | 'call_hangup'").describe('Reflects how `speak` ended.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'CallSpeakEnded' })

export type CallSpeakEnded = typeof CallSpeakEndedSchema.infer

export const CallSpeakEndedEventSchema = type({ 'data?': CallSpeakEndedSchema }).configure({
  ref: 'CallSpeakEndedEvent',
})

export type CallSpeakEndedEvent = typeof CallSpeakEndedEventSchema.infer

export const CallSpeakStartedSchema = type({
  'event_type?': type("'call.speak.started'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      'Call ID used to issue commands via Call Control API.',
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'CallSpeakStarted' })

export type CallSpeakStarted = typeof CallSpeakStartedSchema.infer

export const CallSpeakStartedEventSchema = type({ 'data?': CallSpeakStartedSchema }).configure({
  ref: 'CallSpeakStartedEvent',
})

export type CallSpeakStartedEvent = typeof CallSpeakStartedEventSchema.infer

export const CallerNameSchema = type({
  'caller_name?': type('string').describe(
    "The name of the requested phone number's owner as per the CNAM database",
  ),
  'error_code?': type('string').describe(
    'A caller-name lookup specific error code, expressed as a stringified 5-digit integer',
  ),
}).configure({ ref: 'CallerName' })

export type CallerName = typeof CallerNameSchema.infer

export const CarrierSchema = type({
  'error_code?': type('string').describe('Unused'),
  'mobile_country_code?': type('string').describe(
    'Region code that matches the specific country calling code if the requested phone number type is mobile',
  ),
  'mobile_network_code?': type('string').describe(
    'National destination code (NDC), with a 0 prefix, if an NDC is found and the requested phone number type is mobile',
  ),
  'name?': type('string').describe(
    'SPID (Service Provider ID) name, if the requested phone number has been ported; otherwise, the name of carrier who owns the phone number block',
  ),
  'type?': type(
    "'fixed line' | 'mobile' | 'voip' | 'fixed line or mobile' | 'toll free' | 'premium rate' | 'shared cost' | 'personal number' | 'pager' | 'uan' | 'voicemail' | 'unknown'",
  ).describe(
    'A phone number type that identifies the type of service associated with the requested phone number',
  ),
}).configure({ ref: 'Carrier' })

export type Carrier = typeof CarrierSchema.infer

export const CdrUsageReportResponseSchema = type({
  'aggregation_type?': "'NO_AGGREGATION' | 'CONNECTION' | 'TAG' | 'BILLING_GROUP'",
  'connections?': type({ 'empty?': 'boolean' }),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('string.uuid').describe('Identifies the resource'),
  'product_breakdown?':
    "'NO_BREAKDOWN' | 'DID_VS_TOLL_FREE' | 'COUNTRY' | 'DID_VS_TOLL_FREE_PER_COUNTRY'",
  'record_type?': 'string',
  'report_url?': 'string',
  'result?': type({}),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': "'PENDING' | 'COMPLETE' | 'FAILED' | 'EXPIRED'",
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'CdrUsageReportResponse' })

export type CdrUsageReportResponse = typeof CdrUsageReportResponseSchema.infer

export const CdrGetSyncUsageReportResponseSchema = type({
  'data?': CdrUsageReportResponseSchema,
}).configure({ ref: 'CdrGetSyncUsageReportResponse' })

export type CdrGetSyncUsageReportResponse = typeof CdrGetSyncUsageReportResponseSchema.infer

export const CheckContactSchema = type({
  'id?': type('string').describe(
    'WhatsApp user identifier that can be used in other API calls. Only returned if the status is valid.',
  ),
  'input?': type('string').describe(
    'The value you sent in the contacts field of the JSON request.',
  ),
  'record_type?': type("'whatsapp_contact'").describe('Identifies the type of the resource.'),
  'status?': type("'processing' | 'valid' | 'invalid'").describe('Status of the user.'),
})
  .describe('')
  .configure({ ref: 'CheckContact' })

export type CheckContact = typeof CheckContactSchema.infer

export const CheckContactRequestBodySchema = type({
  'blocking?': type("'no_wait' | 'wait'").describe(
    'Blocking determines whether the request should wait for the processing to complete (synchronous) or not (asynchronous).',
  ),
  contacts: type('string[]').describe(
    'Array of contact phone numbers. The numbers can be in any standard telephone number format.',
  ),
  whatsapp_user_id: type('string').describe("The sender's WhatsApp ID."),
}).configure({ ref: 'CheckContactRequestBody' })

export type CheckContactRequestBody = typeof CheckContactRequestBodySchema.infer

export const CnamListingSchema = type({
  'cnam_listing_details?': type('string').describe(
    'The CNAM listing details for this number. Must be alphanumeric characters or spaces with a maximum length of 15. Requires cnam_listing_enabled to also be set to true.',
  ),
  'cnam_listing_enabled?': type('boolean').describe(
    'Enables CNAM listings for this number. Requires cnam_listing_details to also be set.',
  ),
})
  .describe('The CNAM listing settings for a phone number.')
  .configure({ ref: 'CnamListing' })

export type CnamListing = typeof CnamListingSchema.infer

export const CommentSchema = type({
  'body?': 'string',
  'comment_record_id?': 'string.uuid',
  'comment_record_type?': "'number_order' | 'sub_number_order' | 'number_order_phone_number'",
  'commenter?': 'string',
  'commenter_type?': "'admin' | 'user'",
  'created_at?': type('string').describe(
    'An ISO 8901 datetime string denoting when the comment was created.',
  ),
  'id?': 'string.uuid',
  'read_at?': type('string').describe('An ISO 8901 datetime string for when the comment was read.'),
  'updated_at?': type('string').describe(
    'An ISO 8901 datetime string for when the comment was updated.',
  ),
}).configure({ ref: 'Comment' })

export type Comment = typeof CommentSchema.infer

export const MobileOperatorNetworkPreferencesResponseSchema = type({
  'mobile_operator_network_id?': type('string.uuid').describe(
    'The mobile operator network resource identification UUID.',
  ),
  'mobile_operator_network_name?': type('string').describe(
    'The mobile operator network resource name.',
  ),
  'priority?': type('number.integer').describe(
    'It determines what is the priority of a specific operator network that should be assumed by a SIM card when connecting to a network. The highest priority is 0, the second highest is 1 and so on.',
  ),
})
  .describe('')
  .configure({ ref: 'MobileOperatorNetworkPreferencesResponse' })

export type MobileOperatorNetworkPreferencesResponse =
  typeof MobileOperatorNetworkPreferencesResponseSchema.infer

export const MobileOperatorNetworksPreferencesResponseSchema = type(
  MobileOperatorNetworkPreferencesResponseSchema,
)
  .array()
  .describe(
    'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
  )
  .configure({ ref: 'MobileOperatorNetworksPreferencesResponse' })

export type MobileOperatorNetworksPreferencesResponse =
  typeof MobileOperatorNetworksPreferencesResponseSchema.infer

export const CompleteOTAUpdateSchema = type({
  'created_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was created.',
  ),
  'id?': type('string.uuid').describe('Identifies the resource.'),
  'record_type?': 'string',
  'settings?': type({
    'mobile_operator_networks_preferences?': MobileOperatorNetworksPreferencesResponseSchema,
  }).describe(
    'A JSON object representation of the operation. The information present here will relate directly to the source of the OTA request.',
  ),
  'sim_card_id?': type('string.uuid').describe(
    'The identification UUID of the related SIM card resource.',
  ),
  'status?': "'in-progress' | 'completed' | 'failed'",
  'type?': type("'sim_card_network_preferences'").describe(
    'Represents the type of the operation requested. This will relate directly to the source of the request.',
  ),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was updated.',
  ),
})
  .describe(
    'This object represents an Over the Air (OTA) update request. It allows tracking the current status of a operation that apply settings in a particular SIM card. <br/><br/>',
  )
  .configure({ ref: 'CompleteOTAUpdate' })

export type CompleteOTAUpdate = typeof CompleteOTAUpdateSchema.infer

export const ConferenceSchema = type({
  'connection_id?': type('string').describe(
    'Identifies the connection (Call Control App) associated with the conference',
  ),
  created_at: type('string').describe('ISO 8601 formatted date of when the conference was created'),
  'end_reason?': type("'all_left' | 'ended_via_api' | 'host_left' | 'time_exceeded'").describe(
    'Reason why the conference ended',
  ),
  'ended_by?': type({
    'call_control_id?': type('string').describe('Call Control ID which ended the conference'),
    'call_session_id?': type('string').describe('Call Session ID which ended the conference'),
  }).describe(
    'IDs related to who ended the conference. It is expected for them to all be there or all be null',
  ),
  expires_at: type('string').describe('ISO 8601 formatted date of when the conference will expire'),
  id: type('string').describe('Uniquely identifies the conference'),
  name: type('string').describe('Name of the conference'),
  record_type: "'conference'",
  'region?': type('string').describe('Region where the conference is hosted'),
  'status?': type("'init' | 'in_progress' | 'completed'").describe('Status of the conference'),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date of when the conference was last updated',
  ),
}).configure({ ref: 'Conference' })

export type Conference = typeof ConferenceSchema.infer

export const ConferenceCallRequestSchema = type({
  call_control_id: type('string').describe('Unique identifier and token for controlling the call'),
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
  ),
  from: type('string').describe(
    'The `from` number to be used as the caller id presented to the destination (`to` number).',
  ),
  'hold?': type('boolean').describe(
    'Whether the participant should be put on hold immediately after joining the conference.',
  ),
  'hold_audio_url?': type('string').describe(
    'The URL of a file to be played to the participant when they are put on hold after joining the conference. If media_name is also supplied, this is currently ignored. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
  ),
  'hold_media_name?': type('string').describe(
    'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
  ),
  'mute?': type('boolean').describe(
    'Whether the participant should be muted immediately after joining the conference.',
  ),
  'start_conference_on_enter?': type('boolean').describe(
    'Whether the conference should be started after the participant joins the conference.',
  ),
  'supervisor_role?': type("'barge' | 'monitor' | 'none' | 'whisper'").describe(
    'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
  ),
  to: type('string').describe('The DID or SIP URI to dial out and bridge to the given call.'),
  'whisper_call_control_ids?': type('string[]').describe(
    'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
  ),
}).configure({ ref: 'ConferenceCallRequest' })

export type ConferenceCallRequest = typeof ConferenceCallRequestSchema.infer

export const ConferenceCommandResultSchema = type({ result: 'string' }).configure({
  ref: 'ConferenceCommandResult',
})

export type ConferenceCommandResult = typeof ConferenceCommandResultSchema.infer

export const ConferenceCreatedSchema = type({
  'event_type?': type("'conference.created'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      'Call ID used to issue commands via Call Control API.',
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'conference_id?': type('string').describe('Conference ID that the participant joined.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'occurred_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('ISO 8601 datetime of when the event occurred.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'ConferenceCreated' })

export type ConferenceCreated = typeof ConferenceCreatedSchema.infer

export const ConferenceCreatedEventSchema = type({ 'data?': ConferenceCreatedSchema }).configure({
  ref: 'ConferenceCreatedEvent',
})

export type ConferenceCreatedEvent = typeof ConferenceCreatedEventSchema.infer

export const ConferenceDetailRecordSchema = type({
  'call_leg_id?': type('string').describe('Telnyx UUID that identifies the conference call leg'),
  'call_sec?': type('number.integer').describe('Duration of the conference call in seconds'),
  'call_session_id?': type('string').describe(
    'Telnyx UUID that identifies with conference call session',
  ),
  'connection_id?': type('string').describe('Connection id'),
  'ended_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Conference end time'),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Conference expiry time'),
  'id?': type('string').describe('Conference id'),
  'is_telnyx_billable?': type('boolean').describe(
    'Indicates whether Telnyx billing charges might be applicable',
  ),
  'name?': type('string').describe('Conference name'),
  'participant_call_sec?': type('number.integer').describe(
    'Sum of the conference call duration for all participants in seconds',
  ),
  'participant_count?': type('number.integer').describe(
    'Number of participants that joined the conference call',
  ),
  record_type: 'string',
  'region?': type('string').describe('Region where the conference is hosted'),
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Conference start time'),
  'user_id?': type('string').describe('User id'),
}).configure({ ref: 'ConferenceDetailRecord' })

export type ConferenceDetailRecord = typeof ConferenceDetailRecordSchema.infer

export const ConferenceEndedSchema = type({
  'event_type?': type("'conference.ended'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      'Call ID used to issue commands via Call Control API.',
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'conference_id?': type('string').describe('Conference ID that the participant joined.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'occurred_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('ISO 8601 datetime of when the event occurred.'),
    'reason?': type("'all_left' | 'host_left' | 'time_exceeded'").describe(
      'Reason the conference ended.',
    ),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'ConferenceEnded' })

export type ConferenceEnded = typeof ConferenceEndedSchema.infer

export const ConferenceEndedEventSchema = type({ 'data?': ConferenceEndedSchema }).configure({
  ref: 'ConferenceEndedEvent',
})

export type ConferenceEndedEvent = typeof ConferenceEndedEventSchema.infer

export const ConferenceFloorChangedEventSchema = type({
  'event_type?': type("'conference.floor.changed'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'payload?': type({
    'call_control_id?': type('string').describe('Call Control ID of the new speaker.'),
    'call_leg_id?': type('string').describe('Call Leg ID of the new speaker.'),
    'call_session_id?': type('string').describe('Call Session ID of the new speaker.'),
    'client_state?': type('string').describe('State received from a command.'),
    'conference_id?': type('string').describe('Conference ID that had a speaker change event.'),
    'connection_id?': type('string').describe('Telnyx connection ID used in the call.'),
    'occurred_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('ISO 8601 datetime of when the event occurred.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'ConferenceFloorChangedEvent' })

export type ConferenceFloorChangedEvent = typeof ConferenceFloorChangedEventSchema.infer

export const ConferenceHoldRequestSchema = type({
  'audio_url?': type('string').describe(
    'The URL of a file to be played to the participants when they are put on hold. media_name and audio_url cannot be used together in one request.',
  ),
  'call_control_ids?': type('string[]').describe(
    'List of unique identifiers and tokens for controlling the call. When empty all participants will be placed on hold.',
  ),
  'media_name?': type('string').describe(
    'The media_name of a file to be played to the participants when they are put on hold. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
  ),
}).configure({ ref: 'ConferenceHoldRequest' })

export type ConferenceHoldRequest = typeof ConferenceHoldRequestSchema.infer

export const ConferenceMuteRequestSchema = type({
  'call_control_ids?': type('string[]').describe(
    'Array of unique identifiers and tokens for controlling the call. When empty all participants will be muted.',
  ),
}).configure({ ref: 'ConferenceMuteRequest' })

export type ConferenceMuteRequest = typeof ConferenceMuteRequestSchema.infer

export const ConferenceParticipantDetailRecordSchema = type({
  'billed_sec?': type('number.integer').describe(
    'Duration of the conference call for billing purposes',
  ),
  'call_leg_id?': type('string').describe('Telnyx UUID that identifies the conference call leg'),
  'call_sec?': type('number.integer').describe('Duration of the conference call in seconds'),
  'call_session_id?': type('string').describe(
    'Telnyx UUID that identifies with conference call session',
  ),
  'conference_id?': type('string').describe('Conference id'),
  'cost?': type('string').describe('Currency amount for Telnyx billing cost'),
  'currency?': type('string').describe(
    'Telnyx account currency used to describe monetary values, including billing cost',
  ),
  'destination_number?': type('string').describe(
    'Number called by the participant to join the conference',
  ),
  'id?': type('string').describe('Participant id'),
  'is_telnyx_billable?': type('boolean').describe(
    'Indicates whether Telnyx billing charges might be applicable',
  ),
  'joined_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Participant join time'),
  'left_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Participant leave time'),
  'originating_number?': type('string').describe(
    'Participant origin number used in the conference call',
  ),
  'rate?': type('string').describe(
    'Currency amount per billing unit used to calculate the Telnyx billing cost',
  ),
  'rate_measured_in?': type('string').describe(
    'Billing unit used to calculate the Telnyx billing cost',
  ),
  record_type: 'string',
  'user_id?': type('string').describe('User id'),
}).configure({ ref: 'ConferenceParticipantDetailRecord' })

export type ConferenceParticipantDetailRecord = typeof ConferenceParticipantDetailRecordSchema.infer

export const ConferenceParticipantJoinedSchema = type({
  'event_type?': type("'conference.participant.joined'").describe(
    'The type of event being delivered.',
  ),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      'Call ID used to issue commands via Call Control API.',
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'conference_id?': type('string').describe('Conference ID that the participant joined.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'ConferenceParticipantJoined' })

export type ConferenceParticipantJoined = typeof ConferenceParticipantJoinedSchema.infer

export const ConferenceParticipantJoinedEventSchema = type({
  'data?': ConferenceParticipantJoinedSchema,
}).configure({ ref: 'ConferenceParticipantJoinedEvent' })

export type ConferenceParticipantJoinedEvent = typeof ConferenceParticipantJoinedEventSchema.infer

export const ConferenceParticipantLeftSchema = type({
  'event_type?': type("'conference.participant.left'").describe(
    'The type of event being delivered.',
  ),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      'Call ID used to issue commands via Call Control API.',
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'conference_id?': type('string').describe('Conference ID that the participant joined.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'ConferenceParticipantLeft' })

export type ConferenceParticipantLeft = typeof ConferenceParticipantLeftSchema.infer

export const ConferenceParticipantLeftEventSchema = type({
  'data?': ConferenceParticipantLeftSchema,
}).configure({ ref: 'ConferenceParticipantLeftEvent' })

export type ConferenceParticipantLeftEvent = typeof ConferenceParticipantLeftEventSchema.infer

export const ConferenceParticipantPlaybackEndedSchema = type({
  'event_type?': type("'conference.participant.playback.ended'").describe(
    'The type of event being delivered.',
  ),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      "Participant's call ID used to issue commands via Call Control API.",
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'conference_id?': type('string').describe('ID of the conference the text was spoken in.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'creator_call_session_id?': type('string').describe(
      'ID that is unique to the call session that started the conference.',
    ),
    'media_name?': type('string').describe(
      'The name of the audio media file being played back, if media_name has been used to start.',
    ),
    'media_url?': type('string').describe(
      'The audio URL being played back, if audio_url has been used to start.',
    ),
    'occurred_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('ISO 8601 datetime of when the event occurred.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'ConferenceParticipantPlaybackEnded' })

export type ConferenceParticipantPlaybackEnded =
  typeof ConferenceParticipantPlaybackEndedSchema.infer

export const ConferenceParticipantPlaybackEndedEventSchema = type({
  'data?': ConferenceParticipantPlaybackEndedSchema,
}).configure({ ref: 'ConferenceParticipantPlaybackEndedEvent' })

export type ConferenceParticipantPlaybackEndedEvent =
  typeof ConferenceParticipantPlaybackEndedEventSchema.infer

export const ConferenceParticipantPlaybackStartedSchema = type({
  'event_type?': type("'conference.participant.playback.started'").describe(
    'The type of event being delivered.',
  ),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      "Participant's call ID used to issue commands via Call Control API.",
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'conference_id?': type('string').describe('ID of the conference the text was spoken in.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'creator_call_session_id?': type('string').describe(
      'ID that is unique to the call session that started the conference.',
    ),
    'media_name?': type('string').describe(
      'The name of the audio media file being played back, if media_name has been used to start.',
    ),
    'media_url?': type('string').describe(
      'The audio URL being played back, if audio_url has been used to start.',
    ),
    'occurred_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('ISO 8601 datetime of when the event occurred.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'ConferenceParticipantPlaybackStarted' })

export type ConferenceParticipantPlaybackStarted =
  typeof ConferenceParticipantPlaybackStartedSchema.infer

export const ConferenceParticipantPlaybackStartedEventSchema = type({
  'data?': ConferenceParticipantPlaybackStartedSchema,
}).configure({ ref: 'ConferenceParticipantPlaybackStartedEvent' })

export type ConferenceParticipantPlaybackStartedEvent =
  typeof ConferenceParticipantPlaybackStartedEventSchema.infer

export const ConferenceParticipantSpeakEndedSchema = type({
  'event_type?': type("'conference.participant.speak.ended'").describe(
    'The type of event being delivered.',
  ),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      "Participant's call ID used to issue commands via Call Control API.",
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'conference_id?': type('string').describe('ID of the conference the text was spoken in.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'creator_call_session_id?': type('string').describe(
      'ID that is unique to the call session that started the conference.',
    ),
    'occurred_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('ISO 8601 datetime of when the event occurred.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'ConferenceParticipantSpeakEnded' })

export type ConferenceParticipantSpeakEnded = typeof ConferenceParticipantSpeakEndedSchema.infer

export const ConferenceParticipantSpeakEndedEventSchema = type({
  'data?': ConferenceParticipantSpeakEndedSchema,
}).configure({ ref: 'ConferenceParticipantSpeakEndedEvent' })

export type ConferenceParticipantSpeakEndedEvent =
  typeof ConferenceParticipantSpeakEndedEventSchema.infer

export const ConferenceParticipantSpeakStartedSchema = type({
  'event_type?': type("'conference.participant.speak.started'").describe(
    'The type of event being delivered.',
  ),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      "Participant's call ID used to issue commands via Call Control API.",
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe('State received from a command.'),
    'conference_id?': type('string').describe('ID of the conference the text was spoken in.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'creator_call_session_id?': type('string').describe(
      'ID that is unique to the call session that started the conference.',
    ),
    'occurred_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('ISO 8601 datetime of when the event occurred.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'ConferenceParticipantSpeakStarted' })

export type ConferenceParticipantSpeakStarted = typeof ConferenceParticipantSpeakStartedSchema.infer

export const ConferenceParticipantSpeakStartedEventSchema = type({
  'data?': ConferenceParticipantSpeakStartedSchema,
}).configure({ ref: 'ConferenceParticipantSpeakStartedEvent' })

export type ConferenceParticipantSpeakStartedEvent =
  typeof ConferenceParticipantSpeakStartedEventSchema.infer

export const LoopcountSchema = type('string | number.integer').configure({ ref: 'Loopcount' })

export type Loopcount = typeof LoopcountSchema.infer

export const ConferencePlayRequestSchema = type({
  'audio_url?': type('string').describe(
    'The URL of a file to be played back in the conference. media_name and audio_url cannot be used together in one request.',
  ),
  'call_control_ids?': type('string[]').describe(
    'List of call control ids identifying participants the audio file should be played to. If not given, the audio file will be played to the entire conference.',
  ),
  'loop?': LoopcountSchema.describe(
    'The number of times the audio file should be played. If supplied, the value must be an integer between 1 and 100, or the special string `infinity` for an endless loop.',
  ),
  'media_name?': type('string').describe(
    'The media_name of a file to be played back in the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
  ),
}).configure({ ref: 'ConferencePlayRequest' })

export type ConferencePlayRequest = typeof ConferencePlayRequestSchema.infer

export const ConferencePlaybackEndedSchema = type({
  'event_type?': type("'conference.playback.ended'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'payload?': type({
    'conference_id?': type('string').describe('ID of the conference the text was spoken in.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'creator_call_session_id?': type('string').describe(
      'ID that is unique to the call session that started the conference.',
    ),
    'media_name?': type('string').describe(
      'The name of the audio media file being played back, if media_name has been used to start.',
    ),
    'media_url?': type('string').describe(
      'The audio URL being played back, if audio_url has been used to start.',
    ),
    'occurred_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('ISO 8601 datetime of when the event occurred.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'ConferencePlaybackEnded' })

export type ConferencePlaybackEnded = typeof ConferencePlaybackEndedSchema.infer

export const ConferencePlaybackEndedEventSchema = type({
  'data?': ConferencePlaybackEndedSchema,
}).configure({ ref: 'ConferencePlaybackEndedEvent' })

export type ConferencePlaybackEndedEvent = typeof ConferencePlaybackEndedEventSchema.infer

export const ConferencePlaybackStartedSchema = type({
  'event_type?': type("'conference.playback.started'").describe(
    'The type of event being delivered.',
  ),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'payload?': type({
    'conference_id?': type('string').describe('ID of the conference the text was spoken in.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'creator_call_session_id?': type('string').describe(
      'ID that is unique to the call session that started the conference.',
    ),
    'media_name?': type('string').describe(
      'The name of the audio media file being played back, if media_name has been used to start.',
    ),
    'media_url?': type('string').describe(
      'The audio URL being played back, if audio_url has been used to start.',
    ),
    'occurred_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('ISO 8601 datetime of when the event occurred.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'ConferencePlaybackStarted' })

export type ConferencePlaybackStarted = typeof ConferencePlaybackStartedSchema.infer

export const ConferencePlaybackStartedEventSchema = type({
  'data?': ConferencePlaybackStartedSchema,
}).configure({ ref: 'ConferencePlaybackStartedEvent' })

export type ConferencePlaybackStartedEvent = typeof ConferencePlaybackStartedEventSchema.infer

export const ConferenceRecordingSavedSchema = type({
  'event_type?': type("'conference.recording.saved'").describe(
    'The type of event being delivered.',
  ),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      "Participant's call ID used to issue commands via Call Control API.",
    ),
    'channels?': type("'single' | 'dual'").describe(
      'Whether recording was recorded in `single` or `dual` channel.',
    ),
    'conference_id?': type('string.uuid').describe('ID of the conference that is being recorded.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'format?': type("'wav' | 'mp3'").describe(
      'The audio file format used when storing the call recording. Can be either `mp3` or `wav`.',
    ),
    'public_recording_urls?': type({
      'mp3?': type('string | null').describe('Recording URL in requested `mp3` format.'),
      'wav?': type('string | null').describe('Recording URL in requested `wav` format.'),
    }).describe(
      'Recording URLs in requested format. The URL is valid for as long as the file exists. For security purposes, this feature is activated on a per request basis.  Please contact customer support with your Account ID to request activation.',
    ),
    'recording_ended_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('ISO 8601 datetime of when recording ended.'),
    'recording_id?': type('string.uuid').describe('ID of the conference recording.'),
    'recording_started_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('ISO 8601 datetime of when recording started.'),
    'recording_urls?': type({
      'mp3?': type('string | null').describe('Recording URL in requested `mp3` format.'),
      'wav?': type('string | null').describe('Recording URL in requested `wav` format.'),
    }).describe(
      'Recording URLs in requested format. These URLs are valid for 10 minutes. After 10 minutes, you may retrieve recordings via API using Reports -> Call Recordings documentation, or via Mission Control under Reporting -> Recordings.',
    ),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'ConferenceRecordingSaved' })

export type ConferenceRecordingSaved = typeof ConferenceRecordingSavedSchema.infer

export const ConferenceRecordingSavedEventSchema = type({
  'data?': ConferenceRecordingSavedSchema,
}).configure({ ref: 'ConferenceRecordingSavedEvent' })

export type ConferenceRecordingSavedEvent = typeof ConferenceRecordingSavedEventSchema.infer

export const ConferenceSpeakEndedSchema = type({
  'event_type?': type("'conference.speak.ended'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'payload?': type({
    'conference_id?': type('string').describe('ID of the conference the text was spoken in.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'creator_call_session_id?': type('string').describe(
      'ID that is unique to the call session that started the conference.',
    ),
    'occurred_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('ISO 8601 datetime of when the event occurred.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'ConferenceSpeakEnded' })

export type ConferenceSpeakEnded = typeof ConferenceSpeakEndedSchema.infer

export const ConferenceSpeakEndedEventSchema = type({
  'data?': ConferenceSpeakEndedSchema,
}).configure({ ref: 'ConferenceSpeakEndedEvent' })

export type ConferenceSpeakEndedEvent = typeof ConferenceSpeakEndedEventSchema.infer

export const ConferenceSpeakRequestSchema = type({
  'call_control_ids?': type('string[]').describe(
    'Call Control IDs of participants who will hear the spoken text. When empty all participants will hear the spoken text.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
  ),
  language: type
    .enumerated(
      'arb',
      'cmn-CN',
      'cy-GB',
      'da-DK',
      'de-DE',
      'en-AU',
      'en-GB',
      'en-GB-WLS',
      'en-IN',
      'en-US',
      'es-ES',
      'es-MX',
      'es-US',
      'fr-CA',
      'fr-FR',
      'hi-IN',
      'is-IS',
      'it-IT',
      'ja-JP',
      'ko-KR',
      'nb-NO',
      'nl-NL',
      'pl-PL',
      'pt-BR',
      'pt-PT',
      'ro-RO',
      'ru-RU',
      'sv-SE',
      'tr-TR',
    )
    .describe('The language used to speak the text.'),
  payload: type('string').describe(
    'The text or SSML to be converted into speech. There is a 5,000 character limit.',
  ),
  'payload_type?': type("'text' | 'ssml'").describe(
    'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
  ),
  voice: type("'male' | 'female'").describe('The gender of the voice used to speak the text.'),
}).configure({ ref: 'ConferenceSpeakRequest' })

export type ConferenceSpeakRequest = typeof ConferenceSpeakRequestSchema.infer

export const ConferenceSpeakStartedSchema = type({
  'event_type?': type("'conference.speak.started'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'payload?': type({
    'conference_id?': type('string').describe('ID of the conference the text was spoken in.'),
    'connection_id?': type('string').describe(
      'Call Control App ID (formerly Telnyx connection ID) used in the call.',
    ),
    'creator_call_session_id?': type('string').describe(
      'ID that is unique to the call session that started the conference.',
    ),
    'occurred_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('ISO 8601 datetime of when the event occurred.'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'ConferenceSpeakStarted' })

export type ConferenceSpeakStarted = typeof ConferenceSpeakStartedSchema.infer

export const ConferenceSpeakStartedEventSchema = type({
  'data?': ConferenceSpeakStartedSchema,
}).configure({ ref: 'ConferenceSpeakStartedEvent' })

export type ConferenceSpeakStartedEvent = typeof ConferenceSpeakStartedEventSchema.infer

export const ConferenceStopRequestSchema = type({
  'call_control_ids?': type('string[]').describe(
    'List of call control ids identifying participants the audio file should stop be played to. If not given, the audio will be stoped to the entire conference.',
  ),
}).configure({ ref: 'ConferenceStopRequest' })

export type ConferenceStopRequest = typeof ConferenceStopRequestSchema.infer

export const ConferenceUnholdRequestSchema = type({
  call_control_ids: type('string[]').describe(
    'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unheld.',
  ),
}).configure({ ref: 'ConferenceUnholdRequest' })

export type ConferenceUnholdRequest = typeof ConferenceUnholdRequestSchema.infer

export const ConferenceUnmuteRequestSchema = type({
  'call_control_ids?': type('string[]').describe(
    'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unmuted. When empty all participants will be unmuted.',
  ),
}).configure({ ref: 'ConferenceUnmuteRequest' })

export type ConferenceUnmuteRequest = typeof ConferenceUnmuteRequestSchema.infer

export const OutboundVoiceProfileIdSchema = type('string')
  .describe('Identifies the associated outbound voice profile.')
  .configure({ ref: 'OutboundVoiceProfileId' })

export type OutboundVoiceProfileId = typeof OutboundVoiceProfileIdSchema.infer

export const ConnectionSchema = type({
  'active?': type('boolean').describe('Defaults to true'),
  'anchorsite_override?': AnchorsiteOverrideSchema,
  'connection_name?': 'string',
  'created_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was created.',
  ),
  'id?': type('string').describe('Identifies the specific resource.'),
  'outbound_voice_profile_id?': OutboundVoiceProfileIdSchema,
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was updated.',
  ),
  'webhook_api_version?': type("'1' | '2'").describe(
    'Determines which webhook format will be used, Telnyx API v1 or v2.',
  ),
  'webhook_event_failover_url?': type('string.url | null').describe(
    'The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails.',
  ),
  'webhook_event_url?': type('string.url | null').describe(
    'The URL where webhooks related to this connection will be sent.',
  ),
}).configure({ ref: 'Connection' })

export type Connection = typeof ConnectionSchema.infer

export const ConnectionActiveSchema = type('boolean')
  .describe('Specifies whether the connection can be used.')
  .configure({ ref: 'ConnectionActive' })

export type ConnectionActive = typeof ConnectionActiveSchema.infer

export const ConnectionNameSchema = type('string')
  .describe('A user-assigned name to help manage the connection.')
  .configure({ ref: 'ConnectionName' })

export type ConnectionName = typeof ConnectionNameSchema.infer

export const ConnectionRtcpSettingsSchema = type({
  'capture_enabled?': type('boolean').describe(
    'BETA - Enable the capture and storage of RTCP messages to create QoS reports on the Telnyx Mission Control Portal.',
  ),
  'port?': type("'rtcp-mux' | 'rtp+1'").describe(
    'RTCP port by default is rtp+1, it can also be set to rtcp-mux',
  ),
  'report_frequency_secs?': type('number.integer').describe(
    'RTCP reports are sent to customers based on the frequency set. Frequency is in seconds and it can be set to values from 5 to 3000 seconds.',
  ),
}).configure({ ref: 'ConnectionRtcpSettings' })

export type ConnectionRtcpSettings = typeof ConnectionRtcpSettingsSchema.infer

export const ConsumedDataSchema = type({ 'amount?': 'number.integer', 'unit?': 'string' })
  .describe('Represents the amount of data consumed.')
  .configure({ ref: 'ConsumedData' })

export type ConsumedData = typeof ConsumedDataSchema.infer

export const WhatsAppContactAddressSchema = type({
  city: type('string').describe('City name'),
  country: type('string').describe('Full country name'),
  country_code: type('string').describe('Two-letter country abbreviation'),
  state: type('string').describe('State abbreviation'),
  street: type('string').describe('Street number and name'),
  type: type('string').describe('Standard Values: HOME, WORK'),
  zip: type('string').describe('ZIP code'),
}).configure({ ref: 'WhatsAppContactAddress' })

export type WhatsAppContactAddress = typeof WhatsAppContactAddressSchema.infer

export const EmailSchema = type({ email: 'string', type: 'string' }).configure({ ref: 'Email' })

export type Email = typeof EmailSchema.infer

export const NameSchema = type({
  'first_name?': type('string').describe('First name'),
  formatted_name: type('string').describe('Full name as it normally appears'),
  'last_name?': type('string').describe('Last name'),
  'prefix?': type('string').describe('Name preffix'),
  'suffix?': type('string').describe('Name suffix'),
})
  .describe('Full contact name')
  .configure({ ref: 'Name' })

export type Name = typeof NameSchema.infer

export const OrganizationSchema = type({
  company: type('string').describe("Name of the contact's company"),
  'department?': type('string').describe("Name of the contact's department"),
  'title?': type('string').describe("Contact's business title"),
})
  .describe('Contact organization information')
  .configure({ ref: 'Organization' })

export type Organization = typeof OrganizationSchema.infer

export const PhoneSchema = type({
  'id?': type('string').describe('WhatsApp ID'),
  'phone?': 'string',
  'type?': type('string').describe('Standard Values: CELL, MAIN, IPHONE, HOME, WORK'),
}).configure({ ref: 'Phone' })

export type Phone = typeof PhoneSchema.infer

export const UrlSchema = type({
  'type?': type('string').describe('Standard Values: HOME, WORK'),
  'url?': type('string').describe('URL'),
})
  .describe('Standard Values: HOME, WORK')
  .configure({ ref: 'Url' })

export type Url = typeof UrlSchema.infer

export const ContactSchema = type({
  'addresses?': type(WhatsAppContactAddressSchema).array().describe('Full contact address(es)'),
  'birthday?': type('string').describe('YYYY-MM-DD formatted string'),
  'emails?': type(EmailSchema).array().describe('Contact email address(es)'),
  'ims?': type('string[]').describe(''),
  'name?': NameSchema,
  'org?': OrganizationSchema,
  'phones?': type(PhoneSchema).array().describe('Contact phone number(s)'),
  'urls?': type(UrlSchema).array().describe('Contact URL(s)'),
}).configure({ ref: 'Contact' })

export type Contact = typeof ContactSchema.infer

export const CreateCallControlApplicationRequestSchema = type({
  'active?': type('boolean').describe('Specifies whether the connection can be used.'),
  'anchorsite_override?': type
    .enumerated('"Latency"', '"Chicago, IL"', '"Ashburn, VA"', '"San Jose, CA"')
    .describe(
      "<code>Latency</code> directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
    ),
  application_name: type('string').describe('A user-assigned name to help manage the application.'),
  'dtmf_type?': type("'RFC 2833' | 'Inband' | 'SIP INFO'").describe(
    'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
  ),
  'first_command_timeout?': type('boolean').describe(
    'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
  ),
  'first_command_timeout_secs?': type('number.integer').describe(
    'Specifies how many seconds to wait before timing out a dial command.',
  ),
  'inbound?': CallControlApplicationInboundSchema,
  'outbound?': CallControlApplicationOutboundSchema,
  'webhook_api_version?': type("'1' | '2'").describe(
    'Determines which webhook format will be used, Telnyx API v1 or v2.',
  ),
  'webhook_event_failover_url?': type('string.url | null').describe(
    "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
  ),
  webhook_event_url: type('string.url').describe(
    "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
  ),
  'webhook_timeout_secs?': type('number.integer >= 0 & number.integer <= 30 | null').describe(
    'Specifies how many seconds to wait before timing out a webhook.',
  ),
}).configure({ ref: 'CreateCallControlApplicationRequest' })

export type CreateCallControlApplicationRequest =
  typeof CreateCallControlApplicationRequestSchema.infer

export const CreateConferenceRequestSchema = type({
  'beep_enabled?': type("'always' | 'never' | 'on_enter' | 'on_exit'").describe(
    'Whether a beep sound should be played when participants join and/or leave the conference.',
  ),
  call_control_id: type('string').describe('Unique identifier and token for controlling the call'),
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'comfort_noise?': type('boolean').describe('Toggle background comfort noise.'),
  'command_id?': type('string').describe(
    'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
  ),
  'duration_minutes?': type('number.integer').describe(
    'Time length (minutes) after which the conference will end.',
  ),
  'hold_audio_url?': type('string').describe(
    'The URL of a file to be played to participants joining the conference. The URL can point to either a WAV or MP3 file. hold_media_name and hold_audio_url cannot be used together in one request. Takes effect only when "start_conference_on_create" is set to "false".',
  ),
  'hold_media_name?': type('string').describe(
    'The media_name of a file to be played to participants joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false".',
  ),
  name: type('string').describe('Name of the conference'),
  'start_conference_on_create?': type('boolean').describe(
    'Whether the conference should be started on creation. If the conference isn\'t started all participants that join are automatically put on hold. Defaults to "true".',
  ),
}).configure({ ref: 'CreateConferenceRequest' })

export type CreateConferenceRequest = typeof CreateConferenceRequestSchema.infer

export const DtmfTypeSchema = type("'RFC 2833' | 'Inband' | 'SIP INFO'")
  .describe(
    'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
  )
  .configure({ ref: 'DtmfType' })

export type DtmfType = typeof DtmfTypeSchema.infer

export const EncryptedMediaSchema = type("'SRTP' | 'ZRTP' | null")
  .describe(
    'Enable use of SRTP or ZRTP for encryption. Valid values are those listed or null. Cannot be set to non-null if the transport_portocol is TLS.',
  )
  .configure({ ref: 'EncryptedMedia' })

export type EncryptedMedia = typeof EncryptedMediaSchema.infer

export const CredentialInboundSchema = type({
  'ani_number_format?': type("'+E.164' | 'E.164' | '+E.164-national' | 'E.164-national'").describe(
    "This setting allows you to set the format with which the caller's number (ANI) is sent for inbound phone calls.",
  ),
  'channel_limit?': type('number.integer').describe(
    'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
  ),
  'codecs?': type('string[]').describe(
    'Defines the list of codecs that Telnyx will send for inbound calls to a specific number on your portal account, in priority order. This only works when the Connection the number is assigned to uses Media Handling mode: default. OPUS and H.264 codecs are available only when using TCP or TLS transport for SIP.',
  ),
  'dnis_number_format?': "'+e164' | 'e164' | 'national' | 'sip_username'",
  'generate_ringback_tone?': type('boolean').describe(
    'Generate ringback tone through 183 session progress message with early media.',
  ),
  'isup_headers_enabled?': type('boolean').describe(
    'When set, inbound phone calls will receive ISUP parameters via SIP headers. (Only when available and only when using TCP or TLS transport.)',
  ),
  'prack_enabled?': type('boolean').describe('Enable PRACK messages as defined in RFC3262.'),
  'privacy_zone_enabled?': type('boolean').describe(
    'By default, Telnyx does not send caller-id information when the caller has chosen to hide this information. When this option is enabled, Telnyx will send the SIP header Privacy:id plus the caller-id information so that the receiver side can choose when to hide it.',
  ),
  'sip_compact_headers_enabled?': type('boolean').describe('Defaults to true.'),
  'timeout_1xx_secs?': type('number.integer >= 1 & number.integer <= 120').describe(
    'Time(sec) before aborting if connection is not made.',
  ),
  'timeout_2xx_secs?': type('string').describe(
    'Time(sec) before aborting if call is unanswered (min: 1, max: 600).',
  ),
}).configure({ ref: 'CredentialInbound' })

export type CredentialInbound = typeof CredentialInboundSchema.infer

export const CredentialOutboundSchema = type({
  'ani_override?': type('string').describe(
    'Set a phone number as the ani_override value to override caller id number on outbound calls.',
  ),
  'ani_override_type?': type("'always' | 'normal' | 'emergency'").describe(
    'Specifies when we apply your ani_override setting. Only applies when ani_override is not blank.',
  ),
  'call_parking_enabled?': type('boolean').describe(
    'Forces all SIP calls originated on this connection to be "parked" instead of "bridged" to the destination specified on the URI. Parked calls will return ringback to the caller and will await for a Call Control command to define which action will be taken next.',
  ),
  'channel_limit?': type('number.integer').describe(
    'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
  ),
  'generate_ringback_tone?': type('boolean').describe(
    'Generate ringback tone through 183 session progress message with early media.',
  ),
  'instant_ringback_enabled?': type('boolean').describe(
    'When set, ringback will not wait for indication before sending ringback tone to calling party.',
  ),
  'localization?': type('string').describe(
    'A 2-character country code specifying the country whose national dialing rules should be used. For example, if set to `US` then any US number can be dialed without preprending +1 to the number. When left blank, Telnyx will try US and GB dialing rules, in that order, by default.',
  ),
  'outbound_voice_profile_id?': OutboundVoiceProfileIdSchema,
  't38_reinvite_source?': type(
    "'telnyx' | 'customer' | 'disabled' | 'passthru' | 'caller-passthru' | 'callee-passthru'",
  ).describe(
    'This setting only affects connections with Fax-type Outbound Voice Profiles. The setting dictates whether or not Telnyx sends a t.38 reinvite.<br/><br/> By default, Telnyx will send the re-invite. If set to `customer`, the caller is expected to send the t.38 reinvite.',
  ),
}).configure({ ref: 'CredentialOutbound' })

export type CredentialOutbound = typeof CredentialOutboundSchema.infer

export const CreateCredentialConnectionRequestSchema = type({
  'active?': type('boolean').describe('Defaults to true'),
  'anchorsite_override?': AnchorsiteOverrideSchema,
  connection_name: 'string',
  'default_on_hold_comfort_noise_enabled?': type('boolean').describe(
    'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
  ),
  'dtmf_type?': DtmfTypeSchema,
  'encode_contact_header_enabled?': type('boolean').describe(
    'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
  ),
  'encrypted_media?': EncryptedMediaSchema,
  'inbound?': CredentialInboundSchema,
  'onnet_t38_passthrough_enabled?': type('boolean').describe(
    "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
  ),
  'outbound?': CredentialOutboundSchema,
  password: type('string').describe(
    'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
  ),
  'rtcp_settings?': ConnectionRtcpSettingsSchema,
  'sip_uri_calling_preference?': type("'disabled' | 'unrestricted' | 'internal'").describe(
    'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
  ),
  user_name: type('string').describe(
    'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
  ),
  'webhook_api_version?': type("'1' | '2'").describe(
    'Determines which webhook format will be used, Telnyx API v1 or v2.',
  ),
  'webhook_event_failover_url?': type('string.url | null').describe(
    "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
  ),
  'webhook_event_url?': type('string.url').describe(
    "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
  ),
  'webhook_timeout_secs?': type('number.integer >= 0 & number.integer <= 30 | null').describe(
    'Specifies how many seconds to wait before timing out a webhook.',
  ),
}).configure({ ref: 'CreateCredentialConnectionRequest' })

export type CreateCredentialConnectionRequest = typeof CreateCredentialConnectionRequestSchema.infer

export const DocServiceDocumentUploadURLSchema = type({
  url: type('string').describe(
    'If the file is already hosted publicly, you can provide a URL and have the documents service fetch it for you.',
  ),
}).configure({ ref: 'DocServiceDocumentUploadURL' })

export type DocServiceDocumentUploadURL = typeof DocServiceDocumentUploadURLSchema.infer

export const DocServiceDocumentUploadInlineSchema = type({
  file: type('string').describe('The Base64 encoded contents of the file you are uploading.'),
}).configure({ ref: 'DocServiceDocumentUploadInline' })

export type DocServiceDocumentUploadInline = typeof DocServiceDocumentUploadInlineSchema.infer

export const CreateDocServiceDocumentRequestSchema = type(DocServiceDocumentUploadURLSchema)
  .or(DocServiceDocumentUploadInlineSchema)
  .configure({ ref: 'CreateDocServiceDocumentRequest' })

export type CreateDocServiceDocumentRequest = typeof CreateDocServiceDocumentRequestSchema.infer

export const WebhookEventFailoverUrlSchema = type('string.url | null')
  .describe(
    "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
  )
  .configure({ ref: 'WebhookEventFailoverUrl' })

export type WebhookEventFailoverUrl = typeof WebhookEventFailoverUrlSchema.infer

export const WebhookEventUrlSchema = type('string.url')
  .describe(
    "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
  )
  .configure({ ref: 'WebhookEventUrl' })

export type WebhookEventUrl = typeof WebhookEventUrlSchema.infer

export const WebhookTimeoutSecsSchema = type('number.integer >= 0 & number.integer <= 30 | null')
  .describe('Specifies how many seconds to wait before timing out a webhook.')
  .configure({ ref: 'WebhookTimeoutSecs' })

export type WebhookTimeoutSecs = typeof WebhookTimeoutSecsSchema.infer

export const CreateFaxApplicationRequestSchema = type({
  'active?': ConnectionActiveSchema,
  'anchorsite_override?': AnchorsiteOverrideSchema,
  application_name: ApplicationNameSchema,
  'inbound?': type({
    'channel_limit?': type('number.integer').describe(
      'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
    ),
    'sip_subdomain?': type('string').describe(
      'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
    ),
    'sip_subdomain_receive_settings?': type("'only_my_connections' | 'from_anyone'").describe(
      'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
    ),
  }),
  'outbound?': type({
    'channel_limit?': type('number.integer').describe(
      'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
    ),
    'outbound_voice_profile_id?': OutboundVoiceProfileIdSchema,
  }),
  'webhook_event_failover_url?': WebhookEventFailoverUrlSchema,
  webhook_event_url: WebhookEventUrlSchema,
  'webhook_timeout_secs?': WebhookTimeoutSecsSchema,
}).configure({ ref: 'CreateFaxApplicationRequest' })

export type CreateFaxApplicationRequest = typeof CreateFaxApplicationRequestSchema.infer

export const InboundFqdnSchema = type({
  'ani_number_format?': type("'+E.164' | 'E.164' | '+E.164-national' | 'E.164-national'").describe(
    "This setting allows you to set the format with which the caller's number (ANI) is sent for inbound phone calls.",
  ),
  'channel_limit?': type('number.integer | null').describe(
    'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
  ),
  'codecs?': type('string[]').describe(
    'Defines the list of codecs that Telnyx will send for inbound calls to a specific number on your portal account, in priority order. This only works when the Connection the number is assigned to uses Media Handling mode: default. OPUS and H.264 codecs are available only when using TCP or TLS transport for SIP.',
  ),
  'default_routing_method?': type("'sequential' | 'round-robin' | null").describe(
    'Default routing method to be used when a number is associated with the connection. Must be one of the routing method types or null, other values are not allowed.',
  ),
  'dnis_number_format?': "'+e164' | 'e164' | 'national' | 'sip_username'",
  'generate_ringback_tone?': type('boolean').describe(
    'Generate ringback tone through 183 session progress message with early media.',
  ),
  'isup_headers_enabled?': type('boolean').describe(
    'When set, inbound phone calls will receive ISUP parameters via SIP headers. (Only when available and only when using TCP or TLS transport.)',
  ),
  'prack_enabled?': type('boolean').describe('Enable PRACK messages as defined in RFC3262.'),
  'privacy_zone_enabled?': type('boolean').describe(
    'By default, Telnyx does not send caller-id information when the caller has chosen to hide this information. When this option is enabled, Telnyx will send the SIP header Privacy:id plus the caller-id information so that the receiver side can choose when to hide it.',
  ),
  'sip_compact_headers_enabled?': type('boolean').describe('Defaults to true.'),
  'sip_region?': type("'US' | 'Europe' | 'Australia'").describe(
    'Selects which `sip_region` to receive inbound calls from. If null, the default region (US) will be used.',
  ),
  'sip_subdomain?': type('string | null').describe(
    'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
  ),
  'sip_subdomain_receive_settings?': type("'only_my_connections' | 'from_anyone'").describe(
    'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
  ),
  'timeout_1xx_secs?': type('number.integer >= 1 & number.integer <= 120').describe(
    'Time(sec) before aborting if connection is not made.',
  ),
  'timeout_2xx_secs?': type('number.integer').describe(
    'Time(sec) before aborting if call is unanswered (min: 1, max: 600).',
  ),
}).configure({ ref: 'InboundFqdn' })

export type InboundFqdn = typeof InboundFqdnSchema.infer

export const FqdnConnectionTransportProtocolSchema = type("'UDP' | 'TCP' | 'TLS'")
  .describe(
    'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
  )
  .configure({ ref: 'FqdnConnectionTransportProtocol' })

export type FqdnConnectionTransportProtocol = typeof FqdnConnectionTransportProtocolSchema.infer

export const CreateFqdnConnectionRequestSchema = type({
  'active?': type('boolean').describe('Defaults to true'),
  'anchorsite_override?': AnchorsiteOverrideSchema,
  connection_name: 'string',
  'default_on_hold_comfort_noise_enabled?': type('boolean').describe(
    'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
  ),
  'dtmf_type?': DtmfTypeSchema,
  'encode_contact_header_enabled?': type('boolean').describe(
    'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
  ),
  'encrypted_media?': EncryptedMediaSchema,
  'inbound?': InboundFqdnSchema,
  'onnet_t38_passthrough_enabled?': type('boolean').describe(
    "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
  ),
  'rtcp_settings?': ConnectionRtcpSettingsSchema,
  'transport_protocol?': FqdnConnectionTransportProtocolSchema,
  'webhook_api_version?': type("'1' | '2'").describe(
    'Determines which webhook format will be used, Telnyx API v1 or v2.',
  ),
  'webhook_event_failover_url?': type('string.url | null').describe(
    "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
  ),
  'webhook_event_url?': type('string.url').describe(
    "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
  ),
  'webhook_timeout_secs?': type('number.integer >= 0 & number.integer <= 30 | null').describe(
    'Specifies how many seconds to wait before timing out a webhook.',
  ),
}).configure({ ref: 'CreateFqdnConnectionRequest' })

export type CreateFqdnConnectionRequest = typeof CreateFqdnConnectionRequestSchema.infer

export const CreateFqdnRequestSchema = type({
  connection_id: type('string').describe(
    'ID of the FQDN connection to which this IP should be attached.',
  ),
  dns_record_type: type('string').describe(
    "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
  ),
  fqdn: type('string').describe('FQDN represented by this resource.'),
  'port?': type('number.integer | null').describe('Port to use when connecting to this FQDN.'),
}).configure({ ref: 'CreateFqdnRequest' })

export type CreateFqdnRequest = typeof CreateFqdnRequestSchema.infer

export const CreateInboundIpRequestSchema = type({
  'ani_number_format?': type("'+E.164' | 'E.164' | '+E.164-national' | 'E.164-national'").describe(
    "This setting allows you to set the format with which the caller's number (ANI) is sent for inbound phone calls.",
  ),
  'channel_limit?': type('number.integer').describe(
    'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
  ),
  'codecs?': type('string[]').describe(
    'Defines the list of codecs that Telnyx will send for inbound calls to a specific number on your portal account, in priority order. This only works when the Connection the number is assigned to uses Media Handling mode: default. OPUS and H.264 codecs are available only when using TCP or TLS transport for SIP.',
  ),
  'default_routing_method?': type("'sequential' | 'round-robin'").describe(
    'Default routing method to be used when a number is associated with the connection. Must be one of the routing method types or left blank, other values are not allowed.',
  ),
  'dnis_number_format?': "'+e164' | 'e164' | 'national' | 'sip_username'",
  'generate_ringback_tone?': type('boolean').describe(
    'Generate ringback tone through 183 session progress message with early media.',
  ),
  'isup_headers_enabled?': type('boolean').describe(
    'When set, inbound phone calls will receive ISUP parameters via SIP headers. (Only when available and only when using TCP or TLS transport.)',
  ),
  'prack_enabled?': type('boolean').describe('Enable PRACK messages as defined in RFC3262.'),
  'privacy_zone_enabled?': type('boolean').describe(
    'By default, Telnyx does not send caller-id information when the caller has chosen to hide this information. When this option is enabled, Telnyx will send the SIP header Privacy:id plus the caller-id information so that the receiver side can choose when to hide it.',
  ),
  'sip_compact_headers_enabled?': type('boolean').describe('Defaults to true.'),
  'sip_region?': type("'US' | 'Europe' | 'Australia'").describe(
    'Selects which `sip_region` to receive inbound calls from. If null, the default region (US) will be used.',
  ),
  'sip_subdomain?': type('string').describe(
    'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
  ),
  'sip_subdomain_receive_settings?': type("'only_my_connections' | 'from_anyone'").describe(
    'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
  ),
  'timeout_1xx_secs?': type('number.integer >= 1 & number.integer <= 120').describe(
    'Time(sec) before aborting if connection is not made.',
  ),
  'timeout_2xx_secs?': type('number.integer').describe(
    'Time(sec) before aborting if call is unanswered (min: 1, max: 600).',
  ),
}).configure({ ref: 'CreateInboundIpRequest' })

export type CreateInboundIpRequest = typeof CreateInboundIpRequestSchema.infer

export const OutboundIpSchema = type({
  'ani_override?': type('string').describe(
    'Set a phone number as the ani_override value to override caller id number on outbound calls.',
  ),
  'ani_override_type?': type("'always' | 'normal' | 'emergency'").describe(
    'Specifies when we apply your ani_override setting. Only applies when ani_override is not blank.',
  ),
  'call_parking_enabled?': type('boolean').describe(
    'Forces all SIP calls originated on this connection to be "parked" instead of "bridged" to the destination specified on the URI. Parked calls will return ringback to the caller and will await for a Call Control command to define which action will be taken next.',
  ),
  'channel_limit?': type('number.integer').describe(
    'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
  ),
  'generate_ringback_tone?': type('boolean').describe(
    'Generate ringback tone through 183 session progress message with early media.',
  ),
  'instant_ringback_enabled?': type('boolean').describe(
    'When set, ringback will not wait for indication before sending ringback tone to calling party.',
  ),
  'ip_authentication_method?': "'tech-prefixp-charge-info' | 'token'",
  'ip_authentication_token?': 'string',
  'localization?': type('string').describe(
    'A 2-character country code specifying the country whose national dialing rules should be used. For example, if set to `US` then any US number can be dialed without preprending +1 to the number. When left blank, Telnyx will try US and GB dialing rules, in that order, by default.',
  ),
  'outbound_voice_profile_id?': OutboundVoiceProfileIdSchema,
  't38_reinvite_source?': type(
    "'telnyx' | 'customer' | 'disabled' | 'passthru' | 'caller-passthru' | 'callee-passthru'",
  ).describe(
    'This setting only affects connections with Fax-type Outbound Voice Profiles. The setting dictates whether or not Telnyx sends a t.38 reinvite.<br/><br/> By default, Telnyx will send the re-invite. If set to `customer`, the caller is expected to send the t.38 reinvite.',
  ),
  'tech_prefix?': type('string').describe('Numerical chars only, exactly 4 characters.'),
}).configure({ ref: 'OutboundIp' })

export type OutboundIp = typeof OutboundIpSchema.infer

export const CreateIpConnectionRequestSchema = type({
  'active?': type('boolean').describe('Defaults to true'),
  'anchorsite_override?': AnchorsiteOverrideSchema,
  'connection_name?': 'string',
  'default_on_hold_comfort_noise_enabled?': type('boolean').describe(
    'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
  ),
  'dtmf_type?': DtmfTypeSchema,
  'encode_contact_header_enabled?': type('boolean').describe(
    'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
  ),
  'encrypted_media?': EncryptedMediaSchema,
  'inbound?': CreateInboundIpRequestSchema,
  'onnet_t38_passthrough_enabled?': type('boolean').describe(
    "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
  ),
  'outbound?': OutboundIpSchema,
  'rtcp_settings?': ConnectionRtcpSettingsSchema,
  'transport_protocol?': type("'UDP' | 'TCP' | 'TLS'").describe(
    'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
  ),
  'webhook_api_version?': type("'1' | '2'").describe(
    'Determines which webhook format will be used, Telnyx API v1 or v2.',
  ),
  'webhook_event_failover_url?': type('string.url | null').describe(
    "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
  ),
  'webhook_event_url?': type('string.url').describe(
    "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
  ),
  'webhook_timeout_secs?': type('number.integer >= 0 & number.integer <= 30 | null').describe(
    'Specifies how many seconds to wait before timing out a webhook.',
  ),
}).configure({ ref: 'CreateIpConnectionRequest' })

export type CreateIpConnectionRequest = typeof CreateIpConnectionRequestSchema.infer

export const CreateIpRequestSchema = type({
  'connection_id?': type('string').describe(
    'ID of the IP Connection to which this IP should be attached.',
  ),
  ip_address: type('string').describe('IP adddress represented by this resource.'),
  'port?': type('number.integer').describe('Port to use when connecting to this IP.'),
}).configure({ ref: 'CreateIpRequest' })

export type CreateIpRequest = typeof CreateIpRequestSchema.infer

export const ToNumberSchema = type('string')
  .describe('Receiving address (+E.164 formatted phone number or short code).')
  .configure({ ref: 'ToNumber' })

export type ToNumber = typeof ToNumberSchema.infer

export const CreateLongCodeMessageRequestSchema = type({
  'auto_detect?': type('boolean').describe(
    'Automatically detect if an SMS message is unusually long and exceeds a recommended limit of message parts.',
  ),
  from: type('string').describe('Phone number, in +E.164 format, used to send the message.'),
  'media_urls?': type('string.url[]').describe(
    'A list of media URLs. The total media size must be less than 1 MB.\n\n**Required for MMS**',
  ),
  'subject?': type('string').describe('Subject of multimedia message'),
  'text?': type('string').describe(
    'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
  ),
  to: ToNumberSchema,
  'type?': type("'SMS' | 'MMS'").describe(
    'The protocol for sending the message, either SMS or MMS.',
  ),
  'use_profile_webhooks?': type('boolean').describe(
    'If the profile this number is associated with has webhooks, use them for delivery notifications. If webhooks are also specified on the message itself, they will be attempted first, then those on the profile.',
  ),
  'webhook_failover_url?': type('string.url').describe(
    'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
  ),
  'webhook_url?': type('string.url').describe(
    'The URL where webhooks related to this message will be sent.',
  ),
}).configure({ ref: 'CreateLongCodeMessageRequest' })

export type CreateLongCodeMessageRequest = typeof CreateLongCodeMessageRequestSchema.infer

export const CreateManagedAccountRequestSchema = type({
  business_name: type('string').describe(
    "The name of the business for which the new managed account is being created, that will be used as the managed accounts's organization's name.",
  ),
  'email?': type('string').describe(
    'The email address for the managed account. If not provided, the email address will be generated based on the email address of the manager account.',
  ),
  'password?': type('string').describe(
    'Password for the managed account. If a password is not supplied, the account will not be able to be signed into directly. (A password reset may still be performed later to enable sign-in via password.)',
  ),
}).configure({ ref: 'CreateManagedAccountRequest' })

export type CreateManagedAccountRequest = typeof CreateManagedAccountRequestSchema.infer

export const CreateMessageRequestSchema = type({
  'auto_detect?': type('boolean').describe(
    'Automatically detect if an SMS message is unusually long and exceeds a recommended limit of message parts.',
  ),
  'from?': type('string').describe(
    'Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short code).\n\n**Required if sending with a phone number, short code, or alphanumeric sender ID.**\n',
  ),
  'media_urls?': type('string.url[]').describe(
    'A list of media URLs. The total media size must be less than 1 MB.\n\n**Required for MMS**',
  ),
  'messaging_profile_id?': type('string').describe(
    'Unique identifier for a messaging profile.\n\n**Required if sending via number pool or with an alphanumeric sender ID.**\n',
  ),
  'subject?': type('string').describe('Subject of multimedia message'),
  'text?': type('string').describe(
    'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
  ),
  to: ToNumberSchema,
  'type?': type("'SMS' | 'MMS'").describe(
    'The protocol for sending the message, either SMS or MMS.',
  ),
  'use_profile_webhooks?': type('boolean').describe(
    'If the profile this number is associated with has webhooks, use them for delivery notifications. If webhooks are also specified on the message itself, they will be attempted first, then those on the profile.',
  ),
  'webhook_failover_url?': type('string.url').describe(
    'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
  ),
  'webhook_url?': type('string.url').describe(
    'The URL where webhooks related to this message will be sent.',
  ),
}).configure({ ref: 'CreateMessageRequest' })

export type CreateMessageRequest = typeof CreateMessageRequestSchema.infer

export const CreateMessagingHostedNumberOrderRequestSchema = type({
  'messaging_profile_id?': type('string').describe(
    'Automatically associate the number with this messaging profile ID when the order is complete.',
  ),
  'phone_numbers?': type('string[]').describe('Phone numbers to be used for hosted messaging.'),
}).configure({ ref: 'CreateMessagingHostedNumberOrderRequest' })

export type CreateMessagingHostedNumberOrderRequest =
  typeof CreateMessagingHostedNumberOrderRequestSchema.infer

export const NumberPoolSettingsSchema = type(
  type({
    'geomatch?': type('boolean').describe(
      'If set to true, Number Pool will try to choose a sending number with the same area code as the destination\nnumber. If there are no such numbers available, a nunber with a different area code will be chosen. Currently\nonly NANP numbers are supported.\n',
    ),
    long_code_weight: type('number').describe(
      'Defines the probability weight for a Long Code number to be selected when sending a message.\nThe higher the weight the higher the probability. The sum of the weights for all number types\ndoes not necessarily need to add to 100.  Weight must be a non-negative number, and when equal\nto zero it will remove the number type from the pool.\n',
    ),
    skip_unhealthy: type('boolean').describe(
      'If set to true all unhealthy numbers will be automatically excluded from the pool.\nHealth metrics per number are calculated on a regular basis, taking into account the deliverability\nrate and the amount of messages marked as spam by upstream carriers.\nNumbers with a deliverability rate below 25% or spam ratio over 75% will be considered unhealthy.\n',
    ),
    'sticky_sender?': type('boolean').describe(
      'If set to true, Number Pool will try to choose the same sending number for all messages to a particular\nrecipient. If the sending number becomes unhealthy and `skip_unhealthy` is set to true, a new\nnumber will be chosen.\n',
    ),
    toll_free_weight: type('number').describe(
      'Defines the probability weight for a Toll Free number to be selected when sending a message.\nThe higher the weight the higher the probability. The sum of the weights for all number types\ndoes not necessarily need to add to 100. Weight must be a non-negative number, and when equal\nto zero it will remove the number type from the pool.\n',
    ),
  }),
)
  .or('null')
  .describe(
    'Number Pool allows you to send messages from a pool of numbers of different types, assigning\nweights to each type. The pool consists of all the long code and toll free numbers\nassigned to the messaging profile.\n\nTo disable this feature, set the object field to `null`.\n',
  )
  .configure({ ref: 'NumberPoolSettings' })

export type NumberPoolSettings = typeof NumberPoolSettingsSchema.infer

export const UrlShortenerSettingsSchema = type(
  type({
    domain: type('string').describe(
      'One of the domains provided by the Telnyx URL shortener service.\n',
    ),
    'prefix?': type('string').describe(
      'Optional prefix that can be used to identify your brand, and will appear in the Telnyx generated URLs after the domain name.\n',
    ),
    'replace_blacklist_only?': type('boolean').describe(
      'Use the link replacement tool only for links that are specifically blacklisted by Telnyx.\n',
    ),
    'send_webhooks?': type('boolean').describe(
      'Receive webhooks for when your replaced links are clicked. Webhooks are sent to the webhooks on the messaging profile.\n',
    ),
  }),
)
  .or('null')
  .describe(
    'The URL shortener feature allows automatic replacement of URLs that were generated using\na public URL shortener service. Some examples include bit.do, bit.ly, goo.gl, ht.ly,\nis.gd, ow.ly, rebrand.ly, t.co, tiny.cc, and tinyurl.com. Such URLs are replaced with\nwith links generated by Telnyx. The use of custom links can improve branding and message\ndeliverability.\n\nTo disable this feature, set the object field to `null`.\n',
  )
  .configure({ ref: 'UrlShortenerSettings' })

export type UrlShortenerSettings = typeof UrlShortenerSettingsSchema.infer

export const CreateMessagingProfileRequestSchema = type({
  'enabled?': type('boolean').describe(
    'Specifies whether the messaging profile is enabled or not.',
  ),
  name: type('string').describe('A user friendly name for the messaging profile.'),
  'number_pool_settings?': NumberPoolSettingsSchema,
  'url_shortener_settings?': UrlShortenerSettingsSchema,
  'webhook_api_version?': type("'1' | '2' | '2010-04-01'").describe(
    'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
  ),
  'webhook_failover_url?': type('string.url | null').describe(
    'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
  ),
  'webhook_url?': type('string.url | null').describe(
    'The URL where webhooks related to this messaging profile will be sent.',
  ),
}).configure({ ref: 'CreateMessagingProfileRequest' })

export type CreateMessagingProfileRequest = typeof CreateMessagingProfileRequestSchema.infer

export const CreateMultiPartDocServiceDocumentRequestSchema = type({
  'file?': type('File').describe('The file you are uploading.'),
}).configure({ ref: 'CreateMultiPartDocServiceDocumentRequest' })

export type CreateMultiPartDocServiceDocumentRequest =
  typeof CreateMultiPartDocServiceDocumentRequestSchema.infer

export const CreateNumberBlockOrderRequestSchema = type({
  'connection_id?': type('string').describe(
    'Identifies the connection associated with this phone number.',
  ),
  'created_at?': type('string').describe(
    'An ISO 8901 datetime string denoting when the number order was created.',
  ),
  'customer_reference?': type('string').describe(
    'A customer reference string for customer look ups.',
  ),
  'errors?': type('string').describe('Errors the reservation could happen upon'),
  'id?': 'string.uuid',
  'messaging_profile_id?': type('string').describe(
    'Identifies the messaging profile associated with the phone number.',
  ),
  'phone_numbers_count?': type('number.integer').describe(
    'The count of phone numbers in the number order.',
  ),
  range: type('number.integer').describe('The phone number range included in the block.'),
  'record_type?': 'string',
  'requirements_met?': type('boolean').describe(
    'True if all requirements are met for every phone number, false otherwise.',
  ),
  starting_number: type('string').describe('Starting phone number block'),
  'status?': type("'pending' | 'success' | 'failure'").describe('The status of the order.'),
  'updated_at?': type('string').describe(
    'An ISO 8901 datetime string for when the number order was updated.',
  ),
}).configure({ ref: 'CreateNumberBlockOrderRequest' })

export type CreateNumberBlockOrderRequest = typeof CreateNumberBlockOrderRequestSchema.infer

export const CreateNumberOrderDocumentRequestSchema = type({
  'created_at?': type('string').describe(
    'An ISO 8901 datetime string denoting when the number order document was uploaded.',
  ),
  'customer_reference?': type('string').describe(
    'A customer reference string for customer look ups.',
  ),
  'file_id?': type('string').describe(
    'The id of the file to associate as a number order document.',
  ),
  'id?': 'string.uuid',
  'record_type?': 'string',
  'requirement_type?': "'address_proof' | 'identification' | 'reg_form'",
  'requirements_id?': type('string').describe('Unique id for a requirement.'),
}).configure({ ref: 'CreateNumberOrderDocumentRequest' })

export type CreateNumberOrderDocumentRequest = typeof CreateNumberOrderDocumentRequestSchema.infer

export const SubNumberOrderRegulatoryRequirementSchema = type({
  'field_type?': "'textual' | 'datetime' | 'address' | 'document'",
  'record_type?': 'string',
  'requirement_id?': type('string.uuid').describe('Unique id for a requirement.'),
}).configure({ ref: 'SubNumberOrderRegulatoryRequirement' })

export type SubNumberOrderRegulatoryRequirement =
  typeof SubNumberOrderRegulatoryRequirementSchema.infer

export const PhoneNumberRegulatoryRequirementSchema = type(
  SubNumberOrderRegulatoryRequirementSchema,
)
  .and(
    type({
      'field_value?': type('string').describe(
        'The value of the requirement, this could be an id to a resource or a string value.',
      ),
    }),
  )
  .configure({ ref: 'PhoneNumberRegulatoryRequirement' })

export type PhoneNumberRegulatoryRequirement = typeof PhoneNumberRegulatoryRequirementSchema.infer

export const PhoneNumberSchema = type({
  'id?': 'string.uuid',
  'phone_number?': 'string',
  'record_type?': 'string',
  'regulatory_group_id?': 'string',
  'regulatory_requirements?': type(PhoneNumberRegulatoryRequirementSchema).array(),
  'requirements_met?': type('boolean').describe(
    'True if all requirements are met for a phone number, false otherwise.',
  ),
  'status?': type("'pending' | 'success' | 'failure'").describe(
    'The status of the phone number in the order.',
  ),
}).configure({ ref: 'PhoneNumber' })

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const CreateNumberOrderRequestSchema = type({
  'billing_group_id?': type('string').describe(
    'Identifies the billing group associated with the phone number.',
  ),
  'connection_id?': type('string').describe(
    'Identifies the connection associated with this phone number.',
  ),
  'created_at?': type('string').describe(
    'An ISO 8901 datetime string denoting when the number order was created.',
  ),
  'customer_reference?': type('string').describe(
    'A customer reference string for customer look ups.',
  ),
  'id?': 'string.uuid',
  'messaging_profile_id?': type('string').describe(
    'Identifies the messaging profile associated with the phone number.',
  ),
  'phone_numbers?': type(PhoneNumberSchema).array(),
  'phone_numbers_count?': type('number.integer').describe(
    'The count of phone numbers in the number order.',
  ),
  'record_type?': 'string',
  'requirements_met?': type('boolean').describe(
    'True if all requirements are met for every phone number, false otherwise.',
  ),
  'status?': type("'pending' | 'success' | 'failure'").describe('The status of the order.'),
  'updated_at?': type('string').describe(
    'An ISO 8901 datetime string for when the number order was updated.',
  ),
}).configure({ ref: 'CreateNumberOrderRequest' })

export type CreateNumberOrderRequest = typeof CreateNumberOrderRequestSchema.infer

export const CreateNumberPoolMessageRequestSchema = type({
  'auto_detect?': type('boolean').describe(
    'Automatically detect if an SMS message is unusually long and exceeds a recommended limit of message parts.',
  ),
  'media_urls?': type('string.url[]').describe(
    'A list of media URLs. The total media size must be less than 1 MB.\n\n**Required for MMS**',
  ),
  messaging_profile_id: type('string').describe('Unique identifier for a messaging profile.'),
  'subject?': type('string').describe('Subject of multimedia message'),
  'text?': type('string').describe(
    'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
  ),
  to: ToNumberSchema,
  'type?': type("'SMS' | 'MMS'").describe(
    'The protocol for sending the message, either SMS or MMS.',
  ),
  'use_profile_webhooks?': type('boolean').describe(
    'If the profile this number is associated with has webhooks, use them for delivery notifications. If webhooks are also specified on the message itself, they will be attempted first, then those on the profile.',
  ),
  'webhook_failover_url?': type('string.url').describe(
    'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
  ),
  'webhook_url?': type('string.url').describe(
    'The URL where webhooks related to this message will be sent.',
  ),
}).configure({ ref: 'CreateNumberPoolMessageRequest' })

export type CreateNumberPoolMessageRequest = typeof CreateNumberPoolMessageRequestSchema.infer

export const ReservedPhoneNumberSchema = type({
  'created_at?': type('string').describe(
    'An ISO 8901 datetime string denoting when the individual number reservation was created.',
  ),
  'expired_at?': type('string').describe(
    'An ISO 8901 datetime string for when the individual number reservation is going to expire',
  ),
  'id?': 'string.uuid',
  'phone_number?': 'string',
  'record_type?': 'string',
  'status?': type("'pending' | 'success' | 'failure'").describe(
    "The status of the phone number's reservation.",
  ),
  'updated_at?': type('string').describe(
    'An ISO 8901 datetime string for when the the individual number reservation was updated.',
  ),
}).configure({ ref: 'ReservedPhoneNumber' })

export type ReservedPhoneNumber = typeof ReservedPhoneNumberSchema.infer

export const CreateNumberReservationRequestSchema = type({
  'created_at?': type('string').describe(
    'An ISO 8901 datetime string denoting when the numbers reservation was created.',
  ),
  'customer_reference?': type('string').describe(
    'A customer reference string for customer look ups.',
  ),
  'id?': 'string.uuid',
  'phone_numbers?': type(ReservedPhoneNumberSchema).array(),
  'record_type?': 'string',
  'status?': type("'pending' | 'success' | 'failure'").describe(
    'The status of the entire reservation.',
  ),
  'updated_at?': type('string').describe(
    'An ISO 8901 datetime string for when the number reservation was updated.',
  ),
}).configure({ ref: 'CreateNumberReservationRequest' })

export type CreateNumberReservationRequest = typeof CreateNumberReservationRequestSchema.infer

export const OutboundCallRecordingSchema = type({
  'call_recording_caller_phone_numbers?': type('string[]').describe(
    "When call_recording_type is 'by_caller_phone_number', only outbound calls using one of these numbers will be recorded. Numbers must be specified in E164 format.",
  ),
  'call_recording_channels?': type("'single' | 'dual'").describe(
    "When using 'dual' channels, the final audio file will be a stereo recording with the first leg on channel A, and the rest on channel B.",
  ),
  'call_recording_format?': type("'wav' | 'mp3'").describe(
    'The audio file format for calls being recorded.',
  ),
  'call_recording_type?': type("'all' | 'none' | 'by_caller_phone_number'").describe(
    'Specifies which calls are recorded.',
  ),
}).configure({ ref: 'OutboundCallRecording' })

export type OutboundCallRecording = typeof OutboundCallRecordingSchema.infer

export const ServicePlanSchema = type("'us' | 'international' | 'global'")
  .describe(
    'Indicates the coverage of the termination regions. International and Global are the same but International may only be used for high volume/short duration Outbound Voice Profiles.',
  )
  .configure({ ref: 'ServicePlan' })

export type ServicePlan = typeof ServicePlanSchema.infer

export const TrafficTypeSchema = type("'conversational' | 'short_duration'")
  .describe('Specifies the type of traffic allowed in this profile.')
  .configure({ ref: 'TrafficType' })

export type TrafficType = typeof TrafficTypeSchema.infer

export const UsagePaymentMethodSchema = type("'tariff' | 'rate-deck'")
  .describe('Setting for how costs for outbound profile are calculated.')
  .configure({ ref: 'UsagePaymentMethod' })

export type UsagePaymentMethod = typeof UsagePaymentMethodSchema.infer

export const CreateOutboundVoiceProfileRequestSchema = type({
  'billing_group_id?': type('string.uuid | null').describe(
    'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
  ),
  'call_recording?': OutboundCallRecordingSchema,
  'concurrent_call_limit?': type('number.integer | null').describe(
    'Must be no more than your global concurrent call limit. Null means no limit.',
  ),
  'daily_spend_limit?': type('string').describe(
    'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
  ),
  'daily_spend_limit_enabled?': type('boolean').describe(
    'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
  ),
  'enabled?': type('boolean').describe(
    'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
  ),
  'max_destination_rate?': type('number').describe(
    'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .describe('A user-supplied name to help with organization.'),
  'service_plan?': ServicePlanSchema,
  'tags?': 'string[]',
  'traffic_type?': TrafficTypeSchema,
  'usage_payment_method?': UsagePaymentMethodSchema,
  'whitelisted_destinations?': type('string[]').describe(
    'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
  ),
}).configure({ ref: 'CreateOutboundVoiceProfileRequest' })

export type CreateOutboundVoiceProfileRequest = typeof CreateOutboundVoiceProfileRequestSchema.infer

export const CreatePortingOrderSchema = type({
  phone_numbers: type('string[]').describe('The list of +E.164 formatted phone numbers'),
}).configure({ ref: 'CreatePortingOrder' })

export type CreatePortingOrder = typeof CreatePortingOrderSchema.infer

export const CreatePortingOrderCommentSchema = type({ 'body?': 'string' }).configure({
  ref: 'CreatePortingOrderComment',
})

export type CreatePortingOrderComment = typeof CreatePortingOrderCommentSchema.infer

export const CreateRoomClientTokenRequestSchema = type({
  'refresh_token_ttl_secs?': type('number.integer >= 60 & number.integer <= 86400').describe(
    "The time to live in seconds of the Refresh Token, after that time the Refresh Token is invalid and can't be used to refresh Client Token.",
  ),
  'token_ttl_secs?': type('number.integer >= 10 & number.integer <= 3600').describe(
    "The time to live in seconds of the Client Token, after that time the Client Token is invalid and can't be used to join a Room.",
  ),
}).configure({ ref: 'CreateRoomClientTokenRequest' })

export type CreateRoomClientTokenRequest = typeof CreateRoomClientTokenRequestSchema.infer

export const CreateRoomRequestSchema = type({
  'max_participants?': type('number.integer >= 2 & number.integer <= 50').describe(
    'The maximum amount of participants allowed in a room. If new participants try to join after that limit is reached, their request will be rejected.',
  ),
  'unique_name?': type('string').describe(
    'The unique (within the Telnyx account scope) name of the room.',
  ),
}).configure({ ref: 'CreateRoomRequest' })

export type CreateRoomRequest = typeof CreateRoomRequestSchema.infer

export const CreateShortCodeMessageRequestSchema = type({
  'auto_detect?': type('boolean').describe(
    'Automatically detect if an SMS message is unusually long and exceeds a recommended limit of message parts.',
  ),
  from: type('string').describe('Phone number, in +E.164 format, used to send the message.'),
  'media_urls?': type('string.url[]').describe(
    'A list of media URLs. The total media size must be less than 1 MB.\n\n**Required for MMS**',
  ),
  'subject?': type('string').describe('Subject of multimedia message'),
  'text?': type('string').describe(
    'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
  ),
  to: ToNumberSchema,
  'type?': type("'SMS' | 'MMS'").describe(
    'The protocol for sending the message, either SMS or MMS.',
  ),
  'use_profile_webhooks?': type('boolean').describe(
    'If the profile this number is associated with has webhooks, use them for delivery notifications. If webhooks are also specified on the message itself, they will be attempted first, then those on the profile.',
  ),
  'webhook_failover_url?': type('string.url').describe(
    'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
  ),
  'webhook_url?': type('string.url').describe(
    'The URL where webhooks related to this message will be sent.',
  ),
}).configure({ ref: 'CreateShortCodeMessageRequest' })

export type CreateShortCodeMessageRequest = typeof CreateShortCodeMessageRequestSchema.infer

export const FirstCommandTimeoutSchema = type('boolean')
  .describe(
    'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
  )
  .configure({ ref: 'FirstCommandTimeout' })

export type FirstCommandTimeout = typeof FirstCommandTimeoutSchema.infer

export const FirstCommandTimeoutSecsSchema = type('number.integer')
  .describe('Specifies how many seconds to wait before timing out a dial command.')
  .configure({ ref: 'FirstCommandTimeoutSecs' })

export type FirstCommandTimeoutSecs = typeof FirstCommandTimeoutSecsSchema.infer

export const CreateTexmlApplicationRequestSchema = type({
  'active?': ConnectionActiveSchema,
  'anchorsite_override?': AnchorsiteOverrideSchema,
  'dtmf_type?': DtmfTypeSchema,
  'first_command_timeout?': FirstCommandTimeoutSchema,
  'first_command_timeout_secs?': FirstCommandTimeoutSecsSchema,
  friendly_name: ApplicationNameSchema,
  'inbound?': type({
    'channel_limit?': type('number.integer').describe(
      'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
    ),
    'sip_subdomain?': type('string').describe(
      'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
    ),
    'sip_subdomain_receive_settings?': type("'only_my_connections' | 'from_anyone'").describe(
      'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
    ),
  }),
  'outbound?': type({
    'channel_limit?': type('number.integer').describe(
      'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
    ),
    'outbound_voice_profile_id?': OutboundVoiceProfileIdSchema,
  }),
  'status_callback?': type('string.url').describe(
    'URL for Telnyx to send requests to containing information about call progress events.',
  ),
  'status_callback_method?': type("'get' | 'post'").describe(
    'HTTP request method Telnyx should use when requesting the status_callback URL.',
  ),
  'voice_fallback_url?': type('string.url').describe(
    'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
  ),
  'voice_method?': type("'get' | 'post'").describe(
    "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
  ),
  voice_url: type('string.url').describe(
    'URL to which Telnyx will deliver your XML Translator webhooks.',
  ),
}).configure({ ref: 'CreateTexmlApplicationRequest' })

export type CreateTexmlApplicationRequest = typeof CreateTexmlApplicationRequestSchema.infer

export const CreateVerificationRequestCallSchema = type({
  'call_timeout_secs?': type('number.integer').describe(
    "Must be less than the profile's default_verification_timeout_secs or timeout_secs, whichever is lesser.",
  ),
  phone_number: type('string').describe('+E164 formatted phone number.'),
  'timeout_secs?': type('number.integer').describe(
    'The number of seconds the verification code is valid for.',
  ),
  verify_profile_id: type('string.uuid').describe(
    'The identifier of the associated Verify profile.',
  ),
})
  .describe('The request body when creating a verification.')
  .configure({ ref: 'CreateVerificationRequestCall' })

export type CreateVerificationRequestCall = typeof CreateVerificationRequestCallSchema.infer

export const CreateVerificationRequestFlashcallSchema = type({
  phone_number: type('string').describe('+E164 formatted phone number.'),
  'timeout_secs?': type('number.integer').describe(
    'The number of seconds the verification code is valid for.',
  ),
  verify_profile_id: type('string.uuid').describe(
    'The identifier of the associated Verify profile.',
  ),
})
  .describe('The request body when creating a verification.')
  .configure({ ref: 'CreateVerificationRequestFlashcall' })

export type CreateVerificationRequestFlashcall =
  typeof CreateVerificationRequestFlashcallSchema.infer

export const CurrenciesSchema = type("'USD' | 'EUR' | 'GBP' | 'AUD' | 'CAD'")
  .describe('The supported currencies.')
  .configure({ ref: 'Currencies' })

export type Currencies = typeof CurrenciesSchema.infer

export const CreateVerificationRequestPSD2Schema = type({
  amount: 'string',
  currency: CurrenciesSchema,
  payee: 'string',
  phone_number: type('string').describe('+E164 formatted phone number.'),
  'timeout_secs?': type('number.integer').describe(
    'The number of seconds the verification code is valid for.',
  ),
  verify_profile_id: type('string.uuid').describe(
    'The identifier of the associated Verify profile.',
  ),
})
  .describe('The request body when creating a verification.')
  .configure({ ref: 'CreateVerificationRequestPSD2' })

export type CreateVerificationRequestPSD2 = typeof CreateVerificationRequestPSD2Schema.infer

export const CreateVerificationRequestSMSSchema = type({
  phone_number: type('string').describe('+E164 formatted phone number.'),
  'timeout_secs?': type('number.integer').describe(
    'The number of seconds the verification code is valid for.',
  ),
  verify_profile_id: type('string.uuid').describe(
    'The identifier of the associated Verify profile.',
  ),
})
  .describe('The request body when creating a verification.')
  .configure({ ref: 'CreateVerificationRequestSMS' })

export type CreateVerificationRequestSMS = typeof CreateVerificationRequestSMSSchema.infer

export const CreateVerificationRequestWhatsappSchema = type({
  phone_number: type('string').describe('+E164 formatted phone number.'),
  'timeout_secs?': type('number.integer').describe(
    'The number of seconds the verification code is valid for.',
  ),
  verify_profile_id: type('string.uuid').describe(
    'The identifier of the associated Verify profile.',
  ),
})
  .describe('The request body when creating a verification.')
  .configure({ ref: 'CreateVerificationRequestWhatsapp' })

export type CreateVerificationRequestWhatsapp = typeof CreateVerificationRequestWhatsappSchema.infer

export const VerificationRecordTypeSchema = type("'verification'")
  .describe('The possible verification record types.')
  .configure({ ref: 'VerificationRecordType' })

export type VerificationRecordType = typeof VerificationRecordTypeSchema.infer

export const VerificationStatusSchema = type(
  "'pending' | 'sms_delivery_failed' | 'accepted' | 'expired' | 'not_enough_credit' | 'network_error' | 'number_unreachable' | 'internal_error' | 'invalid_destination' | 'timed_out'",
)
  .describe('The possible statuses of the verification request.')
  .configure({ ref: 'VerificationStatus' })

export type VerificationStatus = typeof VerificationStatusSchema.infer

export const VerificationTypeSchema = type(
  "'sms_verification' | 'psd2_verification' | 'whatsapp_verification' | 'call_verification' | 'flashcall_verification'",
)
  .describe('The possible types of verification.')
  .configure({ ref: 'VerificationType' })

export type VerificationType = typeof VerificationTypeSchema.infer

export const VerificationSchema = type({
  'call_timeout_secs?': type('number.integer').describe(
    'This is the number of seconds before the call ends, if the verification makes a call. Note: this will override the `default_call_timeout_secs` on the Verify profile.',
  ),
  'created_at?': 'string',
  'id?': 'string.uuid',
  'phone_number?': type('string').describe('+E164 formatted phone number.'),
  'record_type?': VerificationRecordTypeSchema,
  'status?': VerificationStatusSchema,
  'timeout_secs?': type('number.integer').describe(
    'This is the number of seconds before the code of the request is expired. Once this request has expired, the code will no longer verify the user. Note: this will override the `default_verification_timeout_secs` on the Verify profile.',
  ),
  'updated_at?': 'string',
  'verification_type?': VerificationTypeSchema,
  'verify_profile_id?': type('string.uuid').describe(
    'The identifier of the associated Verify profile.',
  ),
}).configure({ ref: 'Verification' })

export type Verification = typeof VerificationSchema.infer

export const CreateVerificationResponseSchema = type({ data: VerificationSchema }).configure({
  ref: 'CreateVerificationResponse',
})

export type CreateVerificationResponse = typeof CreateVerificationResponseSchema.infer

export const CreateVerifyProfileCallRequestSchema = type({
  'default_call_timeout_secs?': type('number.integer').describe(
    'Must be less than default_verification_timeout_secs',
  ),
  'default_verification_timeout_secs?': type('number.integer').describe(
    'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
  ),
  'speech_template?': type('string').describe(
    'Optionally sets a speech text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
  ),
  name: 'unknown',
}).configure({ ref: 'CreateVerifyProfileCallRequest' })

export type CreateVerifyProfileCallRequest = typeof CreateVerifyProfileCallRequestSchema.infer

export const CreateVerifyProfileFlashcallRequestSchema = type({
  'default_verification_timeout_secs?': type('number.integer').describe(
    'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
  ),
  name: 'unknown',
}).configure({ ref: 'CreateVerifyProfileFlashcallRequest' })

export type CreateVerifyProfileFlashcallRequest =
  typeof CreateVerifyProfileFlashcallRequestSchema.infer

export const CreateVerifyProfilePSD2RequestSchema = type({
  'default_verification_timeout_secs?': type('number.integer').describe(
    'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
  ),
}).configure({ ref: 'CreateVerifyProfilePSD2Request' })

export type CreateVerifyProfilePSD2Request = typeof CreateVerifyProfilePSD2RequestSchema.infer

export const CreateVerifyProfileSMSRequestSchema = type({
  'default_verification_timeout_secs?': type('number.integer').describe(
    'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
  ),
  'messaging_enabled?': type('boolean').describe(
    'Enables SMS text messaging for the Verify profile.',
  ),
  'messaging_template?': type('string').describe(
    'Optionally sets a messaging text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
  ),
  'rcs_enabled?': type('boolean').describe('Enables RCS messaging for the Verify profile.'),
  'vsms_enabled?': type('boolean').describe('Enables VSMS for the Verify profile.'),
}).configure({ ref: 'CreateVerifyProfileSMSRequest' })

export type CreateVerifyProfileSMSRequest = typeof CreateVerifyProfileSMSRequestSchema.infer

export const CreateVerifyProfileWhatsappRequestSchema = type({
  'app_name?': type('string').describe(
    'The name that identifies the application requesting 2fa in the verification message.',
  ),
  'default_verification_timeout_secs?': type('number.integer').describe(
    'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
  ),
}).configure({ ref: 'CreateVerifyProfileWhatsappRequest' })

export type CreateVerifyProfileWhatsappRequest =
  typeof CreateVerifyProfileWhatsappRequestSchema.infer

export const DocumentSchema = type({
  'caption?': type('string').describe('Describes the specified media.'),
  'filename?': type('string').describe('Describes the filename for the specific document.'),
  'id?': type('string').describe(
    'The media object ID returned when the media is successfully uploaded to the media endpoint.',
  ),
  'link?': type('string').describe(
    'The protocol and URL of the media to be sent. Use only with HTTP/HTTPS URLs. Either id or link must be provided, not both.',
  ),
})
  .describe('The media object containing a document reference')
  .configure({ ref: 'Document' })

export type Document = typeof DocumentSchema.infer

export const LanguageSchema = type({
  code: type('string').describe(
    'The code of the language or locale to use — Accepts both language and language_locale formats (e.g., en and en_US).',
  ),
  policy: type("'fallback' | 'deterministic'").describe(
    'The language policy the message should follow',
  ),
}).configure({ ref: 'Language' })

export type Language = typeof LanguageSchema.infer

export const CurrencySchema = type({
  amount_1000: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  currency_code: 'string',
  'fallback_value?': 'string',
})
  .describe('')
  .configure({ ref: 'Currency' })

export type Currency = typeof CurrencySchema.infer

export const DateTimeComponentSchema = type({
  'day_of_month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The day of month',
  ),
  'day_of_week?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
    'Both strings and numbers are accepted. If different from the value derived from the date (if specified), use the derived value.',
  ),
  'hour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The hour',
  ),
  'minute?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minute',
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The month',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The year',
  ),
})
  .describe('Date/time by component')
  .configure({ ref: 'DateTimeComponent' })

export type DateTimeComponent = typeof DateTimeComponentSchema.infer

export const DateTimeUnixEpochSchema = type({
  'timestamp?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Epoch timestamp in seconds',
  ),
})
  .describe('Date/time by Unix epoch')
  .configure({ ref: 'DateTimeUnixEpoch' })

export type DateTimeUnixEpoch = typeof DateTimeUnixEpochSchema.infer

export const DateTimeObjectSchema = type({
  'component?': DateTimeComponentSchema,
  'unix_epoch?': DateTimeUnixEpochSchema,
})
  .describe(
    'The Whatsapp Business API Client will attempt to format the date/time based on a specified localization.',
  )
  .configure({ ref: 'DateTimeObject' })

export type DateTimeObject = typeof DateTimeObjectSchema.infer

export const LocalizableParamSchema = type({
  'currency?': CurrencySchema,
  'date_time?': DateTimeObjectSchema,
  default: type('string').describe('Default text if localization fails'),
}).configure({ ref: 'LocalizableParam' })

export type LocalizableParam = typeof LocalizableParamSchema.infer

export const HsmSchema = type({
  element_name: type('string').describe(
    'The element name that indicates which template to use within the namespace',
  ),
  language: LanguageSchema,
  localizable_params: type(LocalizableParamSchema)
    .array()
    .describe('This field is an array of values to apply to variables in the template'),
  namespace: type('string').describe('The namespace that will be used'),
})
  .describe(
    'The containing element for the message content — Indicates that the message is highly structured. Parameters contained within provide the structure.',
  )
  .configure({ ref: 'Hsm' })

export type Hsm = typeof HsmSchema.infer

export const ImageSchema = type({
  'caption?': type('string').describe('Describes the specified media.'),
  'id?': type('string').describe(
    'The media object ID returned when the media is successfully uploaded to the media endpoint.',
  ),
  'link?': type('string').describe(
    'The protocol and URL of the media to be sent. Use only with HTTP/HTTPS URLs. Either id or link must be provided, not both.',
  ),
})
  .describe('The media object containing an image')
  .configure({ ref: 'Image' })

export type Image = typeof ImageSchema.infer

export const LocationSchema = type({
  address: type('string').describe('Address of the location. Only displayed if name is present.'),
  latitude: type('string').describe('Latitude of the location'),
  longitude: type('string').describe('Longitude of the location'),
  name: type('string').describe('Name of the location'),
}).configure({ ref: 'Location' })

export type Location = typeof LocationSchema.infer

export const VideoSchema = type({
  'caption?': type('string').describe('Describes the specified media.'),
  'id?': type('string').describe(
    'The media object ID returned when the media is successfully uploaded to the media endpoint.',
  ),
  'link?': type('string').describe(
    'The protocol and URL of the media to be sent. Use only with HTTP/HTTPS URLs. Either id or link must be provided, not both.',
  ),
})
  .describe('The media object containing a video')
  .configure({ ref: 'Video' })

export type Video = typeof VideoSchema.infer

export const TemplateParametersSchema = type(
  type({
    'currency?': CurrencySchema,
    'date_time?': DateTimeObjectSchema,
    'document?': DocumentSchema,
    'image?': ImageSchema,
    'text?': 'string',
    type: type("'text' | 'currency' | 'date_time' | 'image' | 'document' | 'video'").describe(
      'Describes the parameter type.',
    ),
    'video?': VideoSchema,
  }).describe('Array containing the content of the message.'),
)
  .array()
  .configure({ ref: 'TemplateParameters' })

export type TemplateParameters = typeof TemplateParametersSchema.infer

export const TemplateComponentsSchema = type(
  type({
    'parameters?': TemplateParametersSchema,
    type: type("'header' | 'body' | 'footer'").describe('Describes the component type.'),
  }).describe(''),
)
  .array()
  .configure({ ref: 'TemplateComponents' })

export type TemplateComponents = typeof TemplateComponentsSchema.infer

export const TemplateSchema = type({
  'components?': TemplateComponentsSchema,
  language: LanguageSchema,
  name: type('string').describe('Name of the template.'),
  namespace: type('string').describe(
    'Namespace of the template. This must be the namespace associated with the WhatsApp business account that owns the phone number associated with the current WhatsApp Business API client or the message fails to send.',
  ),
}).configure({ ref: 'Template' })

export type Template = typeof TemplateSchema.infer

export const TextSchema = type({ body: 'string' }).configure({ ref: 'Text' })

export type Text = typeof TextSchema.infer

export const MessageTypeSchema = type(
  "'audio' | 'contacts' | 'document' | 'hsm' | 'image' | 'location' | 'template' | 'text' | 'video' | 'voice' | 'unknown'",
)
  .describe('type of the message')
  .configure({ ref: 'MessageType' })

export type MessageType = typeof MessageTypeSchema.infer

export const CreateWhatsAppMessageRequestSchema = type({
  'audio?': AudioSchema,
  'contacts?': type(ContactSchema).array().describe(''),
  'document?': DocumentSchema,
  'hsm?': HsmSchema,
  'image?': ImageSchema,
  'location?': LocationSchema,
  'preview_url?': type('boolean').describe(
    'Specifying preview_url in the request is optional when not including a URL in your message.\nTo include a URL preview, set preview_url to true in the message body and make sure the URL begins with http:// or https://.',
  ),
  'template?': TemplateSchema,
  'text?': TextSchema,
  to: type('string').describe('The WhatsApp ID (phone number) returned from contacts endpoint.'),
  'type?': MessageTypeSchema,
  'video?': VideoSchema,
  whatsapp_user_id: type('string').describe("The sender's WhatsApp ID."),
}).configure({ ref: 'CreateWhatsAppMessageRequest' })

export type CreateWhatsAppMessageRequest = typeof CreateWhatsAppMessageRequestSchema.infer

export const CreatedAtSchema = type('string')
  .describe('ISO 8601 formatted date indicating when the resource was created.')
  .configure({ ref: 'CreatedAt' })

export type CreatedAt = typeof CreatedAtSchema.infer

export const CredentialConnectionSchema = type({
  'active?': type('boolean').describe('Defaults to true'),
  'anchorsite_override?': AnchorsiteOverrideSchema,
  'connection_name?': 'string',
  'created_at?': type('string').describe(
    'ISO-8601 formatted date indicating when the resource was created.',
  ),
  'default_on_hold_comfort_noise_enabled?': type('boolean').describe(
    'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
  ),
  'dtmf_type?': DtmfTypeSchema,
  'encode_contact_header_enabled?': type('boolean').describe(
    'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
  ),
  'encrypted_media?': EncryptedMediaSchema,
  'id?': type('string').describe('Identifies the type of resource.'),
  'inbound?': CredentialInboundSchema,
  'onnet_t38_passthrough_enabled?': type('boolean').describe(
    "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
  ),
  'outbound?': CredentialOutboundSchema,
  'password?': type('string').describe(
    'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
  ),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'rtcp_settings?': ConnectionRtcpSettingsSchema,
  'sip_uri_calling_preference?': type("'disabled' | 'unrestricted' | 'internal'").describe(
    'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
  ),
  'updated_at?': type('string').describe(
    'ISO-8601 formatted date indicating when the resource was updated.',
  ),
  'user_name?': type('string').describe(
    'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
  ),
  'webhook_api_version?': type("'1' | '2'").describe(
    'Determines which webhook format will be used, Telnyx API v1 or v2.',
  ),
  'webhook_event_failover_url?': type('string.url | null').describe(
    "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
  ),
  'webhook_event_url?': type('string.url').describe(
    "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
  ),
  'webhook_timeout_secs?': type('number.integer >= 0 & number.integer <= 30 | null').describe(
    'Specifies how many seconds to wait before timing out a webhook.',
  ),
}).configure({ ref: 'CredentialConnection' })

export type CredentialConnection = typeof CredentialConnectionSchema.infer

export const CsvDownloadSchema = type({
  'id?': type('string').describe('Identifies the resource.'),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'status?': type("'pending' | 'complete' | 'failed' | 'expired'").describe(
    'Indicates the completion level of the CSV report. Only complete CSV download requests will be able to be retrieved.',
  ),
  'url?': type('string').describe('The URL at which the CSV file can be retrieved.'),
}).configure({ ref: 'CsvDownload' })

export type CsvDownload = typeof CsvDownloadSchema.infer

export const MessageDetailRecordSchema = type({
  'carrier?': type('string').describe(
    'Country-specific carrier used to send or receive the message',
  ),
  'carrier_fee?': type('string').describe(
    'Fee charged by certain carriers in order to deliver certain message types. Telnyx passes this fee on to the customer according to our pricing table',
  ),
  'cld?': type('string').describe(
    'The recipient of the message (to parameter in the Messaging API)',
  ),
  'cli?': type('string').describe(
    'The sender of the message (from parameter in the Messaging API). For Alphanumeric ID messages, this is the sender ID value',
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Message completion time'),
  'cost?': type('string').describe('Amount, in the user currency, for the Telnyx billing cost'),
  'country_code?': type('string').describe(
    'Two-letter representation of the country of the cld property using the ISO 3166-1 alpha-2 format',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Message creation time'),
  'currency?': type('string').describe(
    'Telnyx account currency used to describe monetary values, including billing cost',
  ),
  'delivery_status?': type('string').describe('Final webhook delivery status'),
  'delivery_status_failover_url?': type('string').describe(
    'Failover customer-provided URL which Telnyx posts delivery status webhooks to',
  ),
  'delivery_status_webhook_url?': type('string').describe(
    'Primary customer-provided URL which Telnyx posts delivery status webhooks to',
  ),
  'direction?': type("'inbound' | 'outbound'").describe(
    "Logical direction of the message from the Telnyx customer's perspective. It's inbound when the Telnyx customer receives the message, or outbound otherwise",
  ),
  'errors?': type('string[]').describe('Telnyx API error codes returned by the Telnyx gateway'),
  'fteu?': type('boolean').describe(
    'Indicates whether this is a Free-To-End-User (FTEU) short code message',
  ),
  'mcc?': type('string').describe(
    'Mobile country code. Only available for certain products, such as Global Outbound-Only from Alphanumeric Sender ID',
  ),
  'message_type?': type("'SMS' | 'MMS' | 'RCS'").describe(
    'Describes the Messaging service used to send the message. Available services are: Short Message Service (SMS), Multimedia Messaging Service (MMS), and Rich Communication Services (RCS)',
  ),
  'mnc?': type('string').describe(
    'Mobile network code. Only available for certain products, such as Global Outbound-Only from Alphanumeric Sender ID',
  ),
  'on_net?': type('boolean').describe(
    'Indicates whether both sender and recipient numbers are Telnyx-managed',
  ),
  'parts?': type('number.integer').describe(
    'Number of message parts. The message is broken down in multiple parts when its length surpasses the limit of 160 characters',
  ),
  'profile_id?': type('string').describe(
    'Unique identifier of the Messaging Profile used to send or receive the message',
  ),
  'profile_name?': type('string').describe(
    'Name of the Messaging Profile used to send or receive the message',
  ),
  'rate?': type('string').describe(
    'Currency amount per billing unit used to calculate the Telnyx billing cost',
  ),
  record_type: type('string').describe('Identifies the record schema'),
  'sent_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the message was sent'),
  'source_country_code?': type('string').describe(
    'Two-letter representation of the country of the cli property using the ISO 3166-1 alpha-2 format',
  ),
  'status?': type(
    "'gw_timeout' | 'delivered' | 'dlr_unconfirmed' | 'dlr_timeout' | 'received' | 'gw_reject' | 'failed'",
  ).describe('Final status of the message after the delivery attempt'),
  'tags?': type('string').describe(
    'Comma-separated tags assigned to the Telnyx number associated with the message',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Message updated time'),
  'user_id?': type('string').describe('Identifier of the Telnyx account who owns the message'),
  'uuid?': type('string').describe('Unique identifier of the message'),
}).configure({ ref: 'MessageDetailRecord' })

export type MessageDetailRecord = typeof MessageDetailRecordSchema.infer

export const DetailRecordSchema = type(
  type(type(MessageDetailRecordSchema).and({ record_type: "'MessageDetailRecord'" })).or(
    type(ConferenceDetailRecordSchema).and({ record_type: "'ConferenceDetailRecord'" }),
  ),
)
  .or(
    type(ConferenceParticipantDetailRecordSchema).and({
      record_type: "'ConferenceParticipantDetailRecord'",
    }),
  )
  .describe(
    'An object following one of the schemas published in https://developers.telnyx.com/docs/api/v2/detail-records',
  )
  .configure({ ref: 'DetailRecord' })

export type DetailRecord = typeof DetailRecordSchema.infer

export const PaginationMetaSchema = type({
  'page_number?': 'number.integer',
  'page_size?': 'number.integer',
  'total_pages?': 'number.integer',
  'total_results?': 'number.integer',
}).configure({ ref: 'PaginationMeta' })

export type PaginationMeta = typeof PaginationMetaSchema.infer

export const DetailRecordsSearchResponseSchema = type({
  'data?': type(DetailRecordSchema).array(),
  'meta?': PaginationMetaSchema,
}).configure({ ref: 'DetailRecordsSearchResponse' })

export type DetailRecordsSearchResponse = typeof DetailRecordsSearchResponseSchema.infer

export const DirectionSchema = type("'INBOUND' | 'OUTBOUND'").configure({ ref: 'Direction' })

export type Direction = typeof DirectionSchema.infer

export const DocReqsRequirementTypeSchema = type({
  'acceptance_criteria?': type({
    'locality_limit?': type('string').describe('Specifies geography-based acceptance criteria'),
    'time_limit?': type('string').describe('Specifies time-based acceptance criteria'),
  }).describe('Specifies objective criteria for acceptance'),
  'created_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was created.',
  ),
  'description?': type('string').describe('Describes the requirement type'),
  'example?': type('string').describe('Provides one or more examples of acceptable documents'),
  'id?': type('string.uuid').describe('Identifies the associated document'),
  'name?': type('string').describe('A short descriptive name for this requirement_type'),
  'record_type?': type('string').describe('Identifies the type of the resource'),
  'type?': type("'document' | 'address' | 'textual'").describe(
    'Defines the type of this requirement type',
  ),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was last updated.',
  ),
}).configure({ ref: 'DocReqsRequirementType' })

export type DocReqsRequirementType = typeof DocReqsRequirementTypeSchema.infer

export const DocReqsRequirementSchema = type({
  'action?': type("'both' | 'ordering' | 'porting'").describe(
    'Indicates whether this requirement applies to ordering, porting, or both',
  ),
  'country_code?': type('string').describe(
    'The 2-character (ISO 3166-1 alpha-2) country code where this requirement applies',
  ),
  'created_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was created.',
  ),
  'id?': type('string.uuid').describe('Identifies the associated document'),
  'locality?': type('string').describe('The locality where this requirement applies'),
  'phone_number_type?': type("'local' | 'national' | 'toll_free'").describe(
    'Indicates the phone_number_type this requirement applies to. Leave blank if this requirement applies to all number_types.',
  ),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'requirements_types?': type(DocReqsRequirementTypeSchema)
    .array()
    .describe('Lists the requirement types necessary to fulfill this requirement'),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was last updated.',
  ),
}).configure({ ref: 'DocReqsRequirement' })

export type DocReqsRequirement = typeof DocReqsRequirementSchema.infer

export const DocReqsRequirementListSchema = type(DocReqsRequirementSchema)
  .array()
  .configure({ ref: 'DocReqsRequirementList' })

export type DocReqsRequirementList = typeof DocReqsRequirementListSchema.infer

export const DocReqsRequirementTypeListSchema = type(DocReqsRequirementTypeSchema)
  .array()
  .configure({ ref: 'DocReqsRequirementTypeList' })

export type DocReqsRequirementTypeList = typeof DocReqsRequirementTypeListSchema.infer

export const DocServiceRecordSchema = type({
  'created_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was created.',
  ),
  'id?': type('string.uuid').describe('Identifies the resource.'),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was updated.',
  ),
}).configure({ ref: 'DocServiceRecord' })

export type DocServiceRecord = typeof DocServiceRecordSchema.infer

export const DocServiceDocumentSchema = type(DocServiceRecordSchema)
  .and(
    type({
      'content_type?': type('string').describe("The document's content_type."),
      'filename?': type('string').describe('The filename of the document.'),
      'record_type?': type('string').describe('Identifies the type of the resource.'),
      'sha256?': type('string').describe(
        "The document's SHA256 hash provided for optional verification purposes.",
      ),
      'size?': type({
        'amount?': type('number.integer').describe('The number of bytes'),
        'unit?': type('string').describe('Identifies the unit'),
      }).describe("Indicates the document's filesize"),
      'status?': type("'pending' | 'verified' | 'denied'").describe(
        'Indicates the current document reviewing status',
      ),
    }),
  )
  .configure({ ref: 'DocServiceDocument' })

export type DocServiceDocument = typeof DocServiceDocumentSchema.infer

export const DocServiceDocumentLinkSchema = type(DocServiceRecordSchema)
  .and(
    type({
      'document_id?': type('string.uuid').describe('Identifies the associated document.'),
      'linked_record_type?': type('string').describe("The linked resource's record type."),
      'linked_resource_id?': type('string').describe('Identifies the linked resource.'),
      'record_type?': type('string').describe('Identifies the type of the resource.'),
    }),
  )
  .configure({ ref: 'DocServiceDocumentLink' })

export type DocServiceDocumentLink = typeof DocServiceDocumentLinkSchema.infer

export const DownlinkDataSchema = type({
  'amount?': type('number').describe('Downlink data'),
  'unit?': type("'B' | 'KB' | 'MB'").describe('Transmission unit'),
}).configure({ ref: 'DownlinkData' })

export type DownlinkData = typeof DownlinkDataSchema.infer

export const EmergencySettingsSchema = type({
  'emergency_address_id?': type('string').describe(
    'Identifies the address to be used with emergency services.',
  ),
  'emergency_enabled?': type('boolean').describe(
    'Allows you to enable or disable emergency services on the phone number. In order to enable emergency services, you must also set an emergency_address_id.',
  ),
  'emergency_status?': type("'disabled' | 'active' | 'provisioning' | 'deprovisioning'").describe(
    'Represents the state of the number regarding emergency activation.',
  ),
})
  .describe('The emergency services settings for a phone number.')
  .configure({ ref: 'EmergencySettings' })

export type EmergencySettings = typeof EmergencySettingsSchema.infer

export const EnqueueRequestSchema = type({
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
  'max_size?': type('number.integer').describe(
    "The maximum number of calls allowed in the queue at a given time. Can't be modified for an existing queue.",
  ),
  'max_wait_time_secs?': type('number.integer').describe(
    'The number of seconds after which the call will be removed from the queue.',
  ),
  'queue_name?': type('string').describe(
    "The name of the queue the call should be put in. If a queue with a given name doesn't exist yet it will be created.",
  ),
}).configure({ ref: 'EnqueueRequest' })

export type EnqueueRequest = typeof EnqueueRequestSchema.infer

export const ErrorSchema = type({
  code: 'string',
  'detail?': 'string',
  'meta?': type({}),
  'source?': type({
    'parameter?': type('string').describe('Indicates which query parameter caused the error.'),
    'pointer?': type('string').describe('JSON pointer (RFC6901) to the offending entity.'),
  }),
  title: 'string',
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const ErrorSourceSchema = type({
  'parameter?': type('string').describe('Indicates which query parameter caused the error.'),
  'pointer?': type('string').describe('JSON pointer (RFC6901) to the offending entity.'),
}).configure({ ref: 'ErrorSource' })

export type ErrorSource = typeof ErrorSourceSchema.infer

export const ErrorsSchema = type({ 'errors?': type(ErrorSchema).array() }).configure({
  ref: 'Errors',
})

export type Errors = typeof ErrorsSchema.infer

export const MessageCostSchema = type({
  'amount?': type('number').describe('Final cost. Cost is calculated as rate * parts'),
  'currency?': CurrencySchema,
}).configure({ ref: 'MessageCost' })

export type MessageCost = typeof MessageCostSchema.infer

export const PassThroughFeeSchema = type({
  'amount?': type('number').describe('Normalized carrier pass through fee'),
  'currency?': CurrencySchema,
}).configure({ ref: 'PassThroughFee' })

export type PassThroughFee = typeof PassThroughFeeSchema.infer

export const ProductSchema = type(
  "'LONG_CODE' | 'SHORT_CODE' | 'SHORT_CODE_FTEU' | 'TOLL_FREE' | 'ALPHANUMERIC_ID' | 'RCS'",
)
  .describe('Used product')
  .configure({ ref: 'Product' })

export type Product = typeof ProductSchema.infer

export const MessageRateSchema = type({
  'amount?': type('number').describe('Rate applied to the message'),
  'currency?': CurrencySchema,
}).configure({ ref: 'MessageRate' })

export type MessageRate = typeof MessageRateSchema.infer

export const MessageStatusSchema = type(
  "'GW_TIMEOUT' | 'DELIVERED' | 'DLR_UNCONFIRMED' | 'DLR_TIMEOUT' | 'RECEIVED' | 'GW_REJECT' | 'FAILED'",
)
  .describe('Message status')
  .configure({ ref: 'MessageStatus' })

export type MessageStatus = typeof MessageStatusSchema.infer

export const ExternalMessageDetailRecordDtoSchema = type({
  'cld?': type('string').describe('The destination number for a call, or the callee'),
  'cli?': type('string').describe(
    'The number associated with the person initiating the call, or the caller',
  ),
  'cost?': MessageCostSchema,
  'country_iso?': type('string').describe('Cld number ISO country code.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Message sent time'),
  'direction?': DirectionSchema,
  'errors?': type({ 'empty?': 'boolean' }).describe(
    'Error returned by the gateway in case sending of message failed.',
  ),
  'id?': type('string').describe('Message id'),
  'mcc?': type('string').describe('Mobile country code.'),
  'message_type?': MessageTypeSchema,
  'mnc?': type('string').describe('Mobile network code.'),
  'normalized_carrier?': type('string').describe('Cld carrier.'),
  'outbound_profile_id?': type('string').describe(
    'Configured profile id. New profiles can be created and configured on Telnyx portal',
  ),
  'outbound_profile_name?': type('string').describe(
    'Configured profile name. New profiles can be created and configured on Telnyx portal',
  ),
  'parts?': type('number.integer').describe(
    'Number of parts this message has. Max number of character is 160. If message contains more characters then that it will be broken down in multiple parts',
  ),
  'pass_through_fee?': PassThroughFeeSchema,
  'product?': ProductSchema,
  'rate?': MessageRateSchema,
  'record_type?': 'string',
  'status?': MessageStatusSchema,
  'tags?': type('string').describe('User tag.'),
}).configure({ ref: 'ExternalMessageDetailRecordDto' })

export type ExternalMessageDetailRecordDto = typeof ExternalMessageDetailRecordDtoSchema.infer

export const WirelessCostSchema = type({
  'amount?': type('string').describe('Final cost. Cost is calculated as rate * unit'),
  'currency?': type("'AUD' | 'CAD' | 'EUR' | 'GBP' | 'USD'").describe(
    'Currency of the rate and cost',
  ),
}).configure({ ref: 'WirelessCost' })

export type WirelessCost = typeof WirelessCostSchema.infer

export const WirelessRateSchema = type({
  'amount?': type('string').describe('Rate from which cost is calculated'),
  'currency?': type("'AUD' | 'CAD' | 'EUR' | 'GBP' | 'USD'").describe(
    'Currency of the rate and cost',
  ),
}).configure({ ref: 'WirelessRate' })

export type WirelessRate = typeof WirelessRateSchema.infer

export const UplinkDataSchema = type({
  'amount?': type('number').describe('Uplink data'),
  'unit?': type("'B' | 'KB' | 'MB'").describe('Transmission unit'),
}).configure({ ref: 'UplinkData' })

export type UplinkData = typeof UplinkDataSchema.infer

export const ExternalWdrDetailRecordDtoSchema = type({
  'cost?': WirelessCostSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Record created time'),
  'downlink_data?': DownlinkDataSchema,
  'duration_seconds?': type('number').describe('Session duration in seconds.'),
  'id?': type('string').describe('WDR id'),
  'imsi?': type('string').describe('International mobile subscriber identity'),
  'mcc?': type('string').describe('Mobile country code.'),
  'mnc?': type('string').describe('Mobile network code.'),
  'phone_number?': type('string').describe('Phone number'),
  'rate?': WirelessRateSchema,
  'record_type?': 'string',
  'sim_card_id?': type('string').describe('Sim card unique identifier'),
  'sim_group_id?': type('string').describe('Sim group unique identifier'),
  'sim_group_name?': type('string').describe('Defined sim group name'),
  'uplink_data?': UplinkDataSchema,
}).configure({ ref: 'ExternalWdrDetailRecordDto' })

export type ExternalWdrDetailRecordDto = typeof ExternalWdrDetailRecordDtoSchema.infer

export const ExternalWdrGetDetailResponseSchema = type({
  'data?': type(ExternalWdrDetailRecordDtoSchema).array(),
  'meta?': PaginationMetaSchema,
}).configure({ ref: 'ExternalWdrGetDetailResponse' })

export type ExternalWdrGetDetailResponse = typeof ExternalWdrGetDetailResponseSchema.infer

export const FaxSchema = type({
  'connection_id?': type('string').describe('The connection ID to send the fax with.'),
  'created_at?': type('string').describe('ISO 8601 timestamp when resource was created'),
  'direction?': type("'inbound' | 'outbound'").describe('The direction of the fax.'),
  'from?': type('string').describe('The phone number, in E.164 format, the fax will be sent from.'),
  'id?': type('string.uuid').describe('Identifies the fax.'),
  'media_name?': type('string').describe("The media_name of a file used for the fax's media."),
  'media_url?': type('string').describe(
    "The URL to the PDF used for the fax's media. If media_name was supplied, this is omitted.",
  ),
  'quality?': type('string').describe('The quality of the fax. Can be normal, high, very_high'),
  'record_type?': type("'fax'").describe('Identifies the type of the resource.'),
  'status?': type(
    "'queued' | 'media.processed' | 'sending' | 'delivered' | 'failed' | 'initiated' | 'receiving' | 'media.processing' | 'received'",
  ).describe('Status of the fax'),
  'store_media?': type('boolean').describe('Should fax media be stored on temporary URL.'),
  'stored_media_url?': type('string').describe(
    'If store_media was set to true, this is a link to temporary location. Link expires after 7 days.',
  ),
  'to?': type('string').describe(
    'The phone number, in E.164 format, the fax will be sent to or SIP URI',
  ),
  'updated_at?': type('string').describe('ISO 8601 timestamp when resource was updated'),
  'webhook_failover_url?': type('string').describe(
    "Optional failover URL that will receive fax webhooks if webhook_url doesn't return a 2XX response",
  ),
  'webhook_url?': type('string').describe('URL that will receive fax webhooks'),
}).configure({ ref: 'Fax' })

export type Fax = typeof FaxSchema.infer

export const IntIdSchema = type('string')
  .describe('Uniquely identifies the resource.')
  .configure({ ref: 'IntId' })

export type IntId = typeof IntIdSchema.infer

export const FaxApplicationSchema = type({
  'active?': ConnectionActiveSchema,
  'anchorsite_override?': AnchorsiteOverrideSchema,
  'application_name?': ApplicationNameSchema,
  'created_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was created.',
  ),
  'id?': IntIdSchema,
  'inbound?': type({
    'channel_limit?': type('number.integer').describe(
      'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
    ),
    'sip_subdomain?': type('string').describe(
      'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
    ),
    'sip_subdomain_receive_settings?': type("'only_my_connections' | 'from_anyone'").describe(
      'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
    ),
  }),
  'outbound?': type({
    'channel_limit?': type('number.integer').describe(
      'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
    ),
    'outbound_voice_profile_id?': OutboundVoiceProfileIdSchema,
  }),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was updated.',
  ),
  'webhook_event_failover_url?': WebhookEventFailoverUrlSchema,
  'webhook_event_url?': WebhookEventUrlSchema,
  'webhook_timeout_secs?': WebhookTimeoutSecsSchema,
}).configure({ ref: 'FaxApplication' })

export type FaxApplication = typeof FaxApplicationSchema.infer

export const FaxDeliveredSchema = type({
  'event_type?': type("'fax.delivered'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'payload?': type({
    'call_duration_secs?': type('number.integer').describe('The duration of the call in seconds.'),
    'connection_id?': type('string').describe(
      'The ID of the connection that was used to send the fax.',
    ),
    'direction?': type("'inbound' | 'outbound'").describe('The direction of the fax.'),
    'fax_id?': type('string.uuid').describe('Identifies the fax.'),
    'from?': type('string').describe(
      'The phone number, in E.164 format, the fax will be sent from.',
    ),
    'media_name?': type('string').describe(
      "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
    ),
    'original_media_url?': type('string').describe(
      "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
    ),
    'page_count?': type('number.integer').describe('Number of transferred pages'),
    'status?': type("'delivered'").describe('The status of the fax.'),
    'to?': type('string').describe(
      'The phone number, in E.164 format, the fax will be sent to or SIP URI',
    ),
    'user_id?': type('string.uuid').describe('Identifier of the user to whom the fax belongs'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'FaxDelivered' })

export type FaxDelivered = typeof FaxDeliveredSchema.infer

export const FaxFailedSchema = type({
  'event_type?': type("'fax.failed'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'payload?': type({
    'connection_id?': type('string').describe(
      'The ID of the connection that was used to send the fax.',
    ),
    'direction?': type("'inbound' | 'outbound'").describe('The direction of the fax.'),
    'failure_reason?': type("'rejected'").describe('Cause of the sending failure'),
    'fax_id?': type('string.uuid').describe('Identifies the fax.'),
    'from?': type('string').describe(
      'The phone number, in E.164 format, the fax will be sent from.',
    ),
    'media_name?': type('string').describe(
      "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
    ),
    'original_media_url?': type('string').describe(
      "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
    ),
    'status?': type("'failed'").describe('The status of the fax.'),
    'to?': type('string').describe(
      'The phone number, in E.164 format, the fax will be sent to or SIP URI',
    ),
    'user_id?': type('string.uuid').describe('Identifier of the user to whom the fax belongs'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'FaxFailed' })

export type FaxFailed = typeof FaxFailedSchema.infer

export const FaxMediaProcessedSchema = type({
  'event_type?': type("'fax.media.processed'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'payload?': type({
    'connection_id?': type('string').describe(
      'The ID of the connection that was used to send the fax.',
    ),
    'direction?': type("'inbound' | 'outbound'").describe('The direction of the fax.'),
    'fax_id?': type('string.uuid').describe('Identifies the fax.'),
    'from?': type('string').describe(
      'The phone number, in E.164 format, the fax will be sent from.',
    ),
    'media_name?': type('string').describe(
      "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
    ),
    'original_media_url?': type('string').describe(
      "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
    ),
    'status?': type("'media.processed'").describe('The status of the fax.'),
    'to?': type('string').describe(
      'The phone number, in E.164 format, the fax will be sent to or SIP URI',
    ),
    'user_id?': type('string.uuid').describe('Identifier of the user to whom the fax belongs'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'FaxMediaProcessed' })

export type FaxMediaProcessed = typeof FaxMediaProcessedSchema.infer

export const FaxQueuedSchema = type({
  'event_type?': type("'fax.queued'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'payload?': type({
    'connection_id?': type('string').describe(
      'The ID of the connection that was used to send the fax.',
    ),
    'direction?': type("'inbound' | 'outbound'").describe('The direction of the fax.'),
    'fax_id?': type('string.uuid').describe('Identifies the fax.'),
    'from?': type('string').describe(
      'The phone number, in E.164 format, the fax will be sent from.',
    ),
    'media_name?': type('string').describe(
      "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
    ),
    'original_media_url?': type('string').describe(
      "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
    ),
    'status?': type("'queued'").describe('The status of the fax.'),
    'to?': type('string').describe(
      'The phone number, in E.164 format, the fax will be sent to or SIP URI',
    ),
    'user_id?': type('string.uuid').describe('Identifier of the user to whom the fax belongs'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'FaxQueued' })

export type FaxQueued = typeof FaxQueuedSchema.infer

export const FaxSendingStartedSchema = type({
  'event_type?': type("'fax.sending.started'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'payload?': type({
    'connection_id?': type('string').describe(
      'The ID of the connection that was used to send the fax.',
    ),
    'direction?': type("'inbound' | 'outbound'").describe('The direction of the fax.'),
    'fax_id?': type('string.uuid').describe('Identifies the fax.'),
    'from?': type('string').describe(
      'The phone number, in E.164 format, the fax will be sent from.',
    ),
    'media_name?': type('string').describe(
      "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
    ),
    'original_media_url?': type('string').describe(
      "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
    ),
    'status?': type("'sending'").describe('The status of the fax.'),
    'to?': type('string').describe(
      'The phone number, in E.164 format, the fax will be sent to or SIP URI',
    ),
    'user_id?': type('string.uuid').describe('Identifier of the user to whom the fax belongs'),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'FaxSendingStarted' })

export type FaxSendingStarted = typeof FaxSendingStartedSchema.infer

export const FilterSchema = type({
  'billing_group?': 'string',
  'cld?': 'string',
  'cld_filter?': "'contains' | 'starts_with' | 'ends_with'",
  'cli?': 'string',
  'cli_filter?': "'contains' | 'starts_with' | 'ends_with'",
  'filter_type?': "'and' | 'or'",
  'tags_list?': 'string',
}).configure({ ref: 'Filter' })

export type Filter = typeof FilterSchema.infer

export const FqdnSchema = type({
  'connection_id?': type('string').describe(
    'ID of the FQDN connection to which this FQDN is attached.',
  ),
  'created_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was created.',
  ),
  'dns_record_type?': type('string').describe(
    "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
  ),
  'fqdn?': type('string').describe('FQDN represented by this resource.'),
  'id?': type('string').describe('Identifies the resource.'),
  'port?': type('number.integer').describe('Port to use when connecting to this FQDN.'),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was updated.',
  ),
}).configure({ ref: 'Fqdn' })

export type Fqdn = typeof FqdnSchema.infer

export const FqdnConnectionSchema = type({
  'active?': type('boolean').describe('Defaults to true'),
  'anchorsite_override?': AnchorsiteOverrideSchema,
  connection_name: 'string',
  'created_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was created.',
  ),
  'default_on_hold_comfort_noise_enabled?': type('boolean').describe(
    'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
  ),
  'dtmf_type?': DtmfTypeSchema,
  'encode_contact_header_enabled?': type('boolean').describe(
    'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
  ),
  'encrypted_media?': EncryptedMediaSchema,
  'id?': type('string').describe('Identifies the resource.'),
  'inbound?': InboundFqdnSchema,
  'onnet_t38_passthrough_enabled?': type('boolean').describe(
    "Enable on-net T38 if you prefer that the sender and receiver negotiate T38 directly when both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call according to each leg's settings.",
  ),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'rtcp_settings?': ConnectionRtcpSettingsSchema,
  'transport_protocol?': FqdnConnectionTransportProtocolSchema,
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was updated.',
  ),
  'webhook_api_version?': type("'1' | '2'").describe(
    'Determines which webhook format will be used, Telnyx API v1 or v2.',
  ),
  'webhook_event_failover_url?': type('string.url | null').describe(
    "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
  ),
  'webhook_event_url?': type('string.url').describe(
    "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
  ),
  'webhook_timeout_secs?': type('number.integer >= 0 & number.integer <= 30 | null').describe(
    'Specifies how many seconds to wait before timing out a webhook.',
  ),
}).configure({ ref: 'FqdnConnection' })

export type FqdnConnection = typeof FqdnConnectionSchema.infer

export const GatherUsingAudioRequestSchema = type({
  'audio_url?': type('string').describe(
    'The URL of a file to be played back at the beginning of each prompt. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
  ),
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
  'inter_digit_timeout_millis?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of milliseconds to wait for input between digits.'),
  'invalid_audio_url?': type('string').describe(
    "The URL of a file to play when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The URL can point to either a WAV or MP3 file. invalid_media_name and invalid_audio_url cannot be used together in one request.",
  ),
  'invalid_media_name?': type('string').describe(
    "The media_name of a file to be played back when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.",
  ),
  'maximum_digits?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
  ),
  'maximum_tries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of times the file should be played if there is no input from the user on the call.',
  ),
  'media_name?': type('string').describe(
    'The media_name of a file to be played back at the beginning of each prompt. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
  ),
  'minimum_digits?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
  ),
  'terminating_digit?': type('string').describe(
    'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
  ),
  'timeout_millis?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of milliseconds to wait for a DTMF response after file playback ends before a replaying the sound file.',
  ),
  'valid_digits?': type('string').describe('A list of all digits accepted as valid.'),
}).configure({ ref: 'GatherUsingAudioRequest' })

export type GatherUsingAudioRequest = typeof GatherUsingAudioRequestSchema.infer

export const GatherUsingSpeakRequestSchema = type({
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
  'inter_digit_timeout_millis?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of milliseconds to wait for input between digits.'),
  'invalid_payload?': type('string').describe(
    "The text or SSML to be converted into speech when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. There is a 5,000 character limit.",
  ),
  language: type
    .enumerated(
      'arb',
      'cmn-CN',
      'cy-GB',
      'da-DK',
      'de-DE',
      'en-AU',
      'en-GB',
      'en-GB-WLS',
      'en-IN',
      'en-US',
      'es-ES',
      'es-MX',
      'es-US',
      'fr-CA',
      'fr-FR',
      'hi-IN',
      'is-IS',
      'it-IT',
      'ja-JP',
      'ko-KR',
      'nb-NO',
      'nl-NL',
      'pl-PL',
      'pt-BR',
      'pt-PT',
      'ro-RO',
      'ru-RU',
      'sv-SE',
      'tr-TR',
    )
    .describe('The language you want spoken.'),
  'maximum_digits?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
  ),
  'maximum_tries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of times that a file should be played back if there is no input from the user on the call.',
  ),
  'minimum_digits?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
  ),
  payload: type('string').describe(
    'The text or SSML to be converted into speech. There is a 5,000 character limit.',
  ),
  'payload_type?': type("'text' | 'ssml'").describe(
    'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
  ),
  'service_level?': type("'basic' | 'premium'").describe(
    'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
  ),
  'terminating_digit?': type('string').describe(
    'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
  ),
  'timeout_millis?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of milliseconds to wait for a DTMF response after speak ends before a replaying the sound file.',
  ),
  'valid_digits?': type('string').describe('A list of all digits accepted as valid.'),
  voice: type("'male' | 'female'").describe('The gender of the voice used to speak back the text.'),
}).configure({ ref: 'GatherUsingSpeakRequest' })

export type GatherUsingSpeakRequest = typeof GatherUsingSpeakRequestSchema.infer

export const HangupRequestSchema = type({
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
}).configure({ ref: 'HangupRequest' })

export type HangupRequest = typeof HangupRequestSchema.infer

export const HostedNumberSchema = type({
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'phone_number?': type('string').describe('The messaging hosted phone number (+E.164 format)'),
  'record_type?': 'string',
  'status?': "'deleted' | 'failed' | 'pending' | 'successful'",
}).configure({ ref: 'HostedNumber' })

export type HostedNumber = typeof HostedNumberSchema.infer

export const ImmutableListStringSchema = type({ 'empty?': 'boolean' })
  .describe('Error returned by the gateway in case sending of message failed.')
  .configure({ ref: 'ImmutableListString' })

export type ImmutableListString = typeof ImmutableListStringSchema.infer

export const ImmutableSetLongSchema = type({ 'empty?': 'boolean' }).configure({
  ref: 'ImmutableSetLong',
})

export type ImmutableSetLong = typeof ImmutableSetLongSchema.infer

export const InboundIpSchema = type({
  'ani_number_format?': type("'+E.164' | 'E.164' | '+E.164-national' | 'E.164-national'").describe(
    "This setting allows you to set the format with which the caller's number (ANI) is sent for inbound phone calls.",
  ),
  'channel_limit?': type('number.integer').describe(
    'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
  ),
  'codecs?': type('string[]').describe(
    'Defines the list of codecs that Telnyx will send for inbound calls to a specific number on your portal account, in priority order. This only works when the Connection the number is assigned to uses Media Handling mode: default. OPUS and H.264 codecs are available only when using TCP or TLS transport for SIP.',
  ),
  'default_primary_ip_id?': type('string').describe(
    'The default primary IP to use for the number. Only settable if the connection is\n              of IP authentication type. Value must be the ID of an authorized IP set on the connection.',
  ),
  'default_routing_method?': type("'sequential' | 'round-robin'").describe(
    'Default routing method to be used when a number is associated with the connection. Must be one of the routing method types or left blank, other values are not allowed.',
  ),
  'default_secondary_ip_id?': type('string').describe(
    'The default secondary IP to use for the number. Only settable if the connection is\n              of IP authentication type. Value must be the ID of an authorized IP set on the connection.',
  ),
  'default_tertiary_ip_id?': type('string').describe(
    'The default tertiary IP to use for the number. Only settable if the connection is\n              of IP authentication type. Value must be the ID of an authorized IP set on the connection.',
  ),
  'dnis_number_format?': "'+e164' | 'e164' | 'national' | 'sip_username'",
  'generate_ringback_tone?': type('boolean').describe(
    'Generate ringback tone through 183 session progress message with early media.',
  ),
  'isup_headers_enabled?': type('boolean').describe(
    'When set, inbound phone calls will receive ISUP parameters via SIP headers. (Only when available and only when using TCP or TLS transport.)',
  ),
  'prack_enabled?': type('boolean').describe('Enable PRACK messages as defined in RFC3262.'),
  'privacy_zone_enabled?': type('boolean').describe(
    'By default, Telnyx does not send caller-id information when the caller has chosen to hide this information. When this option is enabled, Telnyx will send the SIP header Privacy:id plus the caller-id information so that the receiver side can choose when to hide it.',
  ),
  'sip_compact_headers_enabled?': type('boolean').describe('Defaults to true.'),
  'sip_region?': type("'US' | 'Europe' | 'Australia'").describe(
    'Selects which `sip_region` to receive inbound calls from. If null, the default region (US) will be used.',
  ),
  'sip_subdomain?': type('string').describe(
    'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
  ),
  'sip_subdomain_receive_settings?': type("'only_my_connections' | 'from_anyone'").describe(
    'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
  ),
  'timeout_1xx_secs?': type('number.integer >= 1 & number.integer <= 120').describe(
    'Time(sec) before aborting if connection is not made.',
  ),
  'timeout_2xx_secs?': type('number.integer').describe(
    'Time(sec) before aborting if call is unanswered (min: 1, max: 600).',
  ),
}).configure({ ref: 'InboundIp' })

export type InboundIp = typeof InboundIpSchema.infer

export const InboundMessagePayloadSchema = type({
  'cc?': type(
    type({
      'carrier?': type('string').describe('The carrier of the receiver.'),
      'line_type?': type(
        "'Wireline' | 'Wireless' | 'VoWiFi' | 'VoIP' | 'Pre-Paid Wireless' | ''",
      ).describe('The line-type of the receiver.'),
      'phone_number?': type('string').describe(
        'Receiving address (+E.164 formatted phone number or short code).',
      ),
      'status?':
        "'queued' | 'sending' | 'sent' | 'delivered' | 'sending_failed' | 'delivery_failed' | 'delivery_unconfirmed'",
    }),
  ).array(),
  'completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Not used for inbound messages.'),
  'cost?': type(
    type({
      'amount?': type('string').describe('The amount deducted from your account.'),
      'currency?': type('string').describe('The ISO 4217 currency identifier.'),
    }),
  ).or('null'),
  'direction?': type("'inbound'").describe(
    'The direction of the message. Inbound messages are sent to you whereas outbound messages are sent from you.',
  ),
  'encoding?': type('string').describe('Encoding scheme used for the message body.'),
  'errors?': type(ErrorSchema)
    .array()
    .describe(
      'These errors may point at addressees when referring to unsuccessful/unconfirmed delivery statuses.',
    ),
  'from?': type({
    'carrier?': type('string').describe('The carrier of the sender.'),
    'line_type?': type(
      "'Wireline' | 'Wireless' | 'VoWiFi' | 'VoIP' | 'Pre-Paid Wireless' | ''",
    ).describe('The line-type of the sender.'),
    'phone_number?': type('string').describe(
      'Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short code).',
    ),
    'status?': "'received' | 'delivered'",
  }),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'media?': type(
    type({
      'content_type?': type('string').describe('The MIME type of the requested media.'),
      'hash_sha256?': type('string')
        .narrow((data, ctx) => [...data].length === 32 || ctx.mustBe('exactly 32 characters'))
        .describe('The SHA256 hash of the requested media.'),
      'size?': type('number.integer').describe('The size of the requested media.'),
      'url?': type('string.url').describe('The url of the media requested to be sent.'),
    }),
  ).array(),
  'messaging_profile_id?': type('string').describe('Unique identifier for a messaging profile.'),
  'parts?': type('number.integer >= 1 & number.integer <= 10').describe(
    "Number of parts into which the message's body must be split.",
  ),
  'received_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the message request was received.'),
  'record_type?': type("'message'").describe('Identifies the type of the resource.'),
  'sent_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Not used for inbound messages.'),
  'tags?': type('string[]').describe('Tags associated with the resource.'),
  'text?': type('string').describe(
    'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
  ),
  'to?': type(
    type({
      'carrier?': type('string').describe('The carrier of the receiver.'),
      'line_type?': type(
        "'Wireline' | 'Wireless' | 'VoWiFi' | 'VoIP' | 'Pre-Paid Wireless' | ''",
      ).describe('The line-type of the receiver.'),
      'phone_number?': type('string').describe(
        'Receiving address (+E.164 formatted phone number or short code).',
      ),
      'status?':
        "'queued' | 'sending' | 'sent' | 'delivered' | 'sending_failed' | 'delivery_failed' | 'delivery_unconfirmed' | 'webhook_delivered'",
    }),
  ).array(),
  'type?': type("'SMS' | 'MMS'").describe(
    "The type of message. This value can be either 'sms' or 'mms'.",
  ),
  'valid_until?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Not used for inbound messages.'),
  'webhook_failover_url?': type('string.url | null').describe(
    'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
  ),
  'webhook_url?': type('string.url | null').describe(
    'The URL where webhooks related to this message will be sent.',
  ),
}).configure({ ref: 'InboundMessagePayload' })

export type InboundMessagePayload = typeof InboundMessagePayloadSchema.infer

export const InboundMessageSchema = type({
  'event_type?': type("'message.received'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was created.'),
  'payload?': InboundMessagePayloadSchema,
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'InboundMessage' })

export type InboundMessage = typeof InboundMessageSchema.infer

export const InboundMessageEventSchema = type({ 'data?': InboundMessageSchema }).configure({
  ref: 'InboundMessageEvent',
})

export type InboundMessageEvent = typeof InboundMessageEventSchema.infer

export const InventoryCoverageSchema = type({
  'count?': 'number.integer',
  'coverage_type?': "'number' | 'block'",
  'group?': 'string',
  'group_type?': 'string',
  'number_range?': 'number.integer',
  'number_type?': "'did' | 'toll-free'",
  'phone_number_type?':
    "'local' | 'toll_free' | 'national' | 'landline' | 'shared_cost' | 'mobile'",
  'record_type?': 'string',
}).configure({ ref: 'InventoryCoverage' })

export type InventoryCoverage = typeof InventoryCoverageSchema.infer

export const InventoryCoverageMetadataSchema = type({
  'total_results?': 'number.integer',
}).configure({ ref: 'InventoryCoverageMetadata' })

export type InventoryCoverageMetadata = typeof InventoryCoverageMetadataSchema.infer

export const IpSchema = type({
  'connection_id?': type('string').describe(
    'ID of the IP Connection to which this IP should be attached.',
  ),
  'created_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was created.',
  ),
  'id?': type('string').describe('Identifies the type of resource.'),
  'ip_address?': type('string').describe('IP adddress represented by this resource.'),
  'port?': type('number.integer').describe('Port to use when connecting to this IP.'),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was updated.',
  ),
}).configure({ ref: 'Ip' })

export type Ip = typeof IpSchema.infer

export const IpConnectionSchema = type({
  'active?': type('boolean').describe('Defaults to true'),
  'anchorsite_override?': AnchorsiteOverrideSchema,
  'connection_name?': 'string',
  'created_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was created.',
  ),
  'default_on_hold_comfort_noise_enabled?': type('boolean').describe(
    'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
  ),
  'dtmf_type?': DtmfTypeSchema,
  'encode_contact_header_enabled?': type('boolean').describe(
    'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
  ),
  'encrypted_media?': EncryptedMediaSchema,
  'id?': type('string').describe('Identifies the type of resource.'),
  'inbound?': InboundIpSchema,
  'onnet_t38_passthrough_enabled?': type('boolean').describe(
    "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
  ),
  'outbound?': OutboundIpSchema,
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'rtcp_settings?': ConnectionRtcpSettingsSchema,
  'transport_protocol?': type("'UDP' | 'TCP' | 'TLS'").describe(
    'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
  ),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was updated.',
  ),
  'webhook_api_version?': type("'1' | '2'").describe(
    'Determines which webhook format will be used, Telnyx API v1 or v2.',
  ),
  'webhook_event_failover_url?': type('string.url | null').describe(
    "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
  ),
  'webhook_event_url?': type('string.url').describe(
    "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
  ),
  'webhook_timeout_secs?': type('number.integer >= 0 & number.integer <= 30 | null').describe(
    'Specifies how many seconds to wait before timing out a webhook.',
  ),
}).configure({ ref: 'IpConnection' })

export type IpConnection = typeof IpConnectionSchema.infer

export const JoinConferenceRequestSchema = type({
  'beep_enabled?': type("'always' | 'never' | 'on_enter' | 'on_exit'").describe(
    'Whether a beep sound should be played when the participant joins and/or leaves the conference. Can be used to override the conference-level setting.',
  ),
  call_control_id: type('string').describe('Unique identifier and token for controlling the call'),
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
  ),
  'end_conference_on_exit?': type('boolean').describe(
    'Whether the conference should end and all remaining participants be hung up after the participant leaves the conference. Defaults to "false".',
  ),
  'hold?': type('boolean').describe(
    'Whether the participant should be put on hold immediately after joining the conference. Defaults to "false".',
  ),
  'hold_audio_url?': type('string').describe(
    'The URL of a file to be played to the participant when they are put on hold after joining the conference. hold_media_name and hold_audio_url cannot be used together in one request. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
  ),
  'hold_media_name?': type('string').describe(
    'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
  ),
  'mute?': type('boolean').describe(
    'Whether the participant should be muted immediately after joining the conference. Defaults to "false".',
  ),
  'soft_end_conference_on_exit?': type('boolean').describe(
    'Whether the conference should end after the participant leaves the conference. NOTE this doesn\'t hang up the other participants. Defaults to "false".',
  ),
  'start_conference_on_enter?': type('boolean').describe(
    'Whether the conference should be started after the participant joins the conference. Defaults to "false".',
  ),
  'supervisor_role?': type("'barge' | 'monitor' | 'none' | 'whisper'").describe(
    'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
  ),
  'whisper_call_control_ids?': type('string[]').describe(
    'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
  ),
}).configure({ ref: 'JoinConferenceRequest' })

export type JoinConferenceRequest = typeof JoinConferenceRequestSchema.infer

export const LeaveConferenceRequestSchema = type({
  'beep_enabled?': type("'always' | 'never' | 'on_enter' | 'on_exit'").describe(
    'Whether a beep sound should be played when the participant leaves the conference. Can be used to override the conference-level setting.',
  ),
  call_control_id: type('string').describe('Unique identifier and token for controlling the call'),
  'command_id?': type('string').describe(
    'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
  ),
}).configure({ ref: 'LeaveConferenceRequest' })

export type LeaveConferenceRequest = typeof LeaveConferenceRequestSchema.infer

export const LeaveQueueRequestSchema = type({
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
}).configure({ ref: 'LeaveQueueRequest' })

export type LeaveQueueRequest = typeof LeaveQueueRequestSchema.infer

export const LedgerBillingGroupReportSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was created.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'organization_id?': type('string.uuid').describe(
    'Uniquely identifies the organization that owns the resource.',
  ),
  'record_type?': type("'ledger_billing_group_report'").describe(
    'Identifies the type of the resource.',
  ),
  'report_url?': type('string | null').describe(
    'External url of the ledger billing group report, if the status is complete',
  ),
  'status?': type("'pending' | 'complete' | 'failed' | 'deleted'").describe(
    'Status of the ledger billing group report',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was updated.'),
}).configure({ ref: 'LedgerBillingGroupReport' })

export type LedgerBillingGroupReport = typeof LedgerBillingGroupReportSchema.infer

export const MetaSchema = type({
  'page_number?': 'number.integer',
  'page_size?': 'number.integer',
  'total_pages?': 'number.integer',
  'total_results?': 'number.integer',
}).configure({ ref: 'Meta' })

export type Meta = typeof MetaSchema.infer

export const ListVerificationsResponseSchema = type({
  data: type(VerificationSchema).array(),
  meta: MetaSchema,
}).configure({ ref: 'ListVerificationsResponse' })

export type ListVerificationsResponse = typeof ListVerificationsResponseSchema.infer

export const VerifyProfileCallResponseSchema = type({
  'default_call_timeout_secs?': type('number.integer').describe(
    'Must be less than default_verification_timeout_secs',
  ),
  'default_verification_timeout_secs?': type('number.integer').describe(
    'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
  ),
  'speech_template?': type('string').describe(
    'Optionally sets a speech text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
  ),
}).configure({ ref: 'VerifyProfileCallResponse' })

export type VerifyProfileCallResponse = typeof VerifyProfileCallResponseSchema.infer

export const VerifyProfileFlashcallResponseSchema = type({
  'default_verification_timeout_secs?': type('number.integer').describe(
    'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
  ),
}).configure({ ref: 'VerifyProfileFlashcallResponse' })

export type VerifyProfileFlashcallResponse = typeof VerifyProfileFlashcallResponseSchema.infer

export const VerifyProfilePSD2ResponseSchema = type({
  'default_verification_timeout_secs?': type('number.integer').describe(
    'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
  ),
}).configure({ ref: 'VerifyProfilePSD2Response' })

export type VerifyProfilePSD2Response = typeof VerifyProfilePSD2ResponseSchema.infer

export const VerificationProfileRecordTypeSchema = type("'verification_profile'")
  .describe('The possible verification profile record types.')
  .configure({ ref: 'VerificationProfileRecordType' })

export type VerificationProfileRecordType = typeof VerificationProfileRecordTypeSchema.infer

export const VerifyProfileSMSResponseSchema = type({
  'default_verification_timeout_secs?': type('number.integer').describe(
    'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
  ),
  'messaging_enabled?': type('boolean').describe(
    'Enables SMS text messaging for the Verify profile.',
  ),
  'messaging_template?': type('string').describe(
    'Optionally sets a messaging text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
  ),
  'rcs_enabled?': type('boolean').describe('Enables RCS messaging for the Verify profile.'),
  'vsms_enabled?': type('boolean').describe('Enables VSMS for the Verify profile.'),
}).configure({ ref: 'VerifyProfileSMSResponse' })

export type VerifyProfileSMSResponse = typeof VerifyProfileSMSResponseSchema.infer

export const VerifyProfileWhatsappResponseSchema = type({
  'app_name?': type('string').describe(
    'The name that identifies the application requesting 2fa in the verification message.',
  ),
  'default_verification_timeout_secs?': type('number.integer').describe(
    'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
  ),
}).configure({ ref: 'VerifyProfileWhatsappResponse' })

export type VerifyProfileWhatsappResponse = typeof VerifyProfileWhatsappResponseSchema.infer

export const VerifyProfileResponseSchema = type({
  'call?': VerifyProfileCallResponseSchema,
  'created_at?': 'string',
  'flashcall?': VerifyProfileFlashcallResponseSchema,
  'id?': 'string.uuid',
  'language?': 'string',
  'name?': 'string',
  'psd2?': VerifyProfilePSD2ResponseSchema,
  'record_type?': VerificationProfileRecordTypeSchema,
  'sms?': VerifyProfileSMSResponseSchema,
  'updated_at?': 'string',
  'webhook_failover_url?': 'string',
  'webhook_url?': 'string',
  'whatsapp?': VerifyProfileWhatsappResponseSchema,
}).configure({ ref: 'VerifyProfileResponse' })

export type VerifyProfileResponse = typeof VerifyProfileResponseSchema.infer

export const ListVerifyProfilesResponseSchema = type({
  data: type(VerifyProfileResponseSchema).array(),
  meta: MetaSchema,
})
  .describe('A paginated list of Verify profiles')
  .configure({ ref: 'ListVerifyProfilesResponse' })

export type ListVerifyProfilesResponse = typeof ListVerifyProfilesResponseSchema.infer

export const ManagedAccountBalanceSchema = type({
  'available_credit?': type('string').describe(
    'Available amount to spend (balance + credit limit)',
  ),
  'balance?': type('string').describe("The account's current balance."),
  'credit_limit?': type('string').describe("The account's credit limit."),
  'currency?': type('string').describe('The ISO 4217 currency identifier.'),
  'record_type?': type("'balance'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'ManagedAccountBalance' })

export type ManagedAccountBalance = typeof ManagedAccountBalanceSchema.infer

export const ManagedAccountSchema = type({
  api_key: type('string').describe("The managed account's V2 API access key"),
  api_token: type('string').describe("The managed account's V1 API token"),
  api_user: type('string').describe(
    "The manager account's email, which serves as the V1 API user identifier",
  ),
  'balance?': ManagedAccountBalanceSchema,
  created_at: type('string').describe(
    'ISO 8601 formatted date indicating when the resource was created.',
  ),
  email: type('string.email').describe("The managed account's email."),
  id: type('string.uuid').describe('Uniquely identifies the managed account.'),
  manager_account_id: type('string').describe(
    'The ID of the manager account associated with the managed account.',
  ),
  'organization_name?': type('string').describe(
    'The organization the managed account is associated with.',
  ),
  record_type: type("'managed_account'").describe('Identifies the type of the resource.'),
  updated_at: type('string').describe(
    'ISO 8601 formatted date indicating when the resource was updated.',
  ),
}).configure({ ref: 'ManagedAccount' })

export type ManagedAccount = typeof ManagedAccountSchema.infer

export const MarkMessageAsReadRequestBodySchema = type({
  status: 'string',
  whatsapp_user_id: type('string').describe("The user's WhatsApp ID."),
}).configure({ ref: 'MarkMessageAsReadRequestBody' })

export type MarkMessageAsReadRequestBody = typeof MarkMessageAsReadRequestBodySchema.infer

export const MdrDetailReportResponseSchema = type({
  'connections?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'directions?': type("'INBOUND' | 'OUTBOUND'").array(),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'filters?': type(FilterSchema).array(),
  'id?': type('string.uuid').describe('Identifies the resource'),
  'profiles?': 'string',
  'record_type?': 'string',
  'record_types?': type("'INCOMPLETE' | 'COMPLETED' | 'ERRORS'").array(),
  'report_name?': 'string',
  'report_url?': 'string',
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': "'PENDING' | 'COMPLETE' | 'FAILED' | 'EXPIRED'",
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'MdrDetailReportResponse' })

export type MdrDetailReportResponse = typeof MdrDetailReportResponseSchema.infer

export const MdrDeleteDetailReportResponseSchema = type({
  'data?': MdrDetailReportResponseSchema,
}).configure({ ref: 'MdrDeleteDetailReportResponse' })

export type MdrDeleteDetailReportResponse = typeof MdrDeleteDetailReportResponseSchema.infer

export const MdrUsageRecordSchema = type({
  'carrier_passthrough_fee?': 'string',
  'connection?': 'string',
  'cost?': 'string',
  'currency?': 'string',
  'delivered?': 'string',
  'direction?': 'string',
  'message_type?': 'string',
  'parts?': 'string',
  'product?': 'string',
  'profile_id?': 'string',
  'received?': 'string',
  'sent?': 'string',
  'tags?': 'string',
  'tn_type?': 'string',
}).configure({ ref: 'MdrUsageRecord' })

export type MdrUsageRecord = typeof MdrUsageRecordSchema.infer

export const MdrUsageReportResponseSchema = type({
  'aggregation_type?': "'NO_AGGREGATION' | 'PROFILE' | 'TAGS'",
  'connections?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('string.uuid').describe('Identifies the resource'),
  'profiles?': 'string',
  'record_type?': 'string',
  'report_url?': 'string',
  'result?': type(MdrUsageRecordSchema).array(),
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': "'PENDING' | 'COMPLETE' | 'FAILED' | 'EXPIRED'",
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'MdrUsageReportResponse' })

export type MdrUsageReportResponse = typeof MdrUsageReportResponseSchema.infer

export const MdrDeleteUsageReportsResponseSchema = type({
  'data?': MdrUsageReportResponseSchema,
}).configure({ ref: 'MdrDeleteUsageReportsResponse' })

export type MdrDeleteUsageReportsResponse = typeof MdrDeleteUsageReportsResponseSchema.infer

export const MdrDetailResponseSchema = type({
  'cld?': type('string').describe('The destination number for a call, or the callee'),
  'cli?': type('string').describe(
    'The number associated with the person initiating the call, or the caller',
  ),
  'cost?': type('string').describe('Final cost. Cost is calculated as rate * parts'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Message sent time'),
  'currency?': type("'AUD' | 'CAD' | 'EUR' | 'GBP' | 'USD'").describe(
    'Currency of the rate and cost',
  ),
  'direction?': type('string').describe('Direction of message - inbound or outbound.'),
  'id?': type('string').describe('Id of message detail record'),
  'message_type?': type("'SMS' | 'MMS'").describe('Type of message'),
  'parts?': type('number').describe(
    'Number of parts this message has. Max number of character is 160. If message contains more characters then that it will be broken down in multiple parts',
  ),
  'profile_name?': type('string').describe(
    'Configured profile name. New profiles can be created and configured on Telnyx portal',
  ),
  'rate?': type('string').describe('Rate applied to the message'),
  'record_type?': 'string',
  'status?': type(
    "'GW_TIMEOUT' | 'DELIVERED' | 'DLR_UNCONFIRMED' | 'DLR_TIMEOUT' | 'RECEIVED' | 'GW_REJECT' | 'FAILED'",
  ).describe('Message status'),
}).configure({ ref: 'MdrDetailResponse' })

export type MdrDetailResponse = typeof MdrDetailResponseSchema.infer

export const MdrGetDetailReportByIdResponseSchema = type({
  'data?': MdrDetailReportResponseSchema,
}).configure({ ref: 'MdrGetDetailReportByIdResponse' })

export type MdrGetDetailReportByIdResponse = typeof MdrGetDetailReportByIdResponseSchema.infer

export const MdrGetDetailReportResponseSchema = type({
  'data?': type(MdrDetailReportResponseSchema).array(),
  'meta?': PaginationMetaSchema,
}).configure({ ref: 'MdrGetDetailReportResponse' })

export type MdrGetDetailReportResponse = typeof MdrGetDetailReportResponseSchema.infer

export const MdrGetDetailResponseSchema = type({
  'data?': type(MdrDetailResponseSchema).array(),
  'meta?': PaginationMetaSchema,
}).configure({ ref: 'MdrGetDetailResponse' })

export type MdrGetDetailResponse = typeof MdrGetDetailResponseSchema.infer

export const MdrGetSyncUsageReportResponseSchema = type({
  'data?': MdrUsageReportResponseSchema,
}).configure({ ref: 'MdrGetSyncUsageReportResponse' })

export type MdrGetSyncUsageReportResponse = typeof MdrGetSyncUsageReportResponseSchema.infer

export const MdrGetUsageReportsByIdResponseSchema = type({
  'data?': MdrUsageReportResponseSchema,
}).configure({ ref: 'MdrGetUsageReportsByIdResponse' })

export type MdrGetUsageReportsByIdResponse = typeof MdrGetUsageReportsByIdResponseSchema.infer

export const MdrGetUsageReportsResponseSchema = type({
  'data?': type(MdrUsageReportResponseSchema).array(),
  'meta?': PaginationMetaSchema,
}).configure({ ref: 'MdrGetUsageReportsResponse' })

export type MdrGetUsageReportsResponse = typeof MdrGetUsageReportsResponseSchema.infer

export const MessageBodySchema = type({
  'message_body?': type('string').describe(
    'Text of the message. This is available only for last 7 days',
  ),
  'record_type?': 'string',
}).configure({ ref: 'MessageBody' })

export type MessageBody = typeof MessageBodySchema.infer

export const MdrMessageBodyResponseSchema = type({ 'data?': MessageBodySchema }).configure({
  ref: 'MdrMessageBodyResponse',
})

export type MdrMessageBodyResponse = typeof MdrMessageBodyResponseSchema.infer

export const MdrPostDetailReportRequestSchema = type({
  'connections?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'directions?': type("'INBOUND' | 'OUTBOUND'").array(),
  end_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'filters?': type(FilterSchema).array(),
  'include_message_body?': 'boolean',
  'profiles?': 'string',
  'record_types?': type("'INCOMPLETE' | 'COMPLETED' | 'ERRORS'").array(),
  'report_name?': 'string',
  start_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'MdrPostDetailReportRequest' })

export type MdrPostDetailReportRequest = typeof MdrPostDetailReportRequestSchema.infer

export const MdrPostDetailReportResponseSchema = type({
  'data?': MdrDetailReportResponseSchema,
}).configure({ ref: 'MdrPostDetailReportResponse' })

export type MdrPostDetailReportResponse = typeof MdrPostDetailReportResponseSchema.infer

export const MdrPostUsageReportRequestSchema = type({
  aggregation_type: "'NO_AGGREGATION' | 'PROFILE' | 'TAGS'",
  end_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'profiles?': 'string',
  start_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'MdrPostUsageReportRequest' })

export type MdrPostUsageReportRequest = typeof MdrPostUsageReportRequestSchema.infer

export const MdrPostUsageReportsResponseSchema = type({
  'data?': MdrUsageReportResponseSchema,
}).configure({ ref: 'MdrPostUsageReportsResponse' })

export type MdrPostUsageReportsResponse = typeof MdrPostUsageReportsResponseSchema.infer

export const MediaFeaturesSchema = type({
  'accept_any_rtp_packets_enabled?': type('boolean').describe(
    'When enabled, Telnyx will accept RTP packets from any customer-side IP address and port, not just those to which Telnyx is sending RTP.',
  ),
  'media_handling_mode?': type("'default' | 'proxy'").describe(
    'Controls how media is handled for the phone number. default: media routed through Telnyx with transcode support. proxy: media routed through Telnyx with no transcode support.',
  ),
  'rtp_auto_adjust_enabled?': type('boolean').describe(
    'When RTP Auto-Adjust is enabled, the destination RTP address port will be automatically changed to match the source of the incoming RTP packets.',
  ),
  't38_fax_gateway_enabled?': type('boolean').describe(
    'Controls whether Telnyx will accept a T.38 re-INVITE for this phone number. Note that Telnyx will not send a T.38 re-INVITE; this option only controls whether one will be accepted.',
  ),
})
  .describe('The media features settings for a phone number.')
  .configure({ ref: 'MediaFeatures' })

export type MediaFeatures = typeof MediaFeaturesSchema.infer

export const MediaRequestBodySchema = type({
  media_content_type: type('string').describe('The content-type of the uplaoded media.'),
  upload_file: type('File').describe('The media to store with WhatsApp.'),
  whatsapp_user_id: type('string').describe("The user's WhatsApp ID."),
})
  .describe('')
  .configure({ ref: 'MediaRequestBody' })

export type MediaRequestBody = typeof MediaRequestBodySchema.infer

export const MediaResourceSchema = type({
  'created_at?': type('string').describe(
    'ISO 8601 formatted date of when the media resource was created',
  ),
  'expires_at?': type('string').describe(
    'ISO 8601 formatted date of when the media resource will expire and be deleted.',
  ),
  'media_name?': type('string').describe('Uniquely identifies a media resource.'),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date of when the media resource was last updated',
  ),
}).configure({ ref: 'MediaResource' })

export type MediaResource = typeof MediaResourceSchema.infer

export const MessageSchema = type({
  'id?': 'string',
  'record_type?': type("'whatsapp_message_id'").describe('Identifies the type of the resource.'),
})
  .describe('')
  .configure({ ref: 'Message' })

export type Message = typeof MessageSchema.infer

export const MessagingFeatureSetSchema = type(
  type({
    domestic_two_way: type('boolean').describe(
      'Send messages to and receive messages from numbers in the same country.',
    ),
    international_inbound: type('boolean').describe(
      'Receive messages from numbers in other countries.',
    ),
    international_outbound: type('boolean').describe(
      'Send messages to numbers in other countries.',
    ),
  }),
)
  .or('null')
  .describe(
    'The set of features available for a specific messaging use case (SMS or MMS). Features\ncan vary depending on the characteristics the phone number, as well as its current\nproduct configuration.\n',
  )
  .configure({ ref: 'MessagingFeatureSet' })

export type MessagingFeatureSet = typeof MessagingFeatureSetSchema.infer

export const MessagingHostedNumberOrderSchema = type({
  'id?': type('string.uuid').describe('Resource unique identifier.'),
  'messaging_profile_id?': type('string | null').describe(
    'Automatically associate the number with this messaging profile ID when the order is complete.',
  ),
  'phone_numbers?': type(HostedNumberSchema).array(),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'status?': "'failed' | 'pending' | 'successful'",
}).configure({ ref: 'MessagingHostedNumberOrder' })

export type MessagingHostedNumberOrder = typeof MessagingHostedNumberOrderSchema.infer

export const MessagingProfileSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was created.'),
  'enabled?': type('boolean').describe(
    'Specifies whether the messaging profile is enabled or not.',
  ),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'name?': type('string').describe('A user friendly name for the messaging profile.'),
  'number_pool_settings?': NumberPoolSettingsSchema,
  'record_type?': type("'messaging_profile'").describe('Identifies the type of the resource.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was updated.'),
  'url_shortener_settings?': UrlShortenerSettingsSchema,
  'v1_secret?': type('string').describe('Secret used to authenticate with v1 endpoints.'),
  'webhook_api_version?': type("'1' | '2' | '2010-04-01'").describe(
    'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
  ),
  'webhook_failover_url?': type('string.url | null').describe(
    'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
  ),
  'webhook_url?': type('string.url | null').describe(
    'The URL where webhooks related to this messaging profile will be sent.',
  ),
  'whitelisted_destinations?': type(
    type(
      type('string')
        .and(/^[A-Z]{2}$/)
        .describe('ISO 3166-1 alpha-2 country code.'),
    ).array(),
  )
    .or('null')
    .describe(
      'Destinations to which the messaging profile is allowed to send. If set to `null`, all destinations will be allowed. Setting a value of `["*"]` has the equivalent effect. The elements in the list must be valid ISO 3166-1 alpha-2 country codes.',
    ),
}).configure({ ref: 'MessagingProfile' })

export type MessagingProfile = typeof MessagingProfileSchema.infer

export const MessagingProfileMessageTypeMetricsSchema = type({
  'delivered?': type('number').describe('The number of outbound messages successfully delivered.'),
  'label?': type('string').describe('The metric type.'),
  'outbound_error_ratio?': type('number').describe(
    'The ratio of outbound messages sent that resulted in errors.',
  ),
  'received?': type('number').describe('The number of inbound messages received.'),
  'sent?': type('number').describe('The number of outbound messages sent.'),
}).configure({ ref: 'MessagingProfileMessageTypeMetrics' })

export type MessagingProfileMessageTypeMetrics =
  typeof MessagingProfileMessageTypeMetricsSchema.infer

export const MessagingProfileDetailedMetricSchema = type({
  'metrics?': type(MessagingProfileMessageTypeMetricsSchema).array(),
  'timestamp?': type('string').describe('The timestamp of the aggregated data.'),
}).configure({ ref: 'MessagingProfileDetailedMetric' })

export type MessagingProfileDetailedMetric = typeof MessagingProfileDetailedMetricSchema.infer

export const MessagingProfileHighLevelMetricsSchema = type({
  'inbound?': type({
    'received?': type('number').describe('The number of inbound messages received.'),
  }),
  'messaging_profile_id?': type('string.uuid').describe('Identifies the type of resource.'),
  'outbound?': type({
    'delivered?': type('number').describe(
      'The number of outbound messages successfully delivered.',
    ),
    'error_ratio?': type('number').describe('The ratio of messages sent that resulted in errors.'),
    'sent?': type('number').describe('The number of outbound messages sent.'),
  }),
  'phone_numbers?': type('number').describe(
    'The number of phone numbers associated with the messaging profile.',
  ),
  'record_type?': type("'messaging_profile_metrics'").describe(
    'Identifies the type of the resource.',
  ),
}).configure({ ref: 'MessagingProfileHighLevelMetrics' })

export type MessagingProfileHighLevelMetrics = typeof MessagingProfileHighLevelMetricsSchema.infer

export const MessagingProfileDetailedMetricsSchema = type({
  'detailed?': type(MessagingProfileDetailedMetricSchema).array(),
  'overview?': MessagingProfileHighLevelMetricsSchema,
}).configure({ ref: 'MessagingProfileDetailedMetrics' })

export type MessagingProfileDetailedMetrics = typeof MessagingProfileDetailedMetricsSchema.infer

export const MessagingUrlDomainSchema = type({
  'id?': 'string',
  'record_type?': 'string',
  'url_domain?': 'string',
  'use_case?': 'string',
}).configure({ ref: 'MessagingUrlDomain' })

export type MessagingUrlDomain = typeof MessagingUrlDomainSchema.infer

export const MetadataSchema = type({
  'page_number?': type('number').describe(
    'Current Page based on pagination settings (included when defaults are used.)',
  ),
  'page_size?': type('number').describe(
    'Number of results to return per page based on pagination settings (included when defaults are used.)',
  ),
  'total_pages?': type('number').describe('Total number of pages based on pagination settings'),
  'total_results?': type('number').describe('Total number of results'),
}).configure({ ref: 'Metadata' })

export type Metadata = typeof MetadataSchema.infer

export const MobileOperatorNetworkSchema = type({
  'country_code?': type('string').describe(
    'The mobile operator two-character (ISO 3166-1 alpha-2) origin country code.',
  ),
  'id?': type('string.uuid').describe('Identifies the resource.'),
  'mcc?': type('string').describe(
    "MCC stands for Mobile Country Code. It's a three decimal digit that identifies a country.<br/><br/>\nThis code is commonly seen joined with a Mobile Network Code (MNC) in a tuple that allows identifying a carrier known as PLMN (Public Land Mobile Network) code.",
  ),
  'mnc?': type('string').describe(
    "MNC stands for Mobile Network Code. It's a two to three decimal digits that identify a network.<br/><br/>\n This code is commonly seen joined with a Mobile Country Code (MCC) in a tuple that allows identifying a carrier known as PLMN (Public Land Mobile Network) code.",
  ),
  'name?': type('string').describe('The operator network name.'),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'tadig?': type('string').describe(
    'TADIG stands for Transferred Account Data Interchange Group. The TADIG code is a unique identifier for network operators in GSM mobile networks.',
  ),
}).configure({ ref: 'MobileOperatorNetwork' })

export type MobileOperatorNetwork = typeof MobileOperatorNetworkSchema.infer

export const MobileOperatorNetworkPreferencesRequestSchema = type({
  'mobile_operator_network_id?': type('string.uuid').describe(
    'The mobile operator network resource identification UUID.',
  ),
  'priority?': type('number.integer').describe(
    'It determines what is the priority of a specific operator network that should be assumed by a SIM card when connecting to a network. The highest priority is 0, the second highest is 1 and so on.',
  ),
})
  .describe('')
  .configure({ ref: 'MobileOperatorNetworkPreferencesRequest' })

export type MobileOperatorNetworkPreferencesRequest =
  typeof MobileOperatorNetworkPreferencesRequestSchema.infer

export const MobileOperatorNetworksPreferencesRequestSchema = type(
  MobileOperatorNetworkPreferencesRequestSchema,
)
  .array()
  .describe(
    'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
  )
  .configure({ ref: 'MobileOperatorNetworksPreferencesRequest' })

export type MobileOperatorNetworksPreferencesRequest =
  typeof MobileOperatorNetworksPreferencesRequestSchema.infer

export const MoneySchema = type({
  'amount?': 'string',
  'currency?': "'AUD' | 'CAD' | 'EUR' | 'GBP' | 'USD'",
}).configure({ ref: 'Money' })

export type Money = typeof MoneySchema.infer

export const NewBillingGroupSchema = type({
  'name?': type('string').describe('A name for the billing group'),
}).configure({ ref: 'NewBillingGroup' })

export type NewBillingGroup = typeof NewBillingGroupSchema.infer

export const NewLedgerBillingGroupReportSchema = type({
  'month?': type('number.integer').describe('Month of the ledger billing group report'),
  'year?': type('number.integer').describe('Year of the ledger billing group report'),
}).configure({ ref: 'NewLedgerBillingGroupReport' })

export type NewLedgerBillingGroupReport = typeof NewLedgerBillingGroupReportSchema.infer

export const NotificationChannelSchema = type({
  'channel_destination?': type('string').describe(
    'The destination associated with the channel type.',
  ),
  'channel_type_id?': type("'sms' | 'voice' | 'email' | 'webhook'").describe('A Channel Type ID'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was created.'),
  'id?': type('string').describe('A UUID.'),
  'notification_profile_id?': type('string').describe(
    'A UUID reference to the associated Notification Profile.',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was updated.'),
})
  .describe('A Notification Channel')
  .configure({ ref: 'NotificationChannel' })

export type NotificationChannel = typeof NotificationChannelSchema.infer

export const NotificationEventSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was created.'),
  'enabled?': 'boolean',
  'id?': type('string').describe('A UUID.'),
  'name?': type('string').describe('A human readable name.'),
  'notification_category?': 'string',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was updated.'),
})
  .describe('An object representing the available notifications.')
  .configure({ ref: 'NotificationEvent' })

export type NotificationEvent = typeof NotificationEventSchema.infer

export const NotificationEventConditionSchema = type({
  'allow_multiple_channels?': type('boolean').describe(
    'Dictates whether a notification channel id needs to be provided when creating a notficiation setting.',
  ),
  'associated_record_type?': "'account' | 'phone_number'",
  'asynchronous?': type('boolean').describe(
    'Dictates whether a notification setting will take effect immediately.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was created.'),
  'description?': 'string',
  'enabled?': 'boolean',
  'id?': type('string').describe('A UUID.'),
  'name?': 'string',
  'notification_event_id?': 'string',
  'parameters?': type(
    type({ 'data_type?': 'string', 'name?': 'string', 'optional?': 'boolean' }),
  ).array(),
  'supported_channels?': type('string[]').describe(
    'Dictates the supported notification channel types that can be emitted.',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was updated.'),
}).configure({ ref: 'NotificationEventCondition' })

export type NotificationEventCondition = typeof NotificationEventConditionSchema.infer

export const NotificationProfileSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was created.'),
  'id?': type('string').describe('A UUID.'),
  'name?': type('string').describe('A human readable name.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was updated.'),
})
  .describe('A Collection of Notification Channels')
  .configure({ ref: 'NotificationProfile' })

export type NotificationProfile = typeof NotificationProfileSchema.infer

export const NotificationSettingSchema = type({
  'associated_record_type?': 'string',
  'associated_record_type_value?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was created.'),
  'id?': type('string').describe('A UUID.'),
  'notification_channel_id?': type('string').describe(
    'A UUID reference to the associated Notification Channel.',
  ),
  'notification_event_condition_id?': type('string').describe(
    'A UUID reference to the associated Notification Event Condition.',
  ),
  'notification_profile_id?': type('string').describe(
    'A UUID reference to the associated Notification Profile.',
  ),
  'parameters?': type(type({ 'name?': 'string', 'value?': 'string' })).array(),
  'status?': type(
    "'enabled' | 'enable-received' | 'enable-pending' | 'enable-submtited' | 'delete-received' | 'delete-pending' | 'delete-submitted' | 'deleted'",
  ).describe('Most preferences apply immediately; however, other may needs to propagate.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was updated.'),
}).configure({ ref: 'NotificationSetting' })

export type NotificationSetting = typeof NotificationSettingSchema.infer

export const NumberBlockOrderSchema = type({
  'connection_id?': type('string').describe(
    'Identifies the connection associated to all numbers in the phone number block.',
  ),
  'created_at?': type('string').describe(
    'An ISO 8901 datetime string denoting when the number order was created.',
  ),
  'customer_reference?': type('string').describe(
    'A customer reference string for customer look ups.',
  ),
  'id?': 'string.uuid',
  'messaging_profile_id?': type('string').describe(
    'Identifies the messaging profile associated to all numbers in the phone number block.',
  ),
  'phone_numbers_count?': type('number.integer').describe(
    'The count of phone numbers in the number order.',
  ),
  'range?': type('number.integer').describe('The phone number range included in the block.'),
  'record_type?': 'string',
  'requirements_met?': type('boolean').describe(
    'True if all requirements are met for every phone number, false otherwise.',
  ),
  'starting_number?': type('string').describe('Starting phone number block'),
  'status?': type("'pending' | 'success' | 'failure'").describe('The status of the order.'),
  'updated_at?': type('string').describe(
    'An ISO 8901 datetime string for when the number order was updated.',
  ),
}).configure({ ref: 'NumberBlockOrder' })

export type NumberBlockOrder = typeof NumberBlockOrderSchema.infer

export const NumberHealthMetricsSchema = type({
  inbound_outbound_ratio: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The ratio of messages received to the number of messages sent.'),
  message_count: type('number.integer').describe(
    'The number of messages analyzed for the health metrics.',
  ),
  spam_ratio: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The ratio of messages blocked for spam to the number of messages attempted.'),
  success_ratio: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The ratio of messages sucessfully delivered to the number of messages attempted.'),
})
  .describe("High level health metrics about the number and it's messaging sending patterns.\n")
  .configure({ ref: 'NumberHealthMetrics' })

export type NumberHealthMetrics = typeof NumberHealthMetricsSchema.infer

export const PortabilitySchema = type({
  'altspid?': type('string').describe(
    'Alternative SPID (Service Provider ID). Often used when a carrier is using a number from another carrier',
  ),
  'altspid_carrier_name?': type('string').describe('Alternative service provider name'),
  'altspid_carrier_type?': type('string').describe('Alternative service provider type'),
  'city?': type('string').describe(
    'City name extracted from the locality in the Local Exchange Routing Guide (LERG) database',
  ),
  'line_type?': type('string').describe('Type of number'),
  'lrn?': type('string').describe(
    'Local Routing Number, if assigned to the requested phone number',
  ),
  'ocn?': type('string').describe(
    'Operating Company Name (OCN) as per the Local Exchange Routing Guide (LERG) database',
  ),
  'ported_date?': type('string').describe(
    'ISO-formatted date when the requested phone number has been ported',
  ),
  'ported_status?': type("'Y' | 'N' | ''").describe(
    'Indicates whether or not the requested phone number has been ported',
  ),
  'spid?': type('string').describe('SPID (Service Provider ID)'),
  'spid_carrier_name?': type('string').describe('Service provider name'),
  'spid_carrier_type?': type('string').describe('Service provider type'),
  'state?': 'string',
}).configure({ ref: 'Portability' })

export type Portability = typeof PortabilitySchema.infer

export const NumberLookupRecordSchema = type({
  'caller_name?': CallerNameSchema,
  'carrier?': CarrierSchema,
  'country_code?': type('string').describe(
    'Region code that matches the specific country calling code',
  ),
  'fraud?': type('string').describe('Unused'),
  'national_format?': type('string').describe(
    'Hyphen-separated national number, preceded by the national destination code (NDC), with a 0 prefix, if an NDC is found',
  ),
  'phone_number?': type('string').describe('E164-formatted phone number'),
  'portability?': PortabilitySchema,
  'record_type?': type('string').describe('Identifies the type of record'),
}).configure({ ref: 'NumberLookupRecord' })

export type NumberLookupRecord = typeof NumberLookupRecordSchema.infer

export const NumberOrderSchema = type({
  'billing_group_id?': type('string').describe(
    'Identifies the messaging profile associated with the phone number.',
  ),
  'connection_id?': type('string').describe(
    'Identifies the connection associated with this phone number.',
  ),
  'created_at?': type('string').describe(
    'An ISO 8901 datetime string denoting when the number order was created.',
  ),
  'customer_reference?': type('string').describe(
    'A customer reference string for customer look ups.',
  ),
  'id?': 'string.uuid',
  'messaging_profile_id?': type('string').describe(
    'Identifies the messaging profile associated with the phone number.',
  ),
  'phone_numbers_count?': type('number.integer').describe(
    'The count of phone numbers in the number order.',
  ),
  'record_type?': 'string',
  'requirements_met?': type('boolean').describe(
    'True if all requirements are met for every phone number, false otherwise.',
  ),
  'status?': type("'pending' | 'success' | 'failure'").describe('The status of the order.'),
  'updated_at?': type('string').describe(
    'An ISO 8901 datetime string for when the number order was updated.',
  ),
}).configure({ ref: 'NumberOrder' })

export type NumberOrder = typeof NumberOrderSchema.infer

export const NumberOrderBlockEventSchema = type({ 'data?': NumberBlockOrderSchema }).configure({
  ref: 'NumberOrderBlockEvent',
})

export type NumberOrderBlockEvent = typeof NumberOrderBlockEventSchema.infer

export const NumberOrderDocumentSchema = type({
  'created_at?': type('string').describe(
    'An ISO 8901 datetime string denoting when the number order document was uploaded.',
  ),
  'customer_reference?': type('string').describe(
    'A customer reference string for customer look ups.',
  ),
  'file_id?': type('string').describe(
    'The id of the file to associate as a number order document.',
  ),
  'id?': 'string.uuid',
  'record_type?': 'string',
  'requirement_type?': "'address_proof' | 'identification' | 'reg_form'",
  'requirements_id?': type('string').describe('Unique id for a requirement.'),
}).configure({ ref: 'NumberOrderDocument' })

export type NumberOrderDocument = typeof NumberOrderDocumentSchema.infer

export const NumberOrderPhoneNumberSchema = type({
  'country_code?': 'string',
  'id?': 'string.uuid',
  'order_request_id?': 'string.uuid',
  'phone_number?': 'string',
  'phone_number_type?': "'local' | 'toll-free' | 'mobile' | 'national' | 'shared-cost'",
  'record_type?': 'string',
  'regulatory_requirements?': type(PhoneNumberRegulatoryRequirementSchema).array(),
  'requirements_met?': type('boolean').describe(
    'True if all requirements are met for a phone number, false otherwise.',
  ),
  'status?': type("'pending' | 'success' | 'failure'").describe(
    'The status of the phone number in the order.',
  ),
  'sub_number_order_id?': 'string.uuid',
}).configure({ ref: 'NumberOrderPhoneNumber' })

export type NumberOrderPhoneNumber = typeof NumberOrderPhoneNumberSchema.infer

export const NumberOrderWithPhoneNumbersSchema = type(NumberOrderSchema)
  .and(type({ 'phone_numbers?': type(PhoneNumberSchema).array() }))
  .configure({ ref: 'NumberOrderWithPhoneNumbers' })

export type NumberOrderWithPhoneNumbers = typeof NumberOrderWithPhoneNumbersSchema.infer

export const NumberOrderedSchema = type({
  'event_type?': type('string').describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was created.'),
  'payload?': NumberOrderSchema,
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'NumberOrdered' })

export type NumberOrdered = typeof NumberOrderedSchema.infer

export const NumberOrderedEventSchema = type({ 'data?': NumberOrderedSchema }).configure({
  ref: 'NumberOrderedEvent',
})

export type NumberOrderedEvent = typeof NumberOrderedEventSchema.infer

export const NumberReservationSchema = type({
  'created_at?': type('string').describe(
    'An ISO 8901 datetime string denoting when the numbers reservation was created.',
  ),
  'customer_reference?': type('string').describe(
    'A customer reference string for customer look ups.',
  ),
  'id?': 'string.uuid',
  'phone_numbers?': type(ReservedPhoneNumberSchema).array(),
  'record_type?': 'string',
  'status?': type("'pending' | 'success' | 'failure'").describe(
    'The status of the entire reservation.',
  ),
  'updated_at?': type('string').describe(
    'An ISO 8901 datetime string for when the number reservation was updated.',
  ),
}).configure({ ref: 'NumberReservation' })

export type NumberReservation = typeof NumberReservationSchema.infer

export const OutboundMessagePayloadSchema = type({
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the message was finalized.'),
  'cost?': type(
    type({
      'amount?': type('string').describe('The amount deducted from your account.'),
      'currency?': type('string').describe('The ISO 4217 currency identifier.'),
    }),
  ).or('null'),
  'direction?': type("'outbound'").describe(
    'The direction of the message. Inbound messages are sent to you whereas outbound messages are sent from you.',
  ),
  'encoding?': type('string').describe('Encoding scheme used for the message body.'),
  'errors?': type(ErrorSchema)
    .array()
    .describe(
      'These errors may point at addressees when referring to unsuccessful/unconfirmed delivery statuses.',
    ),
  'from?': type({
    'carrier?': type('string').describe('The carrier of the receiver.'),
    'line_type?': type(
      "'Wireline' | 'Wireless' | 'VoWiFi' | 'VoIP' | 'Pre-Paid Wireless' | ''",
    ).describe('The line-type of the receiver.'),
    'phone_number?': type('string').describe(
      'Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short code).',
    ),
  }),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'media?': type(
    type({
      'content_type?': type('string | null').describe('The MIME type of the requested media.'),
      'sha256?': type('string | null').describe('The SHA256 hash of the requested media.'),
      'size?': type('number.integer | null').describe('The size of the requested media.'),
      'url?': type('string.url').describe('The url of the media requested to be sent.'),
    }),
  ).array(),
  'messaging_profile_id?': type('string').describe('Unique identifier for a messaging profile.'),
  'organization_id?': type('string.uuid').describe(
    'The id of the organization the messaging profile belongs to.',
  ),
  'parts?': type('number.integer >= 1 & number.integer <= 10').describe(
    "Number of parts into which the message's body must be split.",
  ),
  'received_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the message request was received.'),
  'record_type?': type("'message'").describe('Identifies the type of the resource.'),
  'sent_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the message was sent.'),
  'subject?': type('string | null').describe('Subject of multimedia message'),
  'tags?': type('string[]').describe('Tags associated with the resource.'),
  'text?': type('string').describe(
    'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
  ),
  'to?': type(
    type({
      'carrier?': type('string').describe('The carrier of the receiver.'),
      'line_type?': type(
        "'Wireline' | 'Wireless' | 'VoWiFi' | 'VoIP' | 'Pre-Paid Wireless' | ''",
      ).describe('The line-type of the receiver.'),
      'phone_number?': type('string').describe(
        'Receiving address (+E.164 formatted phone number or short code).',
      ),
      'status?': type(
        "'queued' | 'sending' | 'sent' | 'expired' | 'sending_failed' | 'delivery_unconfirmed' | 'delivered' | 'delivery_failed'",
      ).describe('The delivery status of the message.'),
    }),
  ).array(),
  'type?': type("'SMS' | 'MMS'").describe('The type of message.'),
  'valid_until?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "Message must be out of the queue by this time or else it will be discarded and marked as 'sending_failed'. Once the message moves out of the queue, this field will be nulled",
    ),
  'webhook_failover_url?': type('string.url | null').describe(
    'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
  ),
  'webhook_url?': type('string.url | null').describe(
    'The URL where webhooks related to this message will be sent.',
  ),
}).configure({ ref: 'OutboundMessagePayload' })

export type OutboundMessagePayload = typeof OutboundMessagePayloadSchema.infer

export const OutboundMessageSchema = type({
  'event_type?': type("'message.sent' | 'message.finalized'").describe(
    'The type of event being delivered.',
  ),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was created.'),
  'payload?': OutboundMessagePayloadSchema,
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'OutboundMessage' })

export type OutboundMessage = typeof OutboundMessageSchema.infer

export const OutboundMessageEventSchema = type({
  'data?': OutboundMessageSchema,
  'meta?': type({
    'attempt?': type('number.integer').describe('Number of attempts to deliver the webhook event.'),
    'delivered_to?': type('string.url').describe('The webhook URL the event was delivered to.'),
  }),
}).configure({ ref: 'OutboundMessageEvent' })

export type OutboundMessageEvent = typeof OutboundMessageEventSchema.infer

export const OutboundVoiceProfileSchema = type({
  'billing_group_id?': type('string.uuid | null').describe(
    'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
  ),
  'call_recording?': OutboundCallRecordingSchema,
  'concurrent_call_limit?': type('number.integer | null').describe(
    'Must be no more than your global concurrent call limit. Null means no limit.',
  ),
  'connections_count?': type('number.integer').describe(
    'Amount of connections associated with this outbound voice profile.',
  ),
  'created_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was created.',
  ),
  'daily_spend_limit?': type('string').describe(
    'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
  ),
  'daily_spend_limit_enabled?': type('boolean').describe(
    'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
  ),
  'enabled?': type('boolean').describe(
    'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
  ),
  'id?': type('string').describe('Identifies the resource.'),
  'max_destination_rate?': type('number').describe(
    'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .describe('A user-supplied name to help with organization.'),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'service_plan?': ServicePlanSchema,
  'tags?': 'string[]',
  'traffic_type?': TrafficTypeSchema,
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was updated.',
  ),
  'usage_payment_method?': UsagePaymentMethodSchema,
  'whitelisted_destinations?': type('string[]').describe(
    'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
  ),
}).configure({ ref: 'OutboundVoiceProfile' })

export type OutboundVoiceProfile = typeof OutboundVoiceProfileSchema.infer

export const PaginationMetaSimpleSchema = type({
  'page_number?': 'number.integer',
  'page_size?': 'number.integer',
  'total_pages?': 'number.integer',
  'total_results?': 'number.integer',
}).configure({ ref: 'PaginationMetaSimple' })

export type PaginationMetaSimple = typeof PaginationMetaSimpleSchema.infer

export const ParticipantSchema = type({
  call_control_id: type('string').describe(
    'Call Control ID associated with the partiipant of the conference',
  ),
  call_leg_id: type('string').describe(
    'Uniquely identifies the call leg associated with the participant',
  ),
  conference: type({
    'id?': type('string').describe('Uniquely identifies the conference'),
    'name?': type('string').describe('Name of the conference'),
  }).describe('Info about the conference that the participant is in'),
  created_at: type('string').describe(
    'ISO 8601 formatted date of when the participant was created',
  ),
  end_conference_on_exit: type('boolean').describe(
    'Whether the conference will end and all remaining participants be hung up after the participant leaves the conference.',
  ),
  id: type('string').describe('Uniquely identifies the participant'),
  muted: type('boolean').describe('Whether the participant is muted.'),
  on_hold: type('boolean').describe('Whether the participant is put on_hold.'),
  record_type: "'participant'",
  soft_end_conference_on_exit: type('boolean').describe(
    'Whether the conference will end after the participant leaves the conference.',
  ),
  status: type("'joining' | 'joined' | 'left'").describe(
    'The status of the participant with respect to the lifecycle within the conference',
  ),
  updated_at: type('string').describe(
    'ISO 8601 formatted date of when the participant was last updated',
  ),
  whisper_call_control_ids: type('string[]').describe(
    'Array of unique call_control_ids the participant can whisper to..',
  ),
}).configure({ ref: 'Participant' })

export type Participant = typeof ParticipantSchema.infer

export const PauseRecordingRequestSchema = type({
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
}).configure({ ref: 'PauseRecordingRequest' })

export type PauseRecordingRequest = typeof PauseRecordingRequestSchema.infer

export const PhoneNumberBlocksJobFailedOperationSchema = type({
  'errors?': type(ErrorSchema).array(),
  'id?': type('string').describe("The phone number's ID"),
  'phone_number?': type(/^\+[1-9]\d{6,14}$/).describe('The phone number in e164 format.'),
}).configure({ ref: 'PhoneNumberBlocksJobFailedOperation' })

export type PhoneNumberBlocksJobFailedOperation =
  typeof PhoneNumberBlocksJobFailedOperationSchema.infer

export const PhoneNumberBlocksJobSuccessfulOperationSchema = type({
  'id?': type('string').describe("The phone number's ID"),
  'phone_number?': type(/^\+[1-9]\d{6,14}$/).describe('The phone number in e164 format.'),
}).configure({ ref: 'PhoneNumberBlocksJobSuccessfulOperation' })

export type PhoneNumberBlocksJobSuccessfulOperation =
  typeof PhoneNumberBlocksJobSuccessfulOperationSchema.infer

export const PhoneNumberBlocksJobSchema = type({
  'created_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was created.',
  ),
  'etc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'ISO 8601 formatted date indicating when the estimated time of completion of the background job.',
  ),
  'failed_operations?': type(PhoneNumberBlocksJobFailedOperationSchema).array(),
  'id?': type('string.uuid').describe('Identifies the resource.'),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'status?': type("'pending' | 'in_progress' | 'completed' | 'failed'").describe(
    'Indicates the completion status of the background operation.',
  ),
  'successful_operations?': type(
    PhoneNumberBlocksJobSuccessfulOperationSchema.describe(
      'The phone numbers successfully updated.',
    ),
  ).array(),
  'type?': type("'delete_phone_number_block'").describe(
    'Identifies the type of the background job.',
  ),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was updated.',
  ),
}).configure({ ref: 'PhoneNumberBlocksJob' })

export type PhoneNumberBlocksJob = typeof PhoneNumberBlocksJobSchema.infer

export const PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema = type({
  phone_number_block_id: 'string',
}).configure({ ref: 'PhoneNumberBlocksJobDeletePhoneNumberBlockRequest' })

export type PhoneNumberBlocksJobDeletePhoneNumberBlockRequest =
  typeof PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema.infer

export const PhoneNumberDeletedDetailedSchema = type({
  'billing_group_id?': type('string').describe(
    'Identifies the billing group associated with the phone number.',
  ),
  'call_forwarding_enabled?': type('boolean').describe(
    'Indicates if call forwarding will be enabled for this number if forwards_to and forwarding_type are filled in. Defaults to true for backwards compatibility with APIV1 use of numbers endpoints.',
  ),
  'call_recording_enabled?': type('boolean').describe(
    'Indicates whether call recording is enabled for this number.',
  ),
  'caller_id_name_enabled?': type('boolean').describe(
    'Indicates whether caller ID is enabled for this number.',
  ),
  'cnam_listing_enabled?': type('boolean').describe(
    'Indicates whether a CNAM listing is enabled for this number.',
  ),
  'connection_id?': type('string').describe(
    'Identifies the connection associated with the phone number.',
  ),
  'connection_name?': type('string').describe(
    'The user-assigned name of the connection to be associated with this phone number.',
  ),
  'created_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the time it took to activate after the purchase.',
  ),
  'customer_reference?': type('string').describe(
    'A customer reference string for customer look ups.',
  ),
  'emergency_address_id?': type('string').describe(
    'Identifies the emergency address associated with the phone number.',
  ),
  'emergency_enabled?': type('boolean').describe(
    'Indicates whether emergency services are enabled for this number.',
  ),
  'external_pin?': type('string').describe(
    'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, Telnyx will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
  ),
  'id?': IntIdSchema,
  'messaging_profile_id?': type('string').describe(
    'Identifies the messaging profile associated with the phone number.',
  ),
  'messaging_profile_name?': type('string').describe(
    'The name of the messaging profile associated with the phone number.',
  ),
  'number_level_routing?': type("'enabled' | 'disabled'").describe(
    'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
  ),
  'phone_number?': type('string').describe(
    'The +E.164-formatted phone number associated with this record.',
  ),
  'phone_number_type?': type("'longcode' | 'tollfree'").describe("The phone number's type."),
  'purchased_at?': type('string').describe(
    'ISO 8601 formatted date indicating the time the request was made to purchase the number.',
  ),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'status?': type(
    "'purchase-pending' | 'purchase-failed' | 'port-pending' | 'port-failed' | 'active' | 'deleted' | 'emergency-only' | 'ported-out' | 'port-out-pending'",
  ).describe("The phone number's current status."),
  't38_fax_gateway_enabled?': type('boolean').describe(
    'Indicates whether T38 Fax Gateway for inbound calls to this number.',
  ),
  'tags?': type('string[]').describe(
    'A list of user-assigned tags to help manage the phone number.',
  ),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was updated.',
  ),
}).configure({ ref: 'PhoneNumberDeletedDetailed' })

export type PhoneNumberDeletedDetailed = typeof PhoneNumberDeletedDetailedSchema.infer

export const PhoneNumberDetailedSchema = type({
  'billing_group_id?': type('string').describe(
    'Identifies the billing group associated with the phone number.',
  ),
  'call_forwarding_enabled?': type('boolean').describe(
    'Indicates if call forwarding will be enabled for this number if forwards_to and forwarding_type are filled in. Defaults to true for backwards compatibility with APIV1 use of numbers endpoints.',
  ),
  'call_recording_enabled?': type('boolean').describe(
    'Indicates whether call recording is enabled for this number.',
  ),
  'caller_id_name_enabled?': type('boolean').describe(
    'Indicates whether caller ID is enabled for this number.',
  ),
  'cnam_listing_enabled?': type('boolean').describe(
    'Indicates whether a CNAM listing is enabled for this number.',
  ),
  'connection_id?': type('string').describe(
    'Identifies the connection associated with the phone number.',
  ),
  'connection_name?': type('string').describe(
    'The user-assigned name of the connection to be associated with this phone number.',
  ),
  'created_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was created.',
  ),
  'customer_reference?': type('string').describe(
    'A customer reference string for customer look ups.',
  ),
  'emergency_address_id?': type('string').describe(
    'Identifies the emergency address associated with the phone number.',
  ),
  'emergency_enabled?': type('boolean').describe(
    'Indicates whether emergency services are enabled for this number.',
  ),
  'external_pin?': type('string').describe(
    'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, Telnyx will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
  ),
  'id?': IntIdSchema,
  'messaging_profile_id?': type('string').describe(
    'Identifies the messaging profile associated with the phone number.',
  ),
  'messaging_profile_name?': type('string').describe(
    'The name of the messaging profile associated with the phone number.',
  ),
  'number_level_routing?': type("'enabled' | 'disabled'").describe(
    'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
  ),
  'phone_number?': type('string').describe(
    'The +E.164-formatted phone number associated with this record.',
  ),
  'phone_number_type?': type("'longcode' | 'tollfree'").describe("The phone number's type."),
  'purchased_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was purchased.',
  ),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'status?': type(
    "'purchase-pending' | 'purchase-failed' | 'port-pending' | 'port-failed' | 'active' | 'deleted' | 'emergency-only' | 'ported-out' | 'port-out-pending'",
  ).describe("The phone number's current status."),
  't38_fax_gateway_enabled?': type('boolean').describe(
    'Indicates whether T38 Fax Gateway for inbound calls to this number.',
  ),
  'tags?': type('string[]').describe(
    'A list of user-assigned tags to help manage the phone number.',
  ),
}).configure({ ref: 'PhoneNumberDetailed' })

export type PhoneNumberDetailed = typeof PhoneNumberDetailedSchema.infer

export const PhoneNumberEnableEmergencyRequestSchema = type({
  emergency_address_id: type('string').describe(
    'Identifies the address to be used with emergency services.',
  ),
  emergency_enabled: type('boolean').describe(
    'Indicates whether to enable emergency services on this number.',
  ),
}).configure({ ref: 'PhoneNumberEnableEmergencyRequest' })

export type PhoneNumberEnableEmergencyRequest = typeof PhoneNumberEnableEmergencyRequestSchema.infer

export const PhoneNumberWithMessagingSettingsSchema = type({
  'country_code?': type('string')
    .and(/^[A-Z]{2}$/)
    .describe('ISO 3166-1 alpha-2 country code.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was created.'),
  'eligible_messaging_products?': type('string[]').describe(
    'The messaging products that this number can be registered to use',
  ),
  'features?': type({ 'mms?': MessagingFeatureSetSchema, 'sms?': MessagingFeatureSetSchema }),
  'health?': NumberHealthMetricsSchema,
  'id?': type('string').describe('Identifies the type of resource.'),
  'messaging_product?': type('string').describe(
    'The messaging product that the number is registered to use',
  ),
  'messaging_profile_id?': type('string | null').describe(
    'Unique identifier for a messaging profile.',
  ),
  'phone_number?': type(/^\+[1-9]\d{6,14}$/).describe('+E.164 formatted phone number.'),
  'record_type?': type("'messaging_phone_number' | 'messaging_settings'").describe(
    'Identifies the type of the resource.',
  ),
  'traffic_type?': type('string').describe(
    'The messaging traffic or use case for which the number is currently configured.',
  ),
  'type?': type(
    "'long-code' | 'toll-free' | 'short-code' | 'longcode' | 'tollfree' | 'shortcode'",
  ).describe('The type of the phone number'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was updated.'),
}).configure({ ref: 'PhoneNumberWithMessagingSettings' })

export type PhoneNumberWithMessagingSettings = typeof PhoneNumberWithMessagingSettingsSchema.infer

export const PhoneNumberWithVoiceSettingsSchema = type({
  'call_forwarding?': CallForwardingSchema,
  'call_recording?': CallRecordingSchema,
  'cnam_listing?': CnamListingSchema,
  'connection_id?': type('string').describe(
    'Identifies the connection associated with this phone number.',
  ),
  'customer_reference?': type('string').describe(
    'A customer reference string for customer look ups.',
  ),
  'emergency?': EmergencySettingsSchema,
  'id?': type('string').describe('Identifies the type of resource.'),
  'media_features?': MediaFeaturesSchema,
  'phone_number?': type('string').describe('The phone number in +E164 format.'),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'tech_prefix_enabled?': type('boolean').describe(
    'Controls whether a tech prefix is enabled for this phone number.',
  ),
  'translated_number?': type('string').describe(
    'This field allows you to rewrite the destination number of an inbound call before the call is routed to you. The value of this field may be any alphanumeric value, and the value will replace the number originally dialed.',
  ),
  'usage_payment_method?': type("'pay-per-minute' | 'channel'").describe(
    'Controls whether a number is billed per minute or uses your concurrent channels.',
  ),
}).configure({ ref: 'PhoneNumberWithVoiceSettings' })

export type PhoneNumberWithVoiceSettings = typeof PhoneNumberWithVoiceSettingsSchema.infer

export const PhoneNumbersBulkUpdateErrorSchema = type({
  'errors?': type(ErrorSchema).array(),
  'phone_number?': type(/^\+[1-9]\d{6,14}$/).describe('The phone number in e164 format.'),
}).configure({ ref: 'PhoneNumbersBulkUpdateError' })

export type PhoneNumbersBulkUpdateError = typeof PhoneNumbersBulkUpdateErrorSchema.infer

export const PhoneNumbersJobFailedOperationSchema = type({
  'errors?': type(ErrorSchema).array(),
  'id?': type('string').describe("The phone number's ID"),
  'phone_number?': type(/^\+[1-9]\d{6,14}$/).describe('The phone number in e164 format.'),
}).configure({ ref: 'PhoneNumbersJobFailedOperation' })

export type PhoneNumbersJobFailedOperation = typeof PhoneNumbersJobFailedOperationSchema.infer

export const PhoneNumbersJobPendingOperationSchema = type({
  'id?': type('string').describe("The phone number's ID"),
  'phone_number?': type(/^\+[1-9]\d{6,14}$/).describe('The phone number in e164 format.'),
}).configure({ ref: 'PhoneNumbersJobPendingOperation' })

export type PhoneNumbersJobPendingOperation = typeof PhoneNumbersJobPendingOperationSchema.infer

export const PhoneNumbersJobSuccessfulOperationSchema = type({
  'id?': type('string').describe("The phone number's ID"),
  'phone_number?': type(/^\+[1-9]\d{6,14}$/).describe('The phone number in e164 format.'),
}).configure({ ref: 'PhoneNumbersJobSuccessfulOperation' })

export type PhoneNumbersJobSuccessfulOperation =
  typeof PhoneNumbersJobSuccessfulOperationSchema.infer

export const PhoneNumbersJobSchema = type({
  'created_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was created.',
  ),
  'etc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'ISO 8601 formatted date indicating when the estimated time of completion of the background job.',
  ),
  'failed_operations?': type(PhoneNumbersJobFailedOperationSchema).array(),
  'id?': type('string.uuid').describe('Identifies the resource.'),
  'pending_operations?': type(
    PhoneNumbersJobPendingOperationSchema.describe(
      'The phone numbers pending confirmation on update results. Entries in this list are transient, and will be moved to either successful_operations or failed_operations once the processing is done.',
    ),
  ).array(),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'status?': type("'pending' | 'in_progress' | 'completed' | 'failed' | 'expired'").describe(
    'Indicates the completion status of the background update.',
  ),
  'successful_operations?': type(
    PhoneNumbersJobSuccessfulOperationSchema.describe('The phone numbers successfully updated.'),
  ).array(),
  'type?': type(
    "'update_emergency_settings' | 'delete_phone_numbers' | 'update_phone_numbers'",
  ).describe('Identifies the type of the background job.'),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date indicating when the resource was updated.',
  ),
}).configure({ ref: 'PhoneNumbersJob' })

export type PhoneNumbersJob = typeof PhoneNumbersJobSchema.infer

export const PhoneNumbersJobDeletePhoneNumbersRequestSchema = type({
  phone_numbers: type(type('string').describe('The phone numbers or IDs to be updated.')).array(),
}).configure({ ref: 'PhoneNumbersJobDeletePhoneNumbersRequest' })

export type PhoneNumbersJobDeletePhoneNumbersRequest =
  typeof PhoneNumbersJobDeletePhoneNumbersRequestSchema.infer

export const PhoneNumbersJobUpdateEmergencySettingsRequestSchema = type({
  emergency_address_id: type('string').describe(
    'Identifies the address to be used with emergency services.',
  ),
  emergency_enabled: type('boolean').describe(
    'Indicates whether to enable emergency services on this number.',
  ),
  phone_numbers: type(type('string').describe('The phone numbers or IDs to be updated.')).array(),
}).configure({ ref: 'PhoneNumbersJobUpdateEmergencySettingsRequest' })

export type PhoneNumbersJobUpdateEmergencySettingsRequest =
  typeof PhoneNumbersJobUpdateEmergencySettingsRequestSchema.infer

export const PhoneNumbersJobUpdatePhoneNumbersRequestSchema = type({
  'billing_group_id?': type('string').describe(
    'Identifies the billing group associated with the phone number.',
  ),
  'connection_id?': type('string').describe(
    'Identifies the connection associated with the phone number.',
  ),
  'customer_reference?': type('string').describe(
    'A customer reference string for customer look ups.',
  ),
  'external_pin?': type('string').describe(
    'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, we will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
  ),
  phone_numbers: type('string[]').describe(
    'Array of phone number ids and/or phone numbers in E164 format to update',
  ),
  'tags?': type('string[]').describe(
    'A list of user-assigned tags to help organize phone numbers.',
  ),
}).configure({ ref: 'PhoneNumbersJobUpdatePhoneNumbersRequest' })

export type PhoneNumbersJobUpdatePhoneNumbersRequest =
  typeof PhoneNumbersJobUpdatePhoneNumbersRequestSchema.infer

export const PlayAudioUrlRequestSchema = type({
  'audio_url?': type('string').describe(
    'The URL of a file to be played back on the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
  ),
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
  'loop?': LoopcountSchema.describe(
    'The number of times the audio file should be played. If supplied, the value must be an integer between 1 and 100, or the special string `infinity` for an endless loop.',
  ),
  'media_name?': type('string').describe(
    'The media_name of a file to be played back on the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
  ),
  'overlay?': type('boolean').describe(
    'When enabled, audio will be mixed on top of any other audio that is actively being played back. Note that `overlay: true` will only work if there is another audio file already being played on the call.',
  ),
  'stop?': type('string').describe(
    'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
  ),
  'target_legs?': type('string').describe(
    'Specifies the leg or legs on which audio will be played. If supplied, the value must be either `self`, `opposite` or `both`.',
  ),
}).configure({ ref: 'PlayAudioUrlRequest' })

export type PlayAudioUrlRequest = typeof PlayAudioUrlRequestSchema.infer

export const PlaybackStopRequestSchema = type({
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
  'stop?': type('string').describe(
    'Use `current` to stop only the current audio or `all` to stop all audios in the queue.',
  ),
}).configure({ ref: 'PlaybackStopRequest' })

export type PlaybackStopRequest = typeof PlaybackStopRequestSchema.infer

export const PortabilityCheckDetailsSchema = type({
  'fast_portable?': type('boolean').describe(
    'Indicates whether this phone number is FastPort eligible',
  ),
  'not_portable_reason?': type('string').describe(
    'If this phone number is not portable, explains why. Empty string if the number is portable.',
  ),
  'phone_number?': type('string').describe(
    'The +E.164 formatted phone number this result is about',
  ),
  'portable?': type('boolean').describe('Indicates whether this phone number is portable'),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
}).configure({ ref: 'PortabilityCheckDetails' })

export type PortabilityCheckDetails = typeof PortabilityCheckDetailsSchema.infer

export const PortabilityStatusSchema = type("'pending' | 'confirmed' | 'provisional'")
  .describe(
    'Specifies whether Telnyx is able to confirm portability this number in the United States & Canada. International phone numbers are provisional by default.',
  )
  .configure({ ref: 'PortabilityStatus' })

export type PortabilityStatus = typeof PortabilityStatusSchema.infer

export const PortingOrderEndUserAdminSchema = type({
  'account_number?': type('string').describe(
    "The authorized person's account number with the current service provider",
  ),
  'auth_person_name?': type('string').describe('Name of person authorizing the porting order'),
  'billing_phone_number?': type('string').describe(
    'Billing phone number associated with these phone numbers',
  ),
  'business_identifier?': type('string').describe(
    'European business identification number. Applicable only in the European Union',
  ),
  'entity_name?': type('string').describe('Person Name or Company name requesting the port'),
  'pin_passcode?': type('string').describe(
    'PIN/passcode possibly required by the old service provider for extra verification',
  ),
  'tax_identifier?': type('string').describe(
    'European tax identification number. Applicable only in the European Union',
  ),
}).configure({ ref: 'PortingOrderEndUserAdmin' })

export type PortingOrderEndUserAdmin = typeof PortingOrderEndUserAdminSchema.infer

export const PortingOrderEndUserLocationSchema = type({
  'administrative_area?': type('string').describe('State, province, or similar of billing address'),
  'country_code?': type('string').describe('ISO3166-1 alpha-2 country code of billing address'),
  'extended_address?': type('string').describe('Second line of billing address'),
  'locality?': type('string').describe('City or municipality of billing address'),
  'postal_code?': type('string').describe('Postal Code of billing address'),
  'street_address?': type('string').describe('First line of billing address'),
}).configure({ ref: 'PortingOrderEndUserLocation' })

export type PortingOrderEndUserLocation = typeof PortingOrderEndUserLocationSchema.infer

export const PortingEndUserSchema = type({
  'admin?': PortingOrderEndUserAdminSchema,
  'location?': PortingOrderEndUserLocationSchema,
}).configure({ ref: 'PortingEndUser' })

export type PortingEndUser = typeof PortingEndUserSchema.infer

export const PortingOrderActivationSettingsSchema = type({
  'activation_status?': ActivationStatusSchema,
  'fast_port_eligible?': type('boolean').describe(
    'Indicates whether this porting order is eligible for FastPort',
  ),
  'foc_datetime_actual?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted Date/Time of the FOC date'),
  'foc_datetime_requested?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted Date/Time requested for the FOC date'),
}).configure({ ref: 'PortingOrderActivationSettings' })

export type PortingOrderActivationSettings = typeof PortingOrderActivationSettingsSchema.infer

export const RemainingNumbersActionSchema = type("'keep' | 'disconnect'")
  .describe(
    "Remaining numbers can be either kept with their current service provider or disconnected. 'new_billing_telephone_number' is required when 'remaining_numbers_action' is 'keep'.",
  )
  .configure({ ref: 'RemainingNumbersAction' })

export type RemainingNumbersAction = typeof RemainingNumbersActionSchema.infer

export const PortingOrderTypeSchema = type("'full' | 'partial'")
  .describe(
    "A port can be either 'full' or 'partial'. When type is 'full' the other attributes should be omitted.",
  )
  .configure({ ref: 'PortingOrderType' })

export type PortingOrderType = typeof PortingOrderTypeSchema.infer

export const PortingOrderMiscSchema = type({
  'new_billing_phone_number?': type('string').describe(
    'New billing phone number for the remaining numbers. Used in case the current billing phone number is being ported to Telnyx. This will be set on your account with your current service provider and should be one of the numbers remaining on that account.',
  ),
  'remaining_numbers_action?': RemainingNumbersActionSchema,
  'type?': PortingOrderTypeSchema,
}).configure({ ref: 'PortingOrderMisc' })

export type PortingOrderMisc = typeof PortingOrderMiscSchema.infer

export const PortingOrderPhoneNumberConfigurationSchema = type({
  'connection_id?': type('string').describe(
    'identifies the connection to set on the numbers when ported',
  ),
  'emergency_address_id?': type('string').describe(
    'identifies the emergency address to set on the numbers when ported',
  ),
  'messaging_profile_id?': type('string').describe(
    'identifies the messaging profile to set on the numbers when ported',
  ),
  'tags?': type(type('string').describe('Tag to set on the numbers when ported')).array(),
}).configure({ ref: 'PortingOrderPhoneNumberConfiguration' })

export type PortingOrderPhoneNumberConfiguration =
  typeof PortingOrderPhoneNumberConfigurationSchema.infer

export const PortingOrderRequirementSchema = type({
  'field_type?': type("'document'").describe('Type of value expected on field_value field'),
  'field_value?': type('string').describe(
    'identifies the document that satisfies this requirement',
  ),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'requirement_type_id?': type('string').describe(
    'Identifies the requirement type that meets this requirement',
  ),
}).configure({ ref: 'PortingOrderRequirement' })

export type PortingOrderRequirement = typeof PortingOrderRequirementSchema.infer

export const PortingOrdersExceptionTypeSchema = type({
  'code?': type
    .enumerated(
      'ACCOUNT_NUMBER_MISMATCH',
      'AUTH_PERSON_MISMATCH',
      'BTN_ATN_MISMATCH',
      'ENTITY_NAME_MISMATCH',
      'FOC_EXPIRED',
      'FOC_REJECTED',
      'LOCATION_MISMATCH',
      'LSR_PENDING',
      'MAIN_BTN_PORTING',
      'OSP_IRRESPONSIVE',
      'OTHER',
      'PASSCODE_PIN_INVALID',
      'PHONE_NUMBER_HAS_SPECIAL_FEATURE',
      'PHONE_NUMBER_MISMATCH',
      'PHONE_NUMBER_NOT_PORTABLE',
      'PORT_TYPE_INCORRECT',
      'PORTING_ORDER_SPLIT_REQUIRED',
      'PORTING_ORDER_SPLIT_REQUIRED',
      'POSTAL_CODE_MISMATCH',
      'RATE_CENTER_NOT_PORTABLE',
      'SV_CONFLICT',
      'SV_UNKNOWN_FAILURE',
    )
    .describe('Identifier of an exception type'),
  'description?': type('string').describe('Description of an exception type'),
}).configure({ ref: 'PortingOrdersExceptionType' })

export type PortingOrdersExceptionType = typeof PortingOrdersExceptionTypeSchema.infer

export const PortingOrderStatusSchema = type({
  'details?': type(PortingOrdersExceptionTypeSchema)
    .array()
    .describe("A list of 0 or more details about this porting order's status"),
  'value?': type(
    "'draft' | 'in-process' | 'submitted' | 'exception' | 'foc-date-confirmed' | 'ported' | 'canceled' | 'cancel-pending'",
  ).describe('The current status of the porting order'),
})
  .describe('Porting order status')
  .configure({ ref: 'PortingOrderStatus' })

export type PortingOrderStatus = typeof PortingOrderStatusSchema.infer

export const PortingOrderUserFeedbackSchema = type({
  'user_comment?': type('string').describe('A comment related to the customer rating.'),
  'user_rating?': type('number.integer').describe(
    'Once an order is ported, cancellation is requested or the request is canceled, the user may rate their experience',
  ),
}).configure({ ref: 'PortingOrderUserFeedback' })

export type PortingOrderUserFeedback = typeof PortingOrderUserFeedbackSchema.infer

export const PortingOrderSchema = type({
  'activation_settings?': PortingOrderActivationSettingsSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was created.'),
  'end_user?': PortingEndUserSchema,
  'id?': type('string.uuid').describe('Uniquely identifies this porting order'),
  'misc?': PortingOrderMiscSchema,
  'old_service_provider_ocn?': type('string').describe('Identifies the old service provider'),
  'phone_number_configuration?': PortingOrderPhoneNumberConfigurationSchema,
  'porting_phone_numbers_count?': type('number.integer').describe(
    'Count of phone numbers associated with this porting order',
  ),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'requirements?': type(PortingOrderRequirementSchema)
    .array()
    .describe('List of documentation requirements for porting numbers.'),
  'status?': PortingOrderStatusSchema,
  'support_key?': type('string').describe(
    'A key to reference this porting order when contacting Telnyx customer support',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was created.'),
  'user_feedback?': PortingOrderUserFeedbackSchema,
  'user_reference?': type('string').describe(
    'A customer-specified reference number for customer bookkeeping purposes',
  ),
  'webhook_url?': 'string.url',
}).configure({ ref: 'PortingOrder' })

export type PortingOrder = typeof PortingOrderSchema.infer

export const PortingOrdersActivationJobSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was created.'),
  'id?': type('string.uuid').describe('Uniquely identifies this activation job'),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'status?': type("'created' | 'in-process' | 'completed' | 'failed'").describe(
    'Specifies the status of this activation job',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was created.'),
}).configure({ ref: 'PortingOrdersActivationJob' })

export type PortingOrdersActivationJob = typeof PortingOrdersActivationJobSchema.infer

export const PortingOrdersCommentSchema = type({
  'body?': type('string').describe('Body of comment'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was created.'),
  'id?': 'string.uuid',
  'porting_order_id?': 'string.uuid',
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'user_type?': type("'admin' | 'user' | 'system'").describe(
    'Indicates whether this comment was created by a Telnyx Admin, user, or system',
  ),
}).configure({ ref: 'PortingOrdersComment' })

export type PortingOrdersComment = typeof PortingOrdersCommentSchema.infer

export const PortoutCommentSchema = type({
  body: type('string').describe('Comment body'),
  created_at: type('string').describe('Comment creation timestamp in ISO 8601 format'),
  id: 'string',
  'portout_id?': type('string').describe('Identifies the associated port request'),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  user_id: type('string').describe(
    'Identifies the user who created the comment. Will be null if created by Telnyx Admin',
  ),
}).configure({ ref: 'PortoutComment' })

export type PortoutComment = typeof PortoutCommentSchema.infer

export const PortoutDetailsSchema = type({
  'carrier_name?': type('string').describe('Carrier the number will be ported out to'),
  'created_at?': type('string').describe('ISO 8601 formatted date of when the portout was created'),
  'foc_date?': type('string').describe('ISO 8601 formatted Date/Time of the FOC date'),
  'id?': 'string',
  'phone_numbers?': type(type('string').describe('E164 formatted phone number'))
    .array()
    .describe('Phone numbers associated with this portout'),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'requested_foc_date?': type('string').describe(
    'ISO 8601 formatted Date/Time of the user requested FOC date',
  ),
  'spid?': type('string').describe('New service provider spid'),
  'status?': type(
    "'pending' | 'authorized' | 'ported' | 'rejected' | 'rejected-pending' | 'canceled'",
  ).describe('Status of portout request'),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date of when the portout was last updated',
  ),
}).configure({ ref: 'PortoutDetails' })

export type PortoutDetails = typeof PortoutDetailsSchema.infer

export const PrivateWirelessGatewayStatusSchema = type({
  'error_code?': type('string').describe(
    'This attribute is an <a href="https://developers.telnyx.com/docs/api/v2/overview#errors">error code</a> related to the failure reason.',
  ),
  'error_description?': type('string').describe(
    'This attribute provides a human-readable explanation of why a failure happened.',
  ),
  'value?': type("'provisioning' | 'provisioned' | 'failed' | 'decommissioning'").describe(
    'The current status or failure details of the Private Wireless Gateway. <ul>\n <li><code>provisioning</code> - the Private Wireless Gateway is being provisioned.</li>\n <li><code>provisioned</code> - the Private Wireless Gateway was provisioned and able to receive connections.</li>\n <li><code>failed</code> - the provisioning had failed for a reason and it requires an intervention.</li>\n <li><code>decommissioning</code> - the Private Wireless Gateway is being removed from the network.</li>\n </ul>\n Transitioning between the provisioning and provisioned states may take some time.',
  ),
})
  .describe('The current status or failure details of the Private Wireless Gateway.')
  .configure({ ref: 'PrivateWirelessGatewayStatus' })

export type PrivateWirelessGatewayStatus = typeof PrivateWirelessGatewayStatusSchema.infer

export const PrivateWirelessGatewaySchema = type({
  'created_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was created.',
  ),
  'id?': type('string.uuid').describe('Identifies the resource.'),
  'ip_range?': type('string').describe(
    'IP block used to assign IPs to the SIM cards in the Private Wireless Gateway.',
  ),
  'name?': type('string').describe('The private wireless gateway name.'),
  'network_id?': type('string.uuid').describe(
    'The identification of the related network resource.',
  ),
  'record_type?': 'string',
  'region_code?': type('string').describe(
    'The geographical region where the Private Wireless Gateway is deployed to.',
  ),
  'status?': PrivateWirelessGatewayStatusSchema,
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was updated.',
  ),
}).configure({ ref: 'PrivateWirelessGateway' })

export type PrivateWirelessGateway = typeof PrivateWirelessGatewaySchema.infer

export const PrivateWirelessGatewayRequestSchema = type({
  'name?': type('string').describe('The private wireless gateway name.'),
  'network_id?': type('string.uuid').describe(
    'The identification of the related network resource.',
  ),
}).configure({ ref: 'PrivateWirelessGatewayRequest' })

export type PrivateWirelessGatewayRequest = typeof PrivateWirelessGatewayRequestSchema.infer

export const QueueSchema = type({
  average_wait_time_secs: type('number.integer').describe(
    'The average time that the calls currently in the queue have spent waiting, given in seconds.',
  ),
  created_at: type('string').describe('ISO 8601 formatted date of when the queue was created'),
  current_size: type('number.integer').describe('The number of calls currently in the queue'),
  id: type('string').describe('Uniquely identifies the queue'),
  max_size: type('number.integer').describe('The maximum number of calls allowed in the queue'),
  name: type('string').describe('Name of the queue'),
  record_type: "'queue'",
  updated_at: type('string').describe('ISO 8601 formatted date of when the queue was last updated'),
}).configure({ ref: 'Queue' })

export type Queue = typeof QueueSchema.infer

export const QueueCallSchema = type({
  call_control_id: type('string').describe('Unique identifier and token for controlling the call.'),
  call_leg_id: type('string').describe(
    'ID that is unique to the call and can be used to correlate webhook events',
  ),
  call_session_id: type('string').describe(
    'ID that is unique to the call session and can be used to correlate webhook events',
  ),
  connection_id: type('string').describe('Telnyx connection ID used in the call.'),
  enqueued_at: type('string').describe(
    'ISO 8601 formatted date of when the call was put in the queue',
  ),
  from: type('string').describe('Number or SIP URI placing the call.'),
  queue_id: type('string').describe('Unique identifier of the queue the call is in.'),
  queue_position: type('number.integer').describe('Current position of the call in the queue'),
  record_type: "'queue_call'",
  to: type('string').describe('Destination number or SIP URI of the call.'),
  wait_time_secs: type('number.integer').describe(
    'The time the call has been waiting in the queue, given in seconds',
  ),
  is_alive: 'unknown',
}).configure({ ref: 'QueueCall' })

export type QueueCall = typeof QueueCallSchema.infer

export const ReadCommentSchema = type(CommentSchema)
  .and(
    type({
      'read_at?': type('string').describe(
        'An ISO 8901 datetime string for when the comment was read.',
      ),
    }),
  )
  .configure({ ref: 'ReadComment' })

export type ReadComment = typeof ReadCommentSchema.infer

export const RecordingSchema = type({
  'call_leg_id?': type('string').describe(
    'If a call recording, uniquely identifies the recorded call leg',
  ),
  'call_session_id?': type('string').describe(
    'If a call recording, uniquely identifies the recorded call session',
  ),
  channels: type("'single' | 'dual'").describe(
    'When `dual`, final audio file has the first leg on channel A, and the rest on channel B.',
  ),
  'conference_id?': type('string').describe(
    'If a conference recording, uniquely identifies the recorded conference',
  ),
  created_at: type('string').describe('ISO 8601 formatted date of when the recording was created'),
  download_urls: type({
    'mp3?': type('string').describe('Link to download the recording in mp3 format'),
    'wav?': type('string').describe('Link to download the recording in wav format'),
  }).describe('The links to download the recording files'),
  duration_millis: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The duration of the recording in milliseconds',
  ),
  id: type('string').describe('Uniquely identifies the recording'),
  record_type: "'recording'",
  recording_ended_at: type('string').describe(
    'ISO 8601 formatted date of when the recording ended',
  ),
  recording_started_at: type('string').describe(
    'ISO 8601 formatted date of when the recording started',
  ),
  source: type("'conference' | 'call'").describe(
    'The kind of event that led to this recording being created',
  ),
  status: type("'completed'").describe(
    'The status of the recording. Only resources for `completed` recordings are currently supported',
  ),
  updated_at: type('string').describe(
    'ISO 8601 formatted date of when the recording was last updated',
  ),
}).configure({ ref: 'Recording' })

export type Recording = typeof RecordingSchema.infer

export const ReferRequestSchema = type({
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
  ),
  'custom_headers?': type(CustomSipHeaderSchema)
    .array()
    .describe('Custom headers to be added to the SIP INVITE.'),
  sip_address: type('string').describe('The SIP URI to which the call will be referred to.'),
  'sip_auth_password?': type('string').describe(
    'SIP Authentication password used for SIP challenges.',
  ),
  'sip_auth_username?': type('string').describe(
    'SIP Authentication username used for SIP challenges.',
  ),
}).configure({ ref: 'ReferRequest' })

export type ReferRequest = typeof ReferRequestSchema.infer

export const RefreshRoomClientTokenRequestSchema = type({
  refresh_token: 'string',
  'token_ttl_secs?': type('number.integer >= 10 & number.integer <= 3600').describe(
    "The time to live in seconds of the Client Token, after that time the Client Token is invalid and can't be used to join a Room.",
  ),
}).configure({ ref: 'RefreshRoomClientTokenRequest' })

export type RefreshRoomClientTokenRequest = typeof RefreshRoomClientTokenRequestSchema.infer

export const RejectRequestSchema = type({
  cause: type("'CALL_REJECTED' | 'USER_BUSY'").describe('Cause for call rejection.'),
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
}).configure({ ref: 'RejectRequest' })

export type RejectRequest = typeof RejectRequestSchema.infer

export const ReplacedLinkClickSchema = type({
  'message_id?': type('string.uuid').describe('The message ID associated with the clicked link.'),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'time_clicked?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the message request was received.'),
  'to?': type('string').describe(
    'Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short code).',
  ),
  'url?': type('string').describe('The original link that was sent in the message.'),
}).configure({ ref: 'ReplacedLinkClick' })

export type ReplacedLinkClick = typeof ReplacedLinkClickSchema.infer

export const ReplacedLinkClickEventSchema = type({ 'data?': ReplacedLinkClickSchema }).configure({
  ref: 'ReplacedLinkClickEvent',
})

export type ReplacedLinkClickEvent = typeof ReplacedLinkClickEventSchema.infer

export const ResumeRecordingRequestSchema = type({
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
}).configure({ ref: 'ResumeRecordingRequest' })

export type ResumeRecordingRequest = typeof ResumeRecordingRequestSchema.infer

export const RetrieveVerificationResponseSchema = type({ data: VerificationSchema }).configure({
  ref: 'RetrieveVerificationResponse',
})

export type RetrieveVerificationResponse = typeof RetrieveVerificationResponseSchema.infer

export const RoomParticipantSchema = type({
  'context?': type('string').describe(
    'Context provided to the given participant through the client SDK',
  ),
  'id?': type('string.uuid').describe('Identifies the room participant.'),
  'joined_at?': type('string').describe(
    'ISO 8601 timestamp when the participant joined the session.',
  ),
  'left_at?': type('string').describe('ISO 8601 timestamp when the participant left the session.'),
  'record_type?': 'string',
  'session_id?': type('string.uuid').describe(
    'Identify the room session that participant is part of.',
  ),
  'updated_at?': type('string').describe('ISO 8601 timestamp when the participant was updated.'),
}).configure({ ref: 'RoomParticipant' })

export type RoomParticipant = typeof RoomParticipantSchema.infer

export const RoomSessionSchema = type({
  'active?': type('boolean').describe('Shows if the room session is active or not.'),
  'created_at?': type('string').describe('ISO 8601 timestamp when the room session was created.'),
  'ended_at?': type('string').describe('ISO 8601 timestamp when the room session has ended.'),
  'id?': type('string.uuid').describe('Identifies the room session.'),
  'participants?': type(RoomParticipantSchema).array(),
  'record_type?': 'string',
  'room_id?': type('string.uuid').describe('Identify the room hosting that room session.'),
  'updated_at?': type('string').describe('ISO 8601 timestamp when the room session was updated.'),
}).configure({ ref: 'RoomSession' })

export type RoomSession = typeof RoomSessionSchema.infer

export const RoomSchema = type({
  'active_session_id?': type('string.uuid').describe(
    'The identifier of the active room session if any.',
  ),
  'created_at?': type('string').describe('ISO 8601 timestamp when the room was created.'),
  'id?': type('string.uuid').describe('Identifies the room.'),
  'max_participants?': type('number.integer').describe('Maximum participants allowed in the room.'),
  'record_type?': 'string',
  'sessions?': type(RoomSessionSchema).array(),
  'unique_name?': type('string').describe(
    'The unique (within the Telnyx account scope) name of the room.',
  ),
  'updated_at?': type('string').describe('ISO 8601 timestamp when the room was updated.'),
}).configure({ ref: 'Room' })

export type Room = typeof RoomSchema.infer

export const SIMCardSchema = type({
  'created_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was created.',
  ),
  'iccid?': type('string').describe(
    "The ICCID is the identifier of the specific SIM card/chip. Each SIM is internationally identified by its integrated circuit card identifier (ICCID). ICCIDs are stored in the SIM card's memory and are also engraved or printed on the SIM card body during a process called personalization.\n",
  ),
  'id?': type('string.uuid').describe('Identifies the resource.'),
  'imsi?': type('string').describe(
    'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
  ),
  'ipv4?': type('string').describe(
    "The SIM's address in the currently connected network. This IPv4 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
  ),
  'ipv6?': type('string').describe(
    "The SIM's address in the currently connected network. This IPv6 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
  ),
  'msisdn?': type('string').describe(
    "Mobile Station International Subscriber Directory Number (MSISDN) is a number used to identify a mobile phone number internationally. <br/>\nMSISDN is defined by the E.164 numbering plan. It includes a country code and a National Destination Code which identifies the subscriber's operator.\n",
  ),
  'record_type?': 'string',
  'sim_card_group_id?': type('string.uuid').describe(
    "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
  ),
  'status?': type(
    "'registering' | 'enabling' | 'enabled' | 'disabling' | 'disabled' | 'data_limit_exceeded'",
  ).describe(
    'The current status of the SIM card. It will be one of the following: <br/>\n<ul>\n <li><code>registering</code> - the card is being registered</li>\n <li><code>enabling</code> - the card is being enabled</li>\n <li><code>enabled</code> - the card is enabled and ready for use</li>\n <li><code>disabling</code> - the card is being disabled</li>\n <li><code>disabled</code> - the card has been disabled and cannot be used</li>\n <li><code>data_limit_exceeded</code> - the card has exceeded its data consumption limit</li>\n</ul>\nTransitioning between the enabled and disabled states may take a period of time.\n',
  ),
  'tags?': type('string[]').describe('Searchable tags associated with the SIM card'),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was updated.',
  ),
}).configure({ ref: 'SIMCard' })

export type SIMCard = typeof SIMCardSchema.infer

export const SIMCardGroupSchema = type({
  'consumed_data?': ConsumedDataSchema,
  'created_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was created.',
  ),
  'data_limit?': type('number.integer').describe(
    'Upper limit on the amount of data the SIM cards, within the group, can use.',
  ),
  'default?': type('boolean').describe(
    'Indicates whether the SIM card group is the users default group.<br/>The default group is created for the user and can not be removed.',
  ),
  'id?': type('string.uuid').describe('Identifies the resource.'),
  'name?': type('string').describe('A user friendly name for the SIM card group.'),
  'private_wireless_gateway_id?': type('string.uuid').describe(
    'The identification of the related Private Wireless Gateway resource.',
  ),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was updated.',
  ),
}).configure({ ref: 'SIMCardGroup' })

export type SIMCardGroup = typeof SIMCardGroupSchema.infer

export const SIMCardGroupActionSchema = type({
  'created_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was created.',
  ),
  'id?': type('string.uuid').describe('Identifies the resource.'),
  'record_type?': 'string',
  'settings?': type({
    'private_wireless_gateway_id?': type('string.uuid').describe(
      'The identification of the related Private Wireless Gateway resource.',
    ),
  }).describe('A JSON object representation of the action params.'),
  'sim_card_group_id?': type('string.uuid').describe('The SIM card group identification.'),
  'status?': "'in-progress' | 'completed' | 'failed'",
  'type?': type("'set_private_wireless_gateway' | 'remove_private_wireless_gateway'").describe(
    'Represents the type of the operation requested.',
  ),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was updated.',
  ),
})
  .describe(
    'This object represents a SIM card group action request. It allows tracking the current status of an operation that impacts the SIM card group and SIM card in it.',
  )
  .configure({ ref: 'SIMCardGroupAction' })

export type SIMCardGroupAction = typeof SIMCardGroupActionSchema.infer

export const SIMCardGroupCreateSchema = type({
  'data_limit?': type('number.integer').describe(
    'Upper limit on the amount of data the SIM cards, within the group, can use.',
  ),
  name: type('string').describe('A user friendly name for the SIM card group.'),
}).configure({ ref: 'SIMCardGroupCreate' })

export type SIMCardGroupCreate = typeof SIMCardGroupCreateSchema.infer

export const SIMCardGroupPatchSchema = type({
  'data_limit?': type('number.integer').describe(
    'Upper limit on the amount of data the SIM cards, within the group, can use.',
  ),
  'name?': type('string').describe('A user friendly name for the SIM card group.'),
}).configure({ ref: 'SIMCardGroupPatch' })

export type SIMCardGroupPatch = typeof SIMCardGroupPatchSchema.infer

export const SIMCardNetworkPreferenceSchema = type({
  'created_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was created.',
  ),
  'mobile_operator_networks_preferences?': MobileOperatorNetworksPreferencesResponseSchema,
  'record_type?': 'string',
  'sim_card_id?': 'string.uuid',
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was updated.',
  ),
}).configure({ ref: 'SIMCardNetworkPreference' })

export type SIMCardNetworkPreference = typeof SIMCardNetworkPreferenceSchema.infer

export const SIMCardNetworkPreferenceWithOTAUpdatesSchema = type({
  'created_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was created.',
  ),
  'mobile_operator_networks_preferences?': MobileOperatorNetworksPreferencesResponseSchema,
  'ota_updates?': type(CompleteOTAUpdateSchema).array(),
  'record_type?': 'string',
  'sim_card_id?': 'string.uuid',
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was updated.',
  ),
}).configure({ ref: 'SIMCardNetworkPreferenceWithOTAUpdates' })

export type SIMCardNetworkPreferenceWithOTAUpdates =
  typeof SIMCardNetworkPreferenceWithOTAUpdatesSchema.infer

export const SIMCardOrderSchema = type({
  'cost?': type({
    'amount?': type('string').describe('A string representing the cost amount.'),
    'currency?': type('string').describe('Filter by ISO 4217 currency string.'),
  }).describe('An object representing the total cost of the order.'),
  'created_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was last created.',
  ),
  'id?': type('string.uuid').describe('Identifies the resource.'),
  'order_address?': type({
    'administrative_area?': type('string').describe(
      'State or province where the address is located.',
    ),
    'country_code?': type('string').describe(
      'The mobile operator two-character (ISO 3166-1 alpha-2) origin country code.',
    ),
    'extended_address?': type('string').describe('Supplemental field for address information.'),
    'id?': type('string').describe('Uniquely identifies the address for the order.'),
    'locality?': type('string').describe('The name of the city where the address is located.'),
    'postal_code?': type('string').describe('Postal code for the address.'),
    'street_address?': type('string').describe(
      'The name of the street where the address is located.',
    ),
  }).describe('An object representing the address information from when the order was submitted.'),
  'quantity?': type('number.integer >= 1').describe(
    'The amount of SIM cards requested in the SIM card order.',
  ),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'status?': type("'pending' | 'processing' | 'ready_to_ship' | 'shipped' | 'delivered'").describe(
    'The current status of the SIM Card order.<ul> <li><code>pending</code> - the order is waiting to be processed.</li> <li><code>processing</code> - the order is currently being processed.</li> <li><code>ready_to_ship</code> - the order is ready to be shipped to the specified <b>address</b>.</li> <li><code>shipped</code> - the order was shipped and is on its way to be delivered to the specified <b>address</b>.</li> <li><code>delivered</code> - the order was delivered to the specified <b>address</b>.</li> </ul>',
  ),
  'tracking_url?': type('string.url').describe(
    'The URL used to get tracking information about the order.',
  ),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was last updated.',
  ),
}).configure({ ref: 'SIMCardOrder' })

export type SIMCardOrder = typeof SIMCardOrderSchema.infer

export const SIMCardOrderPreviewSchema = type({
  'quantity?': type('number.integer').describe(
    'The amount of SIM cards requested in the SIM card order.',
  ),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'shipping_cost?': type({
    'amount?': type('string').describe('A string representing the cost amount.'),
    'currency?': type('string').describe('ISO 4217 currency string.'),
  }),
  'sim_cards_cost?': type({
    'amount?': type('string').describe('A string representing the cost amount.'),
    'currency?': type('string').describe('ISO 4217 currency string.'),
  }),
  'total_cost?': type({
    'amount?': type('string').describe('A string representing the cost amount.'),
    'currency?': type('string').describe('ISO 4217 currency string.'),
  }),
}).configure({ ref: 'SIMCardOrderPreview' })

export type SIMCardOrderPreview = typeof SIMCardOrderPreviewSchema.infer

export const SIMCardPublicIPStatusSchema = type({
  'error_code?': type('string').describe(
    'This attribute is an <a href="https://developers.telnyx.com/docs/api/v2/overview#errors">error code</a> related to the failure reason.',
  ),
  'error_description?': type('string').describe(
    'This attribute provides a human-readable explanation of why a failure happened.',
  ),
  'value?': type("'provisioning' | 'provisioned' | 'failed' | 'decommissioning'").describe(
    "The current status or failure details of the SIM card's public IP. <ul>\n <li><code>provisioning</code> - the IP is being provisioned.</li>\n <li><code>provisioned</code> - the IP was provisioned and the SIM is reachable on the public internet.</li>\n <li><code>failed</code> - the provisioning had failed for a reason and it requires an intervention.</li>\n <li><code>decommissioning</code> - the public IP is being removed from the SIM card.</li>\n </ul>\n Transitioning between the provisioning and provisioned states may take some time.",
  ),
})
  .describe("The current status or failure details of the SIM card's public IP.")
  .configure({ ref: 'SIMCardPublicIPStatus' })

export type SIMCardPublicIPStatus = typeof SIMCardPublicIPStatusSchema.infer

export const SIMCardPublicIPSchema = type({
  'created_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was created.',
  ),
  'ip?': type('string').describe(
    'The provisioned IP address. This attribute will only be available when underlying resource status is in a "provisioned" status.',
  ),
  'record_type?': 'string',
  'sim_card_id?': 'string.uuid',
  'status?': SIMCardPublicIPStatusSchema,
  'type?': "'ipv4'",
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was updated.',
  ),
}).configure({ ref: 'SIMCardPublicIP' })

export type SIMCardPublicIP = typeof SIMCardPublicIPSchema.infer

export const SIMCardRegistrationSchema = type({
  registration_codes: 'string[]',
  'sim_card_group_id?': type('string.uuid').describe(
    "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
  ),
  'status?': type("'enabled' | 'disabled' | 'standby'").describe(
    'Status on which the SIM card will be set after being successful registered.',
  ),
  'tags?': type('string[]').describe('Searchable tags associated with the SIM card'),
}).configure({ ref: 'SIMCardRegistration' })

export type SIMCardRegistration = typeof SIMCardRegistrationSchema.infer

export const SIMCardRegistrationCodeValidationSchema = type({
  'invalid_detail?': type('string | null').describe('The validation message'),
  'record_type?': 'string',
  'registration_code?': type('string').describe('The 10-digit SIM card registration code'),
  'valid?': type('boolean').describe('The attribute that denotes whether the code is valid or not'),
}).configure({ ref: 'SIMCardRegistrationCodeValidation' })

export type SIMCardRegistrationCodeValidation = typeof SIMCardRegistrationCodeValidationSchema.infer

export const SIMCardRegistrationCodeValidationsSchema = type({
  'data?': type(SIMCardRegistrationCodeValidationSchema).array(),
}).configure({ ref: 'SIMCardRegistrationCodeValidations' })

export type SIMCardRegistrationCodeValidations =
  typeof SIMCardRegistrationCodeValidationsSchema.infer

export const SendDTMFRequestSchema = type({
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
  digits: type('string').describe(
    'DTMF digits to send. Valid digits are 0-9, A-D, *, and #. Pauses can be added using w (0.5s) and W (1s).',
  ),
  'duration_millis?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies for how many milliseconds each digit will be played in the audio stream. Ranges from 100 to 500ms',
  ),
}).configure({ ref: 'SendDTMFRequest' })

export type SendDTMFRequest = typeof SendDTMFRequestSchema.infer

export const SendFaxMultipartRequestSchema = type({
  connection_id: type('string').describe('The connection ID to send the fax with.'),
  contents: type('File').describe(
    'The file you want to upload. The maximum allowed size is 20 MB.',
  ),
  from: type('string').describe('The phone number, in E.164 format, the fax will be sent from.'),
  'quality?': type('string').describe('The quality of the fax. Can be normal, high, very_high.'),
  'store_media?': type('boolean').describe('Should fax media be stored on temporary URL.'),
  to: type('string').describe(
    'The phone number, in E.164 format, the fax will be sent to or SIP URI.',
  ),
}).configure({ ref: 'SendFaxMultipartRequest' })

export type SendFaxMultipartRequest = typeof SendFaxMultipartRequestSchema.infer

export const SendFaxRequestSchema = type({
  connection_id: type('string').describe('The connection ID to send the fax with.'),
  from: type('string').describe('The phone number, in E.164 format, the fax will be sent from.'),
  'media_name?': type('string').describe(
    "The media_name of a file to be used for the fax's media. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. media_url and media_name can't be submitted together.",
  ),
  'media_url?': type('string').describe(
    "The URL to the PDF used for the fax's media. media_url and media_name can't be submitted together.",
  ),
  'quality?': type('string').describe('The quality of the fax. Can be normal, high, very_high.'),
  'store_media?': type('boolean').describe(
    "Should fax media be stored on temporary URL. It does not support media_name, they can't be submitted together.",
  ),
  to: type('string').describe(
    'The phone number, in E.164 format, the fax will be sent to or SIP URI.',
  ),
}).configure({ ref: 'SendFaxRequest' })

export type SendFaxRequest = typeof SendFaxRequestSchema.infer

export const ShortCodeSchema = type({
  'country_code?': type('string')
    .and(/^[A-Z]{2}$/)
    .describe('ISO 3166-1 alpha-2 country code.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was created.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  messaging_profile_id: type('string | null').describe(
    'Unique identifier for a messaging profile.',
  ),
  'record_type?': type("'short_code'").describe('Identifies the type of the resource.'),
  'short_code?': type('string').describe('Short digit sequence used to address messages.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was updated.'),
}).configure({ ref: 'ShortCode' })

export type ShortCode = typeof ShortCodeSchema.infer

export const SimCardOrderCreateSchema = type({
  address_id: type('string').describe('Uniquely identifies the address for the order.'),
  quantity: type('number.integer >= 1').describe('The amount of SIM cards to order.'),
}).configure({ ref: 'SimCardOrderCreate' })

export type SimCardOrderCreate = typeof SimCardOrderCreateSchema.infer

export const SimpleSIMCardSchema = type({
  'created_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was created.',
  ),
  'iccid?': type('string').describe(
    "The ICCID is the identifier of the specific SIM card/chip. Each SIM is internationally identified by its integrated circuit card identifier (ICCID). ICCIDs are stored in the SIM card's memory and are also engraved or printed on the SIM card body during a process called personalization.\n",
  ),
  'id?': type('string.uuid').describe('Identifies the resource.'),
  'imsi?': type('string').describe(
    'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
  ),
  'msisdn?': type('string').describe(
    "Mobile Station International Subscriber Directory Number (MSISDN) is a number used to identify a mobile phone number internationally. <br/>\nMSISDN is defined by the E.164 numbering plan. It includes a country code and a National Destination Code which identifies the subscriber's operator.\n",
  ),
  'record_type?': 'string',
  'sim_card_group_id?': type('string.uuid').describe(
    "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
  ),
  'status?': type(
    "'registering' | 'enabling' | 'enabled' | 'disabling' | 'disabled' | 'data_limit_exceeded'",
  ).describe(
    'The current status of the SIM card. It will be one of the following: <br/>\n<ul>\n <li><code>registering</code> - the card is being registered</li>\n <li><code>enabling</code> - the card is being enabled</li>\n <li><code>enabled</code> - the card is enabled and ready for use</li>\n <li><code>disabling</code> - the card is being disabled</li>\n <li><code>disabled</code> - the card has been disabled and cannot be used</li>\n <li><code>data_limit_exceeded</code> - the card has exceeded its data consumption limit</li>\n</ul>\nTransitioning between the enabled and disabled states may take a period of time.\n',
  ),
  'tags?': type('string[]').describe('Searchable tags associated with the SIM card'),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was updated.',
  ),
}).configure({ ref: 'SimpleSIMCard' })

export type SimpleSIMCard = typeof SimpleSIMCardSchema.infer

export const SimplifiedOTAUpdateSchema = type({
  'created_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was created.',
  ),
  'id?': type('string.uuid').describe('Identifies the resource.'),
  'record_type?': 'string',
  'sim_card_id?': type('string.uuid').describe(
    'The identification UUID of the related SIM card resource.',
  ),
  'status?': "'in-progress' | 'completed' | 'failed'",
  'type?': type("'sim_card_network_preferences'").describe(
    'Represents the type of the operation requested. This will relate directly to the source of the request.',
  ),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was updated.',
  ),
})
  .describe(
    'This object represents an Over the Air (OTA) update request. It allows tracking the current status of a operation that apply settings in a particular SIM card. <br/><br/>',
  )
  .configure({ ref: 'SimplifiedOTAUpdate' })

export type SimplifiedOTAUpdate = typeof SimplifiedOTAUpdateSchema.infer

export const SpeakRequestSchema = type({
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
  language: type
    .enumerated(
      'arb',
      'cmn-CN',
      'cy-GB',
      'da-DK',
      'de-DE',
      'en-AU',
      'en-GB',
      'en-GB-WLS',
      'en-IN',
      'en-US',
      'es-ES',
      'es-MX',
      'es-US',
      'fr-CA',
      'fr-FR',
      'hi-IN',
      'is-IS',
      'it-IT',
      'ja-JP',
      'ko-KR',
      'nb-NO',
      'nl-NL',
      'pl-PL',
      'pt-BR',
      'pt-PT',
      'ro-RO',
      'ru-RU',
      'sv-SE',
      'tr-TR',
    )
    .describe('The language you want spoken.'),
  payload: type('string').describe(
    'The text or SSML to be converted into speech. There is a 5,000 character limit.',
  ),
  'payload_type?': type("'text' | 'ssml'").describe(
    'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
  ),
  'service_level?': type("'basic' | 'premium'").describe(
    'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
  ),
  'stop?': type('string').describe(
    'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
  ),
  voice: type("'male' | 'female'").describe('The gender of the voice used to speak back the text.'),
}).configure({ ref: 'SpeakRequest' })

export type SpeakRequest = typeof SpeakRequestSchema.infer

export const StartForkingRequestSchema = type({
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
  'rx?': type('string').describe(
    "The network target, <udp:ip_address:port>, where the call's incoming RTP media packets should be forwarded.",
  ),
  'stream_type?': type("'raw' | 'decrypted'").describe(
    'Optionally specify a media type to stream. If `decrpyted` selected, Telnyx will decrypt incoming SIP media before forking to the target. `rx` and `tx` are required fields if `decrypted` selected.',
  ),
  'target?': type('string').describe(
    "The network target, <udp:ip_address:port>, where the call's RTP media packets should be forwarded. Both incoming and outgoing media packets will be delivered to the specified target, and information about the stream will be included in the encapsulation protocol header, including the direction (0 = inbound; 1 = outbound), leg (0 = A-leg; 1 = B-leg), and call_leg_id.",
  ),
  'tx?': type('string').describe(
    "The network target, <udp:ip_address:port>, where the call's outgoing RTP media packets should be forwarded.",
  ),
}).configure({ ref: 'StartForkingRequest' })

export type StartForkingRequest = typeof StartForkingRequestSchema.infer

export const StartRecordingRequestSchema = type({
  channels: type("'single' | 'dual'").describe(
    'When `dual`, final audio file will be stereo recorded with the first leg on channel A, and the rest on channel B.',
  ),
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
  format: type("'wav' | 'mp3'").describe(
    'The audio file format used when storing the call recording. Can be either `mp3` or `wav`.',
  ),
  'max_length?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Defines the maximum length for the recording in seconds. Minimum value is 0. Maximum value is 14400. Default is 0 (infinite)',
  ),
  'play_beep?': type('boolean').describe(
    'If enabled, a beep sound will be played at the start of a recording.',
  ),
}).configure({ ref: 'StartRecordingRequest' })

export type StartRecordingRequest = typeof StartRecordingRequestSchema.infer

export const StopForkingRequestSchema = type({
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
}).configure({ ref: 'StopForkingRequest' })

export type StopForkingRequest = typeof StopForkingRequestSchema.infer

export const StopGatherRequestSchema = type({
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
}).configure({ ref: 'StopGatherRequest' })

export type StopGatherRequest = typeof StopGatherRequestSchema.infer

export const StopRecordingRequestSchema = type({
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
}).configure({ ref: 'StopRecordingRequest' })

export type StopRecordingRequest = typeof StopRecordingRequestSchema.infer

export const SubNumberOrderSchema = type({
  'country_code?': 'string',
  'created_at?': type('string').describe(
    'An ISO 8901 datetime string denoting when the number order was created.',
  ),
  'id?': 'string.uuid',
  'order_request_id?': 'string.uuid',
  'phone_number_type?': "'local' | 'toll-free' | 'mobile' | 'national' | 'shared-cost'",
  'phone_numbers_count?': type('number.integer').describe(
    'The count of phone numbers in the number order.',
  ),
  'record_type?': 'string',
  'regulatory_requirements?': type(SubNumberOrderRegulatoryRequirementSchema).array(),
  'requirements_met?': type('boolean').describe(
    'True if all requirements are met for every phone number, false otherwise.',
  ),
  'updated_at?': type('string').describe(
    'An ISO 8901 datetime string for when the number order was updated.',
  ),
  'user_id?': 'string.uuid',
}).configure({ ref: 'SubNumberOrder' })

export type SubNumberOrder = typeof SubNumberOrderSchema.infer

export const TelephonyCredentialSchema = type({
  'created_at?': type('string').describe(
    'ISO-8601 formatted date indicating when the resource was created.',
  ),
  'expired?': type('boolean').describe('Defaults to false'),
  'expires_at?': type('string').describe(
    'ISO-8601 formatted date indicating when the resource will expire.',
  ),
  'id?': type('string').describe('Identifies the resource.'),
  'name?': 'string',
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'resource_id?': type('string').describe(
    'Identifies the resource this credential is associated with.',
  ),
  'sip_password?': type('string').describe(
    'The randomly generated SIP password for the credential.',
  ),
  'sip_username?': type('string').describe(
    'The randomly generated SIP username for the credential.',
  ),
  'updated_at?': type('string').describe(
    'ISO-8601 formatted date indicating when the resource was updated.',
  ),
}).configure({ ref: 'TelephonyCredential' })

export type TelephonyCredential = typeof TelephonyCredentialSchema.infer

export const TelephonyCredentialCreateRequestSchema = type({
  connection_id: type('string').describe(
    'Identifies the Credential Connection this credential is associated with.',
  ),
  'expires_at?': type('string').describe(
    'ISO-8601 formatted date indicating when the credential will expire.',
  ),
  'name?': 'string',
  'tag?': type('string').describe(
    'Tags a credential to filter for bulk operations. A single tag can hold at maximum 1000 credentials.',
  ),
}).configure({ ref: 'TelephonyCredentialCreateRequest' })

export type TelephonyCredentialCreateRequest = typeof TelephonyCredentialCreateRequestSchema.infer

export const TelephonyCredentialUpdateRequestSchema = type({
  'connection_id?': type('string').describe(
    'Identifies the Credential Connection this credential is associated with.',
  ),
  'expires_at?': type('string').describe(
    'ISO-8601 formatted date indicating when the credential will expire.',
  ),
  'name?': 'string',
  'tag?': type('string').describe(
    'Tags a credential to filter for bulk operations. A single tag can hold at maximum 1000 credentials.',
  ),
}).configure({ ref: 'TelephonyCredentialUpdateRequest' })

export type TelephonyCredentialUpdateRequest = typeof TelephonyCredentialUpdateRequestSchema.infer

export const UpdatedAtSchema = type('string')
  .describe('ISO 8601 formatted date indicating when the resource was updated.')
  .configure({ ref: 'UpdatedAt' })

export type UpdatedAt = typeof UpdatedAtSchema.infer

export const TexmlApplicationSchema = type({
  'active?': ConnectionActiveSchema,
  'anchorsite_override?': AnchorsiteOverrideSchema,
  'created_at?': CreatedAtSchema,
  'dtmf_type?': DtmfTypeSchema,
  'first_command_timeout?': FirstCommandTimeoutSchema,
  'first_command_timeout_secs?': FirstCommandTimeoutSecsSchema,
  'friendly_name?': ApplicationNameSchema,
  'id?': IntIdSchema,
  'inbound?': type({
    'channel_limit?': type('number.integer').describe(
      'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
    ),
    'sip_subdomain?': type('string').describe(
      'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
    ),
    'sip_subdomain_receive_settings?': type("'only_my_connections' | 'from_anyone'").describe(
      'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
    ),
  }),
  'outbound?': type({
    'channel_limit?': type('number.integer').describe(
      'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
    ),
    'outbound_voice_profile_id?': OutboundVoiceProfileIdSchema,
  }),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'status_callback?': type('string.url').describe(
    'URL for Telnyx to send requests to containing information about call progress events.',
  ),
  'status_callback_method?': type("'get' | 'post'").describe(
    'HTTP request method Telnyx should use when requesting the status_callback URL.',
  ),
  'updated_at?': UpdatedAtSchema,
  'voice_fallback_url?': type('string.url').describe(
    'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
  ),
  'voice_method?': type("'get' | 'post'").describe(
    "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
  ),
  'voice_url?': type('string.url').describe(
    'URL to which Telnyx will deliver your XML Translator webhooks.',
  ),
}).configure({ ref: 'TexmlApplication' })

export type TexmlApplication = typeof TexmlApplicationSchema.infer

export const TranscriptionSchema = type({
  'event_type?': type("'call.transcription'").describe('The type of event being delivered.'),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 datetime of when the event occurred.'),
  'payload?': type({
    'call_control_id?': type('string').describe(
      'Unique identifier and token for controlling the call.',
    ),
    'call_leg_id?': type('string').describe(
      'ID that is unique to the call and can be used to correlate webhook events.',
    ),
    'call_session_id?': type('string').describe(
      'ID that is unique to the call session and can be used to correlate webhook events.',
    ),
    'client_state?': type('string').describe(
      'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
    ),
    'connection_id?': type('string').describe('Telnyx connection ID used in the call.'),
    'transcription_data?': type({
      'confidence?': type('number').describe('Speech recognition confidence level.'),
      'transcript?': type('string').describe('Recognized text.'),
    }),
  }),
  'record_type?': type("'event'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'Transcription' })

export type Transcription = typeof TranscriptionSchema.infer

export const TranscriptionEventSchema = type({ 'data?': TranscriptionSchema }).configure({
  ref: 'TranscriptionEvent',
})

export type TranscriptionEvent = typeof TranscriptionEventSchema.infer

export const TranscriptionStartRequestSchema = type({
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
  'language?': type("'de' | 'en' | 'es' | 'fr' | 'it' | 'pl'").describe(
    'Language to use for speech recognition',
  ),
}).configure({ ref: 'TranscriptionStartRequest' })

export type TranscriptionStartRequest = typeof TranscriptionStartRequestSchema.infer

export const TranscriptionStopRequestSchema = type({
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
}).configure({ ref: 'TranscriptionStopRequest' })

export type TranscriptionStopRequest = typeof TranscriptionStopRequestSchema.infer

export const TransferCallRequestSchema = type({
  'answering_machine_detection?': type(
    "'detect' | 'detect_beep' | 'detect_words' | 'greeting_end' | 'disabled'",
  ).describe(
    "Enables Answering Machine Detection. When a call is answered, Telnyx runs real-time detection to determine if it was picked up by a human or a machine and sends an `call.machine.detection.ended` webhook with the analysis result. If 'greeting_end' or 'detect_words' is used and a 'machine' is detected, you will receive another 'call.machine.greeting.ended' webhook when the answering machine greeting ends with a beep or silence. If `detect_beep` is used, you will only receive 'call.machine.greeting.ended' if a beep is detected.",
  ),
  'answering_machine_detection_config?': type({
    'after_greeting_silence_millis?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe(
      'Silence duration threshold after a greeting message or voice for it be considered human.',
    ),
    'between_words_silence_millis?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Maximum threshold for silence between words.'),
    'greeting_duration_millis?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe(
      'Maximum threshold of a human greeting. If greeting longer than this value, considered machine.',
    ),
    'greeting_silence_duration_millis?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe(
      'If machine already detected, maximum threshold for silence between words. If exceeded, the greeting is considered ended.',
    ),
    'greeting_total_analysis_time_millis?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe(
      'If machine already detected, maximum timeout threshold to determine the end of the machine greeting.',
    ),
    'initial_silence_millis?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('If initial silence duration is greater than this value, consider it a machine.'),
    'maximum_number_of_words?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('If number of detected words is greater than this value, consder it a machine.'),
    'maximum_word_length_millis?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('If a single word lasts longer than this threshold, consider it a machine.'),
    'silence_threshold?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Minimum noise threshold for any analysis.'),
    'total_analysis_time_millis?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Maximum timeout threshold for overall detection.'),
  }).describe(
    "Optional configuration parameters to modify 'answering_machine_detection' performance.",
  ),
  'audio_url?': type('string').describe(
    'The URL of a file to be played back when the transfer destination answers before bridging the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
  ),
  'client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
  ),
  'command_id?': type('string').describe(
    'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
  ),
  'custom_headers?': type(CustomSipHeaderSchema)
    .array()
    .describe('Custom headers to be added to the SIP INVITE.'),
  'from?': type('string').describe(
    'The `from` number to be used as the caller id presented to the destination (`to` number). The number should be in +E164 format. This attribute will default to the `from` number of the original call if omitted.',
  ),
  'from_display_name?': type('string').describe(
    'The `from_display_name` string to be used as the caller id name (SIP From Display Name) presented to the destination (`to` number). The string should have a maximum of 128 characters, containing only letters, numbers, spaces, and -_~!.+ special characters. If ommited, the display name will be the same as the number in the `from` field.',
  ),
  'media_name?': type('string').describe(
    'The media_name of a file to be played back when the transfer destination answers before bridging the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
  ),
  'sip_auth_password?': type('string').describe(
    'SIP Authentication password used for SIP challenges.',
  ),
  'sip_auth_username?': type('string').describe(
    'SIP Authentication username used for SIP challenges.',
  ),
  'target_leg_client_state?': type('string').describe(
    'Use this field to add state to every subsequent webhook for the new leg. It must be a valid Base-64 encoded string.',
  ),
  'time_limit_secs?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Sets the maximum duration of a Call Control Leg in seconds. If the time limit is reached, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `time_limit` will be sent. For example, by setting a time limit of 120 seconds, a Call Leg will be automatically terminated two minutes after being answered. The default time limit is 14400 seconds or 4 hours and this is also the maximum allowed call length.',
  ),
  'timeout_secs?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of seconds that Telnyx will wait for the call to be answered by the destination to which it is being transferred. If the timeout is reached before an answer is received, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `timeout` will be sent. Minimum value is 5 seconds. Maximum value is 120 seconds.',
  ),
  to: type('string').describe('The DID or SIP URI to dial out and bridge to the given call.'),
  'webhook_url?': type('string').describe(
    'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
  ),
  'webhook_url_method?': type("'POST' | 'GET'").describe(
    'HTTP request type used for `webhook_url`.',
  ),
}).configure({ ref: 'TransferCallRequest' })

export type TransferCallRequest = typeof TransferCallRequestSchema.infer

export const UnprocessableEntityErrorSchema = type({
  code: 'string',
  'detail?': 'string',
  'meta?': type({}),
  'source?': type({
    'parameter?': type('string').describe('Indicates which query parameter caused the error.'),
    'pointer?': type('string').describe('JSON pointer (RFC6901) to the offending entity.'),
  }),
  title: 'string',
}).configure({ ref: 'UnprocessableEntityError' })

export type UnprocessableEntityError = typeof UnprocessableEntityErrorSchema.infer

export const UpdateAuthenticationProviderRequestSchema = type({
  'active?': ActiveSchema,
  'name?': Name2Schema,
  'settings?': SettingsSchema,
  'settings_url?': SettingsUrlSchema,
  'short_name?': ShortNameSchema,
}).configure({ ref: 'UpdateAuthenticationProviderRequest' })

export type UpdateAuthenticationProviderRequest =
  typeof UpdateAuthenticationProviderRequestSchema.infer

export const UpdateBillingGroupSchema = type({
  'name?': type('string').describe('A name for the billing group'),
}).configure({ ref: 'UpdateBillingGroup' })

export type UpdateBillingGroup = typeof UpdateBillingGroupSchema.infer

export const UpdateCallControlApplicationRequestSchema = type({
  'active?': type('boolean').describe('Specifies whether the connection can be used.'),
  'anchorsite_override?': type
    .enumerated('"Latency"', '"Chicago, IL"', '"Ashburn, VA"', '"San Jose, CA"')
    .describe(
      "<code>Latency</code> directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
    ),
  application_name: type('string').describe('A user-assigned name to help manage the application.'),
  'dtmf_type?': type("'RFC 2833' | 'Inband' | 'SIP INFO'").describe(
    'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
  ),
  'first_command_timeout?': type('boolean').describe(
    'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
  ),
  'first_command_timeout_secs?': type('number.integer').describe(
    'Specifies how many seconds to wait before timing out a dial command.',
  ),
  'inbound?': CallControlApplicationInboundSchema,
  'outbound?': CallControlApplicationOutboundSchema,
  'webhook_api_version?': type("'1' | '2'").describe(
    'Determines which webhook format will be used, Telnyx API v1 or v2.',
  ),
  'webhook_event_failover_url?': type('string.url | null').describe(
    "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
  ),
  webhook_event_url: type('string.url').describe(
    "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
  ),
  'webhook_timeout_secs?': type('number.integer >= 0 & number.integer <= 30 | null').describe(
    'Specifies how many seconds to wait before timing out a webhook.',
  ),
}).configure({ ref: 'UpdateCallControlApplicationRequest' })

export type UpdateCallControlApplicationRequest =
  typeof UpdateCallControlApplicationRequestSchema.infer

export const UpdateConferenceRequestSchema = type({
  call_control_id: type('string').describe('Unique identifier and token for controlling the call'),
  'command_id?': type('string').describe(
    'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
  ),
  supervisor_role: type("'barge' | 'monitor' | 'none' | 'whisper'").describe(
    'Sets the participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
  ),
  'whisper_call_control_ids?': type('string[]').describe(
    'Array of unique call_control_ids the supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
  ),
}).configure({ ref: 'UpdateConferenceRequest' })

export type UpdateConferenceRequest = typeof UpdateConferenceRequestSchema.infer

export const UpdateCredentialConnectionRequestSchema = type({
  'active?': type('boolean').describe('Defaults to true'),
  'anchorsite_override?': AnchorsiteOverrideSchema,
  'connection_name?': 'string',
  'default_on_hold_comfort_noise_enabled?': type('boolean').describe(
    'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
  ),
  'dtmf_type?': DtmfTypeSchema,
  'encode_contact_header_enabled?': type('boolean').describe(
    'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
  ),
  'encrypted_media?': EncryptedMediaSchema,
  'inbound?': CredentialInboundSchema,
  'onnet_t38_passthrough_enabled?': type('boolean').describe(
    "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
  ),
  'outbound?': CredentialOutboundSchema,
  'password?': type('string').describe(
    'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
  ),
  'rtcp_settings?': ConnectionRtcpSettingsSchema,
  'sip_uri_calling_preference?': type("'disabled' | 'unrestricted' | 'internal'").describe(
    'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
  ),
  'user_name?': type('string').describe(
    'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
  ),
  'webhook_api_version?': type("'1' | '2'").describe(
    'Determines which webhook format will be used, Telnyx API v1 or v2.',
  ),
  'webhook_event_failover_url?': type('string.url | null').describe(
    "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
  ),
  'webhook_event_url?': type('string.url').describe(
    "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
  ),
  'webhook_timeout_secs?': type('number.integer >= 0 & number.integer <= 30 | null').describe(
    'Specifies how many seconds to wait before timing out a webhook.',
  ),
}).configure({ ref: 'UpdateCredentialConnectionRequest' })

export type UpdateCredentialConnectionRequest = typeof UpdateCredentialConnectionRequestSchema.infer

export const UpdateFaxApplicationRequestSchema = type({
  'active?': ConnectionActiveSchema,
  'anchorsite_override?': AnchorsiteOverrideSchema,
  application_name: ApplicationNameSchema,
  'inbound?': type({
    'channel_limit?': type('number.integer').describe(
      'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
    ),
    'sip_subdomain?': type('string').describe(
      'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
    ),
    'sip_subdomain_receive_settings?': type("'only_my_connections' | 'from_anyone'").describe(
      'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
    ),
  }),
  'outbound?': type({
    'channel_limit?': type('number.integer').describe(
      'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
    ),
    'outbound_voice_profile_id?': OutboundVoiceProfileIdSchema,
  }),
  'webhook_event_failover_url?': WebhookEventFailoverUrlSchema,
  webhook_event_url: WebhookEventUrlSchema,
  'webhook_timeout_secs?': WebhookTimeoutSecsSchema,
}).configure({ ref: 'UpdateFaxApplicationRequest' })

export type UpdateFaxApplicationRequest = typeof UpdateFaxApplicationRequestSchema.infer

export const UpdateFqdnConnectionRequestSchema = type({
  'active?': type('boolean').describe('Defaults to true'),
  'anchorsite_override?': AnchorsiteOverrideSchema,
  'connection_name?': 'string',
  'default_on_hold_comfort_noise_enabled?': type('boolean').describe(
    'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
  ),
  'dtmf_type?': DtmfTypeSchema,
  'encode_contact_header_enabled?': type('boolean').describe(
    'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
  ),
  'encrypted_media?': EncryptedMediaSchema,
  'inbound?': InboundFqdnSchema,
  'onnet_t38_passthrough_enabled?': type('boolean').describe(
    "Enable on-net T38 if you prefer that the sender and receiver negotiate T38 directly when both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call according to each leg's settings.",
  ),
  'rtcp_settings?': ConnectionRtcpSettingsSchema,
  'transport_protocol?': FqdnConnectionTransportProtocolSchema,
  'webhook_api_version?': type("'1' | '2'").describe(
    'Determines which webhook format will be used, Telnyx API v1 or v2.',
  ),
  'webhook_event_failover_url?': type('string.url | null').describe(
    "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
  ),
  'webhook_event_url?': type('string.url').describe(
    "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
  ),
  'webhook_timeout_secs?': type('number.integer >= 0 & number.integer <= 30 | null').describe(
    'Specifies how many seconds to wait before timing out a webhook.',
  ),
}).configure({ ref: 'UpdateFqdnConnectionRequest' })

export type UpdateFqdnConnectionRequest = typeof UpdateFqdnConnectionRequestSchema.infer

export const UpdateFqdnRequestSchema = type({
  'connection_id?': type('string').describe(
    'ID of the FQDN connection to which this IP should be attached.',
  ),
  'dns_record_type?': type('string').describe(
    "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
  ),
  'fqdn?': type('string').describe('FQDN represented by this resource.'),
  'port?': type('number.integer | null').describe('Port to use when connecting to this FQDN.'),
}).configure({ ref: 'UpdateFqdnRequest' })

export type UpdateFqdnRequest = typeof UpdateFqdnRequestSchema.infer

export const UpdateIpConnectionRequestSchema = type({
  'active?': type('boolean').describe('Defaults to true'),
  'anchorsite_override?': AnchorsiteOverrideSchema,
  'connection_name?': 'string',
  'default_on_hold_comfort_noise_enabled?': type('boolean').describe(
    'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
  ),
  'dtmf_type?': DtmfTypeSchema,
  'encode_contact_header_enabled?': type('boolean').describe(
    'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
  ),
  'encrypted_media?': EncryptedMediaSchema,
  'inbound?': InboundIpSchema,
  'onnet_t38_passthrough_enabled?': type('boolean').describe(
    "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
  ),
  'outbound?': OutboundIpSchema,
  'rtcp_settings?': ConnectionRtcpSettingsSchema,
  'transport_protocol?': type("'UDP' | 'TCP' | 'TLS'").describe(
    'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
  ),
  'webhook_api_version?': type("'1' | '2'").describe(
    'Determines which webhook format will be used, Telnyx API v1 or v2.',
  ),
  'webhook_event_failover_url?': type('string.url | null').describe(
    "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
  ),
  'webhook_event_url?': type('string.url').describe(
    "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
  ),
  'webhook_timeout_secs?': type('number.integer >= 0 & number.integer <= 30 | null').describe(
    'Specifies how many seconds to wait before timing out a webhook.',
  ),
}).configure({ ref: 'UpdateIpConnectionRequest' })

export type UpdateIpConnectionRequest = typeof UpdateIpConnectionRequestSchema.infer

export const UpdateIpRequestSchema = type({
  'connection_id?': type('string').describe(
    'ID of the IP Connection to which this IP should be attached.',
  ),
  ip_address: type('string').describe('IP adddress represented by this resource.'),
  'port?': type('number.integer').describe('Port to use when connecting to this IP.'),
}).configure({ ref: 'UpdateIpRequest' })

export type UpdateIpRequest = typeof UpdateIpRequestSchema.infer

export const UpdateMediaMultipartRequestSchema = type({
  'media?': type('File').describe(
    'The file you want to upload. The maximum allowed size is 20 MB.',
  ),
  'ttl_secs?': type('number.integer').describe(
    'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
  ),
}).configure({ ref: 'UpdateMediaMultipartRequest' })

export type UpdateMediaMultipartRequest = typeof UpdateMediaMultipartRequestSchema.infer

export const UpdateMediaRequestSchema = type({
  'media_url?': type('string').describe(
    'The URL where the media to be stored in Telnyx network is currently hosted. The maximum allowed size is 20 MB.',
  ),
  'ttl_secs?': type('number.integer').describe(
    'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
  ),
}).configure({ ref: 'UpdateMediaRequest' })

export type UpdateMediaRequest = typeof UpdateMediaRequestSchema.infer

export const UpdateMessagingProfileRequestSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was created.'),
  'enabled?': type('boolean').describe(
    'Specifies whether the messaging profile is enabled or not.',
  ),
  'id?': type('string.uuid').describe('Identifies the type of resource.'),
  'name?': type('string').describe('A user friendly name for the messaging profile.'),
  'number_pool_settings?': NumberPoolSettingsSchema,
  'record_type?': type("'messaging_profile'").describe('Identifies the type of the resource.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 formatted date indicating when the resource was updated.'),
  'url_shortener_settings?': UrlShortenerSettingsSchema,
  'v1_secret?': type('string').describe('Secret used to authenticate with v1 endpoints.'),
  'webhook_api_version?': type("'1' | '2' | '2010-04-01'").describe(
    'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
  ),
  'webhook_failover_url?': type('string.url | null').describe(
    'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
  ),
  'webhook_url?': type('string.url | null').describe(
    'The URL where webhooks related to this messaging profile will be sent.',
  ),
  'whitelisted_destinations?': type(
    type(
      type('string')
        .and(/^[A-Z]{2}$/)
        .describe('ISO 3166-1 alpha-2 country code.'),
    ).array(),
  )
    .or('null')
    .describe(
      'Destinations to which the messaging profile is allowed to send. If set to `null`, all destinations will be allowed. Setting a value of `["*"]` has the equivalent effect. The elements in the list must be valid ISO 3166-1 alpha-2 country codes.',
    ),
}).configure({ ref: 'UpdateMessagingProfileRequest' })

export type UpdateMessagingProfileRequest = typeof UpdateMessagingProfileRequestSchema.infer

export const UpdateNumberOrderDocumentRequestSchema = type({
  'created_at?': type('string').describe(
    'An ISO 8901 datetime string denoting when the number order document was uploaded.',
  ),
  'customer_reference?': type('string').describe(
    'A customer reference string for customer look ups.',
  ),
  'file_id?': type('string').describe(
    'The id of the file to associate as a number order document.',
  ),
  'id?': 'string.uuid',
  'record_type?': 'string',
  'requirement_type?': "'address_proof' | 'identification' | 'reg_form'",
  'requirements_id?': type('string').describe('Unique id for a requirement.'),
}).configure({ ref: 'UpdateNumberOrderDocumentRequest' })

export type UpdateNumberOrderDocumentRequest = typeof UpdateNumberOrderDocumentRequestSchema.infer

export const UpdateRegulatoryRequirementSchema = type({
  'field_value?': type('string').describe(
    'The value of the requirement, this could be an id to a resource or a string value.',
  ),
  'requirement_id?': type('string.uuid').describe('Unique id for a requirement.'),
}).configure({ ref: 'UpdateRegulatoryRequirement' })

export type UpdateRegulatoryRequirement = typeof UpdateRegulatoryRequirementSchema.infer

export const UpdateNumberOrderPhoneNumberRequestSchema = type({
  'regulatory_requirements?': type(UpdateRegulatoryRequirementSchema).array(),
}).configure({ ref: 'UpdateNumberOrderPhoneNumberRequest' })

export type UpdateNumberOrderPhoneNumberRequest =
  typeof UpdateNumberOrderPhoneNumberRequestSchema.infer

export const UpdateNumberOrderRequestSchema = type({
  'created_at?': type('string').describe(
    'An ISO 8901 datetime string denoting when the number order was created.',
  ),
  'customer_reference?': type('string').describe(
    'A customer reference string for customer look ups.',
  ),
  'id?': 'string.uuid',
  'phone_numbers?': type(PhoneNumberSchema).array(),
  'phone_numbers_count?': type('number.integer').describe(
    'The count of phone numbers in the number order.',
  ),
  'record_type?': 'string',
  'requirements_met?': type('boolean').describe(
    'True if all requirements are met for every phone number, false otherwise.',
  ),
  'status?': type("'pending' | 'success' | 'failure'").describe('The status of the order.'),
  'updated_at?': type('string').describe(
    'An ISO 8901 datetime string for when the number order was updated.',
  ),
}).configure({ ref: 'UpdateNumberOrderRequest' })

export type UpdateNumberOrderRequest = typeof UpdateNumberOrderRequestSchema.infer

export const UpdateOutboundVoiceProfileRequestSchema = type({
  'billing_group_id?': type('string.uuid | null').describe(
    'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
  ),
  'call_recording?': OutboundCallRecordingSchema,
  'concurrent_call_limit?': type('number.integer | null').describe(
    'Must be no more than your global concurrent call limit. Null means no limit.',
  ),
  'daily_spend_limit?': type('string').describe(
    'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
  ),
  'daily_spend_limit_enabled?': type('boolean').describe(
    'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
  ),
  'enabled?': type('boolean').describe(
    'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
  ),
  'max_destination_rate?': type('number').describe(
    'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .describe('A user-supplied name to help with organization.'),
  'service_plan?': ServicePlanSchema,
  'tags?': 'string[]',
  'traffic_type?': TrafficTypeSchema,
  'usage_payment_method?': UsagePaymentMethodSchema,
  'whitelisted_destinations?': type('string[]').describe(
    'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
  ),
}).configure({ ref: 'UpdateOutboundVoiceProfileRequest' })

export type UpdateOutboundVoiceProfileRequest = typeof UpdateOutboundVoiceProfileRequestSchema.infer

export const UpdatePhoneNumberMessagingSettingsRequestSchema = type({
  'messaging_product?': type('string').describe(
    'The requested messaging product the number should be on',
  ),
  'messaging_profile_id?': type('string').describe('Unique identifier for a messaging profile.'),
}).configure({ ref: 'UpdatePhoneNumberMessagingSettingsRequest' })

export type UpdatePhoneNumberMessagingSettingsRequest =
  typeof UpdatePhoneNumberMessagingSettingsRequestSchema.infer

export const UpdatePhoneNumberRequestSchema = type({
  'billing_group_id?': type('string').describe(
    'Identifies the billing group associated with the phone number.',
  ),
  'connection_id?': type('string').describe(
    'Identifies the connection associated with the phone number.',
  ),
  'customer_reference?': type('string').describe(
    'A customer reference string for customer look ups.',
  ),
  'external_pin?': type('string').describe(
    'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, we will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
  ),
  'id?': type('string').describe('Identifies the type of resource.'),
  'number_level_routing?': type("'enabled' | 'disabled'").describe(
    'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
  ),
  'tags?': type('string[]').describe(
    'A list of user-assigned tags to help organize phone numbers.',
  ),
}).configure({ ref: 'UpdatePhoneNumberRequest' })

export type UpdatePhoneNumberRequest = typeof UpdatePhoneNumberRequestSchema.infer

export const UpdatePhoneNumberVoiceSettingsRequestSchema = type({
  'call_forwarding?': CallForwardingSchema,
  'call_recording?': CallRecordingSchema,
  'cnam_listing?': CnamListingSchema,
  'media_features?': MediaFeaturesSchema,
  'tech_prefix_enabled?': type('boolean').describe(
    'Controls whether a tech prefix is enabled for this phone number.',
  ),
  'translated_number?': type('string').describe(
    'This field allows you to rewrite the destination number of an inbound call before the call is routed to you. The value of this field may be any alphanumeric value, and the value will replace the number originally dialed.',
  ),
  'usage_payment_method?': type("'pay-per-minute' | 'channel'").describe(
    'Controls whether a number is billed per minute or uses your concurrent channels.',
  ),
}).configure({ ref: 'UpdatePhoneNumberVoiceSettingsRequest' })

export type UpdatePhoneNumberVoiceSettingsRequest =
  typeof UpdatePhoneNumberVoiceSettingsRequestSchema.infer

export const UpdatePortingOrderRequirementSchema = type({
  field_value: type('string').describe('identifies the document that satisfies this requirement'),
  requirement_type_id: type('string').describe(
    'Identifies the requirement type that meets this requirement',
  ),
}).configure({ ref: 'UpdatePortingOrderRequirement' })

export type UpdatePortingOrderRequirement = typeof UpdatePortingOrderRequirementSchema.infer

export const UpdatePortingOrderSchema = type({
  'activation_settings?': type({
    'foc_datetime_requested?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('ISO 8601 formatted Date/Time requested for the FOC date'),
  }),
  'customer_reference?': 'string',
  'end_user?': PortingEndUserSchema,
  'misc?': PortingOrderMiscSchema,
  'phone_number_configuration?': PortingOrderPhoneNumberConfigurationSchema,
  'requirements?': type(UpdatePortingOrderRequirementSchema)
    .array()
    .describe('List of requirements for porting numbers.'),
  'user_feedback?': PortingOrderUserFeedbackSchema,
  'webhook_url?': 'string.url',
}).configure({ ref: 'UpdatePortingOrder' })

export type UpdatePortingOrder = typeof UpdatePortingOrderSchema.infer

export const UpdateShortCodeRequestSchema = type({
  messaging_profile_id: type('string').describe('Unique identifier for a messaging profile.'),
}).configure({ ref: 'UpdateShortCodeRequest' })

export type UpdateShortCodeRequest = typeof UpdateShortCodeRequestSchema.infer

export const UpdateSubNumberOrderRequestSchema = type({
  'regulatory_requirements?': type(UpdateRegulatoryRequirementSchema).array(),
}).configure({ ref: 'UpdateSubNumberOrderRequest' })

export type UpdateSubNumberOrderRequest = typeof UpdateSubNumberOrderRequestSchema.infer

export const UpdateTexmlApplicationRequestSchema = type({
  'active?': ConnectionActiveSchema,
  'anchorsite_override?': AnchorsiteOverrideSchema,
  'dtmf_type?': DtmfTypeSchema,
  'first_command_timeout?': FirstCommandTimeoutSchema,
  'first_command_timeout_secs?': FirstCommandTimeoutSecsSchema,
  friendly_name: ApplicationNameSchema,
  'inbound?': type({
    'channel_limit?': type('number.integer').describe(
      'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
    ),
    'sip_subdomain?': type('string').describe(
      'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
    ),
    'sip_subdomain_receive_settings?': type("'only_my_connections' | 'from_anyone'").describe(
      'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
    ),
  }),
  'outbound?': type({
    'channel_limit?': type('number.integer').describe(
      'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
    ),
    'outbound_voice_profile_id?': OutboundVoiceProfileIdSchema,
  }),
  'status_callback?': type('string.url').describe(
    'URL for Telnyx to send requests to containing information about call progress events.',
  ),
  'status_callback_method?': type("'get' | 'post'").describe(
    'HTTP request method Telnyx should use when requesting the status_callback URL.',
  ),
  'voice_fallback_url?': type('string.url').describe(
    'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
  ),
  'voice_method?': type("'get' | 'post'").describe(
    "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
  ),
  voice_url: type('string.url').describe(
    'URL to which Telnyx will deliver your XML Translator webhooks.',
  ),
}).configure({ ref: 'UpdateTexmlApplicationRequest' })

export type UpdateTexmlApplicationRequest = typeof UpdateTexmlApplicationRequestSchema.infer

export const UpdateUserRequestSchema = type({
  webhook_url: type('string').describe(
    'The desired URL to set for your WhatsApp webhook endpoint.',
  ),
}).configure({ ref: 'UpdateUserRequest' })

export type UpdateUserRequest = typeof UpdateUserRequestSchema.infer

export const UpdateVerifyProfileCallRequestSchema = type({
  'default_call_timeout_secs?': type('number.integer').describe(
    'Must be less than default_verification_timeout_secs',
  ),
  'default_verification_timeout_secs?': type('number.integer').describe(
    'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
  ),
  'speech_template?': type('string').describe(
    'Optionally sets a speech text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
  ),
}).configure({ ref: 'UpdateVerifyProfileCallRequest' })

export type UpdateVerifyProfileCallRequest = typeof UpdateVerifyProfileCallRequestSchema.infer

export const UpdateVerifyProfileFlashcallRequestSchema = type({
  'default_verification_timeout_secs?': type('number.integer').describe(
    'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
  ),
}).configure({ ref: 'UpdateVerifyProfileFlashcallRequest' })

export type UpdateVerifyProfileFlashcallRequest =
  typeof UpdateVerifyProfileFlashcallRequestSchema.infer

export const UpdateVerifyProfilePSD2RequestSchema = type({
  'default_verification_timeout_secs?': type('number.integer').describe(
    'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
  ),
}).configure({ ref: 'UpdateVerifyProfilePSD2Request' })

export type UpdateVerifyProfilePSD2Request = typeof UpdateVerifyProfilePSD2RequestSchema.infer

export const UpdateVerifyProfileSMSRequestSchema = type({
  'default_verification_timeout_secs?': type('number.integer').describe(
    'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
  ),
  'messaging_enabled?': type('boolean').describe(
    'Enables SMS text messaging for the Verify profile.',
  ),
  'messaging_template?': type('string').describe(
    'Optionally sets a messaging text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
  ),
  'rcs_enabled?': type('boolean').describe('Enables RCS messaging for the Verify profile.'),
  'vsms_enabled?': type('boolean').describe('Enables VSMS for the Verify profile.'),
}).configure({ ref: 'UpdateVerifyProfileSMSRequest' })

export type UpdateVerifyProfileSMSRequest = typeof UpdateVerifyProfileSMSRequestSchema.infer

export const UpdateVerifyProfileWhatsappRequestSchema = type({
  'app_name?': type('string').describe(
    'The name that identifies the application requesting 2fa in the verification message.',
  ),
  'default_verification_timeout_secs?': type('number.integer').describe(
    'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
  ),
}).configure({ ref: 'UpdateVerifyProfileWhatsappRequest' })

export type UpdateVerifyProfileWhatsappRequest =
  typeof UpdateVerifyProfileWhatsappRequestSchema.infer

export const UploadFileMessagingHostedNumberOrderRequestSchema = type({
  'bill?': type('File').describe(
    "Must be the last month's bill with proof of ownership of all of the numbers in the order in PDF format.",
  ),
  'loa?': type('File').describe('Must be a signed LOA for the numbers in the order in PDF format.'),
}).configure({ ref: 'UploadFileMessagingHostedNumberOrderRequest' })

export type UploadFileMessagingHostedNumberOrderRequest =
  typeof UploadFileMessagingHostedNumberOrderRequestSchema.infer

export const UploadMediaSchema = type({
  'id?': 'string',
  'record_type?': type("'whatsapp_media_id'").describe('Identifies the type of the resource.'),
})
  .describe('')
  .configure({ ref: 'UploadMedia' })

export type UploadMedia = typeof UploadMediaSchema.infer

export const UploadMediaMultipartRequestSchema = type({
  media: type('File').describe('The file you want to upload. The maximum allowed size is 20 MB.'),
  'media_name?': type('string').describe('The unique identifier of a file.'),
  'ttl_secs?': type('number.integer').describe(
    'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
  ),
}).configure({ ref: 'UploadMediaMultipartRequest' })

export type UploadMediaMultipartRequest = typeof UploadMediaMultipartRequestSchema.infer

export const UploadMediaRequestSchema = type({
  'media_name?': type('string').describe('The unique identifier of a file.'),
  media_url: type('string').describe(
    'The URL where the media to be stored in Telnyx network is currently hosted. The maximum allowed size is 20 MB.',
  ),
  'ttl_secs?': type('number.integer').describe(
    'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
  ),
}).configure({ ref: 'UploadMediaRequest' })

export type UploadMediaRequest = typeof UploadMediaRequestSchema.infer

export const UserBalanceSchema = type({
  'available_credit?': type('string').describe(
    'Available amount to spend (balance + credit limit)',
  ),
  'balance?': type('string').describe("The account's current balance."),
  'credit_limit?': type('string').describe("The account's credit limit."),
  'currency?': type('string').describe('The ISO 4217 currency identifier.'),
  'record_type?': type("'balance'").describe('Identifies the type of the resource.'),
}).configure({ ref: 'UserBalance' })

export type UserBalance = typeof UserBalanceSchema.infer

export const ValidateAddressSchema = type({
  'administrative_area?': AdministrativeAreaSchema,
  'country_code?': CountryCodeSchema,
  'extended_address?': ExtendedAddressSchema,
  'locality?': LocalitySchema,
  'postal_code?': PostalCodeSchema,
  'street_address?': StreetAddressSchema,
}).configure({ ref: 'ValidateAddress' })

export type ValidateAddress = typeof ValidateAddressSchema.infer

export const ValidateAddressRequestSchema = type({
  'administrative_area?': AdministrativeAreaSchema,
  country_code: CountryCodeSchema,
  'extended_address?': ExtendedAddressSchema,
  'locality?': LocalitySchema,
  postal_code: PostalCodeSchema,
  street_address: StreetAddressSchema,
}).configure({ ref: 'ValidateAddressRequest' })

export type ValidateAddressRequest = typeof ValidateAddressRequestSchema.infer

export const ValidateAddressResultSchema = type({
  'errors?': type(ErrorSchema).array(),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  result: type("'valid' | 'invalid'").describe('Indicates whether an address is valid or invalid.'),
  suggested: ValidateAddressSchema.describe('Provides normalized address when available.'),
}).configure({ ref: 'ValidateAddressResult' })

export type ValidateAddressResult = typeof ValidateAddressResultSchema.infer

export const VerifyProfileResponseDataWrapperSchema = type({
  'data?': VerifyProfileResponseSchema,
}).configure({ ref: 'VerifyProfileResponseDataWrapper' })

export type VerifyProfileResponseDataWrapper = typeof VerifyProfileResponseDataWrapperSchema.infer

export const VerifyVerificationCodeRequestSchema = type({
  code: type('string').describe('This is the code the user submits for verification.'),
}).configure({ ref: 'VerifyVerificationCodeRequest' })

export type VerifyVerificationCodeRequest = typeof VerifyVerificationCodeRequestSchema.infer

export const VerifyVerificationCodeResponseSchema = type({
  data: type({
    phone_number: type('string').describe('+E164 formatted phone number.'),
    response_code: type("'accepted' | 'rejected'").describe(
      'Identifies if the verification code has been accepted or rejected.',
    ),
  }),
}).configure({ ref: 'VerifyVerificationCodeResponse' })

export type VerifyVerificationCodeResponse = typeof VerifyVerificationCodeResponseSchema.infer

export const WdrReportSchema = type({
  'created_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was created.',
  ),
  'end_time?': type('string').describe('ISO 8601 formatted date-time indicating the end time.'),
  'id?': type('string.uuid').describe('Identifies the resource.'),
  'record_type?': 'string',
  'report_url?': type('string').describe(
    'The URL where the report content, when generated, will be published to.',
  ),
  'start_time?': type('string').describe('ISO 8601 formatted date-time indicating the start time.'),
  'status?': type("'pending' | 'complete' | 'failed' | 'deleted'").describe(
    'Indicates the status of the report, which is updated asynchronously.',
  ),
  'updated_at?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the resource was updated.',
  ),
}).configure({ ref: 'WdrReport' })

export type WdrReport = typeof WdrReportSchema.infer

export const WdrReportRequestSchema = type({
  'end_time?': type('string').describe('ISO 8601 formatted date-time indicating the end time.'),
  'start_time?': type('string').describe('ISO 8601 formatted date-time indicating the start time.'),
}).configure({ ref: 'WdrReportRequest' })

export type WdrReportRequest = typeof WdrReportRequestSchema.infer

export const WebhookApiVersionSchema = type("'1' | '2'")
  .describe('Determines which webhook format will be used, Telnyx API v1 or v2.')
  .configure({ ref: 'WebhookApiVersion' })

export type WebhookApiVersion = typeof WebhookApiVersionSchema.infer

export const WhatsAppDetailRecordReportSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'download_link?': 'string',
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string',
  'record_type?': 'string',
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': "'PENDING' | 'COMPLETE' | 'FAILED' | 'EXPIRED'",
}).configure({ ref: 'WhatsAppDetailRecordReport' })

export type WhatsAppDetailRecordReport = typeof WhatsAppDetailRecordReportSchema.infer

export const WhatsAppDetailReportResponseSchema = type({
  'data?': WhatsAppDetailRecordReportSchema,
}).configure({ ref: 'WhatsAppDetailReportResponse' })

export type WhatsAppDetailReportResponse = typeof WhatsAppDetailReportResponseSchema.infer

export const WhatsAppGetAllDetailReportResponseSchema = type({
  'data?': type(WhatsAppDetailRecordReportSchema).array(),
  'meta?': PaginationMetaSchema,
}).configure({ ref: 'WhatsAppGetAllDetailReportResponse' })

export type WhatsAppGetAllDetailReportResponse =
  typeof WhatsAppGetAllDetailReportResponseSchema.infer

export const WhatsAppReportsReqSchema = type({
  end_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  start_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'WhatsAppReportsReq' })

export type WhatsAppReportsReq = typeof WhatsAppReportsReqSchema.infer

export const WhatsAppUsageAggregationSchema = type({
  'cost?': MoneySchema,
  'count?': 'string',
  'direction?': 'string',
  'message_type?': 'string',
  'recipient_country_code?': 'string',
  'record_type?': 'string',
  'status?': 'string',
  'telnyx_fee?': MoneySchema,
  'whatsapp_fee?': MoneySchema,
}).configure({ ref: 'WhatsAppUsageAggregation' })

export type WhatsAppUsageAggregation = typeof WhatsAppUsageAggregationSchema.infer

export const WhatsAppUsageAggregationsResponseContainerSchema = type({
  'data?': type(WhatsAppUsageAggregationSchema).array(),
}).configure({ ref: 'WhatsAppUsageAggregationsResponseContainer' })

export type WhatsAppUsageAggregationsResponseContainer =
  typeof WhatsAppUsageAggregationsResponseContainerSchema.infer

export const WhatsAppUserSchema = type({
  'id?': type('string').describe('The WhatsApp User ID, usually a phone number.'),
  'record_type?': type("'whatsapp_user'").describe('Identifies the type of the resource.'),
  'webhook_url?': type('string').describe('The URL that WhatsApp webhooks are sent to.'),
})
  .describe('The WhatsApp user object')
  .configure({ ref: 'WhatsAppUser' })

export type WhatsAppUser = typeof WhatsAppUserSchema.infer

export const WirelessConnectivityLogSchema = type({
  'apn?': type('string').describe(
    'The Access Point Name (APN) identifies the packet data network that a mobile data user wants to communicate with.',
  ),
  'id?': type('number.integer').describe('Uniquely identifies the session.'),
  'imei?': type('string').describe(
    'The International Mobile Equipment Identity (or IMEI) is a number, usually unique, that identifies the device currently being used connect to the network.',
  ),
  'imsi?': type('string').describe(
    'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
  ),
  'ipv4?': type('string').describe(
    "The SIM's address in the currently connected network. This IPv4 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
  ),
  'ipv6?': type('string').describe(
    "The SIM's address in the currently connected network. This IPv6 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
  ),
  'log_type?': type("'registration' | 'data'").describe(
    "The type of the session, 'registration' being the initial authentication session and 'data' the actual data transfer sessions.",
  ),
  'mobile_country_code?': type('string').describe(
    "It's a three decimal digit that identifies a country.<br/><br/>\nThis code is commonly seen joined with a Mobile Network Code (MNC) in a tuple that allows identifying a carrier known as PLMN (Public Land Mobile Network) code.",
  ),
  'mobile_network_code?': type('string').describe(
    "It's a two to three decimal digits that identify a network.<br/><br/>\n This code is commonly seen joined with a Mobile Country Code (MCC) in a tuple that allows identifying a carrier known as PLMN (Public Land Mobile Network) code.",
  ),
  'radio_access_technology?': type('string').describe(
    'The radio technology the SIM card used during the session.',
  ),
  'record_type?': 'string',
  'sim_card_id?': type('string.uuid').describe(
    'The identification UUID of the related SIM card resource.',
  ),
  'start_time?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the session started.',
  ),
  'state?': type('string').describe('The state of the SIM card after when the session happened.'),
  'stop_time?': type('string').describe(
    'ISO 8601 formatted date-time indicating when the session ended.',
  ),
})
  .describe(
    'This object represents a wireless connectivity session log that happened through a SIM card. It aids in finding out potential problems when the SIM is not able to attach properly.',
  )
  .configure({ ref: 'WirelessConnectivityLog' })

export type WirelessConnectivityLog = typeof WirelessConnectivityLogSchema.infer

export const Error2Schema = type({
  'code?': 'string',
  'detail?': 'string',
  'title?': 'string',
}).configure({ ref: 'error' })

export type Error2 = typeof Error2Schema.infer

export const HttpHeadersSchema = type('string[]')
  .describe('List of headers, limited to 10kB.')
  .configure({ ref: 'http_headers' })

export type HttpHeaders = typeof HttpHeadersSchema.infer

export const HttpSchema = type({
  'request?': type({ 'headers?': HttpHeadersSchema, 'url?': 'string' }).describe(
    'Request details.',
  ),
  'response?': type(
    type({
      'body?': type('string').describe('Raw response body, limited to 10kB.'),
      'headers?': HttpHeadersSchema,
      'status?': 'number.integer',
    }),
  )
    .or('null')
    .describe('Response details, optional.'),
})
  .describe('HTTP request and response information.')
  .configure({ ref: 'http' })

export type Http = typeof HttpSchema.infer

export const AttemptSchema = type({
  'errors?': type(Error2Schema).array().describe('Webhook delivery errors.'),
  'finished_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 timestamp indicating when the attempt has finished.'),
  'http?': HttpSchema,
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 timestamp indicating when the attempt was initiated.'),
  'status?': "'delivered' | 'failed'",
})
  .describe('Webhook delivery attempt details.')
  .configure({ ref: 'attempt' })

export type Attempt = typeof AttemptSchema.infer

export const WebhookDeliverySchema = type({
  'attempts?': type(AttemptSchema)
    .array()
    .describe('Detailed delivery attempts, ordered by most recent.'),
  'finished_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 timestamp indicating when the last webhook response has been received.'),
  'id?': type('string.uuid').describe('Uniquely identifies the webhook_delivery record.'),
  'record_type?': type('string').describe('Identifies the type of the resource.'),
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 timestamp indicating when the first request attempt was initiated.'),
  'status?': type("'delivered' | 'failed'").describe(
    "Delivery status: 'delivered' when successfuly delivered or 'failed' if all attempts have failed.",
  ),
  'user_id?': type('string.uuid').describe(
    'Uniquely identifies the user that owns the webhook_delivery record.',
  ),
  'webhook?': type({
    'event_type?': type("'webhook.command'").describe('The type of event being delivered.'),
    'id?': type('string.uuid').describe('Identifies the type of resource.'),
    'occurred_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('ISO 8601 datetime of when the event occurred.'),
    'payload?': type({}),
    'record_type?': type("'event'").describe('Identifies the type of the resource.'),
  }).describe('Original webhook JSON data. Payload fields vary according to event type.'),
})
  .describe('Record of all attempts to deliver a webhook.')
  .configure({ ref: 'webhook_delivery' })

export type WebhookDelivery = typeof WebhookDeliverySchema.infer

export const AssociatedRecordTypeParamsSchema = resolver(type("'account' | 'phone_number'"))
export const BillingGroupIdParamsSchema = resolver(type('string.uuid'))
export const CallControlIdParamsSchema = resolver(type('string'))
export const ChannelTypeIdParamsSchema = resolver(type("'webhook' | 'sms' | 'email' | 'voice'"))
export const DocReqsActionFilterParamsSchema = resolver(type("'ordering' | 'porting'"))
export const DocReqsCountryFilterParamsSchema = resolver(type('string'))
export const DocReqsPhoneNumberTypeFilterParamsSchema = resolver(
  type("'local' | 'national' | 'toll-free'"),
)
export const DocReqsRequirementIdParamsSchema = resolver(type('string.uuid'))
export const DocReqsRequirementTypeIdParamsSchema = resolver(type('string.uuid'))
export const DocReqsRequirementTypeNameFilterParamsSchema = resolver(type('string'))
export const DocReqsRequirementTypesSortParamsSchema = resolver(
  type("'created_at' | 'name' | 'updated_at'"),
)
export const DocReqsRequirementsSortParamsSchema = resolver(
  type("'action' | 'country_code' | 'locality' | 'phone_number_type'"),
)
export const DocServiceDocumentIdFilterParamsSchema = resolver(type('string.uuid'))
export const FilterAddressBookParamsSchema = resolver(type('string'))
export const FilterAddressByAdministrativeAreaParamsSchema = resolver(type('string'))
export const FilterAddressByCountryCodeParamsSchema = resolver(type('string'))
export const FilterAddressByExtendedAddressParamsSchema = resolver(type('string'))
export const FilterAddressByIdParamsSchema = resolver(type('string'))
export const FilterAddressByLocalityParamsSchema = resolver(type('string'))
export const FilterAddressByPostalCodeParamsSchema = resolver(type('string'))
export const FilterAddressByStreetAddressParamsSchema = resolver(type('string'))
export const FilterApplicationNameParamsSchema = resolver(type('string'))
export const FilterBasicStatusLifecycleParamsSchema = resolver(
  type("'in-progress' | 'completed' | 'failed'"),
)
export const FilterByActivationStatusParamsSchema = resolver(ActivationStatusSchema)
export const FilterByPhoneNumberParamsSchema = resolver(type('string'))
export const FilterByPortabilityStatusParamsSchema = resolver(PortabilityStatusSchema)
export const FilterByPortingOrderIDParamsSchema = resolver(type('string.uuid'))
export const FilterByPortingOrderStatusParamsSchema = resolver(PortingOrderStatusSchema)
export const FilterCallEventStatusParamsSchema = resolver(type("'delivered' | 'failed'"))
export const FilterCallEventTimestampEqualToParamsSchema = resolver(type('string'))
export const FilterCallEventTimestampGreaterThanParamsSchema = resolver(type('string'))
export const FilterCallEventTimestampGreaterThanOrEqualToParamsSchema = resolver(type('string'))
export const FilterCallEventTimestampLessThanParamsSchema = resolver(type('string'))
export const FilterCallEventTimestampLessThanOrEqualToParamsSchema = resolver(type('string'))
export const FilterCallEventTypeParamsSchema = resolver(type("'command' | 'webhook'"))
export const FilterCallLegIdParamsSchema = resolver(type('string.uuid'))
export const FilterCallSessionIdParamsSchema = resolver(type('string.uuid'))
export const FilterConferenceNameParamsSchema = resolver(type('string'))
export const FilterConnectionNameParamsSchema = resolver(type('string'))
export const FilterCostByAmountParamsSchema = resolver(type('string'))
export const FilterCostByCurrencyParamsSchema = resolver(type('string'))
export const FilterCreatedAtParamsSchema = resolver(type('string'))
export const FilterCustomerReferenceContainsParamsSchema = resolver(type('string'))
export const FilterCustomerReferenceEqualsParamsSchema = resolver(type('string'))
export const FilterEmailContainsParamsSchema = resolver(type('string'))
export const FilterEmailEqParamsSchema = resolver(type('string'))
export const FilterInnerOutboundVoiceProfileIdParamsSchema = resolver(type('string'))
export const FilterNameParamsSchema = resolver(type('string'))
export const FilterOutboundVoiceProfileIdParamsSchema = resolver(type('string'))
export const FilterQuantityParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const FilterQuantityLessThanParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const FilterResourceIdParamsSchema = resolver(type('string'))
export const FilterSIMCardGroupIdParamsSchema = resolver(type('string.uuid'))
export const FilterSipUsernameParamsSchema = resolver(type('string'))
export const FilterStatusParamsSchema = resolver(type('string'))
export const FilterStreetAddressParamsSchema = resolver(type('string'))
export const FilterUpdatedAtParamsSchema = resolver(type('string'))
export const FilterUsedAsEmergencyParamsSchema = resolver(type('string'))
export const FqdnIdParamsSchema = resolver(type('string'))
export const IdParamsSchema = resolver(type('string.uuid'))
export const IncludeOTAUpdatesParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const IncludeSIMCardGroupParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const IntIdParamsSchema = resolver(type('string'))
export const IpIdParamsSchema = resolver(type('string.uuid'))
export const LedgerBillingGroupReportIdParamsSchema = resolver(type('string.uuid'))
export const LinkedRecordTypeFilterParamsSchema = resolver(type('string'))
export const LinkedResourceIdFilterParamsSchema = resolver(type('string.uuid'))
export const MediaNameParamsSchema = resolver(type('string'))
export const MessagingProfileIdParamsSchema = resolver(type('string.uuid'))
export const MessagingProfileMetricParamsSchema = resolver(type('string.uuid'))
export const MessagingProfileMetricTimeFrameParamsSchema = resolver(
  type("'1h' | '3h' | '24h' | '3d' | '7d' | '30d'"),
)
export const NameFilterParamsSchema = resolver(type('string'))
export const NotificationChannelIdParamsSchema = resolver(type('string'))
export const NotificationEventConditionIdParamsSchema = resolver(type('string'))
export const NotificationProfileIdParamsSchema = resolver(type('string'))
export const NumberLookupTypeParamsSchema = resolver(type("'carrier' | 'caller-name'"))
export const OptionalTagParamsSchema = resolver(type('string'))
export const PageNumberParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1'),
)
export const PageSizeParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 250'),
)
export const PathCommentIDParamsSchema = resolver(type('string'))
export const PathPhoneNumberParamsSchema = resolver(type('string'))
export const PathPortingOrderIDParamsSchema = resolver(type('string.uuid'))
export const PathPortingOrdersActivationJobIDParamsSchema = resolver(type('string.uuid'))
export const PhoneNumberParamsSchema = resolver(type('string'))
export const QueryIncludePhoneNumbersParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const RequiredTagParamsSchema = resolver(type('string'))
export const ResourceIdParamsSchema = resolver(type('string.uuid'))
export const SIMCardIdParamsSchema = resolver(type('string.uuid'))
export const ShortCodeIdParamsSchema = resolver(type('string.uuid'))
export const SortParamsSchema = resolver(type("'created_at' | 'email'"))
export const SortAddressParamsSchema = resolver(
  type("'created_at' | 'first_name' | 'last_name' | 'business_name' | 'street_address'"),
)
export const SortAuthenticationProviderParamsSchema = resolver(
  type(
    "'name' | '-name' | 'short_name' | '-short_name' | 'active' | '-active' | 'created_at' | '-created_at' | 'updated_at' | '-updated_at'",
  ),
)
export const SortConnectionParamsSchema = resolver(
  type("'created_at' | 'connection_name' | 'active'"),
)
export const SortOutboundVoiceProfileParamsSchema = resolver(
  type(
    "'enabled' | '-enabled' | 'created_at' | '-created_at' | 'name' | '-name' | 'service_plan' | '-service_plan' | 'traffic_type' | '-traffic_type' | 'usage_payment_method' | '-usage_payment_method'",
  ),
)
export const StatusParamsSchema = resolver(
  type(
    "'enabled' | 'enable-received' | 'enable-pending' | 'enable-submtited' | 'delete-received' | 'delete-pending' | 'delete-submitted' | 'deleted'",
  ),
)
export const IdParamsSchema = resolver(type('string'))

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }
export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const AddressResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': AddressSchema })) } },
  description: 'Successful response',
}
export const AuthenticationProviderResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': AuthenticationProviderSchema })) },
  },
  description: 'Successful response',
}
export const BulkCredentialResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type({
            'credentials?': type('number.integer').describe('Amount of credentials affected'),
          }),
        }),
      ),
    },
  },
  description: 'Successful response for Bulk credential requests',
}
export const BulkSIMCardNetworkPreferenceResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type(SIMCardNetworkPreferenceWithOTAUpdatesSchema)
            .array()
            .describe('Multi requested SIM cards network preferences.'),
          'errors?': type(ErrorSchema).array(),
        }),
      ),
    },
  },
  description: '',
}
export const BulkUploadDocServiceDocumentsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ 'data?': type(DocServiceDocumentSchema).array() })),
    },
  },
  description: 'Successful response',
}
export const CallControlApplicationResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': CallControlApplicationSchema })) },
  },
  description: 'Successful response with details about a call control application.',
}
export const CallControlCommandResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': CallControlCommandResultSchema })) },
  },
  description: 'Successful response upon making a call control command.',
}
export const CheckContactResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': type(CheckContactSchema).array() })) },
  },
  description: 'Successful response with details about WhatsApp contact(s).',
}
export const CommentResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': type(CommentSchema).and(type({})) })) },
  },
  description: 'A Comment Response',
}
export const ConferenceCommandResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': ConferenceCommandResultSchema })) },
  },
  description: 'Successful response upon making a conference command.',
}
export const ConferenceResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': ConferenceSchema })) } },
  description: 'Successful response with details about a conference.',
}
export const ConnectionResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': ConnectionSchema })) } },
  description: 'Successful response with details about a connection.',
}
export const CreateBillingGroupResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': BillingGroupSchema })) } },
  description: 'Expected billing group response to a valid request',
}
export const CreateLedgerBillingGroupReportResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': LedgerBillingGroupReportSchema })) },
  },
  description: 'Expected ledger billing group report response to a valid request',
}
export const CreatePrivateWirelessGatewayResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': PrivateWirelessGatewaySchema })) },
  },
  description: 'Successful response',
}
export const CreateRoomClientTokenResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type({
            'refresh_token?': 'string',
            'refresh_token_expires_at?': type('string').describe(
              'ISO 8601 timestamp when the refresh token expires.',
            ),
            'token?': 'string',
            'token_expires_at?': type('string').describe(
              'ISO 8601 timestamp when the token expires.',
            ),
          }),
        }),
      ),
    },
  },
  description: 'Create room client token response.',
}
export const CreateRoomResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': RoomSchema })) } },
  description: 'Create room response.',
}
export const CreateSimCardGroupResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': SIMCardGroupSchema })) } },
  description: 'Successful Response',
}
export const CreateSimCardOrderResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': SIMCardOrderSchema })) } },
  description: 'Successful Response',
}
export const CreateWdrReportResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': WdrReportSchema })) } },
  description: 'Successful response',
}
export const CredentialConnectionResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': CredentialConnectionSchema })) },
  },
  description: 'Successful response with details about a credential connection.',
}
export const CsvDownloadResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': type(CsvDownloadSchema).array() })) },
  },
  description: 'Successful response with details about a CSV download.',
}
export const DELETESIMCardNetworkPreferenceResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ 'data?': SIMCardNetworkPreferenceWithOTAUpdatesSchema })),
    },
  },
  description:
    "A successful network preferences deletion response. <br/><br/>\nThe delete won't be done right away - this is an asynchronous operation. The request will return the resource with an in-progress OTA update resource (in the ota_updates node) representing the delete operation. Similarly to the PUT API, the resource will only be deleted when the OTA updated is successfully completed.",
}
export const DecommissionedSIMCardPublicIPResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': SIMCardPublicIPSchema })) } },
  description:
    'A successful and synchronous decommission of a public IP. This response happens when no further processing is required. Therefore, a new public IP can be requested right away.',
}
export const DeleteBillingGroupResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': BillingGroupSchema })) } },
  description: 'Expected billing group response to a valid request',
}
export const DeletePhoneNumberResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': PhoneNumberDeletedDetailedSchema })) },
  },
  description: 'Successful response with details about a phone number.',
}
export const DeletePrivateWirelessGatewayResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': PrivateWirelessGatewaySchema })) },
  },
  description: 'Successful response',
}
export const DeleteSimCardGroupResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': SIMCardGroupSchema })) } },
  description: 'Successful Response',
}
export const DeleteSimCardResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': SIMCardSchema })) } },
  description: 'Successful response',
}
export const DeleteWdrReportResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': WdrReportSchema })) } },
  description: 'Successful response',
}
export const DocReqsListRequirementTypesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': DocReqsRequirementTypeListSchema, 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const DocReqsRequirementResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': DocReqsRequirementSchema })) },
  },
  description: 'Successful response',
}
export const DocReqsRequirementTypeResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': DocReqsRequirementTypeSchema })) },
  },
  description: 'Successful response',
}
export const DocServiceDocumentResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': DocServiceDocumentSchema })) },
  },
  description: 'Successful response',
}
export const DownloadDocServiceDocumentResponseResponse = {
  content: { '*': { schema: resolver(type('File')) } },
  description: 'Successful response',
}
export const DownloadLOATemplateResponse = {
  content: { 'application/pdf': { schema: resolver(type('File')) } },
  description: 'Successful response',
}
export const FaxApplicationResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': FaxApplicationSchema })) } },
  description: 'Successful response',
}
export const ForbiddenResponse = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Forbidden',
}
export const FqdnConnectionResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': FqdnConnectionSchema })) } },
  description: 'Successful response with details about an FQDN connection.',
}
export const FqdnResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': FqdnSchema })) } },
  description: 'Successful response with details about an FQDN connection.',
}
export const GenericErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(ErrorsSchema) } },
  description: 'Unexpected error',
}
export const GetAllAddressResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(AddressSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllAuthenticationProviderResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type(AuthenticationProviderSchema).array(),
          'meta?': PaginationMetaSchema,
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllFaxApplicationsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(FaxApplicationSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllPrivateWirelessGatewaysResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type(PrivateWirelessGatewaySchema).array(),
          'meta?': PaginationMetaSchema,
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllSimCardGroupsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(SIMCardGroupSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllSimCardOrdersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(SIMCardOrderSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllTelephonyCredentialResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(TelephonyCredentialSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with multiple credentials',
}
export const GetAllTexmlApplicationsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(TexmlApplicationSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const GetFaxResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': FaxSchema })) } },
  description: 'Get fax response',
}
export const GetPrivateWirelessGatewayResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': PrivateWirelessGatewaySchema })) },
  },
  description: 'Successful response',
}
export const GetRoomParticipantResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': RoomParticipantSchema })) } },
  description: 'Get room participant response.',
}
export const GetRoomResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': RoomSchema })) } },
  description: 'Get room response.',
}
export const GetRoomSessionResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': RoomSessionSchema })) } },
  description: 'Get room session response.',
}
export const GetSimCardGroupResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': SIMCardGroupSchema })) } },
  description: 'Successful Response',
}
export const GetSimCardOrderResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': SIMCardOrderSchema })) } },
  description: 'Successful Response',
}
export const GetSimCardResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': SIMCardSchema })) } },
  description: 'Successful response',
}
export const GetWdrReportResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': WdrReportSchema })) } },
  description: 'Successful response',
}
export const GetWdrReportsResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': type(WdrReportSchema).array() })) },
  },
  description: 'Successful response',
}
export const InventoryCoverageResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type(InventoryCoverageSchema).array(),
          'meta?': InventoryCoverageMetadataSchema,
        }),
      ),
    },
  },
  description: 'Successful response with a list of inventory coverage levels',
}
export const IpConnectionResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': IpConnectionSchema })) } },
  description: 'Successful response with details about an IP connection.',
}
export const IpResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': IpSchema })) } },
  description: 'Successful response with details about an IP.',
}
export const ListAvailablePhoneNumbersBlockResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type(AvailablePhoneNumberBlockSchema).array(),
          'meta?': AvailablePhoneNumbersMetadataSchema,
        }),
      ),
    },
  },
  description: 'Successful response with a list of available phone numbers blocks.',
}
export const ListAvailablePhoneNumbersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type(AvailablePhoneNumberSchema).array(),
          'meta?': AvailablePhoneNumbersMetadataSchema,
        }),
      ),
    },
  },
  description: 'Successful response with a list of available phone numbers.',
}
export const ListBillingGroupsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(BillingGroupSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'A paginated array of billing groups',
}
export const ListCallControlApplicationsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type(CallControlApplicationSchema).array(),
          'meta?': PaginationMetaSchema,
        }),
      ),
    },
  },
  description: 'Successful response with a list of call control applications.',
}
export const ListCallEventsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(CallEventSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of call events.',
}
export const ListConferencesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(ConferenceSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of conferences.',
}
export const ListConnectionsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(ConnectionSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of connections.',
}
export const ListCredentialConnectionsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(CredentialConnectionSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of credential connections.',
}
export const ListCsvDownloadsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(CsvDownloadSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of CSV downloads.',
}
export const ListDocServiceDocumentLinksResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type(DocServiceDocumentLinkSchema).array(),
          'meta?': PaginationMetaSchema,
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListDocServiceDocumentsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(DocServiceDocumentSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListFaxesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ 'data?': type(FaxSchema).array(), 'meta?': type({}) })),
    },
  },
  description: 'List faxes response',
}
export const ListFqdnConnectionsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(FqdnConnectionSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of FQDN connections.',
}
export const ListFqdnsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ 'data?': type(FqdnSchema).array(), 'meta?': PaginationMetaSchema })),
    },
  },
  description: 'Successful response with a list of FQDN connections.',
}
export const ListIpConnectionsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(IpConnectionSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of IP connections.',
}
export const ListIpsResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': type(IpSchema).array() })) } },
  description: 'Successful response with a list of IPs.',
}
export const ListManagedAccountsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(ManagedAccountSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of managed accounts.',
}
export const ListMediaResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(MediaResourceSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'A response with a list of media resources',
}
export const ListMessagingHostedNumberOrdersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type(MessagingHostedNumberOrderSchema).array(),
          'meta?': PaginationMetaSchema,
        }),
      ),
    },
  },
  description: 'Successful response with a list of messaging hosted number orders.',
}
export const ListMessagingProfileMetricsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type(MessagingProfileHighLevelMetricsSchema).array(),
          'meta?': PaginationMetaSchema,
        }),
      ),
    },
  },
  description: 'Successful response with a list of messaging profile metrics.',
}
export const ListMessagingProfilePhoneNumbersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type(PhoneNumberWithMessagingSettingsSchema).array(),
          'meta?': PaginationMetaSchema,
        }),
      ),
    },
  },
  description: 'Successful response with a list of messaging profile phone numbers.',
}
export const ListMessagingProfileShortCodesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(ShortCodeSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of messaging profile short codes.',
}
export const ListMessagingProfilesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(MessagingProfileSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of messaging profiles.',
}
export const ListMessagingUrlDomainsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(MessagingUrlDomainSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with details about a messaging URL domain.',
}
export const ListNumberBlockOrdersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(NumberBlockOrderSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of number block orders.',
}
export const ListNumberOrderDocumentsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(NumberOrderDocumentSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of number order documents.',
}
export const ListNumberOrderPhoneNumbersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type(NumberOrderPhoneNumberSchema).array(),
          'meta?': PaginationMetaSchema,
        }),
      ),
    },
  },
  description: 'Successful response with a list of number order phone numbers.',
}
export const ListNumberOrdersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(NumberOrderSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of number orders.',
}
export const ListNumberReservationsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(NumberReservationSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of number reservations.',
}
export const ListOutboundVoiceProfilesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(OutboundVoiceProfileSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListParticipantsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(ParticipantSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of conference participants.',
}
export const ListPhoneNumberBlocksJobsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(PhoneNumberBlocksJobSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of phone number blocks background jobs.',
}
export const ListPhoneNumbersResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(PhoneNumberSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListPhoneNumbersJobsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(PhoneNumbersJobSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of phone numbers background jobs.',
}
export const ListPhoneNumbersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(PhoneNumberDetailedSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of phone numbers.',
}
export const ListPhoneNumbersWithMessagingSettingsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type(PhoneNumberWithMessagingSettingsSchema).array(),
          'meta?': PaginationMetaSchema,
        }),
      ),
    },
  },
  description: 'Successful response with a list of phone numbers with messaging settings.',
}
export const ListPhoneNumbersWithVoiceSettingsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type(PhoneNumberWithVoiceSettingsSchema).array(),
          'meta?': PaginationMetaSchema,
        }),
      ),
    },
  },
  description: 'Successful response with a list of phone numbers with voice settings.',
}
export const ListPortingOrderResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(PortingOrderSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListPortingOrderWithoutPaginationResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': type(PortingOrderSchema).array() })) },
  },
  description: 'Successful response',
}
export const ListPortingOrdersActivationJobsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type(PortingOrdersActivationJobSchema).array(),
          'meta?': PaginationMetaSchema,
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListPortingOrdersCommentsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(PortingOrdersCommentSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListPortingOrdersExceptionTypesResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ 'data?': type(PortingOrdersExceptionTypeSchema).array() })),
    },
  },
  description: 'Successful response',
}
export const ListPortoutCommentsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(PortoutCommentSchema).array(), 'meta?': MetadataSchema }),
      ),
    },
  },
  description: 'Portout Comments',
}
export const ListPortoutResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(PortoutDetailsSchema).array(), 'meta?': MetadataSchema }),
      ),
    },
  },
  description: 'Portout Response',
}
export const ListQueueCallsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(QueueCallSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of calls in a queue.',
}
export const ListRecordingsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(RecordingSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of recordings.',
}
export const ListRequirementsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': DocReqsRequirementListSchema, 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListRoomParticipantsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(RoomParticipantSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'List room participants response.',
}
export const ListRoomSessionsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(RoomSessionSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'List room sessions response.',
}
export const ListRoomsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ 'data?': type(RoomSchema).array(), 'meta?': PaginationMetaSchema })),
    },
  },
  description: 'List rooms response.',
}
export const ListShortCodesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(ShortCodeSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of short codes.',
}
export const ListSubNumberOrdersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(SubNumberOrderSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of sub number orders.',
}
export const ListTagsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type(type({ 'amount?': 'number.integer', 'tag?': 'string' })).array(),
          'meta?': PaginationMetaSchema,
        }),
      ),
    },
  },
  description: 'Successful response with multiple tags',
}
export const ListWebhookDeliveriesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(WebhookDeliverySchema).array(), 'meta?': PaginationMetaSimpleSchema }),
      ),
    },
  },
  description: 'A paginated array of webhook_delivery attempts',
}
export const ManagedAccountResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': ManagedAccountSchema })) } },
  description: 'Successful response with information about a single managed account.',
}
export const MediaDownloadResponseResponse = {
  content: { '*/*': { schema: resolver(type('File')) } },
  description: 'A response describing a media resource',
}
export const MediaResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': MediaResourceSchema })) } },
  description: 'A response describing a media resource',
}
export const MessageResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': OutboundMessagePayloadSchema })) },
  },
  description: 'Successful response with details about a message.',
}
export const MessagingHostedNumberOrderResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': MessagingHostedNumberOrderSchema })) },
  },
  description: 'Successful response with details about a messaging hosted number order.',
}
export const MessagingHostedNumberResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': HostedNumberSchema })) } },
  description: 'Successful response with details about a messaging hosted number.',
}
export const MessagingProfileResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': MessagingProfileSchema })) } },
  description: 'Successful response with details about a messaging profile.',
}
export const NotFoundResponseResponse = { description: 'Conference does not exist' }
export const NumberBlockOrderResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': NumberBlockOrderSchema })) } },
  description: 'Successful response with details about a number block order.',
}
export const NumberLookupResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': NumberLookupRecordSchema })) },
  },
  description: 'Successful response',
}
export const NumberOrderDocumentResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': NumberOrderDocumentSchema })) },
  },
  description: 'Successful response with details about a number order document.',
}
export const NumberOrderPhoneNumberResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': NumberOrderPhoneNumberSchema })) },
  },
  description: 'Successful response with details about a number order phone number.',
}
export const NumberOrderResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': NumberOrderWithPhoneNumbersSchema })) },
  },
  description: 'Successful response with details about a number order.',
}
export const NumberReservationResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': NumberReservationSchema })) } },
  description: 'Successful response with details about a number reservation.',
}
export const OTAUpdateResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': CompleteOTAUpdateSchema })) } },
  description: 'Successful response',
}
export const OutboundVoiceProfileResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': OutboundVoiceProfileSchema })) },
  },
  description: 'Successful response',
}
export const PUTSIMCardNetworkPreferenceResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ 'data?': SIMCardNetworkPreferenceWithOTAUpdatesSchema })),
    },
  },
  description:
    "A successful network preferences definition response. <br/><br/>\nThe sent mobile_operator_networks_preferences parameter won't be applied to the main resource right away - this is an asynchronous operation. While interacting with this API, you will face the following scenarios:\n\n  * The first request for this API will return an empty mobile_operator_networks_preferences with an in-progress OTA update resource in the ota_updates node containing the exact sent parameters to indicate the operation progress. The value will be applied to the principal object when the OTA update finishes its processing, thus indicating the SIM card network preference current state. \n  * The subsequent requests will contain the current state, that is what's applied to the SIM card settings, and return the related OTA update in the ota_updates node.\n  \nThe returned OTA updated (present in the ota_updates node) will, by default, be the resource related to the operation, not all of them.",
}
export const PhoneNumberResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': PhoneNumberDetailedSchema })) },
  },
  description: 'Successful response with details about a phone number.',
}
export const PhoneNumberWithMessagingSettingsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ 'data?': PhoneNumberWithMessagingSettingsSchema })),
    },
  },
  description: 'Successful response with details about a phone number including voice settings.',
}
export const PhoneNumberWithVoiceSettingsResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': PhoneNumberWithVoiceSettingsSchema })) },
  },
  description: 'Successful response with details about a phone number including voice settings.',
}
export const PortabilityCheckResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ 'data?': type(PortabilityCheckDetailsSchema).array() })),
    },
  },
  description: 'PortabilityCheck Response',
}
export const PortoutCommentResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': PortoutCommentSchema })) } },
  description: 'Portout Comment Response',
}
export const PortoutResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': PortoutDetailsSchema })) } },
  description: 'Portout Response',
}
export const QueueCallResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': QueueCallSchema })) } },
  description: 'Successful response with details about a call in a queue.',
}
export const QueueResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': QueueSchema })) } },
  description: 'Successful response with details about a queue.',
}
export const ReadCommentResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ 'data?': type(ReadCommentSchema).and(type({})) })),
    },
  },
  description: 'A Comment Response',
}
export const ReceivedSIMCardPublicIPResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': SIMCardPublicIPSchema })) } },
  description:
    "A successful response on an asynchronous operation. The content in this response represents the current status of the public IP. But, it'll change during the operation processing.",
}
export const RecordingResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': RecordingSchema })) } },
  description: 'Successful response with details about a recording.',
}
export const RefreshFaxResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'result?': 'string' })) } },
  description: 'Refresh fax response',
}
export const RefreshRoomClientTokenResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type({
            'token?': 'string',
            'token_expires_at?': type('string').describe(
              'ISO 8601 timestamp when the token expires.',
            ),
          }),
        }),
      ),
    },
  },
  description: 'Refresh room client token response.',
}
export const RegisterSimCardsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type(SimpleSIMCardSchema).array().describe('Successfully registered SIM cards.'),
          'errors?': type(ErrorSchema).array(),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const ResourceNotFoundResponse = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Resource not found',
}
export const RetrieveBillingGroupResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': BillingGroupSchema })) } },
  description: 'Expected billing group response to a valid request',
}
export const RetrieveCallStatusResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': CallSchema })) } },
  description: 'Successful response with details about a call status.',
}
export const RetrieveLedgerBillingGroupReportResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': LedgerBillingGroupReportSchema })) },
  },
  description: 'Expected ledger billing group report response to a valid request',
}
export const RetrieveMessagingProfileMetricsResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ 'data?': MessagingProfileDetailedMetricsSchema })),
    },
  },
  description: "Successful response with details about a messaging profile's metrics.",
}
export const RetrievePortoutResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': PortoutDetailsSchema })) } },
  description: 'Expected portout response to a valid request',
}
export const SIMCardGroupActionResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': SIMCardGroupActionSchema })) },
  },
  description: 'Successful Response',
}
export const SIMCardNetworkPreferenceResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': SIMCardNetworkPreferenceSchema })) },
  },
  description: 'A successful network preferences definition response.',
}
export const SIMCardNetworkPreferenceWithOTAUpdatesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ 'data?': SIMCardNetworkPreferenceWithOTAUpdatesSchema })),
    },
  },
  description: 'A successful network preferences definition response.',
}
export const SIMCardOrdersPreviewResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': SIMCardOrderPreviewSchema })) },
  },
  description: 'Successful response',
}
export const SIMCardPublicIPResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': SIMCardPublicIPSchema })) } },
  description: 'Successful response',
}
export const SearchMobileOperatorNetworksResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(MobileOperatorNetworkSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const SearchOTAUpdateResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(SimplifiedOTAUpdateSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const SearchSimCardsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(SimpleSIMCardSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const SendFaxResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': FaxSchema })) } },
  description: 'Send fax response',
}
export const ShortCodeResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': ShortCodeSchema })) } },
  description: 'Successful response with details about a short code.',
}
export const ShowPhoneNumberResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': PhoneNumberSchema,
          'meta?': type({
            'porting_order_url?': type('string.url').describe('Link to list porting order'),
          }),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const ShowPortingOrderResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': PortingOrderSchema,
          'meta?': type({
            'phone_numbers_url?': type('string').describe('Link to list all phone numbers'),
          }),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const ShowPortingOrdersActivationJobResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': PortingOrdersActivationJobSchema })) },
  },
  description: 'Successful response',
}
export const ShowPortingOrdersCommentResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': PortingOrdersCommentSchema })) },
  },
  description: 'Successful response',
}
export const SimCardGroupActionCollectionResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(SIMCardGroupActionSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const SimpleSimCardResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': SimpleSIMCardSchema })) } },
  description: 'Successful response',
}
export const SubNumberOrderResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': SubNumberOrderSchema })) } },
  description: 'Successful response with details about a sub number order.',
}
export const TelephonyCredentialResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': TelephonyCredentialSchema })) },
  },
  description: 'Successful response with details about a credential',
}
export const TexmlApplicationResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': TexmlApplicationSchema })) } },
  description: 'Successful response',
}
export const UnauthorizedResponseResponse = {
  description: 'Unauthorized response. Happens when the current user is not a manager account.',
}
export const UnprocessableEntityResponse = {
  content: { 'application/json': { schema: resolver(ErrorsSchema) } },
  description: "Unprocessable entity. Check the 'detail' field in response for details.",
}
export const UnprocessableEntityResponseResponse = { description: 'Unprocessable entity' }
export const UnprocessableManagedAccountEntityResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ 'errors?': type(UnprocessableEntityErrorSchema).array() })),
    },
  },
  description: "Unprocessable entity. Check the 'detail' field in response for details.",
}
export const UpdateBillingGroupResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': BillingGroupSchema })) } },
  description: 'Expected billing group response to a valid request',
}
export const UpdatePortoutResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': PortoutDetailsSchema })) } },
  description: 'Expected portout response to a valid request',
}
export const UpdateSimCardGroupResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': SIMCardGroupSchema })) } },
  description: 'Successful Response',
}
export const UpdateSimCardResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': SIMCardSchema })) } },
  description: 'Successful response',
}
export const UploadMediaResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': type(UploadMediaSchema).array() })) },
  },
  description: 'Successful response',
}
export const UploadedMediaResponseResponse = {
  content: { '*': { schema: resolver(type('File')) } },
  description: 'Successful response',
}
export const UserBalanceResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': UserBalanceSchema })) } },
  description: 'Retrieve user balance details',
}
export const ValidateAddressResponseResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'data?': ValidateAddressResultSchema })) },
  },
  description: 'Action response',
}
export const WhatsAppMessageResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': MessageSchema })) } },
  description: 'Successful response',
}
export const WhatsAppUserResponseResponse = {
  content: { 'application/json': { schema: resolver(type({ 'data?': WhatsAppUserSchema })) } },
  description: 'Successful response',
}
export const WirelessConnectivityLogCollectionResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'data?': type(WirelessConnectivityLogSchema).array(),
          'meta?': PaginationMetaSchema,
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListCommentsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'data?': type(CommentSchema).array(), 'meta?': PaginationMetaSchema }),
      ),
    },
  },
  description: 'An array of Comment Responses',
}
