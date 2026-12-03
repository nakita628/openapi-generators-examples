import { t } from 'elysia'

export const ActivationStatusSchema = t.UnionEnum(
  [
    'New',
    'Pending',
    'Conflict',
    'Cancel Pending',
    'Failed',
    'Concurred',
    'Activate RDY',
    'Disconnect Pending',
    'Concurrence Sent',
    'Old',
    'Sending',
    'Active',
    'Canceled',
  ],
  { example: 'Active', description: 'Activation status', default: undefined },
)

export const AddressBookSchema = t.Boolean({
  example: false,
  description:
    'Indicates whether or not the address should be considered part of your list of addresses that appear for regular use.',
  default: true,
})

export const AdministrativeAreaSchema = t.String({
  example: 'IL',
  description:
    'The locality of the address. For US addresses, this corresponds to the state of the address.',
})

export const BoroughSchema = t.String({
  example: 'Guadalajara',
  description:
    'The borough of the address. This field is not used for addresses in the US but is used for some international addresses.',
})

export const BusinessNameSchema = t.String({
  example: "Toy-O'Kon",
  description:
    'The business name associated with the address. An address must have either a first last name or a business name.',
})

export const CountryCodeSchema = t.String({
  example: 'US',
  description: 'The two-character (ISO 3166-1 alpha-2) country code of the address.',
})

export const CustomerReferenceSchema = t.String({
  example: 'MY REF 001',
  description: 'A customer reference string for customer look ups.',
})

export const ExtendedAddressSchema = t.String({
  example: '#504',
  description:
    'Additional street address information about the address such as, but not limited to, unit number or apartment number.',
})

export const FirstNameSchema = t.String({
  example: 'Alfred',
  description:
    'The first name associated with the address. An address must have either a first last name or a business name.',
})

export const LastNameSchema = t.String({
  example: 'Foster',
  description:
    'The last name associated with the address. An address must have either a first last name or a business name.',
})

export const LocalitySchema = t.String({
  example: 'Chicago',
  description:
    'The locality of the address. For US addresses, this corresponds to the city of the address.',
})

export const NeighborhoodSchema = t.String({
  example: 'Ciudad de los deportes',
  description:
    'The neighborhood of the address. This field is not used for addresses in the US but is used for some international addresses.',
})

export const PhoneNumber2Schema = t.String({
  example: '+12125559000',
  description: 'The phone number associated with the address.',
})

export const PostalCodeSchema = t.String({
  example: '60654',
  description: 'The postal code of the address.',
})

export const StreetAddressSchema = t.String({
  example: '311 W Superior Street',
  description: 'The primary street address information about the address.',
})

export const ValidateAddress2Schema = t.Boolean({
  example: true,
  description:
    'Indicates whether or not the address should be validated for emergency use upon creation or not. This should be left with the default value of `true` unless you have used the `/addresses/actions/validate` endpoint to validate the address separately prior to creation. If an address is not validated for emergency use upon creation and it is not valid, it will not be able to be used for emergency services.',
  default: true,
})

export const AddressSchema = t.Object(
  {
    address_book: t.Optional(AddressBookSchema),
    administrative_area: t.Optional(AdministrativeAreaSchema),
    borough: t.Optional(BoroughSchema),
    business_name: t.Optional(BusinessNameSchema),
    country_code: t.Optional(CountryCodeSchema),
    created_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
      }),
    ),
    customer_reference: t.Optional(CustomerReferenceSchema),
    extended_address: t.Optional(ExtendedAddressSchema),
    first_name: t.Optional(FirstNameSchema),
    id: t.Optional(
      t.String({ example: '1293384261075731499', description: 'Uniquely identifies the address.' }),
    ),
    last_name: t.Optional(LastNameSchema),
    locality: t.Optional(LocalitySchema),
    neighborhood: t.Optional(NeighborhoodSchema),
    phone_number: t.Optional(PhoneNumber2Schema),
    postal_code: t.Optional(PostalCodeSchema),
    record_type: t.Optional(
      t.String({ example: 'address', description: 'Identifies the type of the resource.' }),
    ),
    street_address: t.Optional(StreetAddressSchema),
    updated_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
      }),
    ),
    validate_address: t.Optional(ValidateAddress2Schema),
  },
  { title: 'Address' },
)

export const AddressCreateSchema = t.Object({
  address_book: t.Optional(AddressBookSchema),
  administrative_area: t.Optional(AdministrativeAreaSchema),
  borough: t.Optional(BoroughSchema),
  business_name: BusinessNameSchema,
  country_code: CountryCodeSchema,
  customer_reference: t.Optional(CustomerReferenceSchema),
  extended_address: t.Optional(ExtendedAddressSchema),
  first_name: FirstNameSchema,
  last_name: LastNameSchema,
  locality: LocalitySchema,
  neighborhood: t.Optional(NeighborhoodSchema),
  phone_number: t.Optional(PhoneNumber2Schema),
  postal_code: t.Optional(PostalCodeSchema),
  street_address: StreetAddressSchema,
  validate_address: t.Optional(ValidateAddress2Schema),
})

export const AnchorsiteOverrideSchema = t.UnionEnum(
  [
    'Latency',
    'Chicago, IL',
    'Ashburn, VA',
    'San Jose, CA',
    'Sydney, Australia',
    'Amsterdam, Netherlands',
    'London, UK',
    'Toronto, Canada',
    'Vancouver, Canada',
    'Frankfurt, Germany',
  ],
  {
    example: 'Amsterdam, Netherlands',
    title: 'Anchorsite Override',
    description:
      "`Latency` directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.",
    default: 'Latency',
  },
)

export const AnswerRequestSchema = t.Object(
  {
    billing_group_id: t.Optional(
      t.String({
        format: 'uuid',
        example: 'f5586561-8ff0-4291-a0ac-84fe544797bd',
        description:
          'Use this field to set the Billing Group ID for the call. Must be a valid and existing Billing Group ID.',
      }),
    ),
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
    webhook_url: t.Optional(
      t.String({
        example: 'https://www.example.com/server-b/',
        description:
          'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
      }),
    ),
    webhook_url_method: t.Optional(
      t.UnionEnum(['POST', 'GET'], {
        example: 'GET',
        description: 'HTTP request type used for `webhook_url`.',
        default: 'POST',
      }),
    ),
  },
  {
    example: {
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      webhook_url: 'https://www.example.com/server-b/',
      webhook_url_method: 'POST',
    },
    title: 'Answer Request',
  },
)

export const ApplicationNameSchema = t.String({
  example: 'call-router',
  title: 'Application Name',
  description: 'A user-assigned name to help manage the application.',
})

export const AudioSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: 'your-media-id',
        description:
          'The media object ID returned when the media is successfully uploaded to the media endpoint.',
      }),
    ),
    link: t.Optional(
      t.String({
        example: 'http://www.example.com/file',
        description:
          'The protocol and URL of the media to be sent. Use only with HTTP/HTTPS URLs. Either id or link must be provided, not both.',
      }),
    ),
  },
  {
    example: { id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' },
    title: 'Audio',
    description: 'The media object containing audio details.',
  },
)

export const ActiveSchema = t.Boolean({
  example: true,
  description: 'The active status of the authentication provider',
  default: true,
})

export const Name2Schema = t.String({
  example: 'Okta',
  description: 'The name associated with the authentication provider.',
})

export const OrganizationIdSchema = t.String({
  format: 'uuid',
  example: '24b4a4bb-c4df-46ad-bbcb-23fc741c5ad7',
  description: 'The id from the Organization the authentication provider belongs to.',
})

export const ShortNameSchema = t.String({
  example: 'myorg',
  description:
    "The short name associated with the authentication provider. This must be unique and URL-friendly, as it's going to be part of the login URL.",
})

export const AuthenticationProviderSchema = t.Object(
  {
    active: t.Optional(ActiveSchema),
    created_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '35146afd-df93-4963-b1e9-1a085e2ae874',
        description: 'Uniquely identifies the authentication provider.',
      }),
    ),
    name: t.Optional(Name2Schema),
    organization_id: t.Optional(OrganizationIdSchema),
    record_type: t.Optional(
      t.String({
        example: 'authentication_provider',
        description: 'Identifies the type of the resource.',
      }),
    ),
    settings: t.Optional(
      t.Object(
        {
          assertion_consumer_service_url: t.Optional(
            t.String({
              example: 'https://api.telnyx.com/sso/saml/auth/myorg',
              description: 'The Assertion Consumer Service URL for the service provider (Telnyx).',
            }),
          ),
          idp_cert_fingerprint: t.Optional(
            t.String({
              example: '13:38:C7:BB:C9:FF:4A:70:38:3A:E3:D9:5C:CD:DB:2E:50:1E:80:A7',
              description: 'The certificate fingerprint for the identity provider (IdP)',
            }),
          ),
          idp_cert_fingerprint_algorithm: t.Optional(
            t.UnionEnum(['sha1', 'sha256', 'sha384', 'sha512'], {
              example: 'sha256',
              description:
                "The algorithm used to generate the identity provider's (IdP) certificate fingerprint",
              default: 'sha1',
            }),
          ),
          idp_entity_id: t.Optional(
            t.String({
              example: 'https://myorg.myidp.com/saml/metadata',
              description: 'The Entity ID for the identity provider (IdP).',
            }),
          ),
          idp_sso_target_url: t.Optional(
            t.String({
              example: 'https://myorg.myidp.com/trust/saml2/http-post/sso',
              description: 'The SSO target url for the identity provider (IdP).',
            }),
          ),
          name_identifier_format: t.Optional(
            t.String({
              example: 'urn:oasis:names:tc:SAML:1.1:nameid-format',
              description:
                'The name identifier format associated with the authentication provider. This must be the same for both the Identity Provider (IdP) and the service provider (Telnyx).',
            }),
          ),
          service_provider_entity_id: t.Optional(
            t.String({
              example: 'https://api.telnyx.com/sso/saml/metadata/myorg',
              description: 'The Entity ID for the service provider (Telnyx).',
            }),
          ),
        },
        { description: 'The settings associated with the authentication provider.' },
      ),
    ),
    short_name: t.Optional(ShortNameSchema),
    updated_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
      }),
    ),
  },
  { title: 'AuthenticationProvider' },
)

export const SettingsSchema = t.Object(
  {
    idp_cert_fingerprint: t.String({
      example: '13:38:C7:BB:C9:FF:4A:70:38:3A:E3:D9:5C:CD:DB:2E:50:1E:80:A7',
      description: 'The certificate fingerprint for the identity provider (IdP)',
    }),
    idp_cert_fingerprint_algorithm: t.Optional(
      t.UnionEnum(['sha1', 'sha256', 'sha384', 'sha512'], {
        example: 'sha256',
        description:
          "The algorithm used to generate the identity provider's (IdP) certificate fingerprint",
        default: 'sha1',
      }),
    ),
    idp_entity_id: t.String({
      example: 'https://myorg.myidp.com/saml/metadata',
      description: 'The Entity ID for the identity provider (IdP).',
    }),
    idp_sso_target_url: t.String({
      example: 'https://myorg.myidp.com/trust/saml2/http-post/sso',
      description: 'The SSO target url for the identity provider (IdP).',
    }),
  },
  { description: 'The settings associated with the authentication provider.' },
)

export const SettingsUrlSchema = t.String({
  example: 'https://myorg.myidp.com/saml/metadata',
  description:
    'The URL for the identity provider metadata file to populate the settings automatically. If the settings attribute is provided, that will be used instead.',
})

export const AuthenticationProviderCreateSchema = t.Object({
  active: t.Optional(ActiveSchema),
  name: Name2Schema,
  settings: SettingsSchema,
  settings_url: t.Optional(SettingsUrlSchema),
  short_name: ShortNameSchema,
})

export const CostInformationSchema = t.Object(
  {
    currency: t.Optional(
      t.String({ example: 'USD', description: 'The ISO 4217 code for the currency.' }),
    ),
    monthly_cost: t.Optional(t.String({ example: '6.54' })),
    upfront_cost: t.Optional(t.String({ example: '3.21' })),
  },
  { example: { currency: 'USD', monthly_cost: '6.54', upfront_cost: '3.21' } },
)

export const FeatureSchema = t.Object(
  { name: t.Optional(t.String({ example: 'sms' })) },
  { example: { name: 'sms' } },
)

export const RegionInformationSchema = t.Object(
  {
    region_name: t.Optional(t.String({ example: 'US' })),
    region_type: t.Optional(
      t.UnionEnum(['country_code', 'rate_center', 'state', 'location'], {
        example: 'country_code',
        default: undefined,
      }),
    ),
  },
  { example: { region_name: 'US', region_type: 'country_code' } },
)

export const AvailablePhoneNumberSchema = t.Object(
  {
    best_effort: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Specifies whether the phone number is an exact match based on the search criteria or not.',
      }),
    ),
    cost_information: t.Optional(CostInformationSchema),
    features: t.Optional(t.Array(FeatureSchema)),
    phone_number: t.Optional(t.String({ example: '+19705555098' })),
    quickship: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Specifies whether the phone number can receive calls immediately after purchase or not.',
      }),
    ),
    record_type: t.Optional(
      t.Literal('available_phone_number', { example: 'available_phone_number' }),
    ),
    region_information: t.Optional(t.Array(RegionInformationSchema)),
    reservable: t.Optional(
      t.Boolean({
        example: true,
        description: 'Specifies whether the phone number can be reserved before purchase or not.',
      }),
    ),
    vanity_format: t.Optional(t.String()),
  },
  {
    example: {
      best_effort: false,
      cost_information: { currency: 'USD', monthly_cost: '6.54', upfront_cost: '3.21' },
      features: [{ name: 'sms' }, { name: 'voice' }],
      phone_number: '+19705555098',
      quickship: true,
      record_type: 'available_phone_number',
      region_information: [{ region_name: 'US', region_type: 'country_code' }],
      reservable: true,
      vanity_format: '',
    },
  },
)

export const AvailablePhoneNumberBlockSchema = t.Object(
  {
    cost_information: t.Optional(CostInformationSchema),
    features: t.Optional(t.Array(FeatureSchema)),
    range: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
    record_type: t.Optional(
      t.Literal('available_phone_number_block', { example: 'available_phone_number_block' }),
    ),
    region_information: t.Optional(t.Array(RegionInformationSchema)),
    starting_number: t.Optional(t.String({ example: '+19705555000' })),
  },
  {
    example: {
      cost_information: { currency: 'USD', monthly_cost: '6.54', upfront_cost: '3.21' },
      features: [{ name: 'sms' }, { name: 'voice' }],
      phone_number: '+19705555000',
      range: 10,
      record_type: 'available_phone_number_block',
      region_information: [{ region_name: 'US', region_type: 'country_code' }],
    },
  },
)

export const AvailablePhoneNumbersMetadataSchema = t.Object(
  {
    best_effort_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  },
  { example: { best_effort_results: 50, total_results: 100 } },
)

export const BillingGroupSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2019-10-15T10:07:15.527Z',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
      }),
    ),
    deleted_at: t.Optional(
      t.Date({
        example: null,
        description: 'ISO 8601 formatted date indicating when the resource was removed.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: 'f5586561-8ff0-4291-a0ac-84fe544797bd',
        description: 'Identifies the type of resource.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'My billing group name',
        description: 'A user-specified name for the billing group',
      }),
    ),
    organization_id: t.Optional(
      t.String({
        format: 'uuid',
        example: 'f1486bae-f067-460c-ad43-73a92848f902',
        description: 'Identifies the organization that owns the resource.',
      }),
    ),
    record_type: t.Optional(
      t.Literal('billing_group', {
        example: 'billing_group',
        description: 'Identifies the type of the resource.',
      }),
    ),
    updated_at: t.Optional(
      t.Date({
        example: '2019-10-15T10:07:15.527Z',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
      }),
    ),
  },
  {
    example: {
      created_at: '2019-10-15T10:07:15.527Z',
      deleted_at: null,
      id: 'f5586561-8ff0-4291-a0ac-84fe544797bd',
      name: 'My billing group name',
      organization_id: 'f1486bae-f067-460c-ad43-73a92848f902',
      record_type: 'billing_group',
      updated_at: '2019-10-15T10:07:15.527Z',
    },
  },
)

export const BridgeRequestSchema = t.Object(
  {
    call_control_id: t.String({
      example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
      description: 'The Call Control ID of the call you want to bridge with.',
    }),
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
    park_after_unbridge: t.Optional(
      t.String({
        example: 'self',
        description:
          'Specifies behavior after the bridge ends (i.e. the opposite leg either hangs up or is transferred). If supplied with the value `self`, the current leg will be parked after unbridge. If not set, the default behavior is to hang up the leg.',
      }),
    ),
    queue: t.Optional(
      t.String({
        example: 'support',
        description:
          "The name of the queue you want to bridge with, can't be used together with call_control_id parameter. Bridging with a queue means bridging with the first call in the queue. The call will always be removed from the queue regardless of whether bridging succeeds. Returns an error when the queue is empty.",
      }),
    ),
  },
  {
    example: {
      call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      park_after_unbridge: 'self',
    },
    title: 'Bridge Request',
  },
)

export const BulkCredentialRequestSchema = t.Object(
  {
    amount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description:
          'Amount of credentials to be created. A single tag can hold at maximum 1000 credentials',
      }),
    ),
    connection_id: t.String({
      example: '1234567890',
      description: 'Identifies the connection this credential is associated with.',
    }),
    name: t.Optional(
      t.String({
        example: 'Default Credentials',
        description: 'A default name for all credentials.',
      }),
    ),
    tag: t.String({
      example: 'My Credentials',
      description:
        'Tags a credential for bulk operations. A single tag can hold at maximum 1000 credentials.',
    }),
  },
  {
    example: { connection_id: '804252963366242252', name: 'Default Name', tag: 'My Credentials' },
    title: 'Bulk Credential Request',
  },
)

export const CallSchema = t.Object(
  {
    call_control_id: t.String({
      example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
      description: 'Unique identifier and token for controlling the call.',
    }),
    call_leg_id: t.String({
      example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
      description: 'ID that is unique to the call and can be used to correlate webhook events',
    }),
    call_session_id: t.String({
      example: '428c31b6-7af4-4bcb-b68e-5013ef9657c1',
      description:
        'ID that is unique to the call session and can be used to correlate webhook events',
    }),
    is_alive: t.Boolean({
      example: true,
      description:
        'Indicates whether the call is alive or not. For Dial command it will always be `false` (dialing is asynchronous).',
    }),
    record_type: t.Literal('call', { example: 'call' }),
  },
  {
    example: {
      call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
      call_leg_id: '2dc6fc34-f9e0-11ea-b68e-02420a0f7768',
      call_session_id: '2dc1b3c8-f9e0-11ea-bc5a-02420a0f7768',
      is_alive: false,
      record_type: 'call',
    },
    title: 'Call',
  },
)

export const CallAnsweredSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.answered', {
        example: 'call.answered',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: 'Call ID used to issue commands via Call Control API.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        from: t.Optional(
          t.String({ example: '+35319605860', description: 'Number or SIP URI placing the call.' }),
        ),
        state: t.Optional(
          t.Literal('answered', {
            example: 'answered',
            description: 'State received from a command.',
          }),
        ),
        to: t.Optional(
          t.String({
            example: '+13129457420',
            description: 'Destination number or SIP URI of the call.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.answered',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        connection_id: '7267xxxxxxxxxxxxxx',
        from: '+35319605860',
        state: 'answered',
        to: '+35319605860',
      },
      record_type: 'event',
    },
    title: 'Call Answered',
  },
)

export const CallAnsweredEventSchema = t.Object(
  { data: t.Optional(CallAnsweredSchema) },
  { title: 'Call Answered Event' },
)

export const CallBridgedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.bridged', {
        example: 'call.bridged',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: 'Call ID used to issue commands via Call Control API.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        from: t.Optional(
          t.String({ example: '+35319605860', description: 'Number or SIP URI placing the call.' }),
        ),
        state: t.Optional(
          t.Literal('bridged', {
            example: 'bridged',
            description: 'State received from a command.',
          }),
        ),
        to: t.Optional(
          t.String({
            example: '+13129457420',
            description: 'Destination number or SIP URI of the call.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.bridged',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        connection_id: '7267xxxxxxxxxxxxxx',
        from: '+35319605860',
        state: 'bridged',
        to: '+35319605860',
      },
      record_type: 'event',
    },
    title: 'Call Bridged',
  },
)

export const CallBridgedEventSchema = t.Object(
  { data: t.Optional(CallBridgedSchema) },
  { title: 'Call Bridged Event' },
)

export const CallControlApplicationInboundSchema = t.Object(
  {
    channel_limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description:
          'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
        default: null,
      }),
    ),
    sip_subdomain: t.Optional(
      t.String({
        example: 'example',
        description:
          'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
        default: null,
      }),
    ),
    sip_subdomain_receive_settings: t.Optional(
      t.UnionEnum(['only_my_connections', 'from_anyone'], {
        example: 'only_my_connections',
        description:
          'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
        default: 'from_anyone',
      }),
    ),
  },
  { title: 'Call Control Application Inbound' },
)

export const CallControlApplicationOutboundSchema = t.Object(
  {
    channel_limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description:
          'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
        default: null,
      }),
    ),
    outbound_voice_profile_id: t.Optional(
      t.String({
        example: '1293384261075731499',
        description: 'Identifies the associated outbound voice profile.',
      }),
    ),
  },
  { title: 'Call Control Application Outbound' },
)

export const CallControlApplicationSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({ description: 'Specifies whether the connection can be used.', default: true }),
    ),
    anchorsite_override: t.Optional(
      t.UnionEnum(['"Latency"', '"Chicago, IL"', '"Ashburn, VA"', '"San Jose, CA"'], {
        example: '"Amsterdam, Netherlands"',
        description:
          "`Latency` directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
        default: '"Latency"',
      }),
    ),
    application_name: t.Optional(
      t.String({
        example: 'call-router',
        description: 'A user-assigned name to help manage the application.',
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date of when the resource was created',
      }),
    ),
    dtmf_type: t.Optional(
      t.UnionEnum(['RFC 2833', 'Inband', 'SIP INFO'], {
        example: 'Inband',
        description:
          'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
        default: 'RFC 2833',
      }),
    ),
    first_command_timeout: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
        default: false,
      }),
    ),
    first_command_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'Specifies how many seconds to wait before timing out a dial command.',
        default: 30,
      }),
    ),
    id: t.Optional(t.String({ example: '1293384261075731499' })),
    inbound: t.Optional(CallControlApplicationInboundSchema),
    outbound: t.Optional(CallControlApplicationOutboundSchema),
    record_type: t.Optional(
      t.Literal('call_control_application', { default: 'call_control_application' }),
    ),
    updated_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date of when the resource was last updated',
      }),
    ),
    webhook_api_version: t.Optional(
      t.UnionEnum(['1', '2'], {
        example: '1',
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        default: '1',
      }),
    ),
    webhook_event_failover_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          example: 'https://failover.example.com',
          description:
            'The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as `https`.',
          default: '',
        }),
        t.Null(),
      ]),
    ),
    webhook_event_url: t.Optional(
      t.String({
        format: 'url',
        example: 'https://example.com',
        description:
          'The URL where webhooks related to this connection will be sent. Must include a scheme, such as `https`.',
      }),
    ),
    webhook_timeout_secs: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 30, example: 25, default: null }), t.Null()]),
    ),
  },
  {
    example: {
      active: false,
      anchorsite_override: '"Latency"',
      application_name: 'call-router',
      created_at: '2018-02-02T22:25:27.521Z',
      dtmf_type: 'Inband',
      first_command_timeout: true,
      first_command_timeout_secs: 10,
      id: '1293384261075731499',
      inbound: {
        channel_limit: 10,
        sip_subdomain: 'example',
        sip_subdomain_receive_settings: 'only_my_connections',
      },
      outbound: { channel_limit: 10, outbound_voice_profile_id: '1293384261075731499' },
      record_type: 'call_control_application',
      updated_at: '2018-02-02T22:25:27.521Z',
      webhook_api_version: '1',
      webhook_event_failover_url: 'https://failover.example.com',
      webhook_event_url: 'https://example.com',
      webhook_timeout_secs: 25,
    },
    title: 'Call Control Application',
  },
)

export const CallControlCommandResultSchema = t.Object(
  { result: t.Optional(t.String({ example: 'ok' })) },
  { example: { result: 'ok' }, title: 'Call Control Command Result' },
)

export const CallDtmfReceivedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.dtmf.received', {
        example: 'call.dtmf.received',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: 'Call ID used to issue commands via Call Control API.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Identifies the type of resource.',
          }),
        ),
        digit: t.Optional(
          t.String({ example: '#', description: 'The received DTMF digit or symbol.' }),
        ),
        from: t.Optional(
          t.String({ example: '+35319605860', description: 'Number or SIP URI placing the call.' }),
        ),
        to: t.Optional(
          t.String({
            example: '+13129457420',
            description: 'Destination number or SIP URI of the call.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.dtmf.received',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        connection_id: '7267xxxxxxxxxxxxxx',
        digit: '#',
        from: '+35319605860',
        to: '+35319605860',
      },
      record_type: 'event',
    },
    title: 'Call DTMF Received',
  },
)

export const CallDtmfReceivedEventSchema = t.Object(
  { data: t.Optional(CallDtmfReceivedSchema) },
  { title: 'Call DTMF Received Event' },
)

export const CallEnqueuedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.enqueued', {
        example: 'call.enqueued',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: 'Call ID used to issue commands via Call Control API.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Telnyx connection ID used in the call.',
          }),
        ),
        current_position: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 7,
            description: 'Current position of the call in the queue.',
          }),
        ),
        queue: t.Optional(t.String({ example: 'support', description: 'The name of the queue' })),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.enqueued',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        connection_id: '7267xxxxxxxxxxxxxx',
        current_position: 5,
        queue: 'support',
      },
      record_type: 'event',
    },
    title: 'Call Enqueued',
  },
)

export const CallEnqueuedEventSchema = t.Object(
  { data: t.Optional(CallEnqueuedSchema) },
  { title: 'Call Enqueued Event' },
)

export const CallEventSchema = t.Object(
  {
    call_leg_id: t.String({
      example: '308fe500-5213-11e9-ace7-02420a0f0668',
      description: 'Uniquely identifies an individual call leg.',
    }),
    call_session_id: t.String({
      example: '308fec30-5213-11e9-9d3f-02420a0f0668',
      description:
        'Uniquely identifies the call control session. A session may include multiple call leg events.',
    }),
    event_timestamp: t.String({
      example: '2019-03-29T11:10:19.127783Z',
      description: 'Event timestamp',
    }),
    metadata: t.Object(
      {},
      {
        description:
          'Event metadata, which includes raw event, and extra information based on event type',
      },
    ),
    name: t.String({ example: 'call.hangup', description: 'Event name' }),
    record_type: t.Literal('call_event', { example: 'call_event' }),
    type: t.UnionEnum(['command', 'webhook'], {
      example: 'webhook',
      description: 'Event type',
      default: undefined,
    }),
  },
  {
    example: {
      call_leg_id: '308fe500-5213-11e9-ace7-02420a0f0668',
      call_session_id: '308fec30-5213-11e9-9d3f-02420a0f0668',
      event_timestamp: '2019-03-29T11:10:19.127783Z',
      metadata: {},
      name: 'call.hangup',
      record_type: 'call_event',
      type: 'webhook',
    },
    title: 'Call Event',
  },
)

export const CallForkStartedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.fork.started', {
        example: 'call.fork.started',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.fork.started',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        connection_id: '7267xxxxxxxxxxxxxx',
      },
      record_type: 'event',
    },
    title: 'Call Fork Started',
  },
)

export const CallForkStartedEventSchema = t.Object(
  { data: t.Optional(CallForkStartedSchema) },
  { title: 'Call Fork Started Event' },
)

export const CallForkStoppedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.fork.stopped', {
        example: 'call.fork.stopped',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.fork.stopped',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        connection_id: '7267xxxxxxxxxxxxxx',
      },
      record_type: 'event',
    },
    title: 'Call Fork Stopped',
  },
)

export const CallForkStoppedEventSchema = t.Object(
  { data: t.Optional(CallForkStoppedSchema) },
  { title: 'Call Fork Stopped Event' },
)

export const CallForwardingSchema = t.Object(
  {
    call_forwarding_enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Indicates if call forwarding will be enabled for this number if forwards_to and forwarding_type are filled in. Defaults to true for backwards compatibility with APIV1 use of numbers endpoints.',
        default: true,
      }),
    ),
    forwarding_type: t.Optional(
      t.UnionEnum(['always', 'on_failure'], {
        example: 'always',
        description: "Call forwarding type. 'forwards_to' must be set for this to have an effect.",
        default: undefined,
      }),
    ),
    forwards_to: t.Optional(
      t.String({
        description:
          'The phone number to which inbound calls to this number are forwarded. Inbound calls will not be forwarded if this field is left blank. If set, must be a +E.164-formatted phone number.',
      }),
    ),
  },
  {
    example: {
      call_forwarding_enabled: true,
      forwarding_type: 'always',
      forwards_to: '+13035559123',
    },
    description: 'The call forwarding settings for a phone number.',
  },
)

export const CallGatherEndedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.gather.ended', {
        example: 'call.gather.ended',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: 'Call ID used to issue commands via Call Control API.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        digits: t.Optional(
          t.String({ example: '5503', description: 'The received DTMF digit or symbol.' }),
        ),
        from: t.Optional(
          t.String({ example: '+35319605860', description: 'Number or SIP URI placing the call.' }),
        ),
        status: t.Optional(
          t.UnionEnum(['valid', 'invalid', 'call_hangup', 'cancelled', 'cancelled_amd'], {
            example: 'valid',
            description: 'Reflects how command ended.',
            default: undefined,
          }),
        ),
        to: t.Optional(
          t.String({
            example: '+13129457420',
            description: 'Destination number or SIP URI of the call.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.gather.ended',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        connection_id: '7267xxxxxxxxxxxxxx',
        digits: '123',
        from: '+35319605860',
        status: 'valid',
        to: '+35319605860',
      },
      record_type: 'event',
    },
    title: 'Call Gather Ended',
  },
)

export const CallGatherEndedEventSchema = t.Object(
  { data: t.Optional(CallGatherEndedSchema) },
  { title: 'Call Gather Ended Event' },
)

export const CallHangupSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.hangup', {
        example: 'call.hangup',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: 'Call ID used to issue commands via Call Control API.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        from: t.Optional(
          t.String({ example: '+35319605860', description: 'Number or SIP URI placing the call.' }),
        ),
        hangup_cause: t.Optional(
          t.UnionEnum(
            [
              'call_rejected',
              'normal_clearing',
              'originator_cancel',
              'timeout',
              'time_limit',
              'user_busy',
              'not_found',
              'unspecified',
            ],
            {
              example: 'call_rejected',
              description:
                'The reason the call was ended (`call_rejected`, `normal_clearing`, `originator_cancel`, `timeout`, `time_limit`, `user_busy`, `not_found` or `unspecified`).',
              default: undefined,
            },
          ),
        ),
        hangup_source: t.Optional(
          t.UnionEnum(['caller', 'callee', 'unknown'], {
            example: 'caller',
            description: 'The party who ended the call (`callee`, `caller`, `unknown`).',
            default: undefined,
          }),
        ),
        sip_hangup_cause: t.Optional(
          t.String({
            example: '603',
            description:
              'The reason the call was ended (SIP response code). If the SIP response is unavailable (in inbound calls for example) this is set to `unspecified`.',
          }),
        ),
        start_time: t.Optional(
          t.Date({
            example: '2018-02-02T22:20:27.521992Z',
            description: 'ISO 8601 datetime of when the call started.',
          }),
        ),
        state: t.Optional(
          t.Literal('hangup', { example: 'hangup', description: 'State received from a command.' }),
        ),
        to: t.Optional(
          t.String({
            example: '+13129457420',
            description: 'Destination number or SIP URI of the call.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.hangup',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        connection_id: '7267xxxxxxxxxxxxxx',
        from: '+35319605860',
        hangup_cause: 'call_rejected',
        hangup_source: 'caller',
        sip_hangup_cause: '603',
        start_time: '2018-02-02T22:20:27.521992Z',
        state: 'hangup',
        to: '+35319605860',
      },
      record_type: 'event',
    },
    title: 'Call Hangup',
  },
)

export const CallHangupEventSchema = t.Object(
  { data: t.Optional(CallHangupSchema) },
  { title: 'Call Hangup Event' },
)

export const CallInitiatedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.initiated', {
        example: 'call.initiated',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: 'Call ID used to issue commands via Call Control API.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        direction: t.Optional(
          t.UnionEnum(['incoming', 'outgoing'], {
            example: 'incoming',
            description: 'Whether the call is `incoming` or `outgoing`.',
            default: undefined,
          }),
        ),
        from: t.Optional(
          t.String({ example: '+35319605860', description: 'Number or SIP URI placing the call.' }),
        ),
        state: t.Optional(
          t.UnionEnum(['parked', 'bridging'], {
            example: 'parked',
            description: 'State received from a command.',
            default: undefined,
          }),
        ),
        to: t.Optional(
          t.String({
            example: '+13129457420',
            description: 'Destination number or SIP URI of the call.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.initiated',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        connection_id: '7267xxxxxxxxxxxxxx',
        direction: 'incoming',
        from: '+35319605860',
        state: 'parked',
        to: '+35319605860',
      },
      record_type: 'event',
    },
    title: 'Call Initiated',
  },
)

export const CallInitiatedEventSchema = t.Object(
  { data: t.Optional(CallInitiatedSchema) },
  { title: 'Call Initiated Event' },
)

export const CallLeftQueueSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.left.queue', {
        example: 'call.left.queue',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: 'Call ID used to issue commands via Call Control API.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Telnyx connection ID used in the call.',
          }),
        ),
        queue: t.Optional(t.String({ example: 'support', description: 'The name of the queue' })),
        reason: t.Optional(
          t.UnionEnum(['bridged', 'bridging-in-process', 'hangup', 'leave', 'timeout'], {
            example: 'bridged',
            description: 'The reason for leaving the queue',
            default: undefined,
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.left.queue',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        connection_id: '7267xxxxxxxxxxxxxx',
        queue: 'support',
        reason: 'leave',
      },
      record_type: 'event',
    },
    title: 'Call Left Queue',
  },
)

export const CallLeftQueueEventSchema = t.Object(
  { data: t.Optional(CallLeftQueueSchema) },
  { title: 'Call Left Queue Event' },
)

export const CallMachineDetectionEndedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.machine.detection.ended', {
        example: 'call.machine.detection.ended',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: 'Call ID used to issue commands via Call Control API.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        from: t.Optional(
          t.String({ example: '+35319605860', description: 'Number or SIP URI placing the call.' }),
        ),
        result: t.Optional(
          t.UnionEnum(['human', 'machine', 'not_sure'], {
            example: 'machine',
            description: 'Answering machine detection result.',
            default: undefined,
          }),
        ),
        to: t.Optional(
          t.String({
            example: '+13129457420',
            description: 'Destination number or SIP URI of the call.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.machine.detection.ended',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        connection_id: '7267xxxxxxxxxxxxxx',
        from: '+35319605860',
        result: 'human',
        to: '+35319605860',
      },
      record_type: 'event',
    },
    title: 'Call Machine Detection Ended',
  },
)

export const CallMachineDetectionEndedEventSchema = t.Object(
  { data: t.Optional(CallMachineDetectionEndedSchema) },
  { title: 'Call Machine Detection Ended Event' },
)

export const CallMachineGreetingEndedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.machine.greeting.ended', {
        example: 'call.machine.greeting.ended',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: 'Call ID used to issue commands via Call Control API.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        from: t.Optional(
          t.String({ example: '+35319605860', description: 'Number or SIP URI placing the call.' }),
        ),
        result: t.Optional(
          t.UnionEnum(['ended', 'not_sure'], {
            example: 'ended',
            description: 'Answering machine greeting ended result.',
            default: undefined,
          }),
        ),
        to: t.Optional(
          t.String({
            example: '+13129457420',
            description: 'Destination number or SIP URI of the call.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.machine.greeting.ended',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        connection_id: '7267xxxxxxxxxxxxxx',
        from: '+35319605860',
        result: 'ended',
        to: '+35319605860',
      },
      record_type: 'event',
    },
    title: 'Call Machine Greeting Ended',
  },
)

export const CallMachineGreetingEndedEventSchema = t.Object(
  { data: t.Optional(CallMachineGreetingEndedSchema) },
  { title: 'Call Machine Greeting Ended Event' },
)

export const CallPlaybackEndedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.playback.ended', {
        example: 'call.playback.ended',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: 'Call ID used to issue commands via Call Control API.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        media_name: t.Optional(
          t.String({
            example: 'my_media_uploaded_to_media_storage_api',
            description:
              'The name of the audio media file being played back, if media_name has been used to start.',
          }),
        ),
        media_url: t.Optional(
          t.String({
            example: 'http://example.com/audio.wav',
            description: 'The audio URL being played back, if audio_url has been used to start.',
          }),
        ),
        overlay: t.Optional(
          t.Boolean({
            example: false,
            description: 'Whether the audio is going to be played in overlay mode or not.',
          }),
        ),
        status: t.Optional(
          t.UnionEnum(['valid', 'invalid', 'call_hangup'], {
            example: 'valid',
            description: 'Reflects how command ended.',
            default: undefined,
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.playback.ended',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        connection_id: '7267xxxxxxxxxxxxxx',
        media_name: 'my_media_uploaded_to_media_storage_api',
        overlay: false,
        status: 'valid',
      },
      record_type: 'event',
    },
    title: 'Call Playback Ended',
  },
)

export const CallPlaybackEndedEventSchema = t.Object(
  { data: t.Optional(CallPlaybackEndedSchema) },
  { title: 'Call Playback Ended Event' },
)

export const CallPlaybackStartedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.playback.started', {
        example: 'call.playback.started',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: 'Call ID used to issue commands via Call Control API.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        media_name: t.Optional(
          t.String({
            example: 'my_media_uploaded_to_media_storage_api',
            description:
              'The name of the audio media file being played back, if media_name has been used to start.',
          }),
        ),
        media_url: t.Optional(
          t.String({
            example: 'http://example.com/audio.wav',
            description: 'The audio URL being played back, if audio_url has been used to start.',
          }),
        ),
        overlay: t.Optional(
          t.Boolean({
            example: false,
            description: 'Whether the audio is going to be played in overlay mode or not.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.playback.started',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        connection_id: '7267xxxxxxxxxxxxxx',
        media_url: 'http://example.com/audio.wav',
        overlay: false,
      },
      record_type: 'event',
    },
    title: 'Call Playback Started',
  },
)

export const CallPlaybackStartedEventSchema = t.Object(
  { data: t.Optional(CallPlaybackStartedSchema) },
  { title: 'Call Playback Started Event' },
)

export const CallRecordingSchema = t.Object(
  {
    inbound_call_recording_channels: t.Optional(
      t.UnionEnum(['single', 'dual'], {
        description:
          "When using 'dual' channels, final audio file will be stereo recorded with the first leg on channel A, and the rest on channel B.",
        default: 'single',
      }),
    ),
    inbound_call_recording_enabled: t.Optional(
      t.Boolean({
        description: 'When enabled, any inbound call to this number will be recorded.',
        default: false,
      }),
    ),
    inbound_call_recording_format: t.Optional(
      t.UnionEnum(['wav', 'mp3'], {
        description: 'The audio file format for calls being recorded.',
        default: 'wav',
      }),
    ),
  },
  {
    example: {
      inbound_call_recording_channels: 'single',
      inbound_call_recording_enabled: true,
      inbound_call_recording_format: 'wav',
    },
    description: 'The call recording settings for a phone number.',
  },
)

export const CallRecordingSavedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.recording.saved', {
        example: 'call.recording.saved',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        channels: t.Optional(
          t.UnionEnum(['single', 'dual'], {
            example: 'single',
            description: 'Whether recording was recorded in `single` or `dual` channel.',
            default: undefined,
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        public_recording_urls: t.Optional(
          t.Object(
            {
              mp3: t.Optional(
                t.Union([
                  t.String({
                    example: 'http://example.com/recording.mp3',
                    description: 'Recording URL in requested `mp3` format.',
                  }),
                  t.Null(),
                ]),
              ),
              wav: t.Optional(
                t.Union([
                  t.String({
                    example: 'http://example.com/recording.wav',
                    description: 'Recording URL in requested `wav` format.',
                  }),
                  t.Null(),
                ]),
              ),
            },
            {
              description:
                'Recording URLs in requested format. The URL is valid for as long as the file exists. For security purposes, this feature is activated on a per request basis.  Please contact customer support with your Account ID to request activation.',
            },
          ),
        ),
        recording_ended_at: t.Optional(
          t.Date({
            example: '2018-02-02T22:25:27.521992Z',
            description: 'ISO 8601 datetime of when recording ended.',
          }),
        ),
        recording_started_at: t.Optional(
          t.Date({
            example: '2018-02-02T22:20:27.521992Z',
            description: 'ISO 8601 datetime of when recording started.',
          }),
        ),
        recording_urls: t.Optional(
          t.Object(
            {
              mp3: t.Optional(
                t.Union([
                  t.String({
                    example: 'http://example.com/recording.mp3',
                    description: 'Recording URL in requested `mp3` format.',
                  }),
                  t.Null(),
                ]),
              ),
              wav: t.Optional(
                t.Union([
                  t.String({
                    example: 'http://example.com/recording.wav',
                    description: 'Recording URL in requested `wav` format.',
                  }),
                  t.Null(),
                ]),
              ),
            },
            {
              description:
                'Recording URLs in requested format. These URLs are valid for 10 minutes. After 10 minutes, you may retrieve recordings via API using Reports -> Call Recordings documentation, or via Mission Control under Reporting -> Recordings.',
            },
          ),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.recording.saved',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        channels: 'single',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        connection_id: '7267xxxxxxxxxxxxxx',
        public_recording_urls: {
          mp3: 'http://example.com/recording.mp3',
          wav: 'http://example.com/recording.wav',
        },
        recording_ended_at: '2018-02-02T22:20:27.521992Z',
        recording_started_at: '2018-02-02T22:20:27.521992Z',
        recording_urls: {
          mp3: 'http://example.com/recording.mp3',
          wav: 'http://example.com/recording.wav',
        },
      },
      record_type: 'event',
    },
    title: 'Call Recording Saved',
  },
)

export const CallRecordingSavedEventSchema = t.Object(
  { data: t.Optional(CallRecordingSavedSchema) },
  { title: 'Call Recording Saved Event' },
)

export const CallReferCompletedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.refer.completed', {
        example: 'call.refer.completed',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:OycMASgvIjsGIAVEx8x3n9rYeKnUJx6a3V8VGhs5futnr17KZhujZA',
            description: 'Unique ID for controlling the call.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        from: t.Optional(
          t.String({ example: '+35319605860', description: 'Number or SIP URI placing the call.' }),
        ),
        sip_notify_response: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 200,
            description: 'SIP NOTIFY event status for tracking the REFER attempt.',
          }),
        ),
        to: t.Optional(
          t.String({
            example: '+13129457420',
            description: 'Destination number or SIP URI of the call.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.refer.completed',
      id: '4ce4366d-8d87-44be-a00b-942154e9c5f5',
      occurred_at: '2020-03-30T13:29:44.650000Z',
      payload: {
        call_control_id: 'v2:OycMASgvIjsGIAVEx8x3n9rYeKnUJx6a3V8VGhs5futnr17KZhujZA',
        call_leg_id: '817f7de8-728a-11ea-9ce6-02420a0f8969',
        call_session_id: '817f8c2a-728a-11ea-9cbe-02420a0f8969',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        connection_id: '1289082222292239760',
        from: '+35319605860',
        sip_notify_response: 200,
        to: '+13129457420',
      },
      record_type: 'event',
    },
  },
)

export const CallReferCompletedEventSchema = t.Object(
  { data: t.Optional(CallReferCompletedSchema) },
  { title: 'Call Recording Saved Event' },
)

export const CallReferFailedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.refer.failed', {
        example: 'call.refer.failed',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:OycMASgvIjsGIAVEx8x3n9rYeKnUJx6a3V8VGhs5futnr17KZhujZA',
            description: 'Unique ID for controlling the call.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        from: t.Optional(
          t.String({ example: '+35319605860', description: 'Number or SIP URI placing the call.' }),
        ),
        sip_notify_response: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 603,
            description: 'SIP NOTIFY event status for tracking the REFER attempt.',
          }),
        ),
        to: t.Optional(
          t.String({
            example: '+13129457420',
            description: 'Destination number or SIP URI of the call.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.refer.failed',
      id: 'fbeb70e0-54eb-4e26-8d19-56b43e66f754',
      occurred_at: '2020-03-30T13:29:42.130013Z',
      payload: {
        call_control_id: 'v2:OycMASgvIjsGIAVEx8x3n9rYeKnUJx6a3V8VGhs5futnr17KZhujZA',
        call_leg_id: '817f7de8-728a-11ea-9ce6-02420a0f8969',
        call_session_id: '817f8c2a-728a-11ea-9cbe-02420a0f8969',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        connection_id: '1289082222292239760',
        from: '+35319605860',
        sip_notify_response: 603,
        to: '+13129457420',
      },
      record_type: 'event',
    },
  },
)

export const CallReferFailedEventSchema = t.Object(
  { data: t.Optional(CallReferFailedSchema) },
  { title: 'Call Recording Saved Event' },
)

export const CallReferStartedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.refer.started', {
        example: 'call.refer.started',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:OycMASgvIjsGIAVEx8x3n9rYeKnUJx6a3V8VGhs5futnr17KZhujZA',
            description: 'Unique ID for controlling the call.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        from: t.Optional(
          t.String({ example: '+35319605860', description: 'Number or SIP URI placing the call.' }),
        ),
        sip_notify_response: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 100,
            description: 'SIP NOTIFY event status for tracking the REFER attempt.',
          }),
        ),
        to: t.Optional(
          t.String({
            example: '+13129457420',
            description: 'Destination number or SIP URI of the call.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.refer.started',
      id: 'fbeb70e0-54eb-4e26-8d19-56b43e66f754',
      occurred_at: '2020-03-30T13:29:42.130013Z',
      payload: {
        call_control_id: 'v2:OycMASgvIjsGIAVEx8x3n9rYeKnUJx6a3V8VGhs5futnr17KZhujZA',
        call_leg_id: '817f7de8-728a-11ea-9ce6-02420a0f8969',
        call_session_id: '817f8c2a-728a-11ea-9cbe-02420a0f8969',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        connection_id: '1289082222292239760',
        from: '+35319605860',
        sip_notify_response: 100,
        to: '+13129457420',
      },
      record_type: 'event',
    },
    title: 'Call Refer Started',
  },
)

export const CallReferStartedEventSchema = t.Object(
  { data: t.Optional(CallReferStartedSchema) },
  { title: 'Call Refer Started Event' },
)

export const CustomSipHeaderSchema = t.Object(
  {
    name: t.String({ example: 'head_1', description: 'The name of the header to add.' }),
    value: t.String({ example: 'val_1', description: 'The value of the header.' }),
  },
  { example: { name: 'head_1', value: 'val_1' }, title: 'Custom SIP Header' },
)

export const CallRequestSchema = t.Object(
  {
    answering_machine_detection: t.Optional(
      t.UnionEnum(['detect', 'detect_beep', 'detect_words', 'greeting_end', 'disabled'], {
        description:
          "Enables Answering Machine Detection. When a call is answered, Telnyx runs real-time detection to determine if it was picked up by a human or a machine and sends an `call.machine.detection.ended` webhook with the analysis result. If 'greeting_end' or 'detect_words' is used and a 'machine' is detected, you will receive another 'call.machine.greeting.ended' webhook when the answering machine greeting ends with a beep or silence. If `detect_beep` is used, you will only receive 'call.machine.greeting.ended' if a beep is detected.",
        default: 'disabled',
      }),
    ),
    answering_machine_detection_config: t.Optional(
      t.Object(
        {
          after_greeting_silence_millis: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 1000,
              description:
                'Silence duration threshold after a greeting message or voice for it be considered human.',
              default: 800,
            }),
          ),
          between_words_silence_millis: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 100,
              description: 'Maximum threshold for silence between words.',
              default: 50,
            }),
          ),
          greeting_duration_millis: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 1500,
              description:
                'Maximum threshold of a human greeting. If greeting longer than this value, considered machine.',
              default: 3500,
            }),
          ),
          greeting_silence_duration_millis: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 2000,
              description:
                'If machine already detected, maximum threshold for silence between words. If exceeded, the greeting is considered ended.',
              default: 1500,
            }),
          ),
          greeting_total_analysis_time_millis: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 7500,
              description:
                'If machine already detected, maximum timeout threshold to determine the end of the machine greeting.',
              default: 5000,
            }),
          ),
          initial_silence_millis: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 1800,
              description:
                'If initial silence duration is greater than this value, consider it a machine.',
              default: 3500,
            }),
          ),
          maximum_number_of_words: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 3,
              description:
                'If number of detected words is greater than this value, consder it a machine.',
              default: 5,
            }),
          ),
          maximum_word_length_millis: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 2000,
              description:
                'If a single word lasts longer than this threshold, consider it a machine.',
              default: 3500,
            }),
          ),
          silence_threshold: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 512,
              description: 'Minimum noise threshold for any analysis.',
              default: 256,
            }),
          ),
          total_analysis_time_millis: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 5000,
              description: 'Maximum timeout threshold for overall detection.',
              default: 3500,
            }),
          ),
        },
        {
          description:
            "Optional configuration parameters to modify 'answering_machine_detection' performance.",
        },
      ),
    ),
    audio_url: t.Optional(
      t.String({
        example: 'http://example.com/message.wav',
        description:
          'The URL of a file to be played back to the callee when the call is answered. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
      }),
    ),
    billing_group_id: t.Optional(
      t.String({
        format: 'uuid',
        example: 'f5586561-8ff0-4291-a0ac-84fe544797bd',
        description:
          'Use this field to set the Billing Group ID for the call. Must be a valid and existing Billing Group ID.',
      }),
    ),
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
    connection_id: t.String({
      description:
        'The ID of the Call Control App (formerly ID of the connection) to be used when dialing the destination.',
    }),
    custom_headers: t.Optional(
      t.Array(CustomSipHeaderSchema, {
        example: [
          { name: 'head_1', value: 'val_1' },
          { name: 'head_2', value: 'val_2' },
        ],
        description: 'Custom headers to be added to the SIP INVITE.',
      }),
    ),
    from: t.String({
      example: '+18005550101',
      description:
        'The `from` number to be used as the caller id presented to the destination (`to` number). The number should be in +E164 format. This attribute will default to the `from` number of the original call if omitted.',
    }),
    from_display_name: t.Optional(
      t.String({
        example: 'Company Name',
        description:
          'The `from_display_name` string to be used as the caller id name (SIP From Display Name) presented to the destination (`to` number). The string should have a maximum of 128 characters, containing only letters, numbers, spaces, and -_~!.+ special characters. If ommited, the display name will be the same as the number in the `from` field.',
      }),
    ),
    link_to: t.Optional(
      t.String({
        example: 'ilditnZK_eVysupV21KzmzN_sM29ygfauQojpm4BgFtfX5hXAcjotg==',
        description: "Use another call's control id for sharing the same call session id",
      }),
    ),
    media_name: t.Optional(
      t.String({
        example: 'my_media_uploaded_to_media_storage_api',
        description:
          'The media_name of a file to be played back to the callee when the call is answered. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
      }),
    ),
    sip_auth_password: t.Optional(
      t.String({ description: 'SIP Authentication password used for SIP challenges.' }),
    ),
    sip_auth_username: t.Optional(
      t.String({ description: 'SIP Authentication username used for SIP challenges.' }),
    ),
    time_limit_secs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 600,
        description:
          'Sets the maximum duration of a Call Control Leg in seconds. If the time limit is reached, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `time_limit` will be sent. For example, by setting a time limit of 120 seconds, a Call Leg will be automatically terminated two minutes after being answered. The default time limit is 14400 seconds or 4 hours and this is also the maximum allowed call length.',
        default: 14400,
      }),
    ),
    timeout_secs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 60,
        description:
          'The number of seconds that Telnyx will wait for the call to be answered by the destination to which it is being called. If the timeout is reached before an answer is received, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `timeout` will be sent. Minimum value is 5 seconds. Maximum value is 120 seconds.',
        default: 30,
      }),
    ),
    to: t.String({
      example: '+18005550100 or sip:username@sip.telnyx.com',
      description: 'The DID or SIP URI to dial out to.',
    }),
    webhook_url: t.Optional(
      t.String({
        example: 'https://www.example.com/server-b/',
        description:
          'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
      }),
    ),
    webhook_url_method: t.Optional(
      t.UnionEnum(['POST', 'GET'], {
        example: 'GET',
        description: 'HTTP request type used for `webhook_url`.',
        default: 'POST',
      }),
    ),
  },
  {
    example: {
      answering_machine_detection: 'detect',
      answering_machine_detection_config: {
        after_greeting_silence_millis: 1000,
        between_words_silence_millis: 1000,
        greeting_duration_millis: 1000,
        greeting_silence_duration_millis: 2000,
        greeting_total_analysis_time_millis: 50000,
        initial_silence_millis: 1000,
        maximum_number_of_words: 1000,
        maximum_word_length_millis: 2000,
        silence_threshold: 512,
        total_analysis_time_millis: 5000,
      },
      audio_url: 'http://www.example.com/sounds/greeting.wav',
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      connection_id: '7267xxxxxxxxxxxxxx',
      custom_headers: [
        { name: 'head_1', value: 'val_1' },
        { name: 'head_2', value: 'val_2' },
      ],
      from: '+18005550101',
      from_display_name: 'Company Name',
      link_to: 'ilditnZK_eVysupV21KzmzN_sM29ygfauQojpm4BgFtfX5hXAcjotg==',
      sip_auth_password: 'password',
      sip_auth_username: 'username',
      timeout_limit_secs: 60,
      timeout_secs: 60,
      to: '+18005550100 or sip:username@sip.telnyx.com',
      webhook_url: 'https://www.example.com/server-b/',
      webhook_url_method: 'POST',
    },
    title: 'Dial Request',
  },
)

export const CallSpeakEndedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.speak.ended', {
        example: 'call.speak.ended',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: 'Call ID used to issue commands via Call Control API.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        status: t.Optional(
          t.UnionEnum(['completed', 'call_hangup'], {
            example: 'completed',
            description: 'Reflects how `speak` ended.',
            default: undefined,
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.speak.ended',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        connection_id: '7267xxxxxxxxxxxxxx',
        status: 'completed',
      },
      record_type: 'event',
    },
    title: 'Call Speak Ended',
  },
)

export const CallSpeakEndedEventSchema = t.Object(
  { data: t.Optional(CallSpeakEndedSchema) },
  { title: 'Call Speak Ended Event' },
)

export const CallSpeakStartedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.speak.started', {
        example: 'call.speak.started',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: 'Call ID used to issue commands via Call Control API.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.speak.started',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        connection_id: '7267xxxxxxxxxxxxxx',
      },
      record_type: 'event',
    },
    title: 'Call Speak Started',
  },
)

export const CallSpeakStartedEventSchema = t.Object(
  { data: t.Optional(CallSpeakStartedSchema) },
  { title: 'Call Speak Started Event' },
)

export const CallerNameSchema = t.Object({
  caller_name: t.Optional(
    t.String({
      example: 'TELNYX LLC',
      description: "The name of the requested phone number's owner as per the CNAM database",
    }),
  ),
  error_code: t.Optional(
    t.String({
      example: '10001',
      description:
        'A caller-name lookup specific error code, expressed as a stringified 5-digit integer',
    }),
  ),
})

export const CarrierSchema = t.Object({
  error_code: t.Optional(t.String({ example: null, description: 'Unused' })),
  mobile_country_code: t.Optional(
    t.String({
      example: 'US',
      description:
        'Region code that matches the specific country calling code if the requested phone number type is mobile',
    }),
  ),
  mobile_network_code: t.Optional(
    t.String({
      example: 866,
      description:
        'National destination code (NDC), with a 0 prefix, if an NDC is found and the requested phone number type is mobile',
    }),
  ),
  name: t.Optional(
    t.String({
      example: 'Telnyx/4',
      description:
        'SPID (Service Provider ID) name, if the requested phone number has been ported; otherwise, the name of carrier who owns the phone number block',
    }),
  ),
  type: t.Optional(
    t.UnionEnum(
      [
        'fixed line',
        'mobile',
        'voip',
        'fixed line or mobile',
        'toll free',
        'premium rate',
        'shared cost',
        'personal number',
        'pager',
        'uan',
        'voicemail',
        'unknown',
      ],
      {
        example: 'voip',
        description:
          'A phone number type that identifies the type of service associated with the requested phone number',
        default: undefined,
      },
    ),
  ),
})

export const CdrUsageReportResponseSchema = t.Object({
  aggregation_type: t.Optional(
    t.UnionEnum(['NO_AGGREGATION', 'CONNECTION', 'TAG', 'BILLING_GROUP'], { default: undefined }),
  ),
  connections: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      example: '[1234567890L, 9876543210L]',
    }),
  ),
  created_at: t.Optional(t.Date({ example: '2018-02-02T22:25:27.521Z' })),
  end_time: t.Optional(t.Date({ example: '2018-02-02T22:25:27.521Z' })),
  id: t.Optional(t.String({ format: 'uuid', description: 'Identifies the resource' })),
  product_breakdown: t.Optional(
    t.UnionEnum(['NO_BREAKDOWN', 'DID_VS_TOLL_FREE', 'COUNTRY', 'DID_VS_TOLL_FREE_PER_COUNTRY'], {
      default: undefined,
    }),
  ),
  record_type: t.Optional(t.String({ example: 'cdr_usage_report' })),
  report_url: t.Optional(
    t.String({ example: 'http://portal.telnyx.com/downloads/report_name_8hvb45Gu.csv' }),
  ),
  result: t.Optional(t.Object({})),
  start_time: t.Optional(t.Date({ example: '2018-02-02T22:25:27.521Z' })),
  status: t.Optional(
    t.UnionEnum(['PENDING', 'COMPLETE', 'FAILED', 'EXPIRED'], { default: undefined }),
  ),
  updated_at: t.Optional(t.Date({ example: '2018-02-02T22:25:27.521Z' })),
})

export const CdrGetSyncUsageReportResponseSchema = t.Object({
  data: t.Optional(CdrUsageReportResponseSchema),
})

export const CheckContactSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          'WhatsApp user identifier that can be used in other API calls. Only returned if the status is valid.',
      }),
    ),
    input: t.Optional(
      t.String({ description: 'The value you sent in the contacts field of the JSON request.' }),
    ),
    record_type: t.ReadonlyOptional(
      t.Literal('whatsapp_contact', {
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['processing', 'valid', 'invalid'], {
        description: 'Status of the user.',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      id: '15125551234',
      input: '+1 (512) 555-1234',
      record_type: 'whatsapp_contact',
      status: 'valid',
    },
    title: 'Check Contact',
    description: '',
  },
)

export const CheckContactRequestBodySchema = t.Object(
  {
    blocking: t.Optional(
      t.UnionEnum(['no_wait', 'wait'], {
        description:
          'Blocking determines whether the request should wait for the processing to complete (synchronous) or not (asynchronous).',
        default: 'no_wait',
      }),
    ),
    contacts: t.Array(t.String(), {
      description:
        'Array of contact phone numbers. The numbers can be in any standard telephone number format.',
    }),
    whatsapp_user_id: t.String({ description: "The sender's WhatsApp ID." }),
  },
  {
    example: {
      blocking: 'wait',
      contacts: [
        '15125551000',
        '+1 512 555 1001',
        '5125551002',
        '+1 (512) 555-1004',
        '1-512-555-1005',
      ],
      whatsapp_user_id: '15125551212',
    },
    title: 'Check Contact Request Body',
  },
)

export const CnamListingSchema = t.Object(
  {
    cnam_listing_details: t.Optional(
      t.String({
        description:
          'The CNAM listing details for this number. Must be alphanumeric characters or spaces with a maximum length of 15. Requires cnam_listing_enabled to also be set to true.',
      }),
    ),
    cnam_listing_enabled: t.Optional(
      t.Boolean({
        description:
          'Enables CNAM listings for this number. Requires cnam_listing_details to also be set.',
        default: false,
      }),
    ),
  },
  {
    example: { cnam_listing_details: 'example', cnam_listing_enabled: true },
    description: 'The CNAM listing settings for a phone number.',
  },
)

export const CommentSchema = t.Object({
  body: t.Optional(t.String({ example: 'Hi there, ....' })),
  comment_record_id: t.Optional(
    t.String({ format: 'uuid', example: '8ffb3622-7c6b-4ccc-b65f-7a3dc0099576' }),
  ),
  comment_record_type: t.Optional(
    t.UnionEnum(['number_order', 'sub_number_order', 'number_order_phone_number'], {
      example: 'sub_number_order',
      default: undefined,
    }),
  ),
  commenter: t.ReadonlyOptional(t.String({ example: 'user@company.com', readOnly: true })),
  commenter_type: t.ReadonlyOptional(
    t.UnionEnum(['admin', 'user'], { example: 'user', readOnly: true, default: undefined }),
  ),
  created_at: t.ReadonlyOptional(
    t.String({
      example: '2018-01-01T00:00:00.000000Z',
      description: 'An ISO 8901 datetime string denoting when the comment was created.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', example: '12ade33a-21c0-473b-b055-b3c836e1c292', readOnly: true }),
  ),
  read_at: t.ReadonlyOptional(
    t.String({
      example: null,
      description: 'An ISO 8901 datetime string for when the comment was read.',
      readOnly: true,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.String({
      example: '2018-01-01T00:00:00.000000Z',
      description: 'An ISO 8901 datetime string for when the comment was updated.',
      readOnly: true,
    }),
  ),
})

export const MobileOperatorNetworkPreferencesResponseSchema = t.Object(
  {
    mobile_operator_network_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description: 'The mobile operator network resource identification UUID.',
      }),
    ),
    mobile_operator_network_name: t.Optional(
      t.String({
        example: 'AT&T Mobility (USACG)',
        description: 'The mobile operator network resource name.',
      }),
    ),
    priority: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description:
          'It determines what is the priority of a specific operator network that should be assumed by a SIM card when connecting to a network. The highest priority is 0, the second highest is 1 and so on.',
      }),
    ),
  },
  { description: '' },
)

export const MobileOperatorNetworksPreferencesResponseSchema = t.Array(
  MobileOperatorNetworkPreferencesResponseSchema,
  {
    description:
      'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
  },
)

export const CompleteOTAUpdateSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description: 'Identifies the resource.',
        readOnly: true,
      }),
    ),
    record_type: t.ReadonlyOptional(t.String({ example: 'ota_update', readOnly: true })),
    settings: t.Optional(
      t.Object(
        {
          mobile_operator_networks_preferences: t.Optional(
            MobileOperatorNetworksPreferencesResponseSchema,
          ),
        },
        {
          description:
            'A JSON object representation of the operation. The information present here will relate directly to the source of the OTA request.',
        },
      ),
    ),
    sim_card_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description: 'The identification UUID of the related SIM card resource.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['in-progress', 'completed', 'failed'], {
        example: 'in-progress',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.Literal('sim_card_network_preferences', {
        example: 'sim_card_network_preferences',
        description:
          'Represents the type of the operation requested. This will relate directly to the source of the request.',
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    example: {
      created_at: '2018-02-02T22:25:27.521Z',
      id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
      record_type: 'ota_update',
      settings: {
        mobile_operator_networks_preferences: [
          {
            mobile_operator_network_id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
            mobile_operator_network_name: 'AT&T Mobility (USACG)',
            priority: 0,
          },
        ],
      },
      sim_card_id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
      status: 'in-progress',
      type: 'sim_card_network_preferences',
      updated_at: '2018-02-02T22:25:27.521Z',
    },
    title: 'OTAUpdate',
    description:
      'This object represents an Over the Air (OTA) update request. It allows tracking the current status of a operation that apply settings in a particular SIM card. <br/><br/>',
  },
)

export const ConferenceSchema = t.Object(
  {
    connection_id: t.Optional(
      t.String({
        example: '3fa85f64-9191-4567-b3fc-2c963f66afa6',
        description: 'Identifies the connection (Call Control App) associated with the conference',
      }),
    ),
    created_at: t.String({
      example: '2019-01-23T18:10:02.574Z',
      description: 'ISO 8601 formatted date of when the conference was created',
    }),
    end_reason: t.Optional(
      t.UnionEnum(['all_left', 'ended_via_api', 'host_left', 'time_exceeded'], {
        example: 'all_left',
        description: 'Reason why the conference ended',
        default: undefined,
      }),
    ),
    ended_by: t.Optional(
      t.Object(
        {
          call_control_id: t.Optional(
            t.String({
              example:
                'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
              description: 'Call Control ID which ended the conference',
            }),
          ),
          call_session_id: t.Optional(
            t.String({
              example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
              description: 'Call Session ID which ended the conference',
            }),
          ),
        },
        {
          description:
            'IDs related to who ended the conference. It is expected for them to all be there or all be null',
        },
      ),
    ),
    expires_at: t.String({
      example: '2019-01-23T18:10:02.574Z',
      description: 'ISO 8601 formatted date of when the conference will expire',
    }),
    id: t.String({
      example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      description: 'Uniquely identifies the conference',
    }),
    name: t.String({ example: 'All hands meeting', description: 'Name of the conference' }),
    record_type: t.Literal('conference', { example: 'conference' }),
    region: t.Optional(
      t.String({ example: 'sv1', description: 'Region where the conference is hosted' }),
    ),
    status: t.Optional(
      t.UnionEnum(['init', 'in_progress', 'completed'], {
        example: 'completed',
        description: 'Status of the conference',
        default: undefined,
      }),
    ),
    updated_at: t.Optional(
      t.String({
        example: '2019-01-23T18:10:02.574Z',
        description: 'ISO 8601 formatted date of when the conference was last updated',
      }),
    ),
  },
  {
    example: {
      connection_id: '3fa85f64-9191-4567-b3fc-2c963f66afa6',
      created_at: '2019-01-23T18:10:02.574Z',
      end_reason: 'all_left',
      ended_by: {
        call_control_id:
          'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
        call_session_id: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
      },
      expires_at: '2019-01-23T18:10:02.574Z',
      id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      name: 'All hands meeting',
      record_type: 'conference',
      region: 'sv1',
      status: 'completed',
      updated_at: '2019-01-23T18:10:02.574Z',
    },
    title: 'Conference',
  },
)

export const ConferenceCallRequestSchema = t.Object(
  {
    call_control_id: t.String({
      example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
      description: 'Unique identifier and token for controlling the call',
    }),
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
      }),
    ),
    from: t.String({
      example: '+18005550101',
      description:
        'The `from` number to be used as the caller id presented to the destination (`to` number).',
    }),
    hold: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the participant should be put on hold immediately after joining the conference.',
        default: false,
      }),
    ),
    hold_audio_url: t.Optional(
      t.String({
        example: 'http://example.com/message.wav',
        description:
          'The URL of a file to be played to the participant when they are put on hold after joining the conference. If media_name is also supplied, this is currently ignored. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
      }),
    ),
    hold_media_name: t.Optional(
      t.String({
        example: 'my_media_uploaded_to_media_storage_api',
        description:
          'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
      }),
    ),
    mute: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the participant should be muted immediately after joining the conference.',
        default: false,
      }),
    ),
    start_conference_on_enter: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the conference should be started after the participant joins the conference.',
        default: false,
      }),
    ),
    supervisor_role: t.Optional(
      t.UnionEnum(['barge', 'monitor', 'none', 'whisper'], {
        example: 'whisper',
        description:
          'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
        default: undefined,
      }),
    ),
    to: t.String({
      example: '+18005550100 or sip:username@sip.telnyx.com',
      description: 'The DID or SIP URI to dial out and bridge to the given call.',
    }),
    whisper_call_control_ids: t.Optional(
      t.Array(t.String(), {
        example: [
          'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
          'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
        ],
        description:
          'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
      }),
    ),
  },
  {
    example: {
      call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      from: '+18005550101',
      hold: true,
      hold_audio_url: 'http://www.example.com/audio.wav',
      mute: true,
      start_conference_on_enter: true,
      supervisor_role: 'whisper',
      to: '+18005550100',
      whisper_call_control_ids: [
        'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
        'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
      ],
    },
    title: 'Conference Dial Request',
  },
)

export const ConferenceCommandResultSchema = t.Object(
  { result: t.String({ example: 'ok' }) },
  { example: { result: 'ok' }, title: 'Conference Command Result' },
)

export const ConferenceCreatedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('conference.created', {
        example: 'conference.created',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: 'Call ID used to issue commands via Call Control API.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        conference_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'Conference ID that the participant joined.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        occurred_at: t.Optional(
          t.Date({
            example: '2018-02-02T22:25:27.521Z',
            description: 'ISO 8601 datetime of when the event occurred.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'conference.created',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        conference_id: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
        connection_id: '7267xxxxxxxxxxxxxx',
        occured_at: '2018-02-02T22:25:27.521Z',
      },
      record_type: 'event',
    },
    title: 'Conference Created',
  },
)

export const ConferenceCreatedEventSchema = t.Object(
  { data: t.Optional(ConferenceCreatedSchema) },
  { title: 'Conference Created Event' },
)

export const ConferenceDetailRecordSchema = t.Object({
  call_leg_id: t.Optional(
    t.String({
      example: '3ca7bd3d-7d82-4e07-9df4-009123068320',
      description: 'Telnyx UUID that identifies the conference call leg',
    }),
  ),
  call_sec: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'Duration of the conference call in seconds',
    }),
  ),
  call_session_id: t.Optional(
    t.String({
      example: '3ca7bd3d-7d82-4e07-9df4-009123068320',
      description: 'Telnyx UUID that identifies with conference call session',
    }),
  ),
  connection_id: t.Optional(
    t.String({ example: '1583941447772537867', description: 'Connection id' }),
  ),
  ended_at: t.Optional(
    t.Date({ example: '2020-07-01T00:00:00-06:00', description: 'Conference end time' }),
  ),
  expires_at: t.Optional(
    t.Date({ example: '2020-07-01T00:00:00-06:00', description: 'Conference expiry time' }),
  ),
  id: t.Optional(
    t.String({ example: '3ca7bd3d-7d82-4e07-9df4-009123068320', description: 'Conference id' }),
  ),
  is_telnyx_billable: t.Optional(
    t.Boolean({
      example: false,
      description: 'Indicates whether Telnyx billing charges might be applicable',
    }),
  ),
  name: t.Optional(t.String({ example: 'My Conference', description: 'Conference name' })),
  participant_call_sec: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'Sum of the conference call duration for all participants in seconds',
    }),
  ),
  participant_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description: 'Number of participants that joined the conference call',
    }),
  ),
  record_type: t.String({
    example: 'conference_detail_record',
    default: 'conference_detail_record',
  }),
  region: t.Optional(
    t.String({ example: 'ch1', description: 'Region where the conference is hosted' }),
  ),
  started_at: t.Optional(
    t.Date({ example: '2020-07-01T00:00:00-06:00', description: 'Conference start time' }),
  ),
  user_id: t.Optional(
    t.String({ example: '3ca7bd3d-7d82-4e07-9df4-009123068320', description: 'User id' }),
  ),
})

export const ConferenceEndedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('conference.ended', {
        example: 'conference.ended',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: 'Call ID used to issue commands via Call Control API.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        conference_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'Conference ID that the participant joined.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        occurred_at: t.Optional(
          t.Date({
            example: '2018-02-02T22:25:27.521Z',
            description: 'ISO 8601 datetime of when the event occurred.',
          }),
        ),
        reason: t.Optional(
          t.UnionEnum(['all_left', 'host_left', 'time_exceeded'], {
            description: 'Reason the conference ended.',
            default: undefined,
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'conference.ended',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        conference_id: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
        connection_id: '7267xxxxxxxxxxxxxx',
        occured_at: '2018-02-02T22:25:27.521Z',
        reason: 'host_left',
      },
      record_type: 'event',
    },
    title: 'Conference Ended',
  },
)

export const ConferenceEndedEventSchema = t.Object(
  { data: t.Optional(ConferenceEndedSchema) },
  { title: 'Conference Ended Event' },
)

export const ConferenceFloorChangedEventSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('conference.floor.changed', {
        example: 'conference.floor.changed',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: 'Call Control ID of the new speaker.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description: 'Call Leg ID of the new speaker.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'Call Session ID of the new speaker.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        conference_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'Conference ID that had a speaker change event.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Telnyx connection ID used in the call.',
          }),
        ),
        occurred_at: t.Optional(
          t.Date({
            example: '2018-02-02T22:25:27.521Z',
            description: 'ISO 8601 datetime of when the event occurred.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'conference.floor.changed',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        conference_id: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
        connection_id: '7267xxxxxxxxxxxxxx',
        occured_at: '2018-02-02T22:25:27.521Z',
      },
      record_type: 'event',
    },
    title: 'Conference Floor Changed',
  },
)

export const ConferenceHoldRequestSchema = t.Object(
  {
    audio_url: t.Optional(
      t.String({
        example: 'http://example.com/message.wav',
        description:
          'The URL of a file to be played to the participants when they are put on hold. media_name and audio_url cannot be used together in one request.',
      }),
    ),
    call_control_ids: t.Optional(
      t.Array(t.String(), {
        description:
          'List of unique identifiers and tokens for controlling the call. When empty all participants will be placed on hold.',
      }),
    ),
    media_name: t.Optional(
      t.String({
        example: 'my_media_uploaded_to_media_storage_api',
        description:
          'The media_name of a file to be played to the participants when they are put on hold. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
      }),
    ),
  },
  {
    example: {
      audio_url: 'http://example.com/message.wav',
      call_control_ids: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
    },
    title: 'Conference Hold Request',
  },
)

export const ConferenceMuteRequestSchema = t.Object(
  {
    call_control_ids: t.Optional(
      t.Array(t.String(), {
        description:
          'Array of unique identifiers and tokens for controlling the call. When empty all participants will be muted.',
      }),
    ),
  },
  {
    example: { call_control_ids: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] },
    title: 'Conference Mute Request',
  },
)

export const ConferenceParticipantDetailRecordSchema = t.Object({
  billed_sec: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 120,
      description: 'Duration of the conference call for billing purposes',
    }),
  ),
  call_leg_id: t.Optional(
    t.String({
      example: '3ca7bd3d-7d82-4e07-9df4-009123068320',
      description: 'Telnyx UUID that identifies the conference call leg',
    }),
  ),
  call_sec: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'Duration of the conference call in seconds',
    }),
  ),
  call_session_id: t.Optional(
    t.String({
      example: '3ca7bd3d-7d82-4e07-9df4-009123068320',
      description: 'Telnyx UUID that identifies with conference call session',
    }),
  ),
  conference_id: t.Optional(
    t.String({ example: '3ca7bd3d-7d82-4e07-9df4-009123068320', description: 'Conference id' }),
  ),
  cost: t.Optional(
    t.String({ example: '0.004', description: 'Currency amount for Telnyx billing cost' }),
  ),
  currency: t.Optional(
    t.String({
      example: 'USD',
      description:
        'Telnyx account currency used to describe monetary values, including billing cost',
    }),
  ),
  destination_number: t.Optional(
    t.String({
      example: '+18005550199',
      description: 'Number called by the participant to join the conference',
    }),
  ),
  id: t.Optional(
    t.String({ example: '3ca7bd3d-7d82-4e07-9df4-009123068320', description: 'Participant id' }),
  ),
  is_telnyx_billable: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether Telnyx billing charges might be applicable',
    }),
  ),
  joined_at: t.Optional(
    t.Date({ example: '2020-07-01T00:00:00-06:00', description: 'Participant join time' }),
  ),
  left_at: t.Optional(
    t.Date({ example: '2020-07-01T00:00:00-06:00', description: 'Participant leave time' }),
  ),
  originating_number: t.Optional(
    t.String({
      example: '+18005550199',
      description: 'Participant origin number used in the conference call',
    }),
  ),
  rate: t.Optional(
    t.String({
      example: '0.002',
      description: 'Currency amount per billing unit used to calculate the Telnyx billing cost',
    }),
  ),
  rate_measured_in: t.Optional(
    t.String({
      example: 'minutes',
      description: 'Billing unit used to calculate the Telnyx billing cost',
    }),
  ),
  record_type: t.String({
    example: 'conference_participant_detail_record',
    default: 'conference_participant_detail_record',
  }),
  user_id: t.Optional(
    t.String({ example: '3ca7bd3d-7d82-4e07-9df4-009123068320', description: 'User id' }),
  ),
})

export const ConferenceParticipantJoinedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('conference.participant.joined', {
        example: 'conference.participant.joined',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: 'Call ID used to issue commands via Call Control API.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        conference_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'Conference ID that the participant joined.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'conference.participant.joined',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        conference_id: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
        connection_id: '7267xxxxxxxxxxxxxx',
      },
      record_type: 'event',
    },
    title: 'Conference Participant Joined',
  },
)

export const ConferenceParticipantJoinedEventSchema = t.Object(
  { data: t.Optional(ConferenceParticipantJoinedSchema) },
  { title: 'Conference Participant Joined Event' },
)

export const ConferenceParticipantLeftSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('conference.participant.left', {
        example: 'conference.participant.left',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: 'Call ID used to issue commands via Call Control API.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        conference_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'Conference ID that the participant joined.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'conference.participant.left',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        conference_id: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
        connection_id: '7267xxxxxxxxxxxxxx',
      },
      record_type: 'event',
    },
    title: 'Conference Participant Left',
  },
)

export const ConferenceParticipantLeftEventSchema = t.Object(
  { data: t.Optional(ConferenceParticipantLeftSchema) },
  { title: 'Conference Participant Left Event' },
)

export const ConferenceParticipantPlaybackEndedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('conference.participant.playback.ended', {
        example: 'conference.participant.playback.ended',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: "Participant's call ID used to issue commands via Call Control API.",
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        conference_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'ID of the conference the text was spoken in.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        creator_call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'ID that is unique to the call session that started the conference.',
          }),
        ),
        media_name: t.Optional(
          t.String({
            example: 'my_media_uploaded_to_media_storage_api',
            description:
              'The name of the audio media file being played back, if media_name has been used to start.',
          }),
        ),
        media_url: t.Optional(
          t.String({
            example: 'http://example.com/audio.wav',
            description: 'The audio URL being played back, if audio_url has been used to start.',
          }),
        ),
        occurred_at: t.Optional(
          t.Date({
            example: '2018-02-02T22:25:27.521Z',
            description: 'ISO 8601 datetime of when the event occurred.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'conference.participant.playback.ended',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        conference_id: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
        connection_id: '7267xxxxxxxxxxxxxx',
        creator_call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        media_url: 'https://www.example.com/audio.mp3',
        occured_at: '2018-02-02T22:25:27.521Z',
      },
      record_type: 'event',
    },
    title: 'Conference Participant Playback Ended',
  },
)

export const ConferenceParticipantPlaybackEndedEventSchema = t.Object(
  { data: t.Optional(ConferenceParticipantPlaybackEndedSchema) },
  { title: 'Conference Participant Playback Ended Event' },
)

export const ConferenceParticipantPlaybackStartedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('conference.participant.playback.started', {
        example: 'conference.participant.playback.started',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: "Participant's call ID used to issue commands via Call Control API.",
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        conference_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'ID of the conference the text was spoken in.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        creator_call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'ID that is unique to the call session that started the conference.',
          }),
        ),
        media_name: t.Optional(
          t.String({
            example: 'my_media_uploaded_to_media_storage_api',
            description:
              'The name of the audio media file being played back, if media_name has been used to start.',
          }),
        ),
        media_url: t.Optional(
          t.String({
            example: 'http://example.com/audio.wav',
            description: 'The audio URL being played back, if audio_url has been used to start.',
          }),
        ),
        occurred_at: t.Optional(
          t.Date({
            example: '2018-02-02T22:25:27.521Z',
            description: 'ISO 8601 datetime of when the event occurred.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'conference.participant.playback.started',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        conference_id: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
        connection_id: '7267xxxxxxxxxxxxxx',
        creator_call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        media_url: 'https://www.example.com/audio.mp3',
        occured_at: '2018-02-02T22:25:27.521Z',
      },
      record_type: 'event',
    },
    title: 'Conference Participant Playback Started',
  },
)

export const ConferenceParticipantPlaybackStartedEventSchema = t.Object(
  { data: t.Optional(ConferenceParticipantPlaybackStartedSchema) },
  { title: 'Conference Participant Playback Started Event' },
)

export const ConferenceParticipantSpeakEndedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('conference.participant.speak.ended', {
        example: 'conference.participant.speak.ended',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: "Participant's call ID used to issue commands via Call Control API.",
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        conference_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'ID of the conference the text was spoken in.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        creator_call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'ID that is unique to the call session that started the conference.',
          }),
        ),
        occurred_at: t.Optional(
          t.Date({
            example: '2018-02-02T22:25:27.521Z',
            description: 'ISO 8601 datetime of when the event occurred.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'conference.participant.speak.ended',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        conference_id: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
        connection_id: '7267xxxxxxxxxxxxxx',
        creator_call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        occured_at: '2018-02-02T22:25:27.521Z',
      },
      record_type: 'event',
    },
    title: 'Conference Participant Speak Ended',
  },
)

export const ConferenceParticipantSpeakEndedEventSchema = t.Object(
  { data: t.Optional(ConferenceParticipantSpeakEndedSchema) },
  { title: 'Conference Participant Speak Ended Event' },
)

export const ConferenceParticipantSpeakStartedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('conference.participant.speak.started', {
        example: 'conference.participant.speak.started',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: "Participant's call ID used to issue commands via Call Control API.",
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description: 'State received from a command.',
          }),
        ),
        conference_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'ID of the conference the text was spoken in.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        creator_call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'ID that is unique to the call session that started the conference.',
          }),
        ),
        occurred_at: t.Optional(
          t.Date({
            example: '2018-02-02T22:25:27.521Z',
            description: 'ISO 8601 datetime of when the event occurred.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'conference.participant.speak.started',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        conference_id: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
        connection_id: '7267xxxxxxxxxxxxxx',
        creator_call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        occured_at: '2018-02-02T22:25:27.521Z',
      },
      record_type: 'event',
    },
    title: 'Conference Participant Speak Started',
  },
)

export const ConferenceParticipantSpeakStartedEventSchema = t.Object(
  { data: t.Optional(ConferenceParticipantSpeakStartedSchema) },
  { title: 'Conference Participant Speak Started Event' },
)

export const LoopcountSchema = t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })])

export const ConferencePlayRequestSchema = t.Object(
  {
    audio_url: t.Optional(
      t.String({
        example: 'http://example.com/message.wav',
        description:
          'The URL of a file to be played back in the conference. media_name and audio_url cannot be used together in one request.',
      }),
    ),
    call_control_ids: t.Optional(
      t.Array(t.String(), {
        description:
          'List of call control ids identifying participants the audio file should be played to. If not given, the audio file will be played to the entire conference.',
      }),
    ),
    loop: t.Optional(LoopcountSchema),
    media_name: t.Optional(
      t.String({
        example: 'my_media_uploaded_to_media_storage_api',
        description:
          'The media_name of a file to be played back in the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
      }),
    ),
  },
  {
    example: { audio_url: 'http://www.example.com/sounds/greeting.wav' },
    title: 'Conference Play Request',
  },
)

export const ConferencePlaybackEndedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('conference.playback.ended', {
        example: 'conference.playback.ended',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        conference_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'ID of the conference the text was spoken in.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        creator_call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'ID that is unique to the call session that started the conference.',
          }),
        ),
        media_name: t.Optional(
          t.String({
            example: 'my_media_uploaded_to_media_storage_api',
            description:
              'The name of the audio media file being played back, if media_name has been used to start.',
          }),
        ),
        media_url: t.Optional(
          t.String({
            example: 'http://example.com/audio.wav',
            description: 'The audio URL being played back, if audio_url has been used to start.',
          }),
        ),
        occurred_at: t.Optional(
          t.Date({
            example: '2018-02-02T22:25:27.521Z',
            description: 'ISO 8601 datetime of when the event occurred.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'conference.playback.ended',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        conference_id: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
        connection_id: '7267xxxxxxxxxxxxxx',
        creator_call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        media_url: 'https://www.example.com/audio.mp3',
        occured_at: '2018-02-02T22:25:27.521Z',
      },
      record_type: 'event',
    },
    title: 'Conference Playback Ended',
  },
)

export const ConferencePlaybackEndedEventSchema = t.Object(
  { data: t.Optional(ConferencePlaybackEndedSchema) },
  { title: 'Conference Playback Ended Event' },
)

export const ConferencePlaybackStartedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('conference.playback.started', {
        example: 'conference.playback.started',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        conference_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'ID of the conference the text was spoken in.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        creator_call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'ID that is unique to the call session that started the conference.',
          }),
        ),
        media_name: t.Optional(
          t.String({
            example: 'my_media_uploaded_to_media_storage_api',
            description:
              'The name of the audio media file being played back, if media_name has been used to start.',
          }),
        ),
        media_url: t.Optional(
          t.String({
            example: 'http://example.com/audio.wav',
            description: 'The audio URL being played back, if audio_url has been used to start.',
          }),
        ),
        occurred_at: t.Optional(
          t.Date({
            example: '2018-02-02T22:25:27.521Z',
            description: 'ISO 8601 datetime of when the event occurred.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'conference.playback.started',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        conference_id: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
        connection_id: '7267xxxxxxxxxxxxxx',
        creator_call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        media_url: 'https://www.example.com/audio.mp3',
        occured_at: '2018-02-02T22:25:27.521Z',
      },
      record_type: 'event',
    },
    title: 'Conference Playback Started',
  },
)

export const ConferencePlaybackStartedEventSchema = t.Object(
  { data: t.Optional(ConferencePlaybackStartedSchema) },
  { title: 'Conference Playback Started Event' },
)

export const ConferenceRecordingSavedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('conference.recording.saved', {
        example: 'conference.recording.saved',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: "Participant's call ID used to issue commands via Call Control API.",
          }),
        ),
        channels: t.Optional(
          t.UnionEnum(['single', 'dual'], {
            example: 'single',
            description: 'Whether recording was recorded in `single` or `dual` channel.',
            default: undefined,
          }),
        ),
        conference_id: t.Optional(
          t.String({
            format: 'uuid',
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'ID of the conference that is being recorded.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        format: t.Optional(
          t.UnionEnum(['wav', 'mp3'], {
            example: 'mp3',
            description:
              'The audio file format used when storing the call recording. Can be either `mp3` or `wav`.',
            default: undefined,
          }),
        ),
        public_recording_urls: t.Optional(
          t.Object(
            {
              mp3: t.Optional(
                t.Union([
                  t.String({
                    example: 'http://example.com/recording.mp3',
                    description: 'Recording URL in requested `mp3` format.',
                  }),
                  t.Null(),
                ]),
              ),
              wav: t.Optional(
                t.Union([
                  t.String({
                    example: 'http://example.com/recording.wav',
                    description: 'Recording URL in requested `wav` format.',
                  }),
                  t.Null(),
                ]),
              ),
            },
            {
              description:
                'Recording URLs in requested format. The URL is valid for as long as the file exists. For security purposes, this feature is activated on a per request basis.  Please contact customer support with your Account ID to request activation.',
            },
          ),
        ),
        recording_ended_at: t.Optional(
          t.Date({
            example: '2018-02-02T22:25:27.521992Z',
            description: 'ISO 8601 datetime of when recording ended.',
          }),
        ),
        recording_id: t.Optional(
          t.String({
            format: 'uuid',
            example: '4577f9a2-cf0e-44f3-ac57-9f95fb03fa47',
            description: 'ID of the conference recording.',
          }),
        ),
        recording_started_at: t.Optional(
          t.Date({
            example: '2018-02-02T22:20:27.521992Z',
            description: 'ISO 8601 datetime of when recording started.',
          }),
        ),
        recording_urls: t.Optional(
          t.Object(
            {
              mp3: t.Optional(
                t.Union([
                  t.String({
                    example: 'http://example.com/recording.mp3',
                    description: 'Recording URL in requested `mp3` format.',
                  }),
                  t.Null(),
                ]),
              ),
              wav: t.Optional(
                t.Union([
                  t.String({
                    example: 'http://example.com/recording.wav',
                    description: 'Recording URL in requested `wav` format.',
                  }),
                  t.Null(),
                ]),
              ),
            },
            {
              description:
                'Recording URLs in requested format. These URLs are valid for 10 minutes. After 10 minutes, you may retrieve recordings via API using Reports -> Call Recordings documentation, or via Mission Control under Reporting -> Recordings.',
            },
          ),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'conference.recording.saved',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        channels: 'single',
        conference_id: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
        connection_id: '7267xxxxxxxxxxxxxx',
        format: 'mp3',
        public_recording_urls: {
          mp3: 'http://example.com/recording.mp3',
          wav: 'http://example.com/recording.wav',
        },
        recording_ended_at: '2018-02-02T22:20:27.521992Z',
        recording_id: '4577f9a2-cf0e-44f3-ac57-9f95fb03fa47',
        recording_started_at: '2021-05-11T10:17:03.692107Z',
        recording_urls: {
          mp3: 'http://example.com/recording.mp3',
          wav: 'http://example.com/recording.wav',
        },
      },
      record_type: 'event',
    },
    title: 'Conference Recording Saved',
  },
)

export const ConferenceRecordingSavedEventSchema = t.Object(
  { data: t.Optional(ConferenceRecordingSavedSchema) },
  { title: 'Conference Recording Saved Event' },
)

export const ConferenceSpeakEndedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('conference.speak.ended', {
        example: 'conference.speak.ended',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        conference_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'ID of the conference the text was spoken in.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        creator_call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'ID that is unique to the call session that started the conference.',
          }),
        ),
        occurred_at: t.Optional(
          t.Date({
            example: '2018-02-02T22:25:27.521Z',
            description: 'ISO 8601 datetime of when the event occurred.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'conference.speak.ended',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        conference_id: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
        connection_id: '7267xxxxxxxxxxxxxx',
        creator_call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        occured_at: '2018-02-02T22:25:27.521Z',
      },
      record_type: 'event',
    },
    title: 'Conference Speak Ended',
  },
)

export const ConferenceSpeakEndedEventSchema = t.Object(
  { data: t.Optional(ConferenceSpeakEndedSchema) },
  { title: 'Conference Speak Ended Event' },
)

export const ConferenceSpeakRequestSchema = t.Object(
  {
    call_control_ids: t.Optional(
      t.Array(t.String(), {
        description:
          'Call Control IDs of participants who will hear the spoken text. When empty all participants will hear the spoken text.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
      }),
    ),
    language: t.UnionEnum(
      [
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
      ],
      { example: 'en-US', description: 'The language used to speak the text.', default: undefined },
    ),
    payload: t.String({
      example: 'Say this to participants',
      description:
        'The text or SSML to be converted into speech. There is a 5,000 character limit.',
    }),
    payload_type: t.Optional(
      t.UnionEnum(['text', 'ssml'], {
        example: 'ssml',
        description:
          'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
        default: 'text',
      }),
    ),
    voice: t.UnionEnum(['male', 'female'], {
      example: 'female',
      description: 'The gender of the voice used to speak the text.',
      default: undefined,
    }),
  },
  {
    example: {
      call_control_ids: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      language: 'en-US',
      payload: 'Say this to participants',
      payload_type: 'text',
      voice: 'female',
    },
    title: 'Conference Speak Request',
  },
)

export const ConferenceSpeakStartedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('conference.speak.started', {
        example: 'conference.speak.started',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        conference_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'ID of the conference the text was spoken in.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
          }),
        ),
        creator_call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description: 'ID that is unique to the call session that started the conference.',
          }),
        ),
        occurred_at: t.Optional(
          t.Date({
            example: '2018-02-02T22:25:27.521Z',
            description: 'ISO 8601 datetime of when the event occurred.',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'conference.speak.started',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        conference_id: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
        connection_id: '7267xxxxxxxxxxxxxx',
        creator_call_session_id: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
        occured_at: '2018-02-02T22:25:27.521Z',
      },
      record_type: 'event',
    },
    title: 'Conference Speak Started',
  },
)

export const ConferenceSpeakStartedEventSchema = t.Object(
  { data: t.Optional(ConferenceSpeakStartedSchema) },
  { title: 'Conference Speak Started Event' },
)

export const ConferenceStopRequestSchema = t.Object(
  {
    call_control_ids: t.Optional(
      t.Array(t.String(), {
        description:
          'List of call control ids identifying participants the audio file should stop be played to. If not given, the audio will be stoped to the entire conference.',
      }),
    ),
  },
  { title: 'Conference Stop Request' },
)

export const ConferenceUnholdRequestSchema = t.Object(
  {
    call_control_ids: t.Array(t.String(), {
      description:
        'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unheld.',
    }),
  },
  {
    example: { call_control_ids: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] },
    title: 'Conference Unhold Request',
  },
)

export const ConferenceUnmuteRequestSchema = t.Object(
  {
    call_control_ids: t.Optional(
      t.Array(t.String(), {
        description:
          'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unmuted. When empty all participants will be unmuted.',
      }),
    ),
  },
  {
    example: { call_control_ids: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] },
    title: 'Conference Unmute Request',
  },
)

export const OutboundVoiceProfileIdSchema = t.String({
  example: '1293384261075731499',
  title: 'Outbound Voice Profile ID',
  description: 'Identifies the associated outbound voice profile.',
})

export const ConnectionSchema = t.Object(
  {
    active: t.Optional(t.Boolean({ example: true, description: 'Defaults to true' })),
    anchorsite_override: t.Optional(AnchorsiteOverrideSchema),
    connection_name: t.Optional(t.String({ example: 'string' })),
    created_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
      }),
    ),
    id: t.Optional(
      t.String({
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description: 'Identifies the specific resource.',
      }),
    ),
    outbound_voice_profile_id: t.Optional(OutboundVoiceProfileIdSchema),
    record_type: t.Optional(
      t.String({ example: 'ip_connection', description: 'Identifies the type of the resource.' }),
    ),
    updated_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
      }),
    ),
    webhook_api_version: t.Optional(
      t.UnionEnum(['1', '2'], {
        example: '1',
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        default: '1',
      }),
    ),
    webhook_event_failover_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          example: 'https://failover.example.com',
          description:
            'The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails.',
          default: '',
        }),
        t.Null(),
      ]),
    ),
    webhook_event_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          example: 'https://example.com',
          description: 'The URL where webhooks related to this connection will be sent.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      active: true,
      anchorsite_override: 'Latency',
      connection_name: 'string',
      created_at: '2018-02-02T22:25:27.521Z',
      id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
      outbound_voice_profile_id: '1293384261075731499',
      record_type: 'ip_connection',
      updated_at: '2018-02-02T22:25:27.521Z',
      webhook_api_version: '1',
      webhook_event_failover_url: 'https://failover.example.com',
      webhook_event_url: 'https://example.com',
    },
    title: 'Connection',
  },
)

export const ConnectionActiveSchema = t.Boolean({
  example: false,
  title: 'Connection Active',
  description: 'Specifies whether the connection can be used.',
  default: true,
})

export const ConnectionNameSchema = t.String({
  example: 'office-connection',
  title: 'Connection Name',
  description: 'A user-assigned name to help manage the connection.',
})

export const ConnectionRtcpSettingsSchema = t.Object(
  {
    capture_enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'BETA - Enable the capture and storage of RTCP messages to create QoS reports on the Telnyx Mission Control Portal.',
        default: false,
      }),
    ),
    port: t.Optional(
      t.UnionEnum(['rtcp-mux', 'rtp+1'], {
        description: 'RTCP port by default is rtp+1, it can also be set to rtcp-mux',
        default: 'rtp+1',
      }),
    ),
    report_frequency_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description:
          'RTCP reports are sent to customers based on the frequency set. Frequency is in seconds and it can be set to values from 5 to 3000 seconds.',
        default: 5,
      }),
    ),
  },
  {
    example: { capture_enabled: true, port: 'rtcp-mux', report_frequency_secs: 10 },
    title: 'Connection RTCP Settings',
  },
)

export const ConsumedDataSchema = t.Object(
  {
    amount: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
    unit: t.Optional(t.String({ example: 'B', default: 'B' })),
  },
  { title: 'ConsumedData', description: 'Represents the amount of data consumed.' },
)

export const WhatsAppContactAddressSchema = t.Object(
  {
    city: t.String({ description: 'City name' }),
    country: t.String({ description: 'Full country name' }),
    country_code: t.String({ description: 'Two-letter country abbreviation' }),
    state: t.String({ description: 'State abbreviation' }),
    street: t.String({ description: 'Street number and name' }),
    type: t.String({ description: 'Standard Values: HOME, WORK' }),
    zip: t.String({ description: 'ZIP code' }),
  },
  {
    example: {
      city: 'Menlo Park',
      country: 'United States',
      country_code: 'us',
      state: 'CA',
      street: '1 Hacker Way',
      type: 'HOME',
      zip: '94025',
    },
    title: 'Address',
  },
)

export const EmailSchema = t.Object(
  { email: t.String(), type: t.String() },
  { example: { email: "<Contact's Email>", type: "<Contact's Email Type>" }, title: 'Email' },
)

export const NameSchema = t.Object(
  {
    first_name: t.Optional(t.String({ description: 'First name' })),
    formatted_name: t.String({ description: 'Full name as it normally appears' }),
    last_name: t.Optional(t.String({ description: 'Last name' })),
    prefix: t.Optional(t.String({ description: 'Name preffix' })),
    suffix: t.Optional(t.String({ description: 'Name suffix' })),
  },
  {
    example: { first_name: 'John', formatted_name: 'John Smith', last_name: 'Smith' },
    title: 'Name',
    description: 'Full contact name',
  },
)

export const OrganizationSchema = t.Object(
  {
    company: t.String({ description: "Name of the contact's company" }),
    department: t.Optional(t.String({ description: "Name of the contact's department" })),
    title: t.Optional(t.String({ description: "Contact's business title" })),
  },
  {
    example: { company: 'WhatsApp', department: 'Design', title: 'Manager' },
    title: 'Organization',
    description: 'Contact organization information',
  },
)

export const PhoneSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'WhatsApp ID' })),
    phone: t.Optional(t.String()),
    type: t.Optional(t.String({ description: 'Standard Values: CELL, MAIN, IPHONE, HOME, WORK' })),
  },
  {
    example: { id: '16505551234', phone: '+1 (650) 555-1234', type: 'WORK' },
    title: 'Phone Number',
  },
)

export const UrlSchema = t.Object(
  {
    type: t.Optional(t.String({ description: 'Standard Values: HOME, WORK' })),
    url: t.Optional(t.String({ description: 'URL' })),
  },
  {
    example: { type: 'WORK', url: 'https://www.facebook.com' },
    title: 'Root Type for Url',
    description: 'Standard Values: HOME, WORK',
  },
)

export const ContactSchema = t.Object(
  {
    addresses: t.Optional(
      t.Array(WhatsAppContactAddressSchema, { description: 'Full contact address(es)' }),
    ),
    birthday: t.Optional(t.String({ description: 'YYYY-MM-DD formatted string' })),
    emails: t.Optional(t.Array(EmailSchema, { description: 'Contact email address(es)' })),
    ims: t.Optional(t.Array(t.String(), { description: '' })),
    name: t.Optional(NameSchema),
    org: t.Optional(OrganizationSchema),
    phones: t.Optional(t.Array(PhoneSchema, { description: 'Contact phone number(s)' })),
    urls: t.Optional(t.Array(UrlSchema, { description: 'Contact URL(s)' })),
  },
  {
    example: {
      addresses: [
        {
          city: 'Menlo Park',
          country: 'United States',
          country_code: 'us',
          state: 'CA',
          street: '1 Hacker Way',
          type: 'HOME',
          zip: '94025',
        },
        {
          city: 'Menlo Park',
          country: 'United States',
          country_code: 'us',
          state: 'CA',
          street: '200 Jefferson Dr',
          type: 'WORK',
          zip: '94025',
        },
      ],
      birthday: '2012-08-18',
      emails: [
        { email: 'test@fb.com', type: 'WORK' },
        { email: 'test@whatsapp.com', type: 'WORK' },
      ],
      name: { first_name: 'John', formatted_name: 'John Smith', last_name: 'Smith' },
      org: { company: 'WhatsApp', department: 'Design', title: 'Manager' },
      phones: [
        { phone: '+1 (940) 555-1234', type: 'HOME' },
        { id: '16505551234', phone: '+1 (650) 555-1234', type: 'WORK' },
      ],
      urls: [{ type: 'WORK', url: 'https://www.facebook.com' }],
    },
    title: 'Contact',
  },
)

export const CreateCallControlApplicationRequestSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({ description: 'Specifies whether the connection can be used.', default: true }),
    ),
    anchorsite_override: t.Optional(
      t.UnionEnum(['"Latency"', '"Chicago, IL"', '"Ashburn, VA"', '"San Jose, CA"'], {
        example: '"Amsterdam, Netherlands"',
        description:
          "<code>Latency</code> directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
        default: '"Latency"',
      }),
    ),
    application_name: t.String({
      example: 'call-router',
      description: 'A user-assigned name to help manage the application.',
    }),
    dtmf_type: t.Optional(
      t.UnionEnum(['RFC 2833', 'Inband', 'SIP INFO'], {
        example: 'Inband',
        description:
          'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
        default: 'RFC 2833',
      }),
    ),
    first_command_timeout: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
        default: false,
      }),
    ),
    first_command_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'Specifies how many seconds to wait before timing out a dial command.',
        default: 30,
      }),
    ),
    inbound: t.Optional(CallControlApplicationInboundSchema),
    outbound: t.Optional(CallControlApplicationOutboundSchema),
    webhook_api_version: t.Optional(
      t.UnionEnum(['1', '2'], {
        example: '1',
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        default: '1',
      }),
    ),
    webhook_event_failover_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          example: 'https://failover.example.com',
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          default: '',
        }),
        t.Null(),
      ]),
    ),
    webhook_event_url: t.String({
      format: 'url',
      example: 'https://example.com',
      description:
        "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
    }),
    webhook_timeout_secs: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 30,
          example: 25,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      active: false,
      anchorsite_override: '"Latency"',
      application_name: 'call-router',
      dtmf_type: 'Inband',
      first_command_timeout: true,
      first_command_timeout_secs: 10,
      inbound: {
        channel_limit: 10,
        sip_subdomain: 'example',
        sip_subdomain_receive_settings: 'only_my_connections',
      },
      outbound: { channel_limit: 10, outbound_voice_profile_id: '1293384261075731499' },
      webhook_api_version: '1',
      webhook_event_failover_url: 'https://failover.example.com',
      webhook_event_url: 'https://example.com',
      webhook_timeout_secs: 25,
    },
    title: 'Create Call Control Application Request',
  },
)

export const CreateConferenceRequestSchema = t.Object(
  {
    beep_enabled: t.Optional(
      t.UnionEnum(['always', 'never', 'on_enter', 'on_exit'], {
        example: 'on_exit',
        description:
          'Whether a beep sound should be played when participants join and/or leave the conference.',
        default: 'never',
      }),
    ),
    call_control_id: t.String({
      example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
      description: 'Unique identifier and token for controlling the call',
    }),
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    comfort_noise: t.Optional(
      t.Boolean({ example: false, description: 'Toggle background comfort noise.', default: true }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
      }),
    ),
    duration_minutes: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: 'Time length (minutes) after which the conference will end.',
      }),
    ),
    hold_audio_url: t.Optional(
      t.String({
        example: 'http://example.com/message.wav',
        description:
          'The URL of a file to be played to participants joining the conference. The URL can point to either a WAV or MP3 file. hold_media_name and hold_audio_url cannot be used together in one request. Takes effect only when "start_conference_on_create" is set to "false".',
      }),
    ),
    hold_media_name: t.Optional(
      t.String({
        example: 'my_media_uploaded_to_media_storage_api',
        description:
          'The media_name of a file to be played to participants joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false".',
      }),
    ),
    name: t.String({ example: 'Business', description: 'Name of the conference' }),
    start_conference_on_create: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the conference should be started on creation. If the conference isn\'t started all participants that join are automatically put on hold. Defaults to "true".',
      }),
    ),
  },
  {
    example: {
      beep_enabled: 'always',
      call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      duration_minutes: 5,
      hold_audio_url: 'http://www.example.com/audio.wav',
      name: 'Business',
      start_conference_on_create: false,
    },
    title: 'Create Conference Request',
  },
)

export const DtmfTypeSchema = t.UnionEnum(['RFC 2833', 'Inband', 'SIP INFO'], {
  example: 'Inband',
  title: 'DTMF Type',
  description:
    'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
  default: 'RFC 2833',
})

export const EncryptedMediaSchema = t.Union([
  t.UnionEnum(['SRTP', 'ZRTP'], {
    example: 'SRTP',
    description:
      'Enable use of SRTP or ZRTP for encryption. Valid values are those listed or null. Cannot be set to non-null if the transport_portocol is TLS.',
    default: undefined,
  }),
  t.Null(),
])

export const CredentialInboundSchema = t.Object(
  {
    ani_number_format: t.Optional(
      t.UnionEnum(['+E.164', 'E.164', '+E.164-national', 'E.164-national'], {
        description:
          "This setting allows you to set the format with which the caller's number (ANI) is sent for inbound phone calls.",
        default: 'E.164-national',
      }),
    ),
    channel_limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
        default: null,
      }),
    ),
    codecs: t.Optional(
      t.Array(t.String(), {
        description:
          'Defines the list of codecs that Telnyx will send for inbound calls to a specific number on your portal account, in priority order. This only works when the Connection the number is assigned to uses Media Handling mode: default. OPUS and H.264 codecs are available only when using TCP or TLS transport for SIP.',
        default: ['G722', 'G711U', 'G711A', 'G729', 'OPUS', 'H.264'],
      }),
    ),
    dnis_number_format: t.Optional(
      t.UnionEnum(['+e164', 'e164', 'national', 'sip_username'], { default: 'e164' }),
    ),
    generate_ringback_tone: t.Optional(
      t.Boolean({
        description:
          'Generate ringback tone through 183 session progress message with early media.',
        default: false,
      }),
    ),
    isup_headers_enabled: t.Optional(
      t.Boolean({
        description:
          'When set, inbound phone calls will receive ISUP parameters via SIP headers. (Only when available and only when using TCP or TLS transport.)',
        default: false,
      }),
    ),
    prack_enabled: t.Optional(
      t.Boolean({ description: 'Enable PRACK messages as defined in RFC3262.', default: false }),
    ),
    privacy_zone_enabled: t.Optional(
      t.Boolean({
        description:
          'By default, Telnyx does not send caller-id information when the caller has chosen to hide this information. When this option is enabled, Telnyx will send the SIP header Privacy:id plus the caller-id information so that the receiver side can choose when to hide it.',
        default: false,
      }),
    ),
    sip_compact_headers_enabled: t.Optional(
      t.Boolean({ description: 'Defaults to true.', default: true }),
    ),
    timeout_1xx_secs: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 120,
        description: 'Time(sec) before aborting if connection is not made.',
        default: 3,
      }),
    ),
    timeout_2xx_secs: t.Optional(
      t.String({
        description: 'Time(sec) before aborting if call is unanswered (min: 1, max: 600).',
        default: '90',
      }),
    ),
  },
  {
    example: {
      ani_number_format: '+E.164',
      channel_limit: 10,
      codecs: 'G722',
      default_routing_method: 'sequential',
      dnis_number_format: '+e164',
      generate_ringback_tone: true,
      isup_headers_enabled: true,
      prack_enabled: true,
      privacy_zone_enabled: true,
      sip_compact_headers_enabled: true,
      timeout_1xx_secs: 10,
      timeout_2xx_secs: 20,
    },
    title: 'Credential Inbound',
  },
)

export const CredentialOutboundSchema = t.Object(
  {
    ani_override: t.Optional(
      t.String({
        description:
          'Set a phone number as the ani_override value to override caller id number on outbound calls.',
        default: '',
      }),
    ),
    ani_override_type: t.Optional(
      t.UnionEnum(['always', 'normal', 'emergency'], {
        description:
          'Specifies when we apply your ani_override setting. Only applies when ani_override is not blank.',
        default: 'always',
      }),
    ),
    call_parking_enabled: t.Optional(
      t.Boolean({
        description:
          'Forces all SIP calls originated on this connection to be "parked" instead of "bridged" to the destination specified on the URI. Parked calls will return ringback to the caller and will await for a Call Control command to define which action will be taken next.',
        default: false,
      }),
    ),
    channel_limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
        default: null,
      }),
    ),
    generate_ringback_tone: t.Optional(
      t.Boolean({
        description:
          'Generate ringback tone through 183 session progress message with early media.',
        default: false,
      }),
    ),
    instant_ringback_enabled: t.Optional(
      t.Boolean({
        description:
          'When set, ringback will not wait for indication before sending ringback tone to calling party.',
        default: true,
      }),
    ),
    localization: t.Optional(
      t.String({
        example: 'US',
        description:
          'A 2-character country code specifying the country whose national dialing rules should be used. For example, if set to `US` then any US number can be dialed without preprending +1 to the number. When left blank, Telnyx will try US and GB dialing rules, in that order, by default.',
        default: 'US',
      }),
    ),
    outbound_voice_profile_id: t.Optional(OutboundVoiceProfileIdSchema),
    t38_reinvite_source: t.Optional(
      t.UnionEnum(
        ['telnyx', 'customer', 'disabled', 'passthru', 'caller-passthru', 'callee-passthru'],
        {
          description:
            'This setting only affects connections with Fax-type Outbound Voice Profiles. The setting dictates whether or not Telnyx sends a t.38 reinvite.<br/><br/> By default, Telnyx will send the re-invite. If set to `customer`, the caller is expected to send the t.38 reinvite.',
          default: 'telnyx',
        },
      ),
    ),
  },
  {
    example: {
      ani_override: 'always',
      call_parking_enabled: true,
      channel_limit: 10,
      generate_ringback_tone: true,
      instant_ringback_enabled: true,
      localization: 'US',
      outbound_voice_profile_id: '1293384261075731499',
      t38_reinvite_source: 'telnyx',
    },
    title: 'Credential Outbound',
  },
)

export const CreateCredentialConnectionRequestSchema = t.Object(
  {
    active: t.Optional(t.Boolean({ description: 'Defaults to true' })),
    anchorsite_override: t.Optional(AnchorsiteOverrideSchema),
    connection_name: t.String(),
    default_on_hold_comfort_noise_enabled: t.Optional(
      t.Boolean({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        default: false,
      }),
    ),
    dtmf_type: t.Optional(DtmfTypeSchema),
    encode_contact_header_enabled: t.Optional(
      t.Boolean({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        default: false,
      }),
    ),
    encrypted_media: t.Optional(EncryptedMediaSchema),
    inbound: t.Optional(CredentialInboundSchema),
    onnet_t38_passthrough_enabled: t.Optional(
      t.Boolean({
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        default: false,
      }),
    ),
    outbound: t.Optional(CredentialOutboundSchema),
    password: t.String({
      example: 'my123secure456password789',
      description:
        'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
    }),
    rtcp_settings: t.Optional(ConnectionRtcpSettingsSchema),
    sip_uri_calling_preference: t.Optional(
      t.UnionEnum(['disabled', 'unrestricted', 'internal'], {
        description:
          'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
        default: 'disabled',
      }),
    ),
    user_name: t.String({
      example: 'myusername123',
      description:
        'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
    }),
    webhook_api_version: t.Optional(
      t.UnionEnum(['1', '2'], {
        example: '1',
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        default: '1',
      }),
    ),
    webhook_event_failover_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          example: 'https://failover.example.com',
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          default: '',
        }),
        t.Null(),
      ]),
    ),
    webhook_event_url: t.Optional(
      t.String({
        format: 'url',
        example: 'https://example.com',
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
      }),
    ),
    webhook_timeout_secs: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 30,
          example: 25,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      active: true,
      anchorsite_override: 'Latency',
      connection_name: 'my name',
      default_on_hold_comfort_noise_enabled: false,
      dtmf_type: 'RFC 2833',
      encode_contact_header_enabled: true,
      encrypted_media: 'SRTP',
      inbound: {
        ani_number_format: '+E.164',
        channel_limit: 10,
        codecs: 'G722',
        default_routing_method: 'sequential',
        dnis_number_format: '+e164',
        generate_ringback_tone: true,
        isup_headers_enabled: true,
        prack_enabled: true,
        privacy_zone_enabled: true,
        sip_compact_headers_enabled: true,
        timeout_1xx_secs: 10,
        timeout_2xx_secs: 20,
      },
      onnet_t38_passthrough_enabled: true,
      outbound: {
        ani_override: 'always',
        call_parking_enabled: true,
        channel_limit: 10,
        generate_ringback_tone: true,
        instant_ringback_enabled: true,
        localization: 'US',
        outbound_voice_profile_id: '1293384261075731499',
        t38_reinvite_source: 'telnyx',
      },
      password: 'my123secure456password789',
      rtcp_settings: { capture_enabled: true, port: 'rtcp-mux', report_frequency_seconds: 10 },
      sip_uri_calling_preference: ' disabled',
      user_name: 'myusername123',
      webhook_api_version: '1',
      webhook_event_failover_url: 'https://failover.example.com',
      webhook_event_url: 'https://example.com',
      webhook_timeout_secs: 25,
    },
    title: 'Create Credential Connection Request',
  },
)

export const DocServiceDocumentUploadURLSchema = t.Object({
  url: t.String({
    example: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    description:
      'If the file is already hosted publicly, you can provide a URL and have the documents service fetch it for you.',
  }),
})

export const DocServiceDocumentUploadInlineSchema = t.Object({
  file: t.String({
    format: 'byte',
    example: '[Base64 encoded content]',
    description: 'The Base64 encoded contents of the file you are uploading.',
  }),
})

export const CreateDocServiceDocumentRequestSchema = t.Union([
  DocServiceDocumentUploadURLSchema,
  DocServiceDocumentUploadInlineSchema,
])

export const WebhookEventFailoverUrlSchema = t.Union([
  t.String({
    format: 'url',
    example: 'https://failover.example.com',
    title: 'Webhook Event Failover URL',
    description:
      "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
    default: '',
  }),
  t.Null(),
])

export const WebhookEventUrlSchema = t.String({
  format: 'url',
  example: 'https://example.com',
  title: 'Webhook Event URL',
  description:
    "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
})

export const WebhookTimeoutSecsSchema = t.Union([
  t.Integer({
    minimum: 0,
    maximum: 30,
    example: 25,
    title: 'Webhook Timeout Secs',
    description: 'Specifies how many seconds to wait before timing out a webhook.',
    default: null,
  }),
  t.Null(),
])

export const CreateFaxApplicationRequestSchema = t.Object(
  {
    active: t.Optional(ConnectionActiveSchema),
    anchorsite_override: t.Optional(AnchorsiteOverrideSchema),
    application_name: ApplicationNameSchema,
    inbound: t.Optional(
      t.Object({
        channel_limit: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
            default: null,
          }),
        ),
        sip_subdomain: t.Optional(
          t.String({
            example: 'example',
            description:
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            default: null,
          }),
        ),
        sip_subdomain_receive_settings: t.Optional(
          t.UnionEnum(['only_my_connections', 'from_anyone'], {
            example: 'only_my_connections',
            description:
              'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
            default: 'from_anyone',
          }),
        ),
      }),
    ),
    outbound: t.Optional(
      t.Object({
        channel_limit: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
            default: null,
          }),
        ),
        outbound_voice_profile_id: t.Optional(OutboundVoiceProfileIdSchema),
      }),
    ),
    webhook_event_failover_url: t.Optional(WebhookEventFailoverUrlSchema),
    webhook_event_url: WebhookEventUrlSchema,
    webhook_timeout_secs: t.Optional(WebhookTimeoutSecsSchema),
  },
  {
    example: {
      active: false,
      anchorsite_override: 'Amsterdam, Netherlands',
      application_name: 'fax-router',
      inbound: {
        channel_limit: 10,
        sip_subdomain: 'example',
        sip_subdomain_receive_settings: 'only_my_connections',
      },
      outbound: { channel_limit: 10, outbound_voice_profile_id: '1293384261075731499' },
      webhook_event_failover_url: 'https://failover.example.com',
      webhook_event_url: 'https://example.com',
      webhook_timeout_secs: 25,
    },
    title: 'Create Fax Application Request',
  },
)

export const InboundFqdnSchema = t.Object(
  {
    ani_number_format: t.Optional(
      t.UnionEnum(['+E.164', 'E.164', '+E.164-national', 'E.164-national'], {
        description:
          "This setting allows you to set the format with which the caller's number (ANI) is sent for inbound phone calls.",
        default: 'E.164-national',
      }),
    ),
    channel_limit: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    codecs: t.Optional(
      t.Array(t.String(), {
        description:
          'Defines the list of codecs that Telnyx will send for inbound calls to a specific number on your portal account, in priority order. This only works when the Connection the number is assigned to uses Media Handling mode: default. OPUS and H.264 codecs are available only when using TCP or TLS transport for SIP.',
        default: ['G722', 'G711U', 'G711A', 'G729', 'OPUS', 'H.264'],
      }),
    ),
    default_routing_method: t.Optional(
      t.Union([
        t.UnionEnum(['sequential', 'round-robin'], {
          description:
            'Default routing method to be used when a number is associated with the connection. Must be one of the routing method types or null, other values are not allowed.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    dnis_number_format: t.Optional(
      t.UnionEnum(['+e164', 'e164', 'national', 'sip_username'], { default: 'e164' }),
    ),
    generate_ringback_tone: t.Optional(
      t.Boolean({
        description:
          'Generate ringback tone through 183 session progress message with early media.',
        default: false,
      }),
    ),
    isup_headers_enabled: t.Optional(
      t.Boolean({
        description:
          'When set, inbound phone calls will receive ISUP parameters via SIP headers. (Only when available and only when using TCP or TLS transport.)',
        default: false,
      }),
    ),
    prack_enabled: t.Optional(
      t.Boolean({ description: 'Enable PRACK messages as defined in RFC3262.', default: false }),
    ),
    privacy_zone_enabled: t.Optional(
      t.Boolean({
        description:
          'By default, Telnyx does not send caller-id information when the caller has chosen to hide this information. When this option is enabled, Telnyx will send the SIP header Privacy:id plus the caller-id information so that the receiver side can choose when to hide it.',
        default: false,
      }),
    ),
    sip_compact_headers_enabled: t.Optional(
      t.Boolean({ description: 'Defaults to true.', default: true }),
    ),
    sip_region: t.Optional(
      t.UnionEnum(['US', 'Europe', 'Australia'], {
        description:
          'Selects which `sip_region` to receive inbound calls from. If null, the default region (US) will be used.',
        default: 'US',
      }),
    ),
    sip_subdomain: t.Optional(
      t.Union([
        t.String({
          description:
            'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    sip_subdomain_receive_settings: t.Optional(
      t.UnionEnum(['only_my_connections', 'from_anyone'], {
        description:
          'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
        default: 'from_anyone',
      }),
    ),
    timeout_1xx_secs: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 120,
        description: 'Time(sec) before aborting if connection is not made.',
        default: 3,
      }),
    ),
    timeout_2xx_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Time(sec) before aborting if call is unanswered (min: 1, max: 600).',
        default: 90,
      }),
    ),
  },
  {
    example: {
      ani_number_format: '+E.164',
      channel_limit: 10,
      codecs: ['G722'],
      default_routing_method: 'sequential',
      dnis_number_format: '+e164',
      generate_ringback_tone: true,
      isup_headers_enabled: true,
      prack_enabled: true,
      privacy_zone_enabled: true,
      sip_compact_headers_enabled: true,
      sip_region: 'US',
      sip_subdomain: 'test',
      sip_subdomain_receive_settings: 'only_my_connections',
      timeout_1xx_secs: 10,
      timeout_2xx_secs: 20,
    },
    title: 'Inbound FQDN',
  },
)

export const FqdnConnectionTransportProtocolSchema = t.UnionEnum(['UDP', 'TCP', 'TLS'], {
  description:
    'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
  default: 'UDP',
})

export const CreateFqdnConnectionRequestSchema = t.Object(
  {
    active: t.Optional(t.Boolean({ description: 'Defaults to true', default: true })),
    anchorsite_override: t.Optional(AnchorsiteOverrideSchema),
    connection_name: t.String(),
    default_on_hold_comfort_noise_enabled: t.Optional(
      t.Boolean({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        default: true,
      }),
    ),
    dtmf_type: t.Optional(DtmfTypeSchema),
    encode_contact_header_enabled: t.Optional(
      t.Boolean({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        default: false,
      }),
    ),
    encrypted_media: t.Optional(EncryptedMediaSchema),
    inbound: t.Optional(InboundFqdnSchema),
    onnet_t38_passthrough_enabled: t.Optional(
      t.Boolean({
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        default: false,
      }),
    ),
    rtcp_settings: t.Optional(ConnectionRtcpSettingsSchema),
    transport_protocol: t.Optional(FqdnConnectionTransportProtocolSchema),
    webhook_api_version: t.Optional(
      t.UnionEnum(['1', '2'], {
        example: '1',
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        default: '1',
      }),
    ),
    webhook_event_failover_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          example: 'https://failover.example.com',
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          default: '',
        }),
        t.Null(),
      ]),
    ),
    webhook_event_url: t.Optional(
      t.String({
        format: 'url',
        example: 'https://example.com',
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
      }),
    ),
    webhook_timeout_secs: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 30,
          example: 25,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      active: true,
      anchorsite_override: 'Latency',
      connection_name: 'string',
      default_on_hold_comfort_noise_enabled: true,
      dtmf_type: 'RFC 2833',
      encode_contact_header_enabled: true,
      encrypted_media: 'SRTP',
      inbound: {
        ani_number_format: '+E.164',
        channel_limit: 10,
        codecs: ['G722'],
        default_routing_method: 'sequential',
        dnis_number_format: '+e164',
        generate_ringback_tone: true,
        isup_headers_enabled: true,
        prack_enabled: true,
        privacy_zone_enabled: true,
        sip_compact_headers_enabled: true,
        sip_region: 'US',
        sip_subdomain: 'string',
        sip_subdomain_receive_settings: 'only_my_connections',
        timeout_1xx_secs: 10,
        timeout_2xx_secs: 10,
      },
      onnet_t38_passthrough_enabled: true,
      rtcp_settings: { capture_enabled: true, port: 'rtcp-mux', report_frequency_secs: 10 },
      transport_protocol: 'UDP',
      webhook_api_version: '1',
      webhook_event_failover_url: 'https://failover.example.com',
      webhook_event_url: 'https://example.com',
      webhook_timeout_secs: 25,
    },
    title: 'Create FQDN Connection Request',
  },
)

export const CreateFqdnRequestSchema = t.Object(
  {
    connection_id: t.String({
      description: 'ID of the FQDN connection to which this IP should be attached.',
    }),
    dns_record_type: t.String({
      example: 'a',
      description:
        "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
    }),
    fqdn: t.String({ example: 'example.com', description: 'FQDN represented by this resource.' }),
    port: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 5060,
          description: 'Port to use when connecting to this FQDN.',
          default: 5060,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      connection_id: '1516447646313612565',
      dns_record_type: 'a',
      fqdn: 'example.com',
      port: 8080,
    },
    title: 'Create FQDN Request',
  },
)

export const CreateInboundIpRequestSchema = t.Object(
  {
    ani_number_format: t.Optional(
      t.UnionEnum(['+E.164', 'E.164', '+E.164-national', 'E.164-national'], {
        description:
          "This setting allows you to set the format with which the caller's number (ANI) is sent for inbound phone calls.",
        default: 'E.164-national',
      }),
    ),
    channel_limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
        default: null,
      }),
    ),
    codecs: t.Optional(
      t.Array(t.String(), {
        description:
          'Defines the list of codecs that Telnyx will send for inbound calls to a specific number on your portal account, in priority order. This only works when the Connection the number is assigned to uses Media Handling mode: default. OPUS and H.264 codecs are available only when using TCP or TLS transport for SIP.',
        default: ['G722', 'G711U', 'G711A', 'G729', 'OPUS', 'H.264'],
      }),
    ),
    default_routing_method: t.Optional(
      t.UnionEnum(['sequential', 'round-robin'], {
        description:
          'Default routing method to be used when a number is associated with the connection. Must be one of the routing method types or left blank, other values are not allowed.',
        default: undefined,
      }),
    ),
    dnis_number_format: t.Optional(
      t.UnionEnum(['+e164', 'e164', 'national', 'sip_username'], { default: 'e164' }),
    ),
    generate_ringback_tone: t.Optional(
      t.Boolean({
        description:
          'Generate ringback tone through 183 session progress message with early media.',
        default: false,
      }),
    ),
    isup_headers_enabled: t.Optional(
      t.Boolean({
        description:
          'When set, inbound phone calls will receive ISUP parameters via SIP headers. (Only when available and only when using TCP or TLS transport.)',
        default: false,
      }),
    ),
    prack_enabled: t.Optional(
      t.Boolean({ description: 'Enable PRACK messages as defined in RFC3262.', default: false }),
    ),
    privacy_zone_enabled: t.Optional(
      t.Boolean({
        description:
          'By default, Telnyx does not send caller-id information when the caller has chosen to hide this information. When this option is enabled, Telnyx will send the SIP header Privacy:id plus the caller-id information so that the receiver side can choose when to hide it.',
        default: false,
      }),
    ),
    sip_compact_headers_enabled: t.Optional(
      t.Boolean({ description: 'Defaults to true.', default: true }),
    ),
    sip_region: t.Optional(
      t.UnionEnum(['US', 'Europe', 'Australia'], {
        description:
          'Selects which `sip_region` to receive inbound calls from. If null, the default region (US) will be used.',
        default: 'US',
      }),
    ),
    sip_subdomain: t.Optional(
      t.String({
        description:
          'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
      }),
    ),
    sip_subdomain_receive_settings: t.Optional(
      t.UnionEnum(['only_my_connections', 'from_anyone'], {
        description:
          'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
        default: undefined,
      }),
    ),
    timeout_1xx_secs: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 120,
        description: 'Time(sec) before aborting if connection is not made.',
        default: 3,
      }),
    ),
    timeout_2xx_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Time(sec) before aborting if call is unanswered (min: 1, max: 600).',
        default: 90,
      }),
    ),
  },
  {
    example: {
      ani_number_format: '+E.164',
      channel_limit: 10,
      codecs: 'G722',
      default_routing_method: 'sequential',
      dnis_number_format: '+e164',
      generate_ringback_tone: true,
      isup_headers_enabled: true,
      prack_enabled: true,
      privacy_zone_enabled: true,
      sip_compact_headers_enabled: true,
      sip_region: 'US',
      sip_subdomain: 'test',
      sip_subdomain_receive_settings: 'only_my_connections',
      timeout_1xx_secs: 10,
      timeout_2xx_secs: 20,
    },
    title: 'Create Inbound Ip Request',
  },
)

export const OutboundIpSchema = t.Object(
  {
    ani_override: t.Optional(
      t.String({
        description:
          'Set a phone number as the ani_override value to override caller id number on outbound calls.',
        default: '',
      }),
    ),
    ani_override_type: t.Optional(
      t.UnionEnum(['always', 'normal', 'emergency'], {
        description:
          'Specifies when we apply your ani_override setting. Only applies when ani_override is not blank.',
        default: 'always',
      }),
    ),
    call_parking_enabled: t.Optional(
      t.Boolean({
        description:
          'Forces all SIP calls originated on this connection to be "parked" instead of "bridged" to the destination specified on the URI. Parked calls will return ringback to the caller and will await for a Call Control command to define which action will be taken next.',
        default: false,
      }),
    ),
    channel_limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
        default: null,
      }),
    ),
    generate_ringback_tone: t.Optional(
      t.Boolean({
        description:
          'Generate ringback tone through 183 session progress message with early media.',
        default: false,
      }),
    ),
    instant_ringback_enabled: t.Optional(
      t.Boolean({
        description:
          'When set, ringback will not wait for indication before sending ringback tone to calling party.',
        default: true,
      }),
    ),
    ip_authentication_method: t.Optional(
      t.UnionEnum(['tech-prefixp-charge-info', 'token'], {
        example: 'tech-prefixp-charge-info',
        default: 'tech-prefixp-charge-info',
      }),
    ),
    ip_authentication_token: t.Optional(t.String({ default: null })),
    localization: t.Optional(
      t.String({
        description:
          'A 2-character country code specifying the country whose national dialing rules should be used. For example, if set to `US` then any US number can be dialed without preprending +1 to the number. When left blank, Telnyx will try US and GB dialing rules, in that order, by default.',
        default: null,
      }),
    ),
    outbound_voice_profile_id: t.Optional(OutboundVoiceProfileIdSchema),
    t38_reinvite_source: t.Optional(
      t.UnionEnum(
        ['telnyx', 'customer', 'disabled', 'passthru', 'caller-passthru', 'callee-passthru'],
        {
          description:
            'This setting only affects connections with Fax-type Outbound Voice Profiles. The setting dictates whether or not Telnyx sends a t.38 reinvite.<br/><br/> By default, Telnyx will send the re-invite. If set to `customer`, the caller is expected to send the t.38 reinvite.',
          default: 'telnyx',
        },
      ),
    ),
    tech_prefix: t.Optional(
      t.String({ description: 'Numerical chars only, exactly 4 characters.', default: '' }),
    ),
  },
  {
    example: {
      ani_override: 'string',
      ani_override_type: 'always',
      call_parking_enabled: true,
      channel_limit: 10,
      generate_ringback_tone: true,
      instant_ringback_enabled: true,
      ip_authentication_method: 'token',
      ip_authentication_token: 'string',
      localization: 'string',
      outbound_voice_profile_id: '1293384261075731499',
      t38_reinvite_source: 'telnyx',
      tech_prefix: 'string',
    },
    title: 'Outband Ip',
  },
)

export const CreateIpConnectionRequestSchema = t.Object(
  {
    active: t.Optional(t.Boolean({ example: true, description: 'Defaults to true' })),
    anchorsite_override: t.Optional(AnchorsiteOverrideSchema),
    connection_name: t.Optional(t.String({ example: 'string' })),
    default_on_hold_comfort_noise_enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        default: true,
      }),
    ),
    dtmf_type: t.Optional(DtmfTypeSchema),
    encode_contact_header_enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        default: false,
      }),
    ),
    encrypted_media: t.Optional(EncryptedMediaSchema),
    inbound: t.Optional(CreateInboundIpRequestSchema),
    onnet_t38_passthrough_enabled: t.Optional(
      t.Boolean({
        example: false,
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        default: false,
      }),
    ),
    outbound: t.Optional(OutboundIpSchema),
    rtcp_settings: t.Optional(ConnectionRtcpSettingsSchema),
    transport_protocol: t.Optional(
      t.UnionEnum(['UDP', 'TCP', 'TLS'], {
        example: 'UDP',
        description:
          'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
        default: 'UDP',
      }),
    ),
    webhook_api_version: t.Optional(
      t.UnionEnum(['1', '2'], {
        example: '1',
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        default: '1',
      }),
    ),
    webhook_event_failover_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          example: 'https://failover.example.com',
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          default: '',
        }),
        t.Null(),
      ]),
    ),
    webhook_event_url: t.Optional(
      t.String({
        format: 'url',
        example: 'https://example.com',
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
      }),
    ),
    webhook_timeout_secs: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 30,
          example: 25,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      active: true,
      anchorsite_override: 'Latency',
      connection_name: 'string',
      default_on_hold_comfort_noise_enabled: true,
      dtmf_type: 'RFC 2833',
      encode_contact_header_enabled: true,
      encrypted_media: 'SRTP',
      'inbound:': {
        ani_number_format: '+E.164',
        channel_limit: 10,
        codecs: 'G722',
        default_primary_ip_id: '192.168.0.0',
        default_routing_method: 'sequential',
        default_secondary_ip_id: '192.168.0.0',
        default_tertiary_ip_id: '192.168.0.0',
        dns_number_format: '+e164',
        generate_ringback_tone: true,
        isup_headers_enabled: true,
        prack_enabled: true,
        privacy_zone_enabled: true,
        sip_compact_headers_enabled: true,
        sip_region: 'US',
        sip_subdomain: 'test',
        sip_subdomain_receive_settings: 'only_my_connections',
        timeout_1xx_secs: 10,
        timeout_2xx_secs: 20,
      },
      onnet_t38_passthrough_enabled: false,
      outbound: {
        ani_override: 'string',
        ani_override_type: 'always',
        call_parking_enabled: true,
        channel_limit: 10,
        generate_ringback_tone: true,
        instant_ringback_enabled: true,
        ip_authentication_method: 'token',
        ip_authentication_token: 'string',
        localization: 'string',
        outbound_voice_profile_id: '1293384261075731499',
        t38_reinvite_source: 'telnyx',
        tech_prefix: 'string',
      },
      rtcp_settings: { capture_enabled: true, port: 'rtcp-mux', report_frequency_secs: 10 },
      transport_protocol: 'UDP',
      webhook_api_version: '1',
      webhook_event_failover_url: 'https://failover.example.com',
      webhook_event_url: 'https://example.com',
      webhook_timeout_secs: 25,
    },
    title: 'Create IP Connection Request',
  },
)

export const CreateIpRequestSchema = t.Object(
  {
    connection_id: t.Optional(
      t.String({ description: 'ID of the IP Connection to which this IP should be attached.' }),
    ),
    ip_address: t.String({
      example: '192.168.0.0',
      description: 'IP adddress represented by this resource.',
    }),
    port: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5060,
        description: 'Port to use when connecting to this IP.',
        default: 5060,
      }),
    ),
  },
  {
    example: {
      connection_id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
      ip_address: '192.168.0.0',
      port: 5060,
    },
    title: 'Create Ip Request',
  },
)

export const ToNumberSchema = t.String({
  example: '+E.164',
  description: 'Receiving address (+E.164 formatted phone number or short code).',
})

export const CreateLongCodeMessageRequestSchema = t.Object(
  {
    auto_detect: t.Optional(
      t.Boolean({
        description:
          'Automatically detect if an SMS message is unusually long and exceeds a recommended limit of message parts.',
        default: false,
      }),
    ),
    from: t.String({ description: 'Phone number, in +E.164 format, used to send the message.' }),
    media_urls: t.Optional(
      t.Array(t.String({ format: 'url' }), {
        description:
          'A list of media URLs. The total media size must be less than 1 MB.\n\n**Required for MMS**',
      }),
    ),
    subject: t.Optional(t.String({ description: 'Subject of multimedia message' })),
    text: t.Optional(
      t.String({
        description: 'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
      }),
    ),
    to: ToNumberSchema,
    type: t.Optional(
      t.UnionEnum(['SMS', 'MMS'], {
        description: 'The protocol for sending the message, either SMS or MMS.',
        default: undefined,
      }),
    ),
    use_profile_webhooks: t.Optional(
      t.Boolean({
        description:
          'If the profile this number is associated with has webhooks, use them for delivery notifications. If webhooks are also specified on the message itself, they will be attempted first, then those on the profile.',
        default: true,
      }),
    ),
    webhook_failover_url: t.Optional(
      t.String({
        format: 'url',
        description:
          'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
      }),
    ),
    webhook_url: t.Optional(
      t.String({
        format: 'url',
        description: 'The URL where webhooks related to this message will be sent.',
      }),
    ),
  },
  {
    example: {
      from: '+18445550001',
      media_urls: ['http://example.com'],
      subject: 'From Telnyx!',
      text: 'Hello, World!',
      to: '+13125550002',
      type: 'MMS',
      use_profile_webhooks: true,
      webhook_failover_url: 'https://backup.example.com/hooks',
      webhook_url: 'http://example.com/webhooks',
    },
  },
)

export const CreateManagedAccountRequestSchema = t.Object(
  {
    business_name: t.String({
      example: "Larry's Cat Food Inc",
      description:
        "The name of the business for which the new managed account is being created, that will be used as the managed accounts's organization's name.",
    }),
    email: t.Optional(
      t.String({
        example: 'new_managed_account@customer.org',
        description:
          'The email address for the managed account. If not provided, the email address will be generated based on the email address of the manager account.',
      }),
    ),
    password: t.Optional(
      t.String({
        example: '3jVjLq!tMuWKyWx4NN*CvhnB',
        description:
          'Password for the managed account. If a password is not supplied, the account will not be able to be signed into directly. (A password reset may still be performed later to enable sign-in via password.)',
      }),
    ),
  },
  {
    example: {
      business_name: "Larry's Cat Food Inc",
      email: 'larry_cat_food@customer.org',
      password: '3jVjLq!tMuWKyWx4NN*CvhnB',
    },
    title: 'Create Managed Account Request',
  },
)

export const CreateMessageRequestSchema = t.Object(
  {
    auto_detect: t.Optional(
      t.Boolean({
        description:
          'Automatically detect if an SMS message is unusually long and exceeds a recommended limit of message parts.',
        default: false,
      }),
    ),
    from: t.Optional(
      t.String({
        description:
          'Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short code).\n\n**Required if sending with a phone number, short code, or alphanumeric sender ID.**\n',
      }),
    ),
    media_urls: t.Optional(
      t.Array(t.String({ format: 'url' }), {
        description:
          'A list of media URLs. The total media size must be less than 1 MB.\n\n**Required for MMS**',
      }),
    ),
    messaging_profile_id: t.Optional(
      t.String({
        description:
          'Unique identifier for a messaging profile.\n\n**Required if sending via number pool or with an alphanumeric sender ID.**\n',
      }),
    ),
    subject: t.Optional(t.String({ description: 'Subject of multimedia message' })),
    text: t.Optional(
      t.String({
        description: 'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
      }),
    ),
    to: ToNumberSchema,
    type: t.Optional(
      t.UnionEnum(['SMS', 'MMS'], {
        description: 'The protocol for sending the message, either SMS or MMS.',
        default: undefined,
      }),
    ),
    use_profile_webhooks: t.Optional(
      t.Boolean({
        description:
          'If the profile this number is associated with has webhooks, use them for delivery notifications. If webhooks are also specified on the message itself, they will be attempted first, then those on the profile.',
        default: true,
      }),
    ),
    webhook_failover_url: t.Optional(
      t.String({
        format: 'url',
        description:
          'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
      }),
    ),
    webhook_url: t.Optional(
      t.String({
        format: 'url',
        description: 'The URL where webhooks related to this message will be sent.',
      }),
    ),
  },
  {
    example: {
      from: '+18445550001',
      media_urls: ['http://example.com'],
      messaging_profile_id: 'abc85f64-5717-4562-b3fc-2c9600000000',
      subject: 'From Telnyx!',
      text: 'Hello, World!',
      to: '+18445550001',
      type: 'MMS',
      use_profile_webhooks: true,
      webhook_failover_url: 'https://backup.example.com/hooks',
      webhook_url: 'http://example.com/webhooks',
    },
  },
)

export const CreateMessagingHostedNumberOrderRequestSchema = t.Object(
  {
    messaging_profile_id: t.Optional(
      t.String({
        description:
          'Automatically associate the number with this messaging profile ID when the order is complete.',
      }),
    ),
    phone_numbers: t.Optional(
      t.Array(t.String(), { description: 'Phone numbers to be used for hosted messaging.' }),
    ),
  },
  {
    example: {
      messaging_profile_id: 'dc8f39ac-953d-4520-b93b-786ae87db0da',
      phone_numbers: ['+18665550001', '+18665550002'],
    },
  },
)

export const NumberPoolSettingsSchema = t.Union([
  t.Object(
    {
      geomatch: t.Optional(
        t.Boolean({
          description:
            'If set to true, Number Pool will try to choose a sending number with the same area code as the destination\nnumber. If there are no such numbers available, a nunber with a different area code will be chosen. Currently\nonly NANP numbers are supported.\n',
          default: false,
        }),
      ),
      long_code_weight: t.Number({
        example: 1,
        description:
          'Defines the probability weight for a Long Code number to be selected when sending a message.\nThe higher the weight the higher the probability. The sum of the weights for all number types\ndoes not necessarily need to add to 100.  Weight must be a non-negative number, and when equal\nto zero it will remove the number type from the pool.\n',
      }),
      skip_unhealthy: t.Boolean({
        example: true,
        description:
          'If set to true all unhealthy numbers will be automatically excluded from the pool.\nHealth metrics per number are calculated on a regular basis, taking into account the deliverability\nrate and the amount of messages marked as spam by upstream carriers.\nNumbers with a deliverability rate below 25% or spam ratio over 75% will be considered unhealthy.\n',
      }),
      sticky_sender: t.Optional(
        t.Boolean({
          description:
            'If set to true, Number Pool will try to choose the same sending number for all messages to a particular\nrecipient. If the sending number becomes unhealthy and `skip_unhealthy` is set to true, a new\nnumber will be chosen.\n',
          default: false,
        }),
      ),
      toll_free_weight: t.Number({
        example: 10,
        description:
          'Defines the probability weight for a Toll Free number to be selected when sending a message.\nThe higher the weight the higher the probability. The sum of the weights for all number types\ndoes not necessarily need to add to 100. Weight must be a non-negative number, and when equal\nto zero it will remove the number type from the pool.\n',
      }),
    },
    {
      example: {
        geomatch: false,
        long_code_weight: 1,
        skip_unhealthy: true,
        sticky_sender: false,
        toll_free_weight: 10,
      },
      description:
        'Number Pool allows you to send messages from a pool of numbers of different types, assigning\nweights to each type. The pool consists of all the long code and toll free numbers\nassigned to the messaging profile.\n\nTo disable this feature, set the object field to `null`.\n',
    },
  ),
  t.Null(),
])

export const UrlShortenerSettingsSchema = t.Union([
  t.Object(
    {
      domain: t.String({
        example: 'acct.fyi',
        description: 'One of the domains provided by the Telnyx URL shortener service.\n',
      }),
      prefix: t.Optional(
        t.String({
          example: '',
          description:
            'Optional prefix that can be used to identify your brand, and will appear in the Telnyx generated URLs after the domain name.\n',
        }),
      ),
      replace_blacklist_only: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Use the link replacement tool only for links that are specifically blacklisted by Telnyx.\n',
        }),
      ),
      send_webhooks: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Receive webhooks for when your replaced links are clicked. Webhooks are sent to the webhooks on the messaging profile.\n',
        }),
      ),
    },
    {
      example: {
        domain: 'example.ex',
        prefix: '',
        replace_blacklist_only: true,
        send_webhooks: false,
      },
      description:
        'The URL shortener feature allows automatic replacement of URLs that were generated using\na public URL shortener service. Some examples include bit.do, bit.ly, goo.gl, ht.ly,\nis.gd, ow.ly, rebrand.ly, t.co, tiny.cc, and tinyurl.com. Such URLs are replaced with\nwith links generated by Telnyx. The use of custom links can improve branding and message\ndeliverability.\n\nTo disable this feature, set the object field to `null`.\n',
    },
  ),
  t.Null(),
])

export const CreateMessagingProfileRequestSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description: 'Specifies whether the messaging profile is enabled or not.',
        default: true,
      }),
    ),
    name: t.String({ description: 'A user friendly name for the messaging profile.' }),
    number_pool_settings: t.Optional(NumberPoolSettingsSchema),
    url_shortener_settings: t.Optional(UrlShortenerSettingsSchema),
    webhook_api_version: t.Optional(
      t.UnionEnum(['1', '2', '2010-04-01'], {
        description:
          'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
        default: '2',
      }),
    ),
    webhook_failover_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          description:
            'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
          default: '',
        }),
        t.Null(),
      ]),
    ),
    webhook_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          description: 'The URL where webhooks related to this messaging profile will be sent.',
          default: '',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      enabled: true,
      name: 'My name',
      number_pool_settings: {
        geomatch: false,
        long_code_weight: 1,
        skip_unhealthy: true,
        sticky_sender: false,
        toll_free_weight: 10,
      },
      url_shortener_settings: {
        domain: 'example.ex',
        prefix: '',
        replace_blacklist_only: true,
        send_webhooks: false,
      },
      webhook_api_version: '2',
      webhook_failover_url: 'https://backup.example.com/hooks',
      webhook_url: 'https://www.example.com/hooks',
    },
  },
)

export const CreateMultiPartDocServiceDocumentRequestSchema = t.Object({
  file: t.Optional(t.File({ description: 'The file you are uploading.' })),
})

export const CreateNumberBlockOrderRequestSchema = t.Object(
  {
    connection_id: t.Optional(
      t.String({
        example: '346789098765567',
        description: 'Identifies the connection associated with this phone number.',
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.String({
        example: '2018-01-01T00:00:00.000000Z',
        description: 'An ISO 8901 datetime string denoting when the number order was created.',
        readOnly: true,
      }),
    ),
    customer_reference: t.Optional(
      t.String({
        example: 'MY REF 001',
        description: 'A customer reference string for customer look ups.',
      }),
    ),
    errors: t.ReadonlyOptional(
      t.String({
        example: 'Number is already on hold',
        description: 'Errors the reservation could happen upon',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: '12ade33a-21c0-473b-b055-b3c836e1c292', readOnly: true }),
    ),
    messaging_profile_id: t.Optional(
      t.String({
        example: 'abc85f64-5717-4562-b3fc-2c9600',
        description: 'Identifies the messaging profile associated with the phone number.',
      }),
    ),
    phone_numbers_count: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'The count of phone numbers in the number order.',
        readOnly: true,
      }),
    ),
    range: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'The phone number range included in the block.',
      writeOnly: true,
    }),
    record_type: t.ReadonlyOptional(t.String({ example: 'number_block_order', readOnly: true })),
    requirements_met: t.ReadonlyOptional(
      t.Boolean({
        example: true,
        description: 'True if all requirements are met for every phone number, false otherwise.',
        readOnly: true,
      }),
    ),
    starting_number: t.String({
      example: '+19705555000',
      description: 'Starting phone number block',
      writeOnly: true,
    }),
    status: t.ReadonlyOptional(
      t.UnionEnum(['pending', 'success', 'failure'], {
        description: 'The status of the order.',
        readOnly: true,
        default: undefined,
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.String({
        example: '2018-01-01T00:00:00.000000Z',
        description: 'An ISO 8901 datetime string for when the number order was updated.',
        readOnly: true,
      }),
    ),
  },
  { example: { range: 10, starting_number: '+19705555000' } },
)

export const CreateNumberOrderDocumentRequestSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.String({
        example: '2018-01-01T00:00:00.000000Z',
        description:
          'An ISO 8901 datetime string denoting when the number order document was uploaded.',
        readOnly: true,
      }),
    ),
    customer_reference: t.Optional(
      t.String({
        example: 'MY REF 001',
        description: 'A customer reference string for customer look ups.',
      }),
    ),
    file_id: t.Optional(
      t.String({
        example: '1e3c5822-0362-4702-8e46-5a129f0d3976',
        description: 'The id of the file to associate as a number order document.',
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: '387d1e31-a218-4375-8151-103f2d5e2d2c', readOnly: true }),
    ),
    record_type: t.ReadonlyOptional(t.String({ example: 'number_order_document', readOnly: true })),
    requirement_type: t.ReadonlyOptional(
      t.UnionEnum(['address_proof', 'identification', 'reg_form'], {
        readOnly: true,
        default: undefined,
      }),
    ),
    requirements_id: t.Optional(
      t.String({
        example: '36aaf27d-986b-493c-bd1b-de16af2e4292',
        description: 'Unique id for a requirement.',
      }),
    ),
  },
  {
    example: {
      created_at: '2018-01-01T00:00:00.000000Z',
      customer_reference: 'MY REF 001',
      file_id: '1e3c5822-0362-4702-8e46-5a129f0d3976',
      id: '387d1e31-a218-4375-8151-103f2d5e2d2c',
      record_type: 'number_order_document',
      requirement_type: 'address_proof',
      requirements_id: '36aaf27d-986b-493c-bd1b-de16af2e4292',
    },
  },
)

export const SubNumberOrderRegulatoryRequirementSchema = t.Object({
  field_type: t.ReadonlyOptional(
    t.UnionEnum(['textual', 'datetime', 'address', 'document'], {
      example: 'address',
      readOnly: true,
      default: undefined,
    }),
  ),
  record_type: t.ReadonlyOptional(
    t.String({ example: 'phone_number_regulatory_requirement', readOnly: true }),
  ),
  requirement_id: t.Optional(
    t.String({
      format: 'uuid',
      example: '8ffb3622-7c6b-4ccc-b65f-7a3dc0099576',
      description: 'Unique id for a requirement.',
    }),
  ),
})

export const PhoneNumberRegulatoryRequirementSchema = t.Intersect([
  SubNumberOrderRegulatoryRequirementSchema,
  t.Object({
    field_value: t.Optional(
      t.String({
        example: '45f45a04-b4be-4592-95b1-9306b9db2b21',
        description:
          'The value of the requirement, this could be an id to a resource or a string value.',
      }),
    ),
  }),
])

export const PhoneNumberSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd494', readOnly: true }),
    ),
    phone_number: t.Optional(t.String({ example: '+19705555098' })),
    record_type: t.ReadonlyOptional(
      t.String({ example: 'number_order_phone_number', readOnly: true }),
    ),
    regulatory_group_id: t.ReadonlyOptional(
      t.String({ example: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd494', readOnly: true }),
    ),
    regulatory_requirements: t.Optional(t.Array(PhoneNumberRegulatoryRequirementSchema)),
    requirements_met: t.ReadonlyOptional(
      t.Boolean({
        example: true,
        description: 'True if all requirements are met for a phone number, false otherwise.',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['pending', 'success', 'failure'], {
        description: 'The status of the phone number in the order.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    example: {
      id: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd494',
      phone_number: '+19705555098',
      record_type: 'number_order_phone_number',
      regulatory_group_id: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd494',
      regulatory_requirements: [
        {
          field_type: 'address',
          field_value: '45f45a04-b4be-4592-95b1-9306b9db2b21',
          record_type: 'phone_number_regulatory_requirement',
          requirement_id: '8ffb3622-7c6b-4ccc-b65f-7a3dc0099576',
        },
      ],
      requirements_met: true,
      status: 'success',
    },
  },
)

export const CreateNumberOrderRequestSchema = t.Object(
  {
    billing_group_id: t.Optional(
      t.String({
        example: 'abc85f64-5717-4562-b3fc-2c9600',
        description: 'Identifies the billing group associated with the phone number.',
      }),
    ),
    connection_id: t.Optional(
      t.String({
        example: '346789098765567',
        description: 'Identifies the connection associated with this phone number.',
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.String({
        example: '2018-01-01T00:00:00.000000Z',
        description: 'An ISO 8901 datetime string denoting when the number order was created.',
        readOnly: true,
      }),
    ),
    customer_reference: t.Optional(
      t.String({
        example: 'MY REF 001',
        description: 'A customer reference string for customer look ups.',
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: '12ade33a-21c0-473b-b055-b3c836e1c292', readOnly: true }),
    ),
    messaging_profile_id: t.Optional(
      t.String({
        example: 'abc85f64-5717-4562-b3fc-2c9600',
        description: 'Identifies the messaging profile associated with the phone number.',
      }),
    ),
    phone_numbers: t.Optional(t.Array(PhoneNumberSchema, { writeOnly: true })),
    phone_numbers_count: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The count of phone numbers in the number order.',
        readOnly: true,
      }),
    ),
    record_type: t.ReadonlyOptional(t.String({ example: 'number_order', readOnly: true })),
    requirements_met: t.ReadonlyOptional(
      t.Boolean({
        example: true,
        description: 'True if all requirements are met for every phone number, false otherwise.',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['pending', 'success', 'failure'], {
        example: 'success',
        description: 'The status of the order.',
        readOnly: true,
        default: undefined,
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.String({
        example: '2018-01-01T00:00:00.000000Z',
        description: 'An ISO 8901 datetime string for when the number order was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    example: {
      billing_group_id: 'abc85f64-5717-4562-b3fc-2c9600',
      connection_id: '346789098765567',
      created_at: '2018-01-01T00:00:00.000000Z',
      customer_reference: 'MY REF 001',
      id: '12ade33a-21c0-473b-b055-b3c836e1c292',
      messaging_profile_id: 'abc85f64-5717-4562-b3fc-2c9600',
      phone_numbers: [
        {
          id: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd494',
          phone_number: '+19705555098',
          record_type: 'number_order_phone_number',
          regulatory_group_id: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd494',
          regulatory_requirements: [
            {
              field_type: 'address',
              field_value: '45f45a04-b4be-4592-95b1-9306b9db2b21',
              record_type: 'phone_number_regulatory_requirement',
              requirement_id: '8ffb3622-7c6b-4ccc-b65f-7a3dc0099576',
            },
          ],
          requirements_met: true,
          status: 'success',
        },
      ],
      phone_numbers_count: 1,
      record_type: 'number_order',
      requirements_met: true,
      status: 'pending',
      updated_at: '2018-01-01T00:00:00.000000Z',
    },
  },
)

export const CreateNumberPoolMessageRequestSchema = t.Object(
  {
    auto_detect: t.Optional(
      t.Boolean({
        description:
          'Automatically detect if an SMS message is unusually long and exceeds a recommended limit of message parts.',
        default: false,
      }),
    ),
    media_urls: t.Optional(
      t.Array(t.String({ format: 'url' }), {
        description:
          'A list of media URLs. The total media size must be less than 1 MB.\n\n**Required for MMS**',
      }),
    ),
    messaging_profile_id: t.String({ description: 'Unique identifier for a messaging profile.' }),
    subject: t.Optional(t.String({ description: 'Subject of multimedia message' })),
    text: t.Optional(
      t.String({
        description: 'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
      }),
    ),
    to: ToNumberSchema,
    type: t.Optional(
      t.UnionEnum(['SMS', 'MMS'], {
        description: 'The protocol for sending the message, either SMS or MMS.',
        default: undefined,
      }),
    ),
    use_profile_webhooks: t.Optional(
      t.Boolean({
        description:
          'If the profile this number is associated with has webhooks, use them for delivery notifications. If webhooks are also specified on the message itself, they will be attempted first, then those on the profile.',
        default: true,
      }),
    ),
    webhook_failover_url: t.Optional(
      t.String({
        format: 'url',
        description:
          'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
      }),
    ),
    webhook_url: t.Optional(
      t.String({
        format: 'url',
        description: 'The URL where webhooks related to this message will be sent.',
      }),
    ),
  },
  {
    example: {
      from: '+18445550001',
      media_urls: ['http://example.com'],
      messaging_profile_id: 'abc85f64-5717-4562-b3fc-2c9600000000',
      subject: 'From Telnyx!',
      text: 'Hello, World!',
      to: ['+13125550002'],
      type: 'MMS',
      use_profile_webhooks: true,
      webhook_failover_url: 'https://backup.example.com/hooks',
      webhook_url: 'http://example.com/webhooks',
    },
  },
)

export const ReservedPhoneNumberSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.String({
        example: '2018-01-01T00:00:00.000000Z',
        description:
          'An ISO 8901 datetime string denoting when the individual number reservation was created.',
        readOnly: true,
      }),
    ),
    expired_at: t.ReadonlyOptional(
      t.String({
        example: '2018-01-01T00:00:00.000000Z',
        description:
          'An ISO 8901 datetime string for when the individual number reservation is going to expire',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: '12ade33a-21c0-473b-b055-b3c836e1c292', readOnly: true }),
    ),
    phone_number: t.Optional(t.String({ example: '+19705555098' })),
    record_type: t.ReadonlyOptional(t.String({ example: 'reserved_phone_number', readOnly: true })),
    status: t.ReadonlyOptional(
      t.UnionEnum(['pending', 'success', 'failure'], {
        example: 'success',
        description: "The status of the phone number's reservation.",
        readOnly: true,
        default: undefined,
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.String({
        example: '2018-01-01T00:00:00.000000Z',
        description:
          'An ISO 8901 datetime string for when the the individual number reservation was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    example: {
      created_at: '2018-01-01T00:00:00.000000Z',
      expired_at: '2018-01-01T00:00:00.000000Z',
      id: '12ade33a-21c0-473b-b055-b3c836e1c292',
      phone_number: '+19705555098',
      record_type: 'reserved_phone_number',
      status: 'pending',
      updated_at: '2018-01-01T00:00:00.000000Z',
    },
  },
)

export const CreateNumberReservationRequestSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.String({
        example: '2018-01-01T00:00:00.000000Z',
        description:
          'An ISO 8901 datetime string denoting when the numbers reservation was created.',
        readOnly: true,
      }),
    ),
    customer_reference: t.Optional(
      t.String({
        example: 'MY REF 001',
        description: 'A customer reference string for customer look ups.',
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: '12ade33a-21c0-473b-b055-b3c836e1c292', readOnly: true }),
    ),
    phone_numbers: t.Optional(t.Array(ReservedPhoneNumberSchema)),
    record_type: t.ReadonlyOptional(t.String({ example: 'number_reservation', readOnly: true })),
    status: t.ReadonlyOptional(
      t.UnionEnum(['pending', 'success', 'failure'], {
        description: 'The status of the entire reservation.',
        readOnly: true,
        default: undefined,
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.String({
        example: '2018-01-01T00:00:00.000000Z',
        description: 'An ISO 8901 datetime string for when the number reservation was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    example: {
      created_at: '2018-01-01T00:00:00.000000Z',
      customer_reference: 'MY REF 001',
      id: '12ade33a-21c0-473b-b055-b3c836e1c292',
      phone_numbers: [
        {
          created_at: '2018-01-01T00:00:00.000000Z',
          expired_at: '2018-01-01T00:00:00.000000Z',
          id: '12ade33a-21c0-473b-b055-b3c836e1c292',
          phone_number: '+19705555098',
          record_type: 'reserved_phone_number',
          status: 'pending',
          updated_at: '2018-01-01T00:00:00.000000Z',
        },
      ],
      record_type: 'number_reservation',
      status: 'pending',
      updated_at: '2018-01-01T00:00:00.000000Z',
    },
  },
)

export const OutboundCallRecordingSchema = t.Object(
  {
    call_recording_caller_phone_numbers: t.Optional(
      t.Array(t.String(), {
        example: ['+19705555098'],
        description:
          "When call_recording_type is 'by_caller_phone_number', only outbound calls using one of these numbers will be recorded. Numbers must be specified in E164 format.",
      }),
    ),
    call_recording_channels: t.Optional(
      t.UnionEnum(['single', 'dual'], {
        example: 'dual',
        description:
          "When using 'dual' channels, the final audio file will be a stereo recording with the first leg on channel A, and the rest on channel B.",
        default: 'single',
      }),
    ),
    call_recording_format: t.Optional(
      t.UnionEnum(['wav', 'mp3'], {
        example: 'mp3',
        description: 'The audio file format for calls being recorded.',
        default: 'wav',
      }),
    ),
    call_recording_type: t.Optional(
      t.UnionEnum(['all', 'none', 'by_caller_phone_number'], {
        description: 'Specifies which calls are recorded.',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      call_recording_caller_phone_numbers: ['+19705555098'],
      call_recording_channels: 'dual',
      call_recording_format: 'mp3',
      call_recording_type: 'by_caller_phone_number',
    },
  },
)

export const ServicePlanSchema = t.UnionEnum(['us', 'international', 'global'], {
  example: 'global',
  description:
    'Indicates the coverage of the termination regions. International and Global are the same but International may only be used for high volume/short duration Outbound Voice Profiles.',
  default: 'global',
})

export const TrafficTypeSchema = t.UnionEnum(['conversational', 'short_duration'], {
  example: 'conversational',
  description: 'Specifies the type of traffic allowed in this profile.',
  default: 'conversational',
})

export const UsagePaymentMethodSchema = t.UnionEnum(['tariff', 'rate-deck'], {
  example: 'tariff',
  description: 'Setting for how costs for outbound profile are calculated.',
  default: 'rate-deck',
})

export const CreateOutboundVoiceProfileRequestSchema = t.Object(
  {
    billing_group_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
          description:
            'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    call_recording: t.Optional(OutboundCallRecordingSchema),
    concurrent_call_limit: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 10,
          description:
            'Must be no more than your global concurrent call limit. Null means no limit.',
        }),
        t.Null(),
      ]),
    ),
    daily_spend_limit: t.Optional(
      t.String({
        example: '100.00',
        description:
          'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
      }),
    ),
    daily_spend_limit_enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
        default: false,
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
        default: true,
      }),
    ),
    max_destination_rate: t.Optional(
      t.Number({
        description:
          'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
      }),
    ),
    name: t.String({
      minLength: 3,
      example: 'office',
      description: 'A user-supplied name to help with organization.',
    }),
    service_plan: t.Optional(ServicePlanSchema),
    tags: t.Optional(t.Array(t.String(), { example: ['office-profile'] })),
    traffic_type: t.Optional(TrafficTypeSchema),
    usage_payment_method: t.Optional(UsagePaymentMethodSchema),
    whitelisted_destinations: t.Optional(
      t.Array(t.String(), {
        example: ['US', 'BR', 'AU'],
        description:
          'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
        default: ['US', 'CA'],
      }),
    ),
  },
  {
    example: {
      billing_group_id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
      concurrent_call_limit: 10,
      daily_spend_limit: '100.00',
      daily_spend_limit_enabled: true,
      enabled: true,
      max_destination_rate: 10,
      name: 'office',
      service_plan: 'global',
      tags: ['office-profile'],
      traffic_type: 'conversational',
      usage_payment_method: 'rate-deck',
      whitelisted_destinations: ['US', 'BR', 'AU'],
    },
    title: 'Outbound Voice Profile',
  },
)

export const CreatePortingOrderSchema = t.Object(
  {
    phone_numbers: t.Array(t.String(), {
      example: ['+13035550000', '+13035550001', '+13035550002'],
      description: 'The list of +E.164 formatted phone numbers',
    }),
  },
  { title: 'CreatePortingOrder' },
)

export const CreatePortingOrderCommentSchema = t.Object({
  body: t.Optional(t.String({ example: 'Please, let me know when the port completes' })),
})

export const CreateRoomClientTokenRequestSchema = t.Object({
  refresh_token_ttl_secs: t.Optional(
    t.Integer({
      minimum: 60,
      maximum: 86400,
      example: 3600,
      description:
        "The time to live in seconds of the Refresh Token, after that time the Refresh Token is invalid and can't be used to refresh Client Token.",
      default: 3600,
    }),
  ),
  token_ttl_secs: t.Optional(
    t.Integer({
      minimum: 10,
      maximum: 3600,
      example: 600,
      description:
        "The time to live in seconds of the Client Token, after that time the Client Token is invalid and can't be used to join a Room.",
      default: 600,
    }),
  ),
})

export const CreateRoomRequestSchema = t.Object({
  max_participants: t.Optional(
    t.Integer({
      minimum: 2,
      maximum: 50,
      example: 10,
      description:
        'The maximum amount of participants allowed in a room. If new participants try to join after that limit is reached, their request will be rejected.',
      default: 10,
    }),
  ),
  unique_name: t.Optional(
    t.String({
      example: 'My room',
      description: 'The unique (within the Telnyx account scope) name of the room.',
    }),
  ),
})

export const CreateShortCodeMessageRequestSchema = t.Object(
  {
    auto_detect: t.Optional(
      t.Boolean({
        description:
          'Automatically detect if an SMS message is unusually long and exceeds a recommended limit of message parts.',
        default: false,
      }),
    ),
    from: t.String({ description: 'Phone number, in +E.164 format, used to send the message.' }),
    media_urls: t.Optional(
      t.Array(t.String({ format: 'url' }), {
        description:
          'A list of media URLs. The total media size must be less than 1 MB.\n\n**Required for MMS**',
      }),
    ),
    subject: t.Optional(t.String({ description: 'Subject of multimedia message' })),
    text: t.Optional(
      t.String({
        description: 'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
      }),
    ),
    to: ToNumberSchema,
    type: t.Optional(
      t.UnionEnum(['SMS', 'MMS'], {
        description: 'The protocol for sending the message, either SMS or MMS.',
        default: undefined,
      }),
    ),
    use_profile_webhooks: t.Optional(
      t.Boolean({
        description:
          'If the profile this number is associated with has webhooks, use them for delivery notifications. If webhooks are also specified on the message itself, they will be attempted first, then those on the profile.',
        default: true,
      }),
    ),
    webhook_failover_url: t.Optional(
      t.String({
        format: 'url',
        description:
          'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
      }),
    ),
    webhook_url: t.Optional(
      t.String({
        format: 'url',
        description: 'The URL where webhooks related to this message will be sent.',
      }),
    ),
  },
  {
    example: {
      from: '+18445550001',
      media_urls: ['http://example.com'],
      subject: 'From Telnyx!',
      text: 'Hello, World!',
      to: '+18445550001',
      type: 'MMS',
      use_profile_webhooks: true,
      webhook_failover_url: 'https://backup.example.com/hooks',
      webhook_url: 'http://example.com/webhooks',
    },
  },
)

export const FirstCommandTimeoutSchema = t.Boolean({
  example: true,
  title: 'First Command Timeout',
  description:
    'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
  default: false,
})

export const FirstCommandTimeoutSecsSchema = t.Integer({
  maximum: 9007199254740991,
  example: 10,
  title: 'First Command Timeout Secs',
  description: 'Specifies how many seconds to wait before timing out a dial command.',
  default: 30,
})

export const CreateTexmlApplicationRequestSchema = t.Object(
  {
    active: t.Optional(ConnectionActiveSchema),
    anchorsite_override: t.Optional(AnchorsiteOverrideSchema),
    dtmf_type: t.Optional(DtmfTypeSchema),
    first_command_timeout: t.Optional(FirstCommandTimeoutSchema),
    first_command_timeout_secs: t.Optional(FirstCommandTimeoutSecsSchema),
    friendly_name: ApplicationNameSchema,
    inbound: t.Optional(
      t.Object({
        channel_limit: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
            default: null,
          }),
        ),
        sip_subdomain: t.Optional(
          t.String({
            example: 'example',
            description:
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            default: null,
          }),
        ),
        sip_subdomain_receive_settings: t.Optional(
          t.UnionEnum(['only_my_connections', 'from_anyone'], {
            example: 'only_my_connections',
            description:
              'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
            default: 'from_anyone',
          }),
        ),
      }),
    ),
    outbound: t.Optional(
      t.Object({
        channel_limit: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
            default: null,
          }),
        ),
        outbound_voice_profile_id: t.Optional(OutboundVoiceProfileIdSchema),
      }),
    ),
    status_callback: t.Optional(
      t.String({
        format: 'url',
        example: 'https://example.com',
        description:
          'URL for Telnyx to send requests to containing information about call progress events.',
        default: null,
      }),
    ),
    status_callback_method: t.Optional(
      t.UnionEnum(['get', 'post'], {
        example: 'get',
        description:
          'HTTP request method Telnyx should use when requesting the status_callback URL.',
        default: 'post',
      }),
    ),
    voice_fallback_url: t.Optional(
      t.String({
        format: 'url',
        example: 'https://fallback.example.com',
        description:
          'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
        default: null,
      }),
    ),
    voice_method: t.Optional(
      t.UnionEnum(['get', 'post'], {
        example: 'get',
        description:
          "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
        default: 'post',
      }),
    ),
    voice_url: t.String({
      format: 'url',
      example: 'https://example.com',
      description: 'URL to which Telnyx will deliver your XML Translator webhooks.',
    }),
  },
  {
    example: {
      active: false,
      anchorsite_override: 'Amsterdam, Netherlands',
      dtmf_type: 'Inband',
      first_command_timeout: true,
      first_command_timeout_secs: 10,
      friendly_name: 'call-router',
      inbound: {
        channel_limit: 10,
        sip_subdomain: 'example',
        sip_subdomain_receive_settings: 'only_my_connections',
      },
      outbound: { channel_limit: 10, outbound_voice_profile_id: '1293384261075731499' },
      status_callback: 'https://example.com',
      status_callback_method: 'get',
      voice_fallback_url: 'https://fallback.example.com',
      voice_method: 'get',
      voice_url: 'https://example.com',
    },
    title: 'Create Texml Application Request',
  },
)

export const CreateVerificationRequestCallSchema = t.Object(
  {
    call_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 30,
        description:
          "Must be less than the profile's default_verification_timeout_secs or timeout_secs, whichever is lesser.",
      }),
    ),
    phone_number: t.String({
      example: '+13035551234',
      description: '+E164 formatted phone number.',
    }),
    timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description: 'The number of seconds the verification code is valid for.',
      }),
    ),
    verify_profile_id: t.String({
      format: 'uuid',
      example: '12ade33a-21c0-473b-b055-b3c836e1c292',
      description: 'The identifier of the associated Verify profile.',
    }),
  },
  {
    title: 'CreateVerificationRequestCall',
    description: 'The request body when creating a verification.',
  },
)

export const CreateVerificationRequestFlashcallSchema = t.Object(
  {
    phone_number: t.String({
      example: '+13035551234',
      description: '+E164 formatted phone number.',
    }),
    timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description: 'The number of seconds the verification code is valid for.',
      }),
    ),
    verify_profile_id: t.String({
      format: 'uuid',
      example: '12ade33a-21c0-473b-b055-b3c836e1c292',
      description: 'The identifier of the associated Verify profile.',
    }),
  },
  {
    title: 'CreateVerificationRequestFlashcall',
    description: 'The request body when creating a verification.',
  },
)

export const CurrenciesSchema = t.UnionEnum(['USD', 'EUR', 'GBP', 'AUD', 'CAD'], {
  example: 'USD',
  title: 'Currencies',
  description: 'The supported currencies.',
  default: undefined,
})

export const CreateVerificationRequestPSD2Schema = t.Object(
  {
    amount: t.String({ example: '99.99' }),
    currency: CurrenciesSchema,
    payee: t.String({ example: 'Acme Corp Inc. LTD' }),
    phone_number: t.String({
      example: '+13035551234',
      description: '+E164 formatted phone number.',
    }),
    timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description: 'The number of seconds the verification code is valid for.',
      }),
    ),
    verify_profile_id: t.String({
      format: 'uuid',
      example: '12ade33a-21c0-473b-b055-b3c836e1c292',
      description: 'The identifier of the associated Verify profile.',
    }),
  },
  {
    title: 'CreateVerificationRequestPSD2',
    description: 'The request body when creating a verification.',
  },
)

export const CreateVerificationRequestSMSSchema = t.Object(
  {
    phone_number: t.String({
      example: '+13035551234',
      description: '+E164 formatted phone number.',
    }),
    timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description: 'The number of seconds the verification code is valid for.',
      }),
    ),
    verify_profile_id: t.String({
      format: 'uuid',
      example: '12ade33a-21c0-473b-b055-b3c836e1c292',
      description: 'The identifier of the associated Verify profile.',
    }),
  },
  {
    title: 'CreateVerificationRequestSMS',
    description: 'The request body when creating a verification.',
  },
)

export const CreateVerificationRequestWhatsappSchema = t.Object(
  {
    phone_number: t.String({
      example: '+13035551234',
      description: '+E164 formatted phone number.',
    }),
    timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description: 'The number of seconds the verification code is valid for.',
      }),
    ),
    verify_profile_id: t.String({
      format: 'uuid',
      example: '12ade33a-21c0-473b-b055-b3c836e1c292',
      description: 'The identifier of the associated Verify profile.',
    }),
  },
  {
    title: 'CreateVerificationRequestWhatsapp',
    description: 'The request body when creating a verification.',
  },
)

export const VerificationRecordTypeSchema = t.Literal('verification', {
  example: 'verification',
  title: 'VerificationRecordType',
  description: 'The possible verification record types.',
})

export const VerificationStatusSchema = t.UnionEnum(
  [
    'pending',
    'sms_delivery_failed',
    'accepted',
    'expired',
    'not_enough_credit',
    'network_error',
    'number_unreachable',
    'internal_error',
    'invalid_destination',
    'timed_out',
  ],
  {
    example: 'accepted',
    title: 'VerificationStatus',
    description: 'The possible statuses of the verification request.',
    default: undefined,
  },
)

export const VerificationTypeSchema = t.UnionEnum(
  [
    'sms_verification',
    'psd2_verification',
    'whatsapp_verification',
    'call_verification',
    'flashcall_verification',
  ],
  {
    example: 'sms_verification',
    title: 'VerificationType',
    description: 'The possible types of verification.',
    default: undefined,
  },
)

export const VerificationSchema = t.Object(
  {
    call_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 299,
        description:
          'This is the number of seconds before the call ends, if the verification makes a call. Note: this will override the `default_call_timeout_secs` on the Verify profile.',
      }),
    ),
    created_at: t.Optional(t.String({ example: '2020-09-14T17:03:32.965812' })),
    id: t.Optional(t.String({ format: 'uuid', example: '12ade33a-21c0-473b-b055-b3c836e1c292' })),
    phone_number: t.Optional(
      t.String({ example: '+13035551234', description: '+E164 formatted phone number.' }),
    ),
    record_type: t.Optional(VerificationRecordTypeSchema),
    status: t.Optional(VerificationStatusSchema),
    timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description:
          'This is the number of seconds before the code of the request is expired. Once this request has expired, the code will no longer verify the user. Note: this will override the `default_verification_timeout_secs` on the Verify profile.',
      }),
    ),
    updated_at: t.Optional(t.String({ example: '2020-09-14T17:03:32.965812' })),
    verification_type: t.Optional(VerificationTypeSchema),
    verify_profile_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '12ade33a-21c0-473b-b055-b3c836e1c292',
        description: 'The identifier of the associated Verify profile.',
      }),
    ),
  },
  { title: 'Verification' },
)

export const CreateVerificationResponseSchema = t.Object(
  { data: VerificationSchema },
  { title: 'CreateVerifyVerificationResponse' },
)

export const CreateVerifyProfileCallRequestSchema = t.Object(
  {
    default_call_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 30,
        description: 'Must be less than default_verification_timeout_secs',
        default: 45,
      }),
    ),
    default_verification_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      }),
    ),
    speech_template: t.Optional(
      t.String({
        example: 'Hello, this is the Acme Inc verification code you requested: {code}.',
        description:
          'Optionally sets a speech text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
      }),
    ),
  },
  { title: 'CreateVerifyProfileCallRequest' },
)

export const CreateVerifyProfileFlashcallRequestSchema = t.Object(
  {
    default_verification_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      }),
    ),
  },
  { title: 'CreateVerifyProfileFlashcallRequest' },
)

export const CreateVerifyProfilePSD2RequestSchema = t.Object(
  {
    default_verification_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      }),
    ),
  },
  { title: 'CreateVerifyProfilePSD2Request' },
)

export const CreateVerifyProfileSMSRequestSchema = t.Object(
  {
    default_verification_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      }),
    ),
    messaging_enabled: t.Optional(
      t.Boolean({
        example: true,
        description: 'Enables SMS text messaging for the Verify profile.',
      }),
    ),
    messaging_template: t.Optional(
      t.String({
        example: 'Hello, this is the Acme Inc verification code you requested: {code}.',
        description:
          'Optionally sets a messaging text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
      }),
    ),
    rcs_enabled: t.Optional(
      t.Boolean({ example: true, description: 'Enables RCS messaging for the Verify profile.' }),
    ),
    vsms_enabled: t.Optional(
      t.Boolean({ example: true, description: 'Enables VSMS for the Verify profile.' }),
    ),
  },
  { title: 'CreateVerifyProfileSMSRequest' },
)

export const CreateVerifyProfileWhatsappRequestSchema = t.Object(
  {
    app_name: t.Optional(
      t.String({
        example: 'Example Secure App',
        description:
          'The name that identifies the application requesting 2fa in the verification message.',
      }),
    ),
    default_verification_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      }),
    ),
  },
  { title: 'CreateVerifyProfileWhatsappRequest' },
)

export const DocumentSchema = t.Object(
  {
    caption: t.Optional(
      t.String({ example: 'My cool media!', description: 'Describes the specified media.' }),
    ),
    filename: t.Optional(
      t.String({
        example: 'example.pdf',
        description: 'Describes the filename for the specific document.',
      }),
    ),
    id: t.Optional(
      t.String({
        example: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68',
        description:
          'The media object ID returned when the media is successfully uploaded to the media endpoint.',
      }),
    ),
    link: t.Optional(
      t.String({
        example: 'http://www.example.com/file',
        description:
          'The protocol and URL of the media to be sent. Use only with HTTP/HTTPS URLs. Either id or link must be provided, not both.',
      }),
    ),
  },
  {
    example: {
      caption: 'Very important document',
      filename: 'example.pdf',
      id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68',
    },
    title: 'Document',
    description: 'The media object containing a document reference',
  },
)

export const LanguageSchema = t.Object(
  {
    code: t.String({
      description:
        'The code of the language or locale to use — Accepts both language and language_locale formats (e.g., en and en_US).',
    }),
    policy: t.UnionEnum(['fallback', 'deterministic'], {
      description: 'The language policy the message should follow',
      default: undefined,
    }),
  },
  { example: { code: 'en', policy: 'deterministic' }, title: 'Language' },
)

export const CurrencySchema = t.Object(
  {
    amount_1000: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    currency_code: t.String(),
    fallback_value: t.Optional(t.String()),
  },
  { example: { amount_1000: 100990, currency_code: 'USD' }, title: 'Currency', description: '' },
)

export const DateTimeComponentSchema = t.Object(
  {
    day_of_month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The day of month',
      }),
    ),
    day_of_week: t.Optional(
      t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
        description:
          'Both strings and numbers are accepted. If different from the value derived from the date (if specified), use the derived value.',
        default: undefined,
      }),
    ),
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The hour',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minute',
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The month',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The year',
      }),
    ),
  },
  {
    example: { day_of_month: 25, day_of_week: 5, hour: 15, minute: 33, month: 2, year: 1977 },
    title: 'Date Time by Component',
    description: 'Date/time by component',
  },
)

export const DateTimeUnixEpochSchema = t.Object(
  {
    timestamp: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Epoch timestamp in seconds',
      }),
    ),
  },
  {
    example: { timestamp: 123456789 },
    title: 'Date Time by Unix Epoch',
    description: 'Date/time by Unix epoch',
  },
)

export const DateTimeObjectSchema = t.Object(
  {
    component: t.Optional(DateTimeComponentSchema),
    unix_epoch: t.Optional(DateTimeUnixEpochSchema),
  },
  {
    example: {
      component: { day_of_month: 25, day_of_week: 5, hour: 15, minute: 33, month: 2, year: 1977 },
    },
    title: 'Date Time Object',
    description:
      'The Whatsapp Business API Client will attempt to format the date/time based on a specified localization.',
  },
)

export const LocalizableParamSchema = t.Object(
  {
    currency: t.Optional(CurrencySchema),
    date_time: t.Optional(DateTimeObjectSchema),
    default: t.String({ description: 'Default text if localization fails' }),
  },
  { example: { default: '<param value>' }, title: 'LocalizableParam' },
)

export const HsmSchema = t.Object(
  {
    element_name: t.String({
      description: 'The element name that indicates which template to use within the namespace',
    }),
    language: LanguageSchema,
    localizable_params: t.Array(LocalizableParamSchema, {
      description: 'This field is an array of values to apply to variables in the template',
    }),
    namespace: t.String({ description: 'The namespace that will be used' }),
  },
  {
    example: {
      element_name: 'hello_world',
      language: { code: 'en', policy: 'deterministic' },
      localizable_params: [{ default: '1234' }],
      namespace: 'business_a_namespace',
    },
    title: 'Hsm',
    description:
      'The containing element for the message content — Indicates that the message is highly structured. Parameters contained within provide the structure.',
  },
)

export const ImageSchema = t.Object(
  {
    caption: t.Optional(
      t.String({ example: 'My cool media!', description: 'Describes the specified media.' }),
    ),
    id: t.Optional(
      t.String({
        example: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68',
        description:
          'The media object ID returned when the media is successfully uploaded to the media endpoint.',
      }),
    ),
    link: t.Optional(
      t.String({
        example: 'http://www.example.com/file',
        description:
          'The protocol and URL of the media to be sent. Use only with HTTP/HTTPS URLs. Either id or link must be provided, not both.',
      }),
    ),
  },
  {
    example: { caption: 'My cool media!', id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' },
    title: 'Image',
    description: 'The media object containing an image',
  },
)

export const LocationSchema = t.Object(
  {
    address: t.String({
      description: 'Address of the location. Only displayed if name is present.',
    }),
    latitude: t.String({ description: 'Latitude of the location' }),
    longitude: t.String({ description: 'Longitude of the location' }),
    name: t.String({ description: 'Name of the location' }),
  },
  {
    example: {
      address: "<Location's Address>",
      latitude: '<Latitude>',
      longitude: '<Longitude>',
      name: '<Location Name>',
    },
    title: 'Location',
  },
)

export const VideoSchema = t.Object(
  {
    caption: t.Optional(
      t.String({ example: 'My cool media!', description: 'Describes the specified media.' }),
    ),
    id: t.Optional(
      t.String({
        example: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68',
        description:
          'The media object ID returned when the media is successfully uploaded to the media endpoint.',
      }),
    ),
    link: t.Optional(
      t.String({
        example: 'http://www.example.com/file',
        description:
          'The protocol and URL of the media to be sent. Use only with HTTP/HTTPS URLs. Either id or link must be provided, not both.',
      }),
    ),
  },
  {
    example: { caption: 'My cool media!', id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' },
    title: 'Video',
    description: 'The media object containing a video',
  },
)

export const TemplateParametersSchema = t.Array(
  t.Object(
    {
      currency: t.Optional(CurrencySchema),
      date_time: t.Optional(DateTimeObjectSchema),
      document: t.Optional(DocumentSchema),
      image: t.Optional(ImageSchema),
      text: t.Optional(t.String()),
      type: t.UnionEnum(['text', 'currency', 'date_time', 'image', 'document', 'video'], {
        description: 'Describes the parameter type.',
        default: undefined,
      }),
      video: t.Optional(VideoSchema),
    },
    { title: 'Template Parameters', description: 'Array containing the content of the message.' },
  ),
  { title: 'Template Component Parameters' },
)

export const TemplateComponentsSchema = t.Array(
  t.Object(
    {
      parameters: t.Optional(TemplateParametersSchema),
      type: t.UnionEnum(['header', 'body', 'footer'], {
        description: 'Describes the component type.',
        default: undefined,
      }),
    },
    { title: 'Template Components', description: '' },
  ),
  { title: 'Template Components' },
)

export const TemplateSchema = t.Object(
  {
    components: t.Optional(TemplateComponentsSchema),
    language: LanguageSchema,
    name: t.String({ description: 'Name of the template.' }),
    namespace: t.String({
      description:
        'Namespace of the template. This must be the namespace associated with the WhatsApp business account that owns the phone number associated with the current WhatsApp Business API client or the message fails to send.',
    }),
  },
  { title: 'Template' },
)

export const TextSchema = t.Object(
  { body: t.String() },
  { example: { body: '<Message Text>' }, title: 'Text' },
)

export const MessageTypeSchema = t.UnionEnum(
  [
    'audio',
    'contacts',
    'document',
    'hsm',
    'image',
    'location',
    'template',
    'text',
    'video',
    'voice',
    'unknown',
  ],
  { title: 'Message Type', description: 'type of the message', default: 'text' },
)

export const CreateWhatsAppMessageRequestSchema = t.Object(
  {
    audio: t.Optional(AudioSchema),
    contacts: t.Optional(t.Array(ContactSchema, { description: '' })),
    document: t.Optional(DocumentSchema),
    hsm: t.Optional(HsmSchema),
    image: t.Optional(ImageSchema),
    location: t.Optional(LocationSchema),
    preview_url: t.Optional(
      t.Boolean({
        description:
          'Specifying preview_url in the request is optional when not including a URL in your message.\nTo include a URL preview, set preview_url to true in the message body and make sure the URL begins with http:// or https://.',
      }),
    ),
    template: t.Optional(TemplateSchema),
    text: t.Optional(TextSchema),
    to: t.String({
      description: 'The WhatsApp ID (phone number) returned from contacts endpoint.',
    }),
    type: t.Optional(MessageTypeSchema),
    video: t.Optional(VideoSchema),
    whatsapp_user_id: t.String({ description: "The sender's WhatsApp ID." }),
  },
  {
    example: {
      preview_url: true,
      text: { body: 'Check out this site: http://www.telnyx.com' },
      to: '15125557878',
      type: 'text',
    },
    title: 'Send Message Request Body',
  },
)

export const CreatedAtSchema = t.String({
  example: '2020-02-02T22:25:27.521Z',
  title: 'Created At',
  description: 'ISO 8601 formatted date indicating when the resource was created.',
})

export const CredentialConnectionSchema = t.Object(
  {
    active: t.Optional(t.Boolean({ description: 'Defaults to true' })),
    anchorsite_override: t.Optional(AnchorsiteOverrideSchema),
    connection_name: t.Optional(t.String()),
    created_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO-8601 formatted date indicating when the resource was created.',
      }),
    ),
    default_on_hold_comfort_noise_enabled: t.Optional(
      t.Boolean({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        default: true,
      }),
    ),
    dtmf_type: t.Optional(DtmfTypeSchema),
    encode_contact_header_enabled: t.Optional(
      t.Boolean({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        default: false,
      }),
    ),
    encrypted_media: t.Optional(EncryptedMediaSchema),
    id: t.Optional(
      t.String({ example: '1293384261075731499', description: 'Identifies the type of resource.' }),
    ),
    inbound: t.Optional(CredentialInboundSchema),
    onnet_t38_passthrough_enabled: t.Optional(
      t.Boolean({
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        default: false,
      }),
    ),
    outbound: t.Optional(CredentialOutboundSchema),
    password: t.Optional(
      t.String({
        example: 'my123secure456password789',
        description:
          'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
      }),
    ),
    record_type: t.Optional(
      t.String({
        example: 'credential_connection',
        description: 'Identifies the type of the resource.',
      }),
    ),
    rtcp_settings: t.Optional(ConnectionRtcpSettingsSchema),
    sip_uri_calling_preference: t.Optional(
      t.UnionEnum(['disabled', 'unrestricted', 'internal'], {
        example: 'disabled',
        description:
          'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
        default: null,
      }),
    ),
    updated_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO-8601 formatted date indicating when the resource was updated.',
      }),
    ),
    user_name: t.Optional(
      t.String({
        example: 'myusername123',
        description:
          'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
      }),
    ),
    webhook_api_version: t.Optional(
      t.UnionEnum(['1', '2'], {
        example: '1',
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        default: '1',
      }),
    ),
    webhook_event_failover_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          example: 'https://failover.example.com',
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          default: '',
        }),
        t.Null(),
      ]),
    ),
    webhook_event_url: t.Optional(
      t.String({
        format: 'url',
        example: 'https://example.com',
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
      }),
    ),
    webhook_timeout_secs: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 30,
          example: 25,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      active: true,
      anchorsite_override: 'Latency',
      connection_name: 'string',
      created_at: '2018-02-02T22:25:27.521Z',
      default_on_hold_comfort_noise_enabled: true,
      dtmf_type: 'RFC 2833',
      encode_contact_header_enabled: true,
      encrypted_media: 'SRTP',
      id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
      inbound: {
        ani_number_format: '+E.164',
        channel_limit: 10,
        codecs: ['G722'],
        dnis_number_format: '+e164',
        generate_ringback_tone: true,
        isup_headers_enabled: true,
        prack_enabled: true,
        privacy_zone_enabled: true,
        sip_compact_headers_enabled: true,
        timeout_1xx_secs: 10,
        timeout_2xx_secs: '15',
      },
      onnet_t38_passthrough_enabled: true,
      outbound: {
        ani_override: 'string',
        ani_override_type: 'always',
        call_parking_enabled: true,
        channel_limit: 10,
        generate_ringback_tone: true,
        instant_ringback_enabled: true,
        localization: 'string',
        outbound_voice_profile_id: '1293384261075731499',
        t38_reinvite_source: 'telnyx',
      },
      password: 'my123secure456password789',
      record_type: 'credential_connection',
      rtcp_settings: { capture_enabled: true, port: 'rtp+1', report_frequency_seconds: 10 },
      sip_uri_calling_preference: 'disabled',
      updated_at: '2018-02-02T22:25:27.521Z',
      user_name: 'myusername123',
      webhook_api_version: '1',
      webhook_event_failover_url: 'https://failover.example.com',
      webhook_event_url: 'https://example.com',
      webhook_timeout_secs: 25,
    },
    title: 'Credential Connection',
  },
)

export const CsvDownloadSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        example: '42587e44-3a3e-46de-9255-0c9a7a1d1ec7',
        description: 'Identifies the resource.',
        readOnly: true,
      }),
    ),
    record_type: t.ReadonlyOptional(
      t.String({
        example: 'csv_download',
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['pending', 'complete', 'failed', 'expired'], {
        example: 'pending',
        description:
          'Indicates the completion level of the CSV report. Only complete CSV download requests will be able to be retrieved.',
        default: 'pending',
      }),
    ),
    url: t.Optional(
      t.String({
        example: 'https://www.telnyx.com/sample/42587e44-3a3e-46de-9255-0c9a7a1d1ec7',
        description: 'The URL at which the CSV file can be retrieved.',
      }),
    ),
  },
  {
    example: {
      id: '42587e44-3a3e-46de-9255-0c9a7a1d1ec7',
      record_type: 'csv_download',
      status: 'pending',
      url: 'https://www.telnyx.com/sample/42587e44-3a3e-46de-9255-0c9a7a1d1ec7',
    },
  },
)

export const MessageDetailRecordSchema = t.Object({
  carrier: t.Optional(
    t.String({
      example: 'T-Mobile USA',
      description: 'Country-specific carrier used to send or receive the message',
    }),
  ),
  carrier_fee: t.Optional(
    t.String({
      example: '0.003',
      description:
        'Fee charged by certain carriers in order to deliver certain message types. Telnyx passes this fee on to the customer according to our pricing table',
    }),
  ),
  cld: t.Optional(
    t.String({
      example: '+1555123456',
      description: 'The recipient of the message (to parameter in the Messaging API)',
    }),
  ),
  cli: t.Optional(
    t.String({
      example: '+1555123456',
      description:
        'The sender of the message (from parameter in the Messaging API). For Alphanumeric ID messages, this is the sender ID value',
    }),
  ),
  completed_at: t.Optional(
    t.Date({ example: '2020-07-01T00:00:00Z', description: 'Message completion time' }),
  ),
  cost: t.Optional(
    t.String({
      example: '0.003',
      description: 'Amount, in the user currency, for the Telnyx billing cost',
    }),
  ),
  country_code: t.Optional(
    t.String({
      example: 'US',
      description:
        'Two-letter representation of the country of the cld property using the ISO 3166-1 alpha-2 format',
    }),
  ),
  created_at: t.Optional(
    t.Date({ example: '2020-07-01T00:00:00Z', description: 'Message creation time' }),
  ),
  currency: t.Optional(
    t.String({
      example: 'USD',
      description:
        'Telnyx account currency used to describe monetary values, including billing cost',
    }),
  ),
  delivery_status: t.Optional(
    t.String({
      example: 'success: webhook succeeded',
      description: 'Final webhook delivery status',
    }),
  ),
  delivery_status_failover_url: t.Optional(
    t.String({
      example: 'https://api.example.com/sms/telnyx/inbound',
      description: 'Failover customer-provided URL which Telnyx posts delivery status webhooks to',
    }),
  ),
  delivery_status_webhook_url: t.Optional(
    t.String({
      example: 'https://api.example.com/sms/telnyx/inbound',
      description: 'Primary customer-provided URL which Telnyx posts delivery status webhooks to',
    }),
  ),
  direction: t.Optional(
    t.UnionEnum(['inbound', 'outbound'], {
      example: 'outbound',
      description:
        "Logical direction of the message from the Telnyx customer's perspective. It's inbound when the Telnyx customer receives the message, or outbound otherwise",
      default: undefined,
    }),
  ),
  errors: t.Optional(
    t.Array(t.String({ example: '40001' }), {
      description: 'Telnyx API error codes returned by the Telnyx gateway',
    }),
  ),
  fteu: t.Optional(
    t.Boolean({
      example: false,
      description: 'Indicates whether this is a Free-To-End-User (FTEU) short code message',
    }),
  ),
  mcc: t.Optional(
    t.String({
      example: '204',
      description:
        'Mobile country code. Only available for certain products, such as Global Outbound-Only from Alphanumeric Sender ID',
    }),
  ),
  message_type: t.Optional(
    t.UnionEnum(['SMS', 'MMS', 'RCS'], {
      example: 'SMS',
      description:
        'Describes the Messaging service used to send the message. Available services are: Short Message Service (SMS), Multimedia Messaging Service (MMS), and Rich Communication Services (RCS)',
      default: undefined,
    }),
  ),
  mnc: t.Optional(
    t.String({
      example: '01',
      description:
        'Mobile network code. Only available for certain products, such as Global Outbound-Only from Alphanumeric Sender ID',
    }),
  ),
  on_net: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether both sender and recipient numbers are Telnyx-managed',
    }),
  ),
  parts: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description:
        'Number of message parts. The message is broken down in multiple parts when its length surpasses the limit of 160 characters',
    }),
  ),
  profile_id: t.Optional(
    t.String({
      example: '30ef55db-c4a2-4c4a-9804-a68077973d07',
      description: 'Unique identifier of the Messaging Profile used to send or receive the message',
    }),
  ),
  profile_name: t.Optional(
    t.String({
      example: 'My Messaging Profile',
      description: 'Name of the Messaging Profile used to send or receive the message',
    }),
  ),
  rate: t.Optional(
    t.String({
      example: '0.003',
      description: 'Currency amount per billing unit used to calculate the Telnyx billing cost',
    }),
  ),
  record_type: t.String({
    example: 'message_detail_record',
    description: 'Identifies the record schema',
    default: 'message_detail_record',
  }),
  sent_at: t.Optional(
    t.Date({ example: '2020-07-01T00:00:00Z', description: 'Time when the message was sent' }),
  ),
  source_country_code: t.Optional(
    t.String({
      example: 'US',
      description:
        'Two-letter representation of the country of the cli property using the ISO 3166-1 alpha-2 format',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(
      [
        'gw_timeout',
        'delivered',
        'dlr_unconfirmed',
        'dlr_timeout',
        'received',
        'gw_reject',
        'failed',
      ],
      {
        example: 'delivered',
        description: 'Final status of the message after the delivery attempt',
        default: undefined,
      },
    ),
  ),
  tags: t.Optional(
    t.String({
      example: 'tag1,tag2,tag3',
      description: 'Comma-separated tags assigned to the Telnyx number associated with the message',
    }),
  ),
  updated_at: t.Optional(
    t.Date({ example: '2020-07-01T00:00:00Z', description: 'Message updated time' }),
  ),
  user_id: t.Optional(
    t.String({
      example: '3ca7bd3d-7d82-4e07-9df4-009123068320',
      description: 'Identifier of the Telnyx account who owns the message',
    }),
  ),
  uuid: t.Optional(
    t.String({
      example: '3ca7bd3d-7d82-4e07-9df4-009123068320',
      description: 'Unique identifier of the message',
    }),
  ),
})

export const DetailRecordSchema = t.Union(
  [
    MessageDetailRecordSchema,
    ConferenceDetailRecordSchema,
    ConferenceParticipantDetailRecordSchema,
  ],
  {
    description:
      'An object following one of the schemas published in https://developers.telnyx.com/docs/api/v2/detail-records',
  },
)

export const PaginationMetaSchema = t.Object({
  page_number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
  page_size: t.Optional(t.Integer({ maximum: 9007199254740991, example: 25 })),
  total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3 })),
  total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 55 })),
})

export const DetailRecordsSearchResponseSchema = t.Object({
  data: t.Optional(t.Array(DetailRecordSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const DirectionSchema = t.UnionEnum(['INBOUND', 'OUTBOUND'], { default: undefined })

export const DocReqsRequirementTypeSchema = t.Object({
  acceptance_criteria: t.Optional(
    t.Object(
      {
        locality_limit: t.Optional(
          t.String({
            example: 'Issued by the same country that the phone number belongs to',
            description: 'Specifies geography-based acceptance criteria',
            readOnly: false,
          }),
        ),
        time_limit: t.Optional(
          t.String({
            example: 'Current and not expired',
            description: 'Specifies time-based acceptance criteria',
            readOnly: false,
          }),
        ),
      },
      { description: 'Specifies objective criteria for acceptance' },
    ),
  ),
  created_at: t.ReadonlyOptional(
    t.String({
      example: '2021-04-09T22:25:27.521Z',
      description: 'ISO 8601 formatted date-time indicating when the resource was created.',
      readOnly: true,
    }),
  ),
  description: t.Optional(
    t.String({
      example:
        'Proves the customer has a physical address in the same locality as the phone number',
      description: 'Describes the requirement type',
      readOnly: false,
    }),
  ),
  example: t.Optional(
    t.String({
      example: 'Utility bill, internet bill, phone bill, or lease',
      description: 'Provides one or more examples of acceptable documents',
      readOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
      description: 'Identifies the associated document',
      readOnly: true,
    }),
  ),
  name: t.ReadonlyOptional(
    t.String({
      example: 'Proof of Address',
      description: 'A short descriptive name for this requirement_type',
      readOnly: true,
    }),
  ),
  record_type: t.ReadonlyOptional(
    t.String({
      example: 'requirement_type',
      description: 'Identifies the type of the resource',
      readOnly: true,
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['document', 'address', 'textual'], {
      example: 'document',
      description: 'Defines the type of this requirement type',
      readOnly: false,
      default: undefined,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.String({
      example: '2021-04-12T20:20:20.020Z',
      description: 'ISO 8601 formatted date-time indicating when the resource was last updated.',
      readOnly: true,
    }),
  ),
})

export const DocReqsRequirementSchema = t.Object({
  action: t.Optional(
    t.UnionEnum(['both', 'ordering', 'porting'], {
      example: 'ordering',
      description: 'Indicates whether this requirement applies to ordering, porting, or both',
      readOnly: false,
      default: undefined,
    }),
  ),
  country_code: t.Optional(
    t.String({
      example: 'FR',
      description:
        'The 2-character (ISO 3166-1 alpha-2) country code where this requirement applies',
      readOnly: false,
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.String({
      example: '2021-04-09T22:25:27.521Z',
      description: 'ISO 8601 formatted date-time indicating when the resource was created.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
      description: 'Identifies the associated document',
      readOnly: true,
    }),
  ),
  locality: t.Optional(
    t.String({
      example: 'Nice',
      description: 'The locality where this requirement applies',
      readOnly: false,
    }),
  ),
  phone_number_type: t.Optional(
    t.UnionEnum(['local', 'national', 'toll_free'], {
      example: 'local',
      description:
        'Indicates the phone_number_type this requirement applies to. Leave blank if this requirement applies to all number_types.',
      readOnly: false,
      default: undefined,
    }),
  ),
  record_type: t.ReadonlyOptional(
    t.String({
      example: 'requirement',
      description: 'Identifies the type of the resource.',
      readOnly: true,
    }),
  ),
  requirements_types: t.ReadonlyOptional(
    t.Array(DocReqsRequirementTypeSchema, {
      description: 'Lists the requirement types necessary to fulfill this requirement',
      readOnly: true,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.String({
      example: '2021-04-12T20:20:20.020Z',
      description: 'ISO 8601 formatted date-time indicating when the resource was last updated.',
      readOnly: true,
    }),
  ),
})

export const DocReqsRequirementListSchema = t.Array(DocReqsRequirementSchema)

export const DocReqsRequirementTypeListSchema = t.Array(DocReqsRequirementTypeSchema)

export const DocServiceRecordSchema = t.Object({
  created_at: t.ReadonlyOptional(
    t.String({
      example: '2018-02-02T22:25:27.521Z',
      description: 'ISO 8601 formatted date-time indicating when the resource was created.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
      description: 'Identifies the resource.',
      readOnly: true,
    }),
  ),
  record_type: t.ReadonlyOptional(
    t.String({
      example: 'sample_record_type',
      description: 'Identifies the type of the resource.',
      readOnly: true,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.String({
      example: '2018-02-02T22:25:27.521Z',
      description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
      readOnly: true,
    }),
  ),
})

export const DocServiceDocumentSchema = t.Intersect([
  DocServiceRecordSchema,
  t.Object({
    content_type: t.ReadonlyOptional(
      t.String({
        example: 'application/pdf',
        description: "The document's content_type.",
        readOnly: true,
      }),
    ),
    filename: t.Optional(
      t.String({ example: 'test-document.pdf', description: 'The filename of the document.' }),
    ),
    record_type: t.ReadonlyOptional(
      t.String({
        example: 'document',
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    sha256: t.ReadonlyOptional(
      t.String({
        example: '08a96c641c3a74e44eb59afb61a24f2cb9f4d7188748e76ba4bb5edfa3cb7d1c',
        description: "The document's SHA256 hash provided for optional verification purposes.",
        readOnly: true,
      }),
    ),
    size: t.ReadonlyOptional(
      t.Object(
        {
          amount: t.ReadonlyOptional(
            t.Integer({
              maximum: 9007199254740991,
              example: 123456,
              description: 'The number of bytes',
              readOnly: true,
            }),
          ),
          unit: t.ReadonlyOptional(
            t.String({ example: 'bytes', description: 'Identifies the unit', readOnly: true }),
          ),
        },
        { description: "Indicates the document's filesize", readOnly: true },
      ),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['pending', 'verified', 'denied'], {
        example: 'pending',
        description: 'Indicates the current document reviewing status',
        readOnly: true,
        default: undefined,
      }),
    ),
  }),
])

export const DocServiceDocumentLinkSchema = t.Intersect([
  DocServiceRecordSchema,
  t.Object({
    document_id: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description: 'Identifies the associated document.',
        readOnly: true,
      }),
    ),
    linked_record_type: t.ReadonlyOptional(
      t.String({
        example: 'porting_order',
        description: "The linked resource's record type.",
        readOnly: true,
      }),
    ),
    linked_resource_id: t.ReadonlyOptional(
      t.String({
        example: '132091b4-442b-4a2a-b87f-61e707e46d54',
        description: 'Identifies the linked resource.',
        readOnly: true,
      }),
    ),
    record_type: t.ReadonlyOptional(
      t.String({
        example: 'document_link',
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
  }),
])

export const DownlinkDataSchema = t.Object({
  amount: t.Optional(t.Number({ example: 1, description: 'Downlink data' })),
  unit: t.Optional(
    t.UnionEnum(['B', 'KB', 'MB'], { description: 'Transmission unit', default: 'MB' }),
  ),
})

export const EmergencySettingsSchema = t.Object(
  {
    emergency_address_id: t.Optional(
      t.String({ description: 'Identifies the address to be used with emergency services.' }),
    ),
    emergency_enabled: t.Optional(
      t.Boolean({
        description:
          'Allows you to enable or disable emergency services on the phone number. In order to enable emergency services, you must also set an emergency_address_id.',
        default: false,
      }),
    ),
    emergency_status: t.Optional(
      t.UnionEnum(['disabled', 'active', 'provisioning', 'deprovisioning'], {
        description: 'Represents the state of the number regarding emergency activation.',
        default: 'disabled',
      }),
    ),
  },
  {
    example: { emergency_address_id: '1315261609962112019', emergency_enabled: true },
    description: 'The emergency services settings for a phone number.',
  },
)

export const EnqueueRequestSchema = t.Object(
  {
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
    max_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description:
          "The maximum number of calls allowed in the queue at a given time. Can't be modified for an existing queue.",
        default: 100,
      }),
    ),
    max_wait_time_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 600,
        description: 'The number of seconds after which the call will be removed from the queue.',
      }),
    ),
    queue_name: t.Optional(
      t.String({
        example: 'tier_1_support',
        description:
          "The name of the queue the call should be put in. If a queue with a given name doesn't exist yet it will be created.",
      }),
    ),
  },
  {
    example: {
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      max_size: 20,
      max_wait_time_secs: 600,
      queue: 'support',
    },
    title: 'Enqueue Request',
  },
)

export const ErrorSchema = t.Object({
  code: t.String(),
  detail: t.Optional(t.String()),
  meta: t.Optional(t.Object({})),
  source: t.Optional(
    t.Object({
      parameter: t.Optional(
        t.String({ description: 'Indicates which query parameter caused the error.' }),
      ),
      pointer: t.Optional(
        t.String({
          format: 'json-pointer',
          description: 'JSON pointer (RFC6901) to the offending entity.',
        }),
      ),
    }),
  ),
  title: t.String(),
})

export const ErrorSourceSchema = t.Object({
  parameter: t.Optional(
    t.String({ description: 'Indicates which query parameter caused the error.' }),
  ),
  pointer: t.Optional(t.String({ description: 'JSON pointer (RFC6901) to the offending entity.' })),
})

export const ErrorsSchema = t.Object({ errors: t.Optional(t.Array(ErrorSchema)) })

export const MessageCostSchema = t.Object({
  amount: t.Optional(
    t.Number({ example: 0.1, description: 'Final cost. Cost is calculated as rate * parts' }),
  ),
  currency: t.Optional(CurrencySchema),
})

export const PassThroughFeeSchema = t.Object({
  amount: t.Optional(
    t.Number({ example: 0.1, description: 'Normalized carrier pass through fee' }),
  ),
  currency: t.Optional(CurrencySchema),
})

export const ProductSchema = t.UnionEnum(
  ['LONG_CODE', 'SHORT_CODE', 'SHORT_CODE_FTEU', 'TOLL_FREE', 'ALPHANUMERIC_ID', 'RCS'],
  { example: 'LONG_CODE', description: 'Used product', default: undefined },
)

export const MessageRateSchema = t.Object({
  amount: t.Optional(t.Number({ example: 0.1, description: 'Rate applied to the message' })),
  currency: t.Optional(CurrencySchema),
})

export const MessageStatusSchema = t.UnionEnum(
  ['GW_TIMEOUT', 'DELIVERED', 'DLR_UNCONFIRMED', 'DLR_TIMEOUT', 'RECEIVED', 'GW_REJECT', 'FAILED'],
  { example: 'DELIVERED', description: 'Message status', default: undefined },
)

export const ExternalMessageDetailRecordDtoSchema = t.Object({
  cld: t.Optional(
    t.String({
      example: '+1555123456',
      description: 'The destination number for a call, or the callee',
    }),
  ),
  cli: t.Optional(
    t.String({
      example: '+1555123456',
      description: 'The number associated with the person initiating the call, or the caller',
    }),
  ),
  cost: t.Optional(MessageCostSchema),
  country_iso: t.Optional(t.String({ example: 'US', description: 'Cld number ISO country code.' })),
  created_at: t.Optional(
    t.Date({ example: '2020-07-01T00:00:00-06:00', description: 'Message sent time' }),
  ),
  direction: t.Optional(DirectionSchema),
  errors: t.Optional(
    t.Array(
      t.String({
        example: '40001',
        description: 'Error returned by the gateway in case sending of message failed.',
      }),
      {
        example: 'US',
        description: 'Error returned by the gateway in case sending of message failed.',
      },
    ),
  ),
  id: t.Optional(
    t.String({ example: '3ca7bd3d-7d82-4e07-9df4-009123068320', description: 'Message id' }),
  ),
  mcc: t.Optional(t.String({ example: '204', description: 'Mobile country code.' })),
  message_type: t.Optional(MessageTypeSchema),
  mnc: t.Optional(t.String({ example: '01', description: 'Mobile network code.' })),
  normalized_carrier: t.Optional(t.String({ example: 'T-Mobile', description: 'Cld carrier.' })),
  outbound_profile_id: t.Optional(
    t.String({
      example: '30ef55db-c4a2-4c4a-9804-a68077973d07',
      description:
        'Configured profile id. New profiles can be created and configured on Telnyx portal',
    }),
  ),
  outbound_profile_name: t.Optional(
    t.String({
      example: 'configured-profile-name',
      description:
        'Configured profile name. New profiles can be created and configured on Telnyx portal',
    }),
  ),
  parts: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description:
        'Number of parts this message has. Max number of character is 160. If message contains more characters then that it will be broken down in multiple parts',
    }),
  ),
  pass_through_fee: t.Optional(PassThroughFeeSchema),
  product: t.Optional(ProductSchema),
  rate: t.Optional(MessageRateSchema),
  record_type: t.Optional(
    t.String({ example: 'message_detail_record', default: 'message_detail_record' }),
  ),
  status: t.Optional(MessageStatusSchema),
  tags: t.Optional(t.String({ example: 'tag1', description: 'User tag.' })),
})

export const WirelessCostSchema = t.Object({
  amount: t.Optional(
    t.String({ example: 0.1, description: 'Final cost. Cost is calculated as rate * unit' }),
  ),
  currency: t.Optional(
    t.UnionEnum(['AUD', 'CAD', 'EUR', 'GBP', 'USD'], {
      example: 'USD',
      description: 'Currency of the rate and cost',
      default: undefined,
    }),
  ),
})

export const WirelessRateSchema = t.Object({
  amount: t.Optional(t.String({ example: 0.1, description: 'Rate from which cost is calculated' })),
  currency: t.Optional(
    t.UnionEnum(['AUD', 'CAD', 'EUR', 'GBP', 'USD'], {
      example: 'USD',
      description: 'Currency of the rate and cost',
      default: undefined,
    }),
  ),
})

export const UplinkDataSchema = t.Object({
  amount: t.Optional(t.Number({ example: 1, description: 'Uplink data' })),
  unit: t.Optional(
    t.UnionEnum(['B', 'KB', 'MB'], { description: 'Transmission unit', default: 'MB' }),
  ),
})

export const ExternalWdrDetailRecordDtoSchema = t.Object({
  cost: t.Optional(WirelessCostSchema),
  created_at: t.Optional(
    t.Date({ example: '2020-07-01T00:00:00-06:00', description: 'Record created time' }),
  ),
  downlink_data: t.Optional(DownlinkDataSchema),
  duration_seconds: t.Optional(
    t.Number({ example: 1, description: 'Session duration in seconds.' }),
  ),
  id: t.Optional(
    t.String({ example: '3ca7bd3d-7d82-4e07-9df4-009123068320', description: 'WDR id' }),
  ),
  imsi: t.Optional(
    t.String({ example: '123', description: 'International mobile subscriber identity' }),
  ),
  mcc: t.Optional(t.String({ example: '204', description: 'Mobile country code.' })),
  mnc: t.Optional(t.String({ example: '01', description: 'Mobile network code.' })),
  phone_number: t.Optional(t.String({ example: '+12345678910', description: 'Phone number' })),
  rate: t.Optional(WirelessRateSchema),
  record_type: t.Optional(t.String({ example: 'wdr' })),
  sim_card_id: t.Optional(
    t.String({
      example: '877f80a6-e5b2-4687-9a04-88076265720f',
      description: 'Sim card unique identifier',
    }),
  ),
  sim_group_id: t.Optional(
    t.String({
      example: 'f05a189f-7c46-4531-ac56-1460dc465a42',
      description: 'Sim group unique identifier',
    }),
  ),
  sim_group_name: t.Optional(
    t.String({ example: 'sim name', description: 'Defined sim group name' }),
  ),
  uplink_data: t.Optional(UplinkDataSchema),
})

export const ExternalWdrGetDetailResponseSchema = t.Object({
  data: t.Optional(t.Array(ExternalWdrDetailRecordDtoSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const FaxSchema = t.Object(
  {
    connection_id: t.Optional(
      t.String({ example: '234423', description: 'The connection ID to send the fax with.' }),
    ),
    created_at: t.Optional(
      t.String({ description: 'ISO 8601 timestamp when resource was created' }),
    ),
    direction: t.Optional(
      t.UnionEnum(['inbound', 'outbound'], {
        example: 'outbound',
        description: 'The direction of the fax.',
        default: undefined,
      }),
    ),
    from: t.Optional(
      t.String({
        example: '+13125790015',
        description: 'The phone number, in E.164 format, the fax will be sent from.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the fax.',
      }),
    ),
    media_name: t.Optional(
      t.String({
        example: 'my_media_uploaded_to_media_storage_api',
        description: "The media_name of a file used for the fax's media.",
      }),
    ),
    media_url: t.Optional(
      t.String({
        example: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        description:
          "The URL to the PDF used for the fax's media. If media_name was supplied, this is omitted.",
      }),
    ),
    quality: t.Optional(
      t.String({
        example: 'high',
        description: 'The quality of the fax. Can be normal, high, very_high',
        default: 'high',
      }),
    ),
    record_type: t.Optional(
      t.Literal('fax', { example: 'fax', description: 'Identifies the type of the resource.' }),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
          'queued',
          'media.processed',
          'sending',
          'delivered',
          'failed',
          'initiated',
          'receiving',
          'media.processing',
          'received',
        ],
        { example: 'queued', description: 'Status of the fax', default: undefined },
      ),
    ),
    store_media: t.Optional(
      t.Boolean({ description: 'Should fax media be stored on temporary URL.' }),
    ),
    stored_media_url: t.Optional(
      t.String({
        description:
          'If store_media was set to true, this is a link to temporary location. Link expires after 7 days.',
      }),
    ),
    to: t.Optional(
      t.String({
        example: '+13127367276',
        description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI',
      }),
    ),
    updated_at: t.Optional(
      t.String({ description: 'ISO 8601 timestamp when resource was updated' }),
    ),
    webhook_failover_url: t.Optional(
      t.String({
        description:
          "Optional failover URL that will receive fax webhooks if webhook_url doesn't return a 2XX response",
      }),
    ),
    webhook_url: t.Optional(t.String({ description: 'URL that will receive fax webhooks' })),
  },
  {
    example: {
      connection_id: 'c-1',
      created_at: '2020-05-05T09:59:12',
      direction: 'outbound',
      from: '+123',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      media_url: 'http://www.example.com/fax.pdf',
      quality: 'high',
      record_type: 'fax',
      status: 'queued',
      store_media: true,
      stored_media_url:
        'https://s3.amazonaws.com/faxes-dev/user-1/cf4a6b52-bf8e-4945-9f49-611d0d2b083b.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=xxxxxxxxxx%2F20200505%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20200505T095917Z&X-Amz-Expires=7200&X-Amz-SignedHeaders=host&X-Amz-Signature=fac2af40464fcc77673ad762db86e34f9c1b91a82699b5578c5327f53874df51',
      to: '+456',
      updated_at: '2020-05-05T09:59:12',
      webhook_failover_url: '',
      webhook_url: 'http://www.example.com/webhooks',
    },
  },
)

export const IntIdSchema = t.String({
  example: '1293384261075731499',
  title: 'Int ID',
  description: 'Uniquely identifies the resource.',
})

export const FaxApplicationSchema = t.Object(
  {
    active: t.Optional(ConnectionActiveSchema),
    anchorsite_override: t.Optional(AnchorsiteOverrideSchema),
    application_name: t.Optional(ApplicationNameSchema),
    created_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
      }),
    ),
    id: t.Optional(IntIdSchema),
    inbound: t.Optional(
      t.Object({
        channel_limit: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
            default: null,
          }),
        ),
        sip_subdomain: t.Optional(
          t.String({
            example: 'example',
            description:
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            default: null,
          }),
        ),
        sip_subdomain_receive_settings: t.Optional(
          t.UnionEnum(['only_my_connections', 'from_anyone'], {
            example: 'only_my_connections',
            description:
              'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
            default: 'from_anyone',
          }),
        ),
      }),
    ),
    outbound: t.Optional(
      t.Object({
        channel_limit: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
            default: null,
          }),
        ),
        outbound_voice_profile_id: t.Optional(OutboundVoiceProfileIdSchema),
      }),
    ),
    record_type: t.Optional(
      t.String({ example: 'fax_application', description: 'Identifies the type of the resource.' }),
    ),
    updated_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
      }),
    ),
    webhook_event_failover_url: t.Optional(WebhookEventFailoverUrlSchema),
    webhook_event_url: t.Optional(WebhookEventUrlSchema),
    webhook_timeout_secs: t.Optional(WebhookTimeoutSecsSchema),
  },
  {
    example: {
      active: false,
      anchorsite_override: 'Amsterdam, Netherlands',
      application_name: 'fax-router',
      created_at: '2018-02-02T22:25:27.521Z',
      id: '1293384261075731499',
      inbound: {
        channel_limit: 10,
        sip_subdomain: 'example',
        sip_subdomain_receive_settings: 'only_my_connections',
      },
      outbound: { channel_limit: 10, outbound_voice_profile_id: '1293384261075731499' },
      record_type: 'fax_application',
      updated_at: '2018-02-02T22:25:27.521Z',
      webhook_event_failover_url: 'https://failover.example.com',
      webhook_event_url: 'https://example.com',
      webhook_timeout_secs: 25,
    },
    title: 'Fax Application',
  },
)

export const FaxDeliveredSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('fax.delivered', {
        example: 'fax.delivered',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_duration_secs: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 25,
            description: 'The duration of the call in seconds.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '234423',
            description: 'The ID of the connection that was used to send the fax.',
          }),
        ),
        direction: t.Optional(
          t.UnionEnum(['inbound', 'outbound'], {
            example: 'outbound',
            description: 'The direction of the fax.',
            default: undefined,
          }),
        ),
        fax_id: t.Optional(
          t.String({
            format: 'uuid',
            example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
            description: 'Identifies the fax.',
          }),
        ),
        from: t.Optional(
          t.String({
            example: '+13125790015',
            description: 'The phone number, in E.164 format, the fax will be sent from.',
          }),
        ),
        media_name: t.Optional(
          t.String({
            example: 'my_media_uploaded_to_media_storage_api',
            description:
              "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
          }),
        ),
        original_media_url: t.Optional(
          t.String({
            example: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
            description:
              "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
          }),
        ),
        page_count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 2,
            description: 'Number of transferred pages',
          }),
        ),
        status: t.Optional(
          t.Literal('delivered', { example: 'delivered', description: 'The status of the fax.' }),
        ),
        to: t.Optional(
          t.String({
            example: '+13127367276',
            description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI',
          }),
        ),
        user_id: t.Optional(
          t.String({
            format: 'uuid',
            example: 'yfff7c54-4df3-4bca-a65a-3da1ecc777f0',
            description: 'Identifier of the user to whom the fax belongs',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      data: {
        event_type: 'fax.delivered',
        id: '95479a2e-b947-470a-a88f-2da6dd07ae0f',
        occurred_at: '2020-05-05T13:08:22.039204Z',
        payload: {
          call_duration_secs: 25,
          connection_id: '234423',
          direction: 'outbound',
          fax_id: 'f8338808-3dc6-4f2b-942a-5d1f39255784',
          from: '+17733372107',
          original_media_url: 'http://www.example.com/fax.pdf',
          page_count: 2,
          status: 'delivered',
          to: '+15107882622',
          user_id: '19a75cea-02c6-4b9a-84fa-c9bc8341feb8',
        },
        record_type: 'event',
      },
    },
  },
)

export const FaxFailedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('fax.failed', {
        example: 'fax.failed',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        connection_id: t.Optional(
          t.String({
            example: '234423',
            description: 'The ID of the connection that was used to send the fax.',
          }),
        ),
        direction: t.Optional(
          t.UnionEnum(['inbound', 'outbound'], {
            example: 'outbound',
            description: 'The direction of the fax.',
            default: undefined,
          }),
        ),
        failure_reason: t.Optional(
          t.Literal('rejected', { description: 'Cause of the sending failure' }),
        ),
        fax_id: t.Optional(
          t.String({
            format: 'uuid',
            example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
            description: 'Identifies the fax.',
          }),
        ),
        from: t.Optional(
          t.String({
            example: '+13125790015',
            description: 'The phone number, in E.164 format, the fax will be sent from.',
          }),
        ),
        media_name: t.Optional(
          t.String({
            example: 'my_media_uploaded_to_media_storage_api',
            description:
              "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
          }),
        ),
        original_media_url: t.Optional(
          t.String({
            example: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
            description:
              "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
          }),
        ),
        status: t.Optional(
          t.Literal('failed', { example: 'failed', description: 'The status of the fax.' }),
        ),
        to: t.Optional(
          t.String({
            example: '+13127367276',
            description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI',
          }),
        ),
        user_id: t.Optional(
          t.String({
            format: 'uuid',
            example: 'yfff7c54-4df3-4bca-a65a-3da1ecc777f0',
            description: 'Identifier of the user to whom the fax belongs',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      data: {
        event_type: 'fax.failed',
        id: '95479a2e-b947-470a-a88f-2da6dd07ae0f',
        occurred_at: '2020-05-05T13:08:22.039204Z',
        payload: {
          connection_id: '234423',
          direction: 'outbound',
          failure_reason: 'rejected',
          fax_id: 'f8338808-3dc6-4f2b-942a-5d1f39255784',
          from: '+17733372107',
          original_media_url: 'http://www.example.com/fax.pdf',
          status: 'failed',
          to: '+15107882622',
          user_id: '19a75cea-02c6-4b9a-84fa-c9bc8341feb8',
        },
        record_type: 'event',
      },
    },
  },
)

export const FaxMediaProcessedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('fax.media.processed', {
        example: 'fax.media.processed',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        connection_id: t.Optional(
          t.String({
            example: '234423',
            description: 'The ID of the connection that was used to send the fax.',
          }),
        ),
        direction: t.Optional(
          t.UnionEnum(['inbound', 'outbound'], {
            example: 'outbound',
            description: 'The direction of the fax.',
            default: undefined,
          }),
        ),
        fax_id: t.Optional(
          t.String({
            format: 'uuid',
            example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
            description: 'Identifies the fax.',
          }),
        ),
        from: t.Optional(
          t.String({
            example: '+13125790015',
            description: 'The phone number, in E.164 format, the fax will be sent from.',
          }),
        ),
        media_name: t.Optional(
          t.String({
            example: 'my_media_uploaded_to_media_storage_api',
            description:
              "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
          }),
        ),
        original_media_url: t.Optional(
          t.String({
            example: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
            description:
              "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
          }),
        ),
        status: t.Optional(
          t.Literal('media.processed', {
            example: 'media.processed',
            description: 'The status of the fax.',
          }),
        ),
        to: t.Optional(
          t.String({
            example: '+13127367276',
            description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI',
          }),
        ),
        user_id: t.Optional(
          t.String({
            format: 'uuid',
            example: 'yfff7c54-4df3-4bca-a65a-3da1ecc777f0',
            description: 'Identifier of the user to whom the fax belongs',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      data: {
        event_type: 'fax.media.processed',
        id: '95479a2e-b947-470a-a88f-2da6dd07ae0f',
        occurred_at: '2020-05-05T13:08:22.039204Z',
        payload: {
          connection_id: '234423',
          direction: 'outbound',
          fax_id: 'f8338808-3dc6-4f2b-942a-5d1f39255784',
          from: '+17733372107',
          original_media_url: 'http://www.example.com/fax.pdf',
          status: 'media.processed',
          to: '+15107882622',
          user_id: '19a75cea-02c6-4b9a-84fa-c9bc8341feb8',
        },
        record_type: 'event',
      },
    },
  },
)

export const FaxQueuedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('fax.queued', {
        example: 'fax.queued',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        connection_id: t.Optional(
          t.String({
            example: '234423',
            description: 'The ID of the connection that was used to send the fax.',
          }),
        ),
        direction: t.Optional(
          t.UnionEnum(['inbound', 'outbound'], {
            example: 'outbound',
            description: 'The direction of the fax.',
            default: undefined,
          }),
        ),
        fax_id: t.Optional(
          t.String({
            format: 'uuid',
            example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
            description: 'Identifies the fax.',
          }),
        ),
        from: t.Optional(
          t.String({
            example: '+13125790015',
            description: 'The phone number, in E.164 format, the fax will be sent from.',
          }),
        ),
        media_name: t.Optional(
          t.String({
            example: 'my_media_uploaded_to_media_storage_api',
            description:
              "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
          }),
        ),
        original_media_url: t.Optional(
          t.String({
            example: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
            description:
              "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
          }),
        ),
        status: t.Optional(
          t.Literal('queued', { example: 'queued', description: 'The status of the fax.' }),
        ),
        to: t.Optional(
          t.String({
            example: '+13127367276',
            description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI',
          }),
        ),
        user_id: t.Optional(
          t.String({
            format: 'uuid',
            example: 'yfff7c54-4df3-4bca-a65a-3da1ecc777f0',
            description: 'Identifier of the user to whom the fax belongs',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      data: {
        event_type: 'fax.queued',
        id: '95479a2e-b947-470a-a88f-2da6dd07ae0f',
        occurred_at: '2020-05-05T13:08:22.039204Z',
        payload: {
          connection_id: '234423',
          direction: 'outbound',
          fax_id: 'f8338808-3dc6-4f2b-942a-5d1f39255784',
          from: '+17733372107',
          original_media_url: 'http://www.example.com/fax.pdf',
          status: 'queued',
          to: '+15107882622',
          user_id: '19a75cea-02c6-4b9a-84fa-c9bc8341feb8',
        },
        record_type: 'event',
      },
    },
  },
)

export const FaxSendingStartedSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('fax.sending.started', {
        example: 'fax.sending.started',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        connection_id: t.Optional(
          t.String({
            example: '234423',
            description: 'The ID of the connection that was used to send the fax.',
          }),
        ),
        direction: t.Optional(
          t.UnionEnum(['inbound', 'outbound'], {
            example: 'outbound',
            description: 'The direction of the fax.',
            default: undefined,
          }),
        ),
        fax_id: t.Optional(
          t.String({
            format: 'uuid',
            example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
            description: 'Identifies the fax.',
          }),
        ),
        from: t.Optional(
          t.String({
            example: '+13125790015',
            description: 'The phone number, in E.164 format, the fax will be sent from.',
          }),
        ),
        media_name: t.Optional(
          t.String({
            example: 'my_media_uploaded_to_media_storage_api',
            description:
              "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
          }),
        ),
        original_media_url: t.Optional(
          t.String({
            example: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
            description:
              "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
          }),
        ),
        status: t.Optional(
          t.Literal('sending', { example: 'sending', description: 'The status of the fax.' }),
        ),
        to: t.Optional(
          t.String({
            example: '+13127367276',
            description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI',
          }),
        ),
        user_id: t.Optional(
          t.String({
            format: 'uuid',
            example: 'yfff7c54-4df3-4bca-a65a-3da1ecc777f0',
            description: 'Identifier of the user to whom the fax belongs',
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      data: {
        event_type: 'fax.sending.started',
        id: '95479a2e-b947-470a-a88f-2da6dd07ae0f',
        occurred_at: '2020-05-05T13:08:22.039204Z',
        payload: {
          connection_id: '234423',
          direction: 'outbound',
          fax_id: 'f8338808-3dc6-4f2b-942a-5d1f39255784',
          from: '+17733372107',
          original_media_url: 'http://www.example.com/fax.pdf',
          status: 'sending',
          to: '+15107882622',
          user_id: '19a75cea-02c6-4b9a-84fa-c9bc8341feb8',
        },
        record_type: 'event',
      },
    },
  },
)

export const FilterSchema = t.Object({
  billing_group: t.Optional(t.String({ example: 'adfaa016-f921-4b6c-97bb-e4c1dad231c5' })),
  cld: t.Optional(t.String({ example: '+13129457420' })),
  cld_filter: t.Optional(
    t.UnionEnum(['contains', 'starts_with', 'ends_with'], { default: undefined }),
  ),
  cli: t.Optional(t.String({ example: '+13129457420' })),
  cli_filter: t.Optional(
    t.UnionEnum(['contains', 'starts_with', 'ends_with'], { default: undefined }),
  ),
  filter_type: t.Optional(t.UnionEnum(['and', 'or'], { default: undefined })),
  tags_list: t.Optional(t.String({ example: 'tag1' })),
})

export const FqdnSchema = t.Object(
  {
    connection_id: t.Optional(
      t.String({ description: 'ID of the FQDN connection to which this FQDN is attached.' }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
      }),
    ),
    dns_record_type: t.Optional(
      t.String({
        example: 'a',
        description:
          "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
      }),
    ),
    fqdn: t.Optional(
      t.String({ example: 'example.com', description: 'FQDN represented by this resource.' }),
    ),
    id: t.Optional(
      t.String({ example: '1293384261075731499', description: 'Identifies the resource.' }),
    ),
    port: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5060,
        description: 'Port to use when connecting to this FQDN.',
        default: 5060,
      }),
    ),
    record_type: t.Optional(
      t.String({ example: 'fqdn', description: 'Identifies the type of the resource.' }),
    ),
    updated_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
      }),
    ),
  },
  {
    example: {
      connection_id: '1516447646313612565',
      created_at: '2018-02-02T22:25:27.521Z',
      dns_record_type: 'a',
      fqdn: 'example.com',
      id: '1293384261075731499',
      port: 5060,
      record_type: 'fqdn',
      updated_at: '2018-02-02T22:25:27.521Z',
    },
    title: 'Fqdn',
  },
)

export const FqdnConnectionSchema = t.Object(
  {
    active: t.Optional(t.Boolean({ description: 'Defaults to true' })),
    anchorsite_override: t.Optional(AnchorsiteOverrideSchema),
    connection_name: t.String(),
    created_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
      }),
    ),
    default_on_hold_comfort_noise_enabled: t.Optional(
      t.Boolean({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        default: true,
      }),
    ),
    dtmf_type: t.Optional(DtmfTypeSchema),
    encode_contact_header_enabled: t.Optional(
      t.Boolean({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        default: false,
      }),
    ),
    encrypted_media: t.Optional(EncryptedMediaSchema),
    id: t.Optional(
      t.String({ example: '1293384261075731499', description: 'Identifies the resource.' }),
    ),
    inbound: t.Optional(InboundFqdnSchema),
    onnet_t38_passthrough_enabled: t.Optional(
      t.Boolean({
        description:
          "Enable on-net T38 if you prefer that the sender and receiver negotiate T38 directly when both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call according to each leg's settings.",
        default: false,
      }),
    ),
    record_type: t.Optional(
      t.String({ example: 'fqdn_connection', description: 'Identifies the type of the resource.' }),
    ),
    rtcp_settings: t.Optional(ConnectionRtcpSettingsSchema),
    transport_protocol: t.Optional(FqdnConnectionTransportProtocolSchema),
    updated_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
      }),
    ),
    webhook_api_version: t.Optional(
      t.UnionEnum(['1', '2'], {
        example: '1',
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        default: '1',
      }),
    ),
    webhook_event_failover_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          example: 'https://failover.example.com',
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          default: '',
        }),
        t.Null(),
      ]),
    ),
    webhook_event_url: t.Optional(
      t.String({
        format: 'url',
        example: 'https://example.com',
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
      }),
    ),
    webhook_timeout_secs: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 30,
          example: 25,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      active: true,
      anchorsite_override: 'Latency',
      connection_name: 'string',
      created_at: '2018-02-02T22:25:27.521Z',
      default_on_hold_comfort_noise_enabled: true,
      dtmf_type: 'RFC 2833',
      encode_contact_header_enabled: true,
      encrypted_media: 'SRTP',
      id: '1293384261075731499',
      inbound: {
        ani_number_format: '+E.164',
        channel_limit: 10,
        codecs: ['G722'],
        default_routing_method: 'sequential',
        dnis_number_format: '+e164',
        generate_ringback_tone: true,
        isup_headers_enabled: true,
        prack_enabled: true,
        privacy_zone_enabled: true,
        sip_compact_headers_enabled: true,
        sip_region: 'US',
        sip_subdomain: 'string',
        sip_subdomain_receive_settings: 'only_my_connections',
        timeout_1xx_secs: 10,
        timeout_2xx_secs: 10,
      },
      onnet_t38_passthrough_enabled: true,
      record_type: 'fqdn_connection',
      rtcp_settings: { capture_enabled: true, port: 'rtcp-mux', report_frequency_secs: 10 },
      transport_protocol: 'UDP',
      updated_at: '2018-02-02T22:25:27.521Z',
      webhook_api_version: '1',
      webhook_event_failover_url: 'https://failover.example.com',
      webhook_event_url: 'https://example.com',
      webhook_timeout_secs: 25,
    },
    title: 'FQDN Connection',
  },
)

export const GatherUsingAudioRequestSchema = t.Object(
  {
    audio_url: t.Optional(
      t.String({
        example: 'http://example.com/message.wav',
        description:
          'The URL of a file to be played back at the beginning of each prompt. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
      }),
    ),
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
    inter_digit_timeout_millis: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 10000,
        description: 'The number of milliseconds to wait for input between digits.',
        default: 5000,
      }),
    ),
    invalid_audio_url: t.Optional(
      t.String({
        example: 'http://example.com/invalid.wav',
        description:
          "The URL of a file to play when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The URL can point to either a WAV or MP3 file. invalid_media_name and invalid_audio_url cannot be used together in one request.",
      }),
    ),
    invalid_media_name: t.Optional(
      t.String({
        example: 'my_media_uploaded_to_media_storage_api',
        description:
          "The media_name of a file to be played back when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.",
      }),
    ),
    maximum_digits: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 10,
        description:
          'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
        default: 128,
      }),
    ),
    maximum_tries: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 3,
        description:
          'The maximum number of times the file should be played if there is no input from the user on the call.',
        default: 3,
      }),
    ),
    media_name: t.Optional(
      t.String({
        example: 'my_media_uploaded_to_media_storage_api',
        description:
          'The media_name of a file to be played back at the beginning of each prompt. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
      }),
    ),
    minimum_digits: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description:
          'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
        default: 1,
      }),
    ),
    terminating_digit: t.Optional(
      t.String({
        example: '#',
        description:
          'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
        default: '#',
      }),
    ),
    timeout_millis: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 60000,
        description:
          'The number of milliseconds to wait for a DTMF response after file playback ends before a replaying the sound file.',
        default: 60000,
      }),
    ),
    valid_digits: t.Optional(
      t.String({
        example: '123',
        description: 'A list of all digits accepted as valid.',
        default: '0123456789#*',
      }),
    ),
  },
  {
    example: {
      audio_url: 'http://example.com/message.wav',
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      inter_digit_timeout_millis: 10000,
      invalid_audio_url: 'http://example.com/message.wav',
      maximum_digits: 10,
      minimum_digits: 1,
      terminating_digit: '#',
      timeout_millis: 10000,
      valid_digits: '123',
    },
    title: 'Gather Using Audio Request',
  },
)

export const GatherUsingSpeakRequestSchema = t.Object(
  {
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
    inter_digit_timeout_millis: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 10000,
        description: 'The number of milliseconds to wait for input between digits.',
        default: 5000,
      }),
    ),
    invalid_payload: t.Optional(
      t.String({
        example: 'Say this on the call',
        description:
          "The text or SSML to be converted into speech when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. There is a 5,000 character limit.",
      }),
    ),
    language: t.UnionEnum(
      [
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
      ],
      { example: 'en-US', description: 'The language you want spoken.', default: undefined },
    ),
    maximum_digits: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 10,
        description:
          'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
        default: 128,
      }),
    ),
    maximum_tries: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 3,
        description:
          'The maximum number of times that a file should be played back if there is no input from the user on the call.',
        default: 3,
      }),
    ),
    minimum_digits: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description:
          'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
        default: 1,
      }),
    ),
    payload: t.String({
      example: 'Say this on the call',
      description:
        'The text or SSML to be converted into speech. There is a 5,000 character limit.',
    }),
    payload_type: t.Optional(
      t.UnionEnum(['text', 'ssml'], {
        example: 'ssml',
        description:
          'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
        default: 'text',
      }),
    ),
    service_level: t.Optional(
      t.UnionEnum(['basic', 'premium'], {
        example: 'premium',
        description:
          'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
        default: 'premium',
      }),
    ),
    terminating_digit: t.Optional(
      t.String({
        example: '#',
        description:
          'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
        default: '#',
      }),
    ),
    timeout_millis: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 60000,
        description:
          'The number of milliseconds to wait for a DTMF response after speak ends before a replaying the sound file.',
        default: 60000,
      }),
    ),
    valid_digits: t.Optional(
      t.String({
        example: '123',
        description: 'A list of all digits accepted as valid.',
        default: '0123456789#*',
      }),
    ),
    voice: t.UnionEnum(['male', 'female'], {
      example: 'female',
      description: 'The gender of the voice used to speak back the text.',
      default: undefined,
    }),
  },
  {
    example: {
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      inter_digit_timeout_millis: 10000,
      invalid_payload: 'say this on call',
      language: 'arb',
      maximum_digits: 10,
      minimum_digits: 1,
      payload: 'say this on call',
      payload_type: 'text',
      service_level: 'premium',
      terminating_digit: '#',
      valid_digits: '123',
      voice: 'male',
    },
    title: 'Gather Using Speak Request',
  },
)

export const HangupRequestSchema = t.Object(
  {
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
  },
  {
    example: {
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
    },
    title: 'Hangup Request',
  },
)

export const HostedNumberSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Identifies the type of resource.', readOnly: true }),
    ),
    phone_number: t.Optional(
      t.String({ description: 'The messaging hosted phone number (+E.164 format)' }),
    ),
    record_type: t.Optional(t.String({ example: 'messaging_hosted_number' })),
    status: t.Optional(
      t.UnionEnum(['deleted', 'failed', 'pending', 'successful'], { default: undefined }),
    ),
  },
  {
    example: [
      {
        id: 'bf6307bd-884d-4c1f-b6ea-c62b8c495d3c',
        phone_number: '+18665550001',
        record_type: 'messaging_hosted_number',
        status: 'successful',
      },
    ],
  },
)

export const ImmutableListStringSchema = t.Array(
  t.String({
    example: 'US',
    description: 'Error returned by the gateway in case sending of message failed.',
  }),
  {
    example: 'US',
    description: 'Error returned by the gateway in case sending of message failed.',
  },
)

export const ImmutableSetLongSchema = t.Array(
  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  { example: '[1234567890L, 9876543210L]' },
)

export const InboundIpSchema = t.Object(
  {
    ani_number_format: t.Optional(
      t.UnionEnum(['+E.164', 'E.164', '+E.164-national', 'E.164-national'], {
        description:
          "This setting allows you to set the format with which the caller's number (ANI) is sent for inbound phone calls.",
        default: 'E.164-national',
      }),
    ),
    channel_limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description:
          'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
        default: null,
      }),
    ),
    codecs: t.Optional(
      t.Array(t.String(), {
        description:
          'Defines the list of codecs that Telnyx will send for inbound calls to a specific number on your portal account, in priority order. This only works when the Connection the number is assigned to uses Media Handling mode: default. OPUS and H.264 codecs are available only when using TCP or TLS transport for SIP.',
        default: ['G722', 'G711U', 'G711A', 'G729', 'OPUS', 'H.264'],
      }),
    ),
    default_primary_ip_id: t.Optional(
      t.String({
        example: '192.168.0.0',
        description:
          'The default primary IP to use for the number. Only settable if the connection is\n              of IP authentication type. Value must be the ID of an authorized IP set on the connection.',
      }),
    ),
    default_routing_method: t.Optional(
      t.UnionEnum(['sequential', 'round-robin'], {
        description:
          'Default routing method to be used when a number is associated with the connection. Must be one of the routing method types or left blank, other values are not allowed.',
        default: undefined,
      }),
    ),
    default_secondary_ip_id: t.Optional(
      t.String({
        example: '192.168.0.0',
        description:
          'The default secondary IP to use for the number. Only settable if the connection is\n              of IP authentication type. Value must be the ID of an authorized IP set on the connection.',
      }),
    ),
    default_tertiary_ip_id: t.Optional(
      t.String({
        example: '192.168.0.0',
        description:
          'The default tertiary IP to use for the number. Only settable if the connection is\n              of IP authentication type. Value must be the ID of an authorized IP set on the connection.',
      }),
    ),
    dnis_number_format: t.Optional(
      t.UnionEnum(['+e164', 'e164', 'national', 'sip_username'], { default: 'e164' }),
    ),
    generate_ringback_tone: t.Optional(
      t.Boolean({
        description:
          'Generate ringback tone through 183 session progress message with early media.',
        default: false,
      }),
    ),
    isup_headers_enabled: t.Optional(
      t.Boolean({
        description:
          'When set, inbound phone calls will receive ISUP parameters via SIP headers. (Only when available and only when using TCP or TLS transport.)',
        default: false,
      }),
    ),
    prack_enabled: t.Optional(
      t.Boolean({ description: 'Enable PRACK messages as defined in RFC3262.', default: false }),
    ),
    privacy_zone_enabled: t.Optional(
      t.Boolean({
        description:
          'By default, Telnyx does not send caller-id information when the caller has chosen to hide this information. When this option is enabled, Telnyx will send the SIP header Privacy:id plus the caller-id information so that the receiver side can choose when to hide it.',
        default: false,
      }),
    ),
    sip_compact_headers_enabled: t.Optional(
      t.Boolean({ description: 'Defaults to true.', default: true }),
    ),
    sip_region: t.Optional(
      t.UnionEnum(['US', 'Europe', 'Australia'], {
        description:
          'Selects which `sip_region` to receive inbound calls from. If null, the default region (US) will be used.',
        default: 'US',
      }),
    ),
    sip_subdomain: t.Optional(
      t.String({
        description:
          'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
      }),
    ),
    sip_subdomain_receive_settings: t.Optional(
      t.UnionEnum(['only_my_connections', 'from_anyone'], {
        description:
          'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
        default: undefined,
      }),
    ),
    timeout_1xx_secs: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 120,
        description: 'Time(sec) before aborting if connection is not made.',
        default: 3,
      }),
    ),
    timeout_2xx_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Time(sec) before aborting if call is unanswered (min: 1, max: 600).',
        default: 90,
      }),
    ),
  },
  {
    example: {
      ani_number_format: '+E.164',
      channel_limit: 10,
      codecs: 'G722',
      default_primary_ip_id: '192.168.0.0',
      default_routing_method: 'sequential',
      default_secondary_ip_id: '192.168.0.0',
      default_tertiary_ip_id: '192.168.0.0',
      dns_number_format: '+e164',
      generate_ringback_tone: true,
      isup_headers_enabled: true,
      prack_enabled: true,
      privacy_zone_enabled: true,
      sip_compact_headers_enabled: true,
      sip_region: 'US',
      sip_subdomain: 'test',
      sip_subdomain_receive_settings: 'only_my_connections',
      timeout_1xx_secs: 10,
      timeout_2xx_secs: 20,
    },
    title: 'Inbound Ip',
  },
)

export const InboundMessagePayloadSchema = t.Object(
  {
    cc: t.Optional(
      t.Array(
        t.Object({
          carrier: t.Optional(t.String({ description: 'The carrier of the receiver.' })),
          line_type: t.Optional(
            t.UnionEnum(['Wireline', 'Wireless', 'VoWiFi', 'VoIP', 'Pre-Paid Wireless', ''], {
              description: 'The line-type of the receiver.',
              default: undefined,
            }),
          ),
          phone_number: t.Optional(
            t.String({
              description: 'Receiving address (+E.164 formatted phone number or short code).',
            }),
          ),
          status: t.Optional(
            t.UnionEnum(
              [
                'queued',
                'sending',
                'sent',
                'delivered',
                'sending_failed',
                'delivery_failed',
                'delivery_unconfirmed',
              ],
              { default: undefined },
            ),
          ),
        }),
      ),
    ),
    completed_at: t.Optional(
      t.Union([t.Date({ description: 'Not used for inbound messages.' }), t.Null()]),
    ),
    cost: t.Optional(
      t.Union([
        t.Object({
          amount: t.Optional(t.String({ description: 'The amount deducted from your account.' })),
          currency: t.Optional(t.String({ description: 'The ISO 4217 currency identifier.' })),
        }),
        t.Null(),
      ]),
    ),
    direction: t.Optional(
      t.Literal('inbound', {
        example: 'inbound',
        description:
          'The direction of the message. Inbound messages are sent to you whereas outbound messages are sent from you.',
      }),
    ),
    encoding: t.Optional(t.String({ description: 'Encoding scheme used for the message body.' })),
    errors: t.Optional(
      t.Array(ErrorSchema, {
        description:
          'These errors may point at addressees when referring to unsuccessful/unconfirmed delivery statuses.',
      }),
    ),
    from: t.Optional(
      t.Object({
        carrier: t.Optional(t.String({ description: 'The carrier of the sender.' })),
        line_type: t.Optional(
          t.UnionEnum(['Wireline', 'Wireless', 'VoWiFi', 'VoIP', 'Pre-Paid Wireless', ''], {
            description: 'The line-type of the sender.',
            default: undefined,
          }),
        ),
        phone_number: t.Optional(
          t.String({
            description:
              'Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short code).',
          }),
        ),
        status: t.Optional(t.UnionEnum(['received', 'delivered'], { default: undefined })),
      }),
    ),
    id: t.Optional(t.String({ format: 'uuid', description: 'Identifies the type of resource.' })),
    media: t.Optional(
      t.Array(
        t.Object({
          content_type: t.Optional(
            t.String({ description: 'The MIME type of the requested media.' }),
          ),
          hash_sha256: t.Optional(
            t.String({
              minLength: 32,
              maxLength: 32,
              description: 'The SHA256 hash of the requested media.',
            }),
          ),
          size: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The size of the requested media.',
            }),
          ),
          url: t.Optional(
            t.String({ format: 'url', description: 'The url of the media requested to be sent.' }),
          ),
        }),
      ),
    ),
    messaging_profile_id: t.Optional(
      t.String({ description: 'Unique identifier for a messaging profile.' }),
    ),
    parts: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10,
        description: "Number of parts into which the message's body must be split.",
      }),
    ),
    received_at: t.Optional(
      t.Date({
        description: 'ISO 8601 formatted date indicating when the message request was received.',
      }),
    ),
    record_type: t.Optional(
      t.Literal('message', {
        example: 'message',
        description: 'Identifies the type of the resource.',
      }),
    ),
    sent_at: t.Optional(
      t.Union([t.Date({ description: 'Not used for inbound messages.' }), t.Null()]),
    ),
    tags: t.Optional(t.Array(t.String(), { description: 'Tags associated with the resource.' })),
    text: t.Optional(
      t.String({
        description: 'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
      }),
    ),
    to: t.Optional(
      t.Array(
        t.Object({
          carrier: t.Optional(t.String({ description: 'The carrier of the receiver.' })),
          line_type: t.Optional(
            t.UnionEnum(['Wireline', 'Wireless', 'VoWiFi', 'VoIP', 'Pre-Paid Wireless', ''], {
              description: 'The line-type of the receiver.',
              default: undefined,
            }),
          ),
          phone_number: t.Optional(
            t.String({
              description: 'Receiving address (+E.164 formatted phone number or short code).',
            }),
          ),
          status: t.Optional(
            t.UnionEnum(
              [
                'queued',
                'sending',
                'sent',
                'delivered',
                'sending_failed',
                'delivery_failed',
                'delivery_unconfirmed',
                'webhook_delivered',
              ],
              { default: undefined },
            ),
          ),
        }),
      ),
    ),
    type: t.Optional(
      t.UnionEnum(['SMS', 'MMS'], {
        description: "The type of message. This value can be either 'sms' or 'mms'.",
        default: undefined,
      }),
    ),
    valid_until: t.Optional(
      t.Union([t.Date({ description: 'Not used for inbound messages.' }), t.Null()]),
    ),
    webhook_failover_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          description:
            'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
        }),
        t.Null(),
      ]),
    ),
    webhook_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          description: 'The URL where webhooks related to this message will be sent.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      completed_at: null,
      cost: null,
      direction: 'inbound',
      encoding: 'GSM-7',
      errors: [],
      from: {
        carrier: 'T-MOBILE USA, INC.',
        line_type: 'Wireless',
        phone_number: '+18665550001',
        status: 'delivered',
      },
      id: '7ee4241c-f127-47e5-9c34-3aac291f8058',
      media: [],
      messaging_profile_id: '0f512bda-ae1e-4597-8e11-e5f5686b97d3',
      organization_id: 'b448f9cc-a842-4784-98e9-03c1a5872950',
      parts: 1,
      received_at: '2019-01-23T18:10:02.574Z',
      record_type: 'message',
      sent_at: null,
      subject: 'From Telnyx!',
      tags: ['Greetings'],
      text: 'Hello, World!',
      to: [
        {
          carrier: 'TELNYX LLC',
          line_type: 'VoIP',
          phone_number: '+18445550001',
          status: 'delivered',
        },
      ],
      type: 'SMS',
      valid_until: null,
      webhook_failover_url: 'https://backup.example.com/hooks',
      webhook_url: 'https://www.example.com/hooks',
    },
  },
)

export const InboundMessageSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('message.received', {
        example: 'message.received',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(t.String({ format: 'uuid', description: 'Identifies the type of resource.' })),
    occurred_at: t.Optional(
      t.Date({ description: 'ISO 8601 formatted date indicating when the resource was created.' }),
    ),
    payload: t.Optional(InboundMessagePayloadSchema),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'message.received',
      id: 'bf6307bd-884d-4c1f-b6ea-c62b8c495d3c',
      occurred_at: 'date-time',
      payload: {
        completed_at: null,
        cost: null,
        direction: 'inbound',
        encoding: 'GSM-7',
        errors: [],
        from: {
          carrier: 'T-MOBILE USA, INC.',
          line_type: 'Wireless',
          phone_number: '+18665550001',
        },
        id: '7ee4241c-f127-47e5-9c34-3aac291f8058',
        media: [],
        messaging_profile_id: '0f512bda-ae1e-4597-8e11-e5f5686b97d3',
        organization_id: 'b448f9cc-a842-4784-98e9-03c1a5872950',
        parts: 1,
        received_at: '2019-01-23T18:10:02.574Z',
        record_type: 'message',
        sent_at: null,
        subject: 'From Telnyx!',
        tags: ['Greetings'],
        text: 'Hello, World!',
        to: [
          {
            carrier: 'TELNYX LLC',
            line_type: 'VoIP',
            phone_number: '+18445550001',
            status: 'delivered',
          },
        ],
        type: 'SMS',
        valid_until: null,
        webhook_failover_url: 'https://backup.example.com/hooks',
        webhook_url: 'https://www.example.com/hooks',
      },
      record_type: 'event',
    },
  },
)

export const InboundMessageEventSchema = t.Object({ data: t.Optional(InboundMessageSchema) })

export const InventoryCoverageSchema = t.Object(
  {
    count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3 })),
    coverage_type: t.Optional(
      t.UnionEnum(['number', 'block'], { example: 'number', default: undefined }),
    ),
    group: t.Optional(t.String({ example: '318' })),
    group_type: t.Optional(t.String({ example: 'npa' })),
    number_range: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    number_type: t.Optional(
      t.UnionEnum(['did', 'toll-free'], { example: 'did', default: undefined }),
    ),
    phone_number_type: t.Optional(
      t.UnionEnum(['local', 'toll_free', 'national', 'landline', 'shared_cost', 'mobile'], {
        example: 'local',
        default: undefined,
      }),
    ),
    record_type: t.Optional(t.String({ example: 'inventory_coverage_group' })),
  },
  {
    example: {
      count: 3,
      coverage_type: 'number',
      group: '318',
      group_type: 'npa',
      number_range: 1,
      number_type: 'did',
      phone_number_type: 'local',
      record_type: 'inventory_coverage_group',
    },
  },
)

export const InventoryCoverageMetadataSchema = t.Object(
  { total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 25 })) },
  { example: { total_results: 25 } },
)

export const IpSchema = t.Object(
  {
    connection_id: t.Optional(
      t.String({ description: 'ID of the IP Connection to which this IP should be attached.' }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
      }),
    ),
    id: t.Optional(
      t.String({ example: '1293384261075731499', description: 'Identifies the type of resource.' }),
    ),
    ip_address: t.Optional(
      t.String({
        example: '192.168.0.0',
        description: 'IP adddress represented by this resource.',
      }),
    ),
    port: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5060,
        description: 'Port to use when connecting to this IP.',
        default: 5060,
      }),
    ),
    record_type: t.Optional(
      t.String({ example: 'ip', description: 'Identifies the type of the resource.' }),
    ),
    updated_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
      }),
    ),
  },
  {
    example: {
      connection_id: '3456789987654',
      created_at: '2018-02-02T22:25:27.521Z',
      id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
      ip_address: '192.168.0.0',
      port: 5060,
      record_type: 'ip',
      updated_at: '2018-02-02T22:25:27.521Z',
    },
    title: 'Ip',
  },
)

export const IpConnectionSchema = t.Object(
  {
    active: t.Optional(t.Boolean({ example: true, description: 'Defaults to true' })),
    anchorsite_override: t.Optional(AnchorsiteOverrideSchema),
    connection_name: t.Optional(t.String({ example: 'string' })),
    created_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
      }),
    ),
    default_on_hold_comfort_noise_enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        default: true,
      }),
    ),
    dtmf_type: t.Optional(DtmfTypeSchema),
    encode_contact_header_enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        default: false,
      }),
    ),
    encrypted_media: t.Optional(EncryptedMediaSchema),
    id: t.Optional(
      t.String({
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description: 'Identifies the type of resource.',
      }),
    ),
    inbound: t.Optional(InboundIpSchema),
    onnet_t38_passthrough_enabled: t.Optional(
      t.Boolean({
        example: false,
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        default: false,
      }),
    ),
    outbound: t.Optional(OutboundIpSchema),
    record_type: t.Optional(
      t.String({ example: 'ip_connection', description: 'Identifies the type of the resource.' }),
    ),
    rtcp_settings: t.Optional(ConnectionRtcpSettingsSchema),
    transport_protocol: t.Optional(
      t.UnionEnum(['UDP', 'TCP', 'TLS'], {
        example: 'UDP',
        description:
          'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
        default: 'UDP',
      }),
    ),
    updated_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
      }),
    ),
    webhook_api_version: t.Optional(
      t.UnionEnum(['1', '2'], {
        example: '1',
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        default: '1',
      }),
    ),
    webhook_event_failover_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          example: 'https://failover.example.com',
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          default: '',
        }),
        t.Null(),
      ]),
    ),
    webhook_event_url: t.Optional(
      t.String({
        format: 'url',
        example: 'https://example.com',
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
      }),
    ),
    webhook_timeout_secs: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 30,
          example: 25,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      active: true,
      anchorsite_override: 'Latency',
      connection_name: 'string',
      created_at: '2018-02-02T22:25:27.521Z',
      default_on_hold_comfort_noise_enabled: true,
      dtmf_type: 'RFC 2833',
      encode_contact_header_enabled: true,
      encrypted_media: 'SRTP',
      id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
      inbound: {
        ani_number_format: '+E.164',
        channel_limit: 10,
        codecs: ['G722'],
        default_primary_ip_id: '192.0.2.1',
        default_routing_method: 'sequential',
        default_secondary_ip_id: '198.51.100.1',
        default_tertiary_ip_id: '203.0.113.1',
        dnis_number_format: '+e164',
        generate_ringback_tone: true,
        isup_headers_enabled: true,
        prack_enabled: true,
        privacy_zone_enabled: true,
        sip_compact_headers_enabled: true,
        sip_region: 'US',
        sip_subdomain: 'string',
        sip_subdomain_receive_settings: 'only_my_connections',
        timeout_1xx_secs: 10,
        timeout_2xx_secs: 10,
      },
      onnet_t38_passthrough_enabled: true,
      outbound: {
        ani_override: 'string',
        ani_override_type: 'always',
        call_parking_enabled: true,
        channel_limit: 10,
        generate_ringback_tone: true,
        instant_ringback_enabled: true,
        ip_authentication_method: 'token',
        ip_authentication_token: 'string',
        localization: 'string',
        outbound_voice_profile_id: '1293384261075731499',
        t38_reinvite_source: 'telnyx',
        tech_prefix: 'string',
      },
      record_type: 'ip_connection',
      rtcp_settings: { capture_enabled: true, port: 'rtcp-mux', report_frequency_secs: 10 },
      transport_protocol: 'UDP',
      updated_at: '2018-02-02T22:25:27.521Z',
      webhook_api_version: '1',
      webhook_event_failover_url: 'https://failover.example.com',
      webhook_event_url: 'https://example.com',
      webhook_timeout_secs: 25,
    },
    title: 'Ip Connection',
  },
)

export const JoinConferenceRequestSchema = t.Object(
  {
    beep_enabled: t.Optional(
      t.UnionEnum(['always', 'never', 'on_enter', 'on_exit'], {
        example: 'on_exit',
        description:
          'Whether a beep sound should be played when the participant joins and/or leaves the conference. Can be used to override the conference-level setting.',
        default: undefined,
      }),
    ),
    call_control_id: t.String({
      example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
      description: 'Unique identifier and token for controlling the call',
    }),
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
      }),
    ),
    end_conference_on_exit: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the conference should end and all remaining participants be hung up after the participant leaves the conference. Defaults to "false".',
      }),
    ),
    hold: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the participant should be put on hold immediately after joining the conference. Defaults to "false".',
      }),
    ),
    hold_audio_url: t.Optional(
      t.String({
        example: 'http://example.com/message.wav',
        description:
          'The URL of a file to be played to the participant when they are put on hold after joining the conference. hold_media_name and hold_audio_url cannot be used together in one request. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
      }),
    ),
    hold_media_name: t.Optional(
      t.String({
        example: 'my_media_uploaded_to_media_storage_api',
        description:
          'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
      }),
    ),
    mute: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the participant should be muted immediately after joining the conference. Defaults to "false".',
      }),
    ),
    soft_end_conference_on_exit: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the conference should end after the participant leaves the conference. NOTE this doesn\'t hang up the other participants. Defaults to "false".',
      }),
    ),
    start_conference_on_enter: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the conference should be started after the participant joins the conference. Defaults to "false".',
      }),
    ),
    supervisor_role: t.Optional(
      t.UnionEnum(['barge', 'monitor', 'none', 'whisper'], {
        example: 'whisper',
        description:
          'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
        default: undefined,
      }),
    ),
    whisper_call_control_ids: t.Optional(
      t.Array(t.String(), {
        example: [
          'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
          'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
        ],
        description:
          'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
      }),
    ),
  },
  {
    example: {
      beep_enabled: 'always',
      call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      end_conference_on_exit: true,
      hold: true,
      hold_audio_url: 'http://www.example.com/audio.wav',
      mute: true,
      start_conference_on_enter: true,
      supervisor_role: 'whisper',
      whisper_call_control_ids: [
        'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
        'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
      ],
    },
    title: 'Join Conference Request',
  },
)

export const LeaveConferenceRequestSchema = t.Object(
  {
    beep_enabled: t.Optional(
      t.UnionEnum(['always', 'never', 'on_enter', 'on_exit'], {
        example: 'on_exit',
        description:
          'Whether a beep sound should be played when the participant leaves the conference. Can be used to override the conference-level setting.',
        default: undefined,
      }),
    ),
    call_control_id: t.String({
      example: 'f91269aa-61d1-417f-97b3-10e020e8bc47',
      description: 'Unique identifier and token for controlling the call',
    }),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
      }),
    ),
  },
  {
    example: { beep_enabled: 'never', call_control_id: 'c46e06d7-b78f-4b13-96b6-c576af9640ff' },
    title: 'Leave Conference Request',
  },
)

export const LeaveQueueRequestSchema = t.Object(
  {
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
  },
  {
    example: {
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
    },
    title: 'Leave Queue Request',
  },
)

export const LedgerBillingGroupReportSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({ description: 'ISO 8601 formatted date indicating when the resource was created.' }),
    ),
    id: t.Optional(t.String({ format: 'uuid', description: 'Identifies the type of resource.' })),
    organization_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Uniquely identifies the organization that owns the resource.',
      }),
    ),
    record_type: t.Optional(
      t.Literal('ledger_billing_group_report', {
        example: 'ledger_billing_group_report',
        description: 'Identifies the type of the resource.',
      }),
    ),
    report_url: t.Optional(
      t.Union([
        t.String({
          description: 'External url of the ledger billing group report, if the status is complete',
        }),
        t.Null(),
      ]),
    ),
    status: t.Optional(
      t.UnionEnum(['pending', 'complete', 'failed', 'deleted'], {
        description: 'Status of the ledger billing group report',
        default: undefined,
      }),
    ),
    updated_at: t.Optional(
      t.Date({ description: 'ISO 8601 formatted date indicating when the resource was updated.' }),
    ),
  },
  {
    example: {
      created_at: '2019-10-15T10:07:15.527Z',
      id: 'f5586561-8ff0-4291-a0ac-84fe544797bd',
      organization_id: 'f5586561-8ff0-4291-a0ac-84fe544797bd',
      record_type: 'ledger_billing_group_report',
      report_url: 'https://example.com',
      updated_at: '2019-10-15T10:07:15.527Z',
    },
  },
)

export const MetaSchema = t.Object({
  page_number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
  page_size: t.Optional(t.Integer({ maximum: 9007199254740991, example: 25 })),
  total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3 })),
  total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 55 })),
})

export const ListVerificationsResponseSchema = t.Object(
  { data: t.Array(VerificationSchema), meta: MetaSchema },
  { title: 'ListVerificationsResponse' },
)

export const VerifyProfileCallResponseSchema = t.Object(
  {
    default_call_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 30,
        description: 'Must be less than default_verification_timeout_secs',
        default: 45,
      }),
    ),
    default_verification_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      }),
    ),
    speech_template: t.Optional(
      t.String({
        example: 'Hello, this is the Acme Inc verification code you requested: {code}.',
        description:
          'Optionally sets a speech text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
      }),
    ),
  },
  { title: 'VerifyProfileCallResponse' },
)

export const VerifyProfileFlashcallResponseSchema = t.Object(
  {
    default_verification_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      }),
    ),
  },
  { title: 'VerifyProfileFlashcallResponse' },
)

export const VerifyProfilePSD2ResponseSchema = t.Object(
  {
    default_verification_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      }),
    ),
  },
  { title: 'VerifyProfilePSD2Response' },
)

export const VerificationProfileRecordTypeSchema = t.Literal('verification_profile', {
  example: 'verification_profile',
  title: 'VerificationProfileRecordType',
  description: 'The possible verification profile record types.',
})

export const VerifyProfileSMSResponseSchema = t.Object(
  {
    default_verification_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      }),
    ),
    messaging_enabled: t.Optional(
      t.Boolean({
        example: true,
        description: 'Enables SMS text messaging for the Verify profile.',
      }),
    ),
    messaging_template: t.Optional(
      t.String({
        example: 'Hello, this is the Acme Inc verification code you requested: {code}.',
        description:
          'Optionally sets a messaging text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
      }),
    ),
    rcs_enabled: t.Optional(
      t.Boolean({ example: true, description: 'Enables RCS messaging for the Verify profile.' }),
    ),
    vsms_enabled: t.Optional(
      t.Boolean({ example: true, description: 'Enables VSMS for the Verify profile.' }),
    ),
  },
  { title: 'VerifyProfileSMSResponse' },
)

export const VerifyProfileWhatsappResponseSchema = t.Object(
  {
    app_name: t.Optional(
      t.String({
        example: 'Example Secure App',
        description:
          'The name that identifies the application requesting 2fa in the verification message.',
      }),
    ),
    default_verification_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      }),
    ),
  },
  { title: 'VerifyProfileWhatsappResponse' },
)

export const VerifyProfileResponseSchema = t.Object(
  {
    call: t.Optional(VerifyProfileCallResponseSchema),
    created_at: t.Optional(t.String({ example: '2020-09-14T17:03:32.965812' })),
    flashcall: t.Optional(VerifyProfileFlashcallResponseSchema),
    id: t.Optional(t.String({ format: 'uuid', example: '12ade33a-21c0-473b-b055-b3c836e1c292' })),
    language: t.Optional(t.String({ example: 'en-US' })),
    name: t.Optional(t.String({ example: 'Test Profile' })),
    psd2: t.Optional(VerifyProfilePSD2ResponseSchema),
    record_type: t.Optional(VerificationProfileRecordTypeSchema),
    sms: t.Optional(VerifyProfileSMSResponseSchema),
    updated_at: t.Optional(t.String({ example: '2020-09-14T17:03:32.965812' })),
    webhook_failover_url: t.Optional(t.String({ example: 'http://example.com/webhook/failover' })),
    webhook_url: t.Optional(t.String({ example: 'http://example.com/webhook' })),
    whatsapp: t.Optional(VerifyProfileWhatsappResponseSchema),
  },
  { title: 'VerifyProfileResponse' },
)

export const ListVerifyProfilesResponseSchema = t.Object(
  { data: t.Array(VerifyProfileResponseSchema), meta: MetaSchema },
  { title: 'ListVerifyProfilesResponse', description: 'A paginated list of Verify profiles' },
)

export const ManagedAccountBalanceSchema = t.Object(
  {
    available_credit: t.Optional(
      t.String({
        example: '400.00',
        description: 'Available amount to spend (balance + credit limit)',
      }),
    ),
    balance: t.Optional(
      t.String({ example: '300.00', description: "The account's current balance." }),
    ),
    credit_limit: t.Optional(
      t.String({ example: '100.00', description: "The account's credit limit." }),
    ),
    currency: t.Optional(
      t.String({ example: 'USD', description: 'The ISO 4217 currency identifier.' }),
    ),
    record_type: t.Optional(
      t.Literal('balance', {
        example: 'balance',
        description: 'Identifies the type of the resource.',
      }),
    ),
  },
  {
    example: {
      available_credit: '400.00',
      balance: '300.00',
      credit_limit: '100.00',
      currency: 'USD',
      record_type: 'balance',
    },
  },
)

export const ManagedAccountSchema = t.Object(
  {
    api_key: t.String({
      example: 'KEY0174227C1D16D1B180A8FF742AD37F70_1bA4vlJKHpZcJGaSXaadFu',
      description: "The managed account's V2 API access key",
    }),
    api_token: t.String({
      example: 'x6oexQNHTs-fZ7-QsDMOeg',
      description: "The managed account's V1 API token",
    }),
    api_user: t.String({
      example: 'managed_account@example.com',
      description: "The manager account's email, which serves as the V1 API user identifier",
    }),
    balance: t.Optional(ManagedAccountBalanceSchema),
    created_at: t.String({
      example: '2018-02-02T22:25:27.521Z',
      description: 'ISO 8601 formatted date indicating when the resource was created.',
    }),
    email: t.String({
      format: 'email',
      example: 'user@example.com',
      description: "The managed account's email.",
    }),
    id: t.String({
      example: 'f65ceda4-6522-4ad6-aede-98de83385123',
      description: 'Uniquely identifies the managed account.',
    }),
    manager_account_id: t.String({
      example: 'f65ceda4-6522-4ad6-aede-98de83385123',
      description: 'The ID of the manager account associated with the managed account.',
    }),
    organization_name: t.Optional(
      t.String({
        example: 'Example Company LLC',
        description: 'The organization the managed account is associated with.',
      }),
    ),
    record_type: t.Literal('managed_account', {
      example: 'managed_account',
      description: 'Identifies the type of the resource.',
    }),
    updated_at: t.String({
      example: '2018-02-02T22:25:27.521Z',
      description: 'ISO 8601 formatted date indicating when the resource was updated.',
    }),
  },
  { title: 'ManagedAccount' },
)

export const MarkMessageAsReadRequestBodySchema = t.Object(
  {
    status: t.String({ default: 'read' }),
    whatsapp_user_id: t.String({ example: '15125551212', description: "The user's WhatsApp ID." }),
  },
  {
    example: { status: 'read', whatsapp_user_id: '15125551212' },
    title: 'Mark Message As Read Request Body',
  },
)

export const MdrDetailReportResponseSchema = t.Object({
  connections: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  created_at: t.Optional(t.Date({ example: '2020-07-01T00:00:00-06:00' })),
  directions: t.Optional(t.Array(t.UnionEnum(['INBOUND', 'OUTBOUND'], { default: undefined }))),
  end_date: t.Optional(t.Date({ example: '2020-07-01T00:00:00-06:00' })),
  filters: t.Optional(t.Array(FilterSchema)),
  id: t.Optional(t.String({ format: 'uuid', description: 'Identifies the resource' })),
  profiles: t.Optional(t.String({ example: 'My profile' })),
  record_type: t.Optional(t.String({ example: 'mdr_report' })),
  record_types: t.Optional(
    t.Array(t.UnionEnum(['INCOMPLETE', 'COMPLETED', 'ERRORS'], { default: undefined })),
  ),
  report_name: t.Optional(t.String({ example: 'report_name_8hvb45Gu' })),
  report_url: t.Optional(
    t.String({ example: 'http://portal.telnyx.com/downloads/report_name_8hvb45Gu.csv' }),
  ),
  start_date: t.Optional(t.Date({ example: '2020-07-01T00:00:00-06:00' })),
  status: t.Optional(
    t.UnionEnum(['PENDING', 'COMPLETE', 'FAILED', 'EXPIRED'], { default: undefined }),
  ),
  updated_at: t.Optional(t.Date({ example: '2020-07-01T00:00:00-06:00' })),
})

export const MdrDeleteDetailReportResponseSchema = t.Object({
  data: t.Optional(MdrDetailReportResponseSchema),
})

export const MdrUsageRecordSchema = t.Object({
  carrier_passthrough_fee: t.Optional(t.String({ example: '0' })),
  connection: t.Optional(t.String({ example: 'all' })),
  cost: t.Optional(t.String({ example: '0' })),
  currency: t.Optional(t.String({ example: 'USD' })),
  delivered: t.Optional(t.String({ example: '0' })),
  direction: t.Optional(t.String({ example: 'outbound' })),
  message_type: t.Optional(t.String({ example: 'SMS' })),
  parts: t.Optional(t.String({ example: '0' })),
  product: t.Optional(t.String({ example: 'outbound' })),
  profile_id: t.Optional(t.String({ example: 'All' })),
  received: t.Optional(t.String({ example: '0' })),
  sent: t.Optional(t.String({ example: '0' })),
  tags: t.Optional(t.String({ example: 'All' })),
  tn_type: t.Optional(t.String({ example: 'TF' })),
})

export const MdrUsageReportResponseSchema = t.Object({
  aggregation_type: t.Optional(
    t.UnionEnum(['NO_AGGREGATION', 'PROFILE', 'TAGS'], { default: undefined }),
  ),
  connections: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  created_at: t.Optional(t.Date({ example: '2020-07-01T00:00:00-06:00' })),
  end_date: t.Optional(t.Date({ example: '2020-07-01T00:00:00-06:00' })),
  id: t.Optional(t.String({ format: 'uuid', description: 'Identifies the resource' })),
  profiles: t.Optional(t.String({ example: 'My profile' })),
  record_type: t.Optional(t.String({ example: 'mdr_usage_report' })),
  report_url: t.Optional(
    t.String({ example: 'http://portal.telnyx.com/downloads/report_name_8hvb45Gu.csv' }),
  ),
  result: t.Optional(t.Array(MdrUsageRecordSchema)),
  start_date: t.Optional(t.Date({ example: '2020-07-01T00:00:00-06:00' })),
  status: t.Optional(
    t.UnionEnum(['PENDING', 'COMPLETE', 'FAILED', 'EXPIRED'], { default: undefined }),
  ),
  updated_at: t.Optional(t.Date({ example: '2020-07-01T00:00:00-06:00' })),
})

export const MdrDeleteUsageReportsResponseSchema = t.Object({
  data: t.Optional(MdrUsageReportResponseSchema),
})

export const MdrDetailResponseSchema = t.Object({
  cld: t.Optional(
    t.String({
      example: '+1555123456',
      description: 'The destination number for a call, or the callee',
    }),
  ),
  cli: t.Optional(
    t.String({
      example: '+1555123456',
      description: 'The number associated with the person initiating the call, or the caller',
    }),
  ),
  cost: t.Optional(
    t.String({ example: '0.1', description: 'Final cost. Cost is calculated as rate * parts' }),
  ),
  created_at: t.Optional(
    t.Date({ example: '2020-07-01T00:00:00-06:00', description: 'Message sent time' }),
  ),
  currency: t.Optional(
    t.UnionEnum(['AUD', 'CAD', 'EUR', 'GBP', 'USD'], {
      example: 'USD',
      description: 'Currency of the rate and cost',
      default: undefined,
    }),
  ),
  direction: t.Optional(
    t.String({ example: 'outbound', description: 'Direction of message - inbound or outbound.' }),
  ),
  id: t.Optional(
    t.String({
      example: '99b637f3-07fd-45ac-b9ca-b87208c24650',
      description: 'Id of message detail record',
    }),
  ),
  message_type: t.Optional(
    t.UnionEnum(['SMS', 'MMS'], {
      example: 'SMS',
      description: 'Type of message',
      default: undefined,
    }),
  ),
  parts: t.Optional(
    t.Number({
      example: 2,
      description:
        'Number of parts this message has. Max number of character is 160. If message contains more characters then that it will be broken down in multiple parts',
    }),
  ),
  profile_name: t.Optional(
    t.String({
      example: 'configured-profile-name',
      description:
        'Configured profile name. New profiles can be created and configured on Telnyx portal',
    }),
  ),
  rate: t.Optional(t.String({ example: '0.05', description: 'Rate applied to the message' })),
  record_type: t.Optional(t.String({ example: 'mdr_report' })),
  status: t.Optional(
    t.UnionEnum(
      [
        'GW_TIMEOUT',
        'DELIVERED',
        'DLR_UNCONFIRMED',
        'DLR_TIMEOUT',
        'RECEIVED',
        'GW_REJECT',
        'FAILED',
      ],
      { example: 'DELIVERED', description: 'Message status', default: undefined },
    ),
  ),
})

export const MdrGetDetailReportByIdResponseSchema = t.Object({
  data: t.Optional(MdrDetailReportResponseSchema),
})

export const MdrGetDetailReportResponseSchema = t.Object({
  data: t.Optional(t.Array(MdrDetailReportResponseSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const MdrGetDetailResponseSchema = t.Object({
  data: t.Optional(t.Array(MdrDetailResponseSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const MdrGetSyncUsageReportResponseSchema = t.Object({
  data: t.Optional(MdrUsageReportResponseSchema),
})

export const MdrGetUsageReportsByIdResponseSchema = t.Object({
  data: t.Optional(MdrUsageReportResponseSchema),
})

export const MdrGetUsageReportsResponseSchema = t.Object({
  data: t.Optional(t.Array(MdrUsageReportResponseSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const MessageBodySchema = t.Object({
  message_body: t.Optional(
    t.String({
      example: 'This is message text',
      description: 'Text of the message. This is available only for last 7 days',
    }),
  ),
  record_type: t.Optional(t.String({ example: 'message_body', default: 'message_body' })),
})

export const MdrMessageBodyResponseSchema = t.Object({ data: t.Optional(MessageBodySchema) })

export const MdrPostDetailReportRequestSchema = t.Object({
  connections: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  directions: t.Optional(t.Array(t.UnionEnum(['INBOUND', 'OUTBOUND'], { default: undefined }))),
  end_date: t.Date({ example: '2020-07-01T00:00:00-06:00' }),
  filters: t.Optional(t.Array(FilterSchema)),
  include_message_body: t.Optional(t.Boolean({ example: true })),
  profiles: t.Optional(t.String({ example: 'My profile' })),
  record_types: t.Optional(
    t.Array(t.UnionEnum(['INCOMPLETE', 'COMPLETED', 'ERRORS'], { default: undefined })),
  ),
  report_name: t.Optional(t.String()),
  start_date: t.Date({ example: '2020-07-01T00:00:00-06:00' }),
})

export const MdrPostDetailReportResponseSchema = t.Object({
  data: t.Optional(MdrDetailReportResponseSchema),
})

export const MdrPostUsageReportRequestSchema = t.Object({
  aggregation_type: t.UnionEnum(['NO_AGGREGATION', 'PROFILE', 'TAGS'], { default: undefined }),
  end_date: t.Date({ example: '2020-07-01T00:00:00-06:00' }),
  profiles: t.Optional(t.String({ example: 'My profile' })),
  start_date: t.Date({ example: '2020-07-01T00:00:00-06:00' }),
})

export const MdrPostUsageReportsResponseSchema = t.Object({
  data: t.Optional(MdrUsageReportResponseSchema),
})

export const MediaFeaturesSchema = t.Object(
  {
    accept_any_rtp_packets_enabled: t.Optional(
      t.Boolean({
        description:
          'When enabled, Telnyx will accept RTP packets from any customer-side IP address and port, not just those to which Telnyx is sending RTP.',
        default: false,
      }),
    ),
    media_handling_mode: t.Optional(
      t.UnionEnum(['default', 'proxy'], {
        description:
          'Controls how media is handled for the phone number. default: media routed through Telnyx with transcode support. proxy: media routed through Telnyx with no transcode support.',
        default: 'default',
      }),
    ),
    rtp_auto_adjust_enabled: t.Optional(
      t.Boolean({
        description:
          'When RTP Auto-Adjust is enabled, the destination RTP address port will be automatically changed to match the source of the incoming RTP packets.',
        default: true,
      }),
    ),
    t38_fax_gateway_enabled: t.Optional(
      t.Boolean({
        description:
          'Controls whether Telnyx will accept a T.38 re-INVITE for this phone number. Note that Telnyx will not send a T.38 re-INVITE; this option only controls whether one will be accepted.',
        default: false,
      }),
    ),
  },
  {
    example: {
      accept_any_rtp_packets_enabled: true,
      media_handling_mode: 'default',
      rtp_auto_adjust_enabled: true,
      t38_fax_gateway_enabled: true,
    },
    description: 'The media features settings for a phone number.',
  },
)

export const MediaRequestBodySchema = t.Object(
  {
    media_content_type: t.String({ description: 'The content-type of the uplaoded media.' }),
    upload_file: t.File({ description: 'The media to store with WhatsApp.' }),
    whatsapp_user_id: t.String({ description: "The user's WhatsApp ID." }),
  },
  { title: 'Media Request Body', description: '' },
)

export const MediaResourceSchema = t.Object(
  {
    created_at: t.Optional(
      t.String({
        example: '2019-01-23T18:10:02.574Z',
        description: 'ISO 8601 formatted date of when the media resource was created',
      }),
    ),
    expires_at: t.Optional(
      t.String({
        example: '2020-01-23T18:10:02.574Z',
        description:
          'ISO 8601 formatted date of when the media resource will expire and be deleted.',
      }),
    ),
    media_name: t.Optional(t.String({ description: 'Uniquely identifies a media resource.' })),
    updated_at: t.Optional(
      t.String({
        example: '2019-01-23T18:10:02.574Z',
        description: 'ISO 8601 formatted date of when the media resource was last updated',
      }),
    ),
  },
  {
    example: {
      created_at: '2019-01-23T18:10:02.574Z',
      expires_at: '2020-01-23T18:10:02.574Z',
      media_name: 'f5586561-8ff0-4291-a0ac-84fe544797bd',
      updated_at: '2019-01-23T18:10:02.574Z',
    },
    title: 'Media Resource',
  },
)

export const MessageSchema = t.Object(
  {
    id: t.Optional(t.String()),
    record_type: t.ReadonlyOptional(
      t.Literal('whatsapp_message_id', {
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
  },
  {
    example: { id: 'gBEGkYiEB1VXAglK1ZEqA1YKPrU', record_type: 'whatsapp_message_id' },
    title: 'Message',
    description: '',
  },
)

export const MessagingFeatureSetSchema = t.Union([
  t.Object(
    {
      domestic_two_way: t.Boolean({
        description: 'Send messages to and receive messages from numbers in the same country.',
      }),
      international_inbound: t.Boolean({
        description: 'Receive messages from numbers in other countries.',
      }),
      international_outbound: t.Boolean({
        description: 'Send messages to numbers in other countries.',
      }),
    },
    {
      example: {
        domestic_two_way: true,
        international_inbound: false,
        international_outbound: true,
      },
      description:
        'The set of features available for a specific messaging use case (SMS or MMS). Features\ncan vary depending on the characteristics the phone number, as well as its current\nproduct configuration.\n',
    },
  ),
  t.Null(),
])

export const MessagingHostedNumberOrderSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Resource unique identifier.', readOnly: true }),
    ),
    messaging_profile_id: t.Optional(
      t.Union([
        t.String({
          description:
            'Automatically associate the number with this messaging profile ID when the order is complete.',
        }),
        t.Null(),
      ]),
    ),
    phone_numbers: t.Optional(t.Array(HostedNumberSchema)),
    record_type: t.ReadonlyOptional(
      t.String({
        example: 'messaging_hosted_number_order',
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    status: t.Optional(t.UnionEnum(['failed', 'pending', 'successful'], { default: undefined })),
  },
  {
    example: {
      id: '86f58db9-0fe3-4adc-9d1f-46e66e6e9323',
      messaging_profile_id: 'dc8f39ac-953d-4520-b93b-786ae87db0da',
      phone_numbers: [
        {
          id: 'bf6307bd-884d-4c1f-b6ea-c62b8c495d3c',
          phone_number: '+18665550001',
          record_type: 'messaging_hosted_number',
          status: 'pending',
        },
        {
          id: '464bd54e-a328-4b11-a131-28e6793cb6f2',
          phone_number: '+18665550002',
          record_type: 'messaging_hosted_number',
          status: 'pending',
        },
      ],
      record_type: 'messaging_hosted_number_order',
      status: 'pending',
    },
  },
)

export const MessagingProfileSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.Date({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    enabled: t.Optional(
      t.Boolean({ description: 'Specifies whether the messaging profile is enabled or not.' }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Identifies the type of resource.', readOnly: true }),
    ),
    name: t.Optional(t.String({ description: 'A user friendly name for the messaging profile.' })),
    number_pool_settings: t.Optional(NumberPoolSettingsSchema),
    record_type: t.ReadonlyOptional(
      t.Literal('messaging_profile', {
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.Date({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
    url_shortener_settings: t.Optional(UrlShortenerSettingsSchema),
    v1_secret: t.Optional(
      t.String({ description: 'Secret used to authenticate with v1 endpoints.' }),
    ),
    webhook_api_version: t.Optional(
      t.UnionEnum(['1', '2', '2010-04-01'], {
        description:
          'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
        default: undefined,
      }),
    ),
    webhook_failover_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          description:
            'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
        }),
        t.Null(),
      ]),
    ),
    webhook_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          description: 'The URL where webhooks related to this messaging profile will be sent.',
        }),
        t.Null(),
      ]),
    ),
    whitelisted_destinations: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[A-Z]{2}$', description: 'ISO 3166-1 alpha-2 country code.' }),
          {
            description:
              'Destinations to which the messaging profile is allowed to send. If set to `null`, all destinations will be allowed. Setting a value of `["*"]` has the equivalent effect. The elements in the list must be valid ISO 3166-1 alpha-2 country codes.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      created_at: '2019-01-23T18:10:02.574Z',
      enabled: true,
      id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      name: 'Profile for Messages',
      number_pool_settings: {
        geomatch: false,
        long_code_weight: 2,
        skip_unhealthy: false,
        sticky_sender: true,
        toll_free_weight: 10,
      },
      record_type: 'messaging_profile',
      updated_at: '2019-01-23T18:10:02.574Z',
      url_shortener_settings: {
        domain: 'example.ex',
        prefix: 'cmpny',
        replace_blacklist_only: true,
        send_webhooks: false,
      },
      v1_secret: 'rP1VamejkU2v0qIUxntqLW2c',
      webhook_api_version: '2',
      webhook_failover_url: 'https://backup.example.com/hooks',
      webhook_url: 'https://www.example.com/hooks',
      whitelisted_destinations: ['US'],
    },
  },
)

export const MessagingProfileMessageTypeMetricsSchema = t.Object(
  {
    delivered: t.ReadonlyOptional(
      t.Number({
        description: 'The number of outbound messages successfully delivered.',
        readOnly: true,
      }),
    ),
    label: t.ReadonlyOptional(t.String({ description: 'The metric type.', readOnly: true })),
    outbound_error_ratio: t.ReadonlyOptional(
      t.Number({
        description: 'The ratio of outbound messages sent that resulted in errors.',
        readOnly: true,
      }),
    ),
    received: t.ReadonlyOptional(
      t.Number({ description: 'The number of inbound messages received.', readOnly: true }),
    ),
    sent: t.ReadonlyOptional(
      t.Number({ description: 'The number of outbound messages sent.', readOnly: true }),
    ),
  },
  { example: { delivered: 990, errors: 0.01, label: 'longcode', received: 750, sent: 1000 } },
)

export const MessagingProfileDetailedMetricSchema = t.Object({
  metrics: t.Optional(t.Array(MessagingProfileMessageTypeMetricsSchema)),
  timestamp: t.ReadonlyOptional(
    t.String({
      example: '2019-01-23T18:10:02.574Z',
      description: 'The timestamp of the aggregated data.',
      readOnly: true,
    }),
  ),
})

export const MessagingProfileHighLevelMetricsSchema = t.Object(
  {
    inbound: t.Optional(
      t.Object({
        received: t.ReadonlyOptional(
          t.Number({ description: 'The number of inbound messages received.', readOnly: true }),
        ),
      }),
    ),
    messaging_profile_id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Identifies the type of resource.', readOnly: true }),
    ),
    outbound: t.Optional(
      t.Object({
        delivered: t.ReadonlyOptional(
          t.Number({
            description: 'The number of outbound messages successfully delivered.',
            readOnly: true,
          }),
        ),
        error_ratio: t.ReadonlyOptional(
          t.Number({
            description: 'The ratio of messages sent that resulted in errors.',
            readOnly: true,
          }),
        ),
        sent: t.ReadonlyOptional(
          t.Number({ description: 'The number of outbound messages sent.', readOnly: true }),
        ),
      }),
    ),
    phone_numbers: t.ReadonlyOptional(
      t.Number({
        description: 'The number of phone numbers associated with the messaging profile.',
        readOnly: true,
      }),
    ),
    record_type: t.ReadonlyOptional(
      t.Literal('messaging_profile_metrics', {
        example: 'messaging_profile_metrics',
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
  },
  {
    example: {
      inbound: { received: 850 },
      messaging_profile_id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      outbound: { delivered: 990, errors: 0.01, sent: 1000 },
      phone_numbers: 250,
      record_type: 'messaging_profile_metrics',
    },
  },
)

export const MessagingProfileDetailedMetricsSchema = t.Object(
  {
    detailed: t.Optional(t.Array(MessagingProfileDetailedMetricSchema)),
    overview: t.Optional(MessagingProfileHighLevelMetricsSchema),
  },
  {
    example: {
      detailed: [
        {
          metrics: [{ delivered: 990, errors: 0.01, label: 'longcode', received: 750, sent: 1000 }],
          timestamp: '2019-01-23T18:10:02.574Z',
        },
      ],
      overview: {
        inbound: { received: 850 },
        messaging_profile_id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        outbound: { delivered: 990, errors: 0.01, sent: 1000 },
        phone_numbers: 250,
        record_type: 'messaging_profile_metrics',
      },
    },
  },
)

export const MessagingUrlDomainSchema = t.Object(
  {
    id: t.Optional(t.String()),
    record_type: t.Optional(t.String()),
    url_domain: t.Optional(t.String()),
    use_case: t.Optional(t.String()),
  },
  {
    example: {
      id: '464bd54e-a328-4b11-a131-28e6793cb6f2',
      record_type: 'messaging_url_domain',
      url_domain: 'http://example.com',
      use_case: 'test',
    },
  },
)

export const MetadataSchema = t.Object(
  {
    page_number: t.Optional(
      t.Number({
        format: 'double',
        example: 3,
        description: 'Current Page based on pagination settings (included when defaults are used.)',
      }),
    ),
    page_size: t.Optional(
      t.Number({
        format: 'double',
        example: 1,
        description:
          'Number of results to return per page based on pagination settings (included when defaults are used.)',
      }),
    ),
    total_pages: t.Optional(
      t.Number({
        format: 'double',
        example: 13,
        description: 'Total number of pages based on pagination settings',
      }),
    ),
    total_results: t.Optional(
      t.Number({ format: 'double', example: 13, description: 'Total number of results' }),
    ),
  },
  { title: 'Metadata' },
)

export const MobileOperatorNetworkSchema = t.Object(
  {
    country_code: t.Optional(
      t.String({
        example: 'US',
        description: 'The mobile operator two-character (ISO 3166-1 alpha-2) origin country code.',
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description: 'Identifies the resource.',
        readOnly: true,
      }),
    ),
    mcc: t.Optional(
      t.String({
        example: '310',
        description:
          "MCC stands for Mobile Country Code. It's a three decimal digit that identifies a country.<br/><br/>\nThis code is commonly seen joined with a Mobile Network Code (MNC) in a tuple that allows identifying a carrier known as PLMN (Public Land Mobile Network) code.",
      }),
    ),
    mnc: t.Optional(
      t.String({
        example: '410',
        description:
          "MNC stands for Mobile Network Code. It's a two to three decimal digits that identify a network.<br/><br/>\n This code is commonly seen joined with a Mobile Country Code (MCC) in a tuple that allows identifying a carrier known as PLMN (Public Land Mobile Network) code.",
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AT&T Mobility (USACG)', description: 'The operator network name.' }),
    ),
    record_type: t.ReadonlyOptional(
      t.String({
        example: 'mobile_operator_network',
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    tadig: t.Optional(
      t.String({
        example: 'USACG',
        description:
          'TADIG stands for Transferred Account Data Interchange Group. The TADIG code is a unique identifier for network operators in GSM mobile networks.',
      }),
    ),
  },
  { title: 'MobileOperatorNetwork' },
)

export const MobileOperatorNetworkPreferencesRequestSchema = t.Object(
  {
    mobile_operator_network_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description: 'The mobile operator network resource identification UUID.',
      }),
    ),
    priority: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description:
          'It determines what is the priority of a specific operator network that should be assumed by a SIM card when connecting to a network. The highest priority is 0, the second highest is 1 and so on.',
      }),
    ),
  },
  { description: '' },
)

export const MobileOperatorNetworksPreferencesRequestSchema = t.Array(
  MobileOperatorNetworkPreferencesRequestSchema,
  {
    description:
      'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
  },
)

export const MoneySchema = t.Object({
  amount: t.Optional(t.String({ example: '0.06' })),
  currency: t.Optional(t.UnionEnum(['AUD', 'CAD', 'EUR', 'GBP', 'USD'], { default: undefined })),
})

export const NewBillingGroupSchema = t.Object(
  { name: t.Optional(t.String({ description: 'A name for the billing group' })) },
  { example: { name: 'string' } },
)

export const NewLedgerBillingGroupReportSchema = t.Object(
  {
    month: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'Month of the ledger billing group report',
      }),
    ),
    year: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2019,
        description: 'Year of the ledger billing group report',
      }),
    ),
  },
  { example: { month: 10, year: 2019 } },
)

export const NotificationChannelSchema = t.Object(
  {
    channel_destination: t.Optional(
      t.String({
        example: '+13125550000',
        description: 'The destination associated with the channel type.',
      }),
    ),
    channel_type_id: t.Optional(
      t.UnionEnum(['sms', 'voice', 'email', 'webhook'], {
        description: 'A Channel Type ID',
        default: undefined,
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2019-10-15T10:07:15.527Z',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        example: '12455643-3cf1-4683-ad23-1cd32f7d5e0a',
        description: 'A UUID.',
        readOnly: true,
      }),
    ),
    notification_profile_id: t.Optional(
      t.String({
        example: '12455643-3cf1-4683-ad23-1cd32f7d5e0a',
        description: 'A UUID reference to the associated Notification Profile.',
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.Date({
        example: '2019-10-15T10:07:15.527Z',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A Notification Channel' },
)

export const NotificationEventSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2019-10-15T10:07:15.527Z',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
      }),
    ),
    enabled: t.Optional(t.Boolean({ example: true })),
    id: t.ReadonlyOptional(
      t.String({
        example: 'd5c395cd-9864-4609-b5e2-3f9fd4ce201a',
        description: 'A UUID.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Emergency Number Dialed', description: 'A human readable name.' }),
    ),
    notification_category: t.Optional(t.String({ example: 'Calls' })),
    updated_at: t.Optional(
      t.Date({
        example: '2019-10-15T10:07:15.527Z',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
      }),
    ),
  },
  { description: 'An object representing the available notifications.' },
)

export const NotificationEventConditionSchema = t.Object({
  allow_multiple_channels: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Dictates whether a notification channel id needs to be provided when creating a notficiation setting.',
    }),
  ),
  associated_record_type: t.Optional(
    t.UnionEnum(['account', 'phone_number'], { example: 'phone_number', default: undefined }),
  ),
  asynchronous: t.Optional(
    t.Boolean({
      example: true,
      description: 'Dictates whether a notification setting will take effect immediately.',
    }),
  ),
  created_at: t.Optional(
    t.Date({
      example: '2019-10-15T10:07:15.527Z',
      description: 'ISO 8601 formatted date indicating when the resource was created.',
    }),
  ),
  description: t.Optional(
    t.String({ example: 'When emergency number dialed from phone number X' }),
  ),
  enabled: t.Optional(t.Boolean({ example: true })),
  id: t.ReadonlyOptional(
    t.String({
      example: '70c7c5cb-dce2-4124-accb-870d39dbe852',
      description: 'A UUID.',
      readOnly: true,
    }),
  ),
  name: t.Optional(t.String({ example: 'from phone number' })),
  notification_event_id: t.Optional(t.String({ example: 'd5c395cd-9864-4609-b5e2-3f9fd4ce201a' })),
  parameters: t.Optional(
    t.Array(
      t.Object({
        data_type: t.Optional(t.String({ example: 'string' })),
        name: t.Optional(t.String({ example: 'phone_number' })),
        optional: t.Optional(t.Boolean({ example: false })),
      }),
    ),
  ),
  supported_channels: t.Optional(
    t.Array(t.String(), {
      example: ['webhook', 'sms', 'email', 'voice'],
      description: 'Dictates the supported notification channel types that can be emitted.',
    }),
  ),
  updated_at: t.Optional(
    t.Date({
      example: '2019-10-15T10:07:15.527Z',
      description: 'ISO 8601 formatted date indicating when the resource was updated.',
    }),
  ),
})

export const NotificationProfileSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2019-10-15T10:07:15.527Z',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        example: '12455643-3cf1-4683-ad23-1cd32f7d5e0a',
        description: 'A UUID.',
        readOnly: true,
      }),
    ),
    name: t.Optional(t.String({ description: 'A human readable name.' })),
    updated_at: t.ReadonlyOptional(
      t.Date({
        example: '2019-10-15T10:07:15.527Z',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A Collection of Notification Channels' },
)

export const NotificationSettingSchema = t.Object({
  associated_record_type: t.ReadonlyOptional(t.String({ example: 'phone_number', readOnly: true })),
  associated_record_type_value: t.ReadonlyOptional(
    t.String({ example: '+13125550000', readOnly: true }),
  ),
  created_at: t.ReadonlyOptional(
    t.Date({
      example: '2019-10-15T10:07:15.527Z',
      description: 'ISO 8601 formatted date indicating when the resource was created.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(
    t.String({
      example: '8eb5b5f9-5893-423c-9f15-b487713d44d4',
      description: 'A UUID.',
      readOnly: true,
    }),
  ),
  notification_channel_id: t.Optional(
    t.String({
      example: '12455643-3cf1-4683-ad23-1cd32f7d5e0a',
      description: 'A UUID reference to the associated Notification Channel.',
    }),
  ),
  notification_event_condition_id: t.Optional(
    t.String({
      example: '70c7c5cb-dce2-4124-accb-870d39dbe852',
      description: 'A UUID reference to the associated Notification Event Condition.',
    }),
  ),
  notification_profile_id: t.Optional(
    t.String({
      example: '12455643-3cf1-4683-ad23-1cd32f7d5e0a',
      description: 'A UUID reference to the associated Notification Profile.',
    }),
  ),
  parameters: t.Optional(
    t.Array(
      t.Object({
        name: t.Optional(t.String({ example: 'phone_number' })),
        value: t.Optional(t.String({ example: '+13125550000' })),
      }),
    ),
  ),
  status: t.ReadonlyOptional(
    t.UnionEnum(
      [
        'enabled',
        'enable-received',
        'enable-pending',
        'enable-submtited',
        'delete-received',
        'delete-pending',
        'delete-submitted',
        'deleted',
      ],
      {
        example: 'enable-received',
        description: 'Most preferences apply immediately; however, other may needs to propagate.',
        readOnly: true,
        default: undefined,
      },
    ),
  ),
  updated_at: t.ReadonlyOptional(
    t.Date({
      example: '2019-10-15T10:07:15.527Z',
      description: 'ISO 8601 formatted date indicating when the resource was updated.',
      readOnly: true,
    }),
  ),
})

export const NumberBlockOrderSchema = t.Object(
  {
    connection_id: t.Optional(
      t.String({
        example: '346789098765567',
        description:
          'Identifies the connection associated to all numbers in the phone number block.',
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.String({
        example: '2018-01-01T00:00:00.000000Z',
        description: 'An ISO 8901 datetime string denoting when the number order was created.',
        readOnly: true,
      }),
    ),
    customer_reference: t.Optional(
      t.String({
        example: 'MY REF 001',
        description: 'A customer reference string for customer look ups.',
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: '12ade33a-21c0-473b-b055-b3c836e1c292', readOnly: true }),
    ),
    messaging_profile_id: t.Optional(
      t.String({
        example: 'abc85f64-5717-4562-b3fc-2c9600',
        description:
          'Identifies the messaging profile associated to all numbers in the phone number block.',
      }),
    ),
    phone_numbers_count: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The count of phone numbers in the number order.',
        readOnly: true,
      }),
    ),
    range: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'The phone number range included in the block.',
      }),
    ),
    record_type: t.ReadonlyOptional(t.String({ example: 'number_block_order', readOnly: true })),
    requirements_met: t.ReadonlyOptional(
      t.Boolean({
        example: true,
        description: 'True if all requirements are met for every phone number, false otherwise.',
        readOnly: true,
      }),
    ),
    starting_number: t.Optional(
      t.String({ example: '+19705555000', description: 'Starting phone number block' }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['pending', 'success', 'failure'], {
        example: 'success',
        description: 'The status of the order.',
        readOnly: true,
        default: undefined,
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.String({
        example: '2018-01-01T00:00:00.000000Z',
        description: 'An ISO 8901 datetime string for when the number order was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    example: {
      connection_id: '346789098765567',
      created_at: '2018-01-01T00:00:00.000000Z',
      customer_reference: 'MY REF 001',
      id: '12ade33a-21c0-473b-b055-b3c836e1c292',
      messaging_profile_id: 'abc85f64-5717-4562-b3fc-2c9600',
      phone_numbers_count: 10,
      range: 10,
      record_type: 'number_block_order',
      requirements_met: true,
      starting_number: '+19705555000',
      status: 'pending',
      updated_at: '2018-01-01T00:00:00.000000Z',
    },
  },
)

export const NumberHealthMetricsSchema = t.Object(
  {
    inbound_outbound_ratio: t.Number({
      format: 'float',
      description: 'The ratio of messages received to the number of messages sent.',
    }),
    message_count: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of messages analyzed for the health metrics.',
    }),
    spam_ratio: t.Number({
      format: 'float',
      description: 'The ratio of messages blocked for spam to the number of messages attempted.',
    }),
    success_ratio: t.Number({
      format: 'float',
      description:
        'The ratio of messages sucessfully delivered to the number of messages attempted.',
    }),
  },
  {
    example: { inbound_outbound_ratio: 1, message_count: 10, spam_ratio: 10, success_ratio: 2 },
    description:
      "High level health metrics about the number and it's messaging sending patterns.\n",
  },
)

export const PortabilitySchema = t.Object({
  altspid: t.Optional(
    t.String({
      example: '073H',
      description:
        'Alternative SPID (Service Provider ID). Often used when a carrier is using a number from another carrier',
    }),
  ),
  altspid_carrier_name: t.Optional(
    t.String({ example: 'Telnyx/4', description: 'Alternative service provider name' }),
  ),
  altspid_carrier_type: t.Optional(
    t.String({ example: '3', description: 'Alternative service provider type' }),
  ),
  city: t.Optional(
    t.String({
      example: 'WAUKEGAN',
      description:
        'City name extracted from the locality in the Local Exchange Routing Guide (LERG) database',
    }),
  ),
  line_type: t.Optional(t.String({ example: 'voip', description: 'Type of number' })),
  lrn: t.Optional(
    t.String({
      example: '2245701999',
      description: 'Local Routing Number, if assigned to the requested phone number',
    }),
  ),
  ocn: t.Optional(
    t.String({
      example: '073H',
      description:
        'Operating Company Name (OCN) as per the Local Exchange Routing Guide (LERG) database',
    }),
  ),
  ported_date: t.Optional(
    t.String({
      example: '2017-10-20',
      description: 'ISO-formatted date when the requested phone number has been ported',
    }),
  ),
  ported_status: t.Optional(
    t.UnionEnum(['Y', 'N', ''], {
      example: 'Y',
      description: 'Indicates whether or not the requested phone number has been ported',
      default: undefined,
    }),
  ),
  spid: t.Optional(t.String({ example: '073H', description: 'SPID (Service Provider ID)' })),
  spid_carrier_name: t.Optional(
    t.String({ example: 'Telnyx/4', description: 'Service provider name' }),
  ),
  spid_carrier_type: t.Optional(t.String({ example: '3', description: 'Service provider type' })),
  state: t.Optional(t.String({ example: 'Illinois' })),
})

export const NumberLookupRecordSchema = t.Object(
  {
    caller_name: t.Optional(CallerNameSchema),
    carrier: t.Optional(CarrierSchema),
    country_code: t.Optional(
      t.String({
        example: 'US',
        description: 'Region code that matches the specific country calling code',
      }),
    ),
    fraud: t.Optional(t.String({ example: null, description: 'Unused' })),
    national_format: t.Optional(
      t.String({
        example: '(0312) 945-7420',
        description:
          'Hyphen-separated national number, preceded by the national destination code (NDC), with a 0 prefix, if an NDC is found',
      }),
    ),
    phone_number: t.Optional(
      t.String({ example: '+13129457420', description: 'E164-formatted phone number' }),
    ),
    portability: t.Optional(PortabilitySchema),
    record_type: t.Optional(
      t.String({ example: 'number_lookup', description: 'Identifies the type of record' }),
    ),
  },
  { title: 'NumberLookup' },
)

export const NumberOrderSchema = t.Object({
  billing_group_id: t.Optional(
    t.String({
      example: 'abc85f64-5717-4562-b3fc-2c9600',
      description: 'Identifies the messaging profile associated with the phone number.',
    }),
  ),
  connection_id: t.Optional(
    t.String({
      example: '346789098765567',
      description: 'Identifies the connection associated with this phone number.',
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.String({
      example: '2018-01-01T00:00:00.000000Z',
      description: 'An ISO 8901 datetime string denoting when the number order was created.',
      readOnly: true,
    }),
  ),
  customer_reference: t.Optional(
    t.String({
      example: 'MY REF 001',
      description: 'A customer reference string for customer look ups.',
    }),
  ),
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', example: '12ade33a-21c0-473b-b055-b3c836e1c292', readOnly: true }),
  ),
  messaging_profile_id: t.Optional(
    t.String({
      example: 'abc85f64-5717-4562-b3fc-2c9600',
      description: 'Identifies the messaging profile associated with the phone number.',
    }),
  ),
  phone_numbers_count: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The count of phone numbers in the number order.',
      readOnly: true,
    }),
  ),
  record_type: t.ReadonlyOptional(t.String({ example: 'number_order', readOnly: true })),
  requirements_met: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'True if all requirements are met for every phone number, false otherwise.',
      readOnly: true,
    }),
  ),
  status: t.ReadonlyOptional(
    t.UnionEnum(['pending', 'success', 'failure'], {
      description: 'The status of the order.',
      readOnly: true,
      default: undefined,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.String({
      example: '2018-01-01T00:00:00.000000Z',
      description: 'An ISO 8901 datetime string for when the number order was updated.',
      readOnly: true,
    }),
  ),
})

export const NumberOrderBlockEventSchema = t.Object(
  { data: t.Optional(NumberBlockOrderSchema) },
  { title: 'Number Order Event' },
)

export const NumberOrderDocumentSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.String({
        example: '2018-01-01T00:00:00.000000Z',
        description:
          'An ISO 8901 datetime string denoting when the number order document was uploaded.',
        readOnly: true,
      }),
    ),
    customer_reference: t.Optional(
      t.String({
        example: 'MY REF 001',
        description: 'A customer reference string for customer look ups.',
      }),
    ),
    file_id: t.Optional(
      t.String({
        example: '1e3c5822-0362-4702-8e46-5a129f0d3976',
        description: 'The id of the file to associate as a number order document.',
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: '387d1e31-a218-4375-8151-103f2d5e2d2c', readOnly: true }),
    ),
    record_type: t.ReadonlyOptional(t.String({ example: 'number_order_document', readOnly: true })),
    requirement_type: t.ReadonlyOptional(
      t.UnionEnum(['address_proof', 'identification', 'reg_form'], {
        readOnly: true,
        default: undefined,
      }),
    ),
    requirements_id: t.Optional(
      t.String({
        example: '36aaf27d-986b-493c-bd1b-de16af2e4292',
        description: 'Unique id for a requirement.',
      }),
    ),
  },
  {
    example: {
      created_at: '2018-01-01T00:00:00.000000Z',
      customer_reference: 'MY REF 001',
      file_id: '1e3c5822-0362-4702-8e46-5a129f0d3976',
      id: '387d1e31-a218-4375-8151-103f2d5e2d2c',
      record_type: 'number_order_document',
      requirement_type: 'address_proof',
      requirements_id: '36aaf27d-986b-493c-bd1b-de16af2e4292',
    },
  },
)

export const NumberOrderPhoneNumberSchema = t.Object({
  country_code: t.Optional(t.String({ example: 'US' })),
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', example: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd494', readOnly: true }),
  ),
  order_request_id: t.Optional(
    t.String({ format: 'uuid', example: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd495' }),
  ),
  phone_number: t.Optional(t.String({ example: '+19705555098' })),
  phone_number_type: t.Optional(
    t.UnionEnum(['local', 'toll-free', 'mobile', 'national', 'shared-cost'], {
      example: 'local',
      default: undefined,
    }),
  ),
  record_type: t.ReadonlyOptional(
    t.String({ example: 'number_order_phone_number', readOnly: true }),
  ),
  regulatory_requirements: t.Optional(t.Array(PhoneNumberRegulatoryRequirementSchema)),
  requirements_met: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'True if all requirements are met for a phone number, false otherwise.',
      readOnly: true,
    }),
  ),
  status: t.ReadonlyOptional(
    t.UnionEnum(['pending', 'success', 'failure'], {
      description: 'The status of the phone number in the order.',
      readOnly: true,
      default: undefined,
    }),
  ),
  sub_number_order_id: t.Optional(
    t.String({ format: 'uuid', example: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd496' }),
  ),
})

export const NumberOrderWithPhoneNumbersSchema = t.Intersect([
  NumberOrderSchema,
  t.Object({ phone_numbers: t.Optional(t.Array(PhoneNumberSchema)) }),
])

export const NumberOrderedSchema = t.Object(
  {
    event_type: t.Optional(
      t.String({
        example: 'number_order.complete',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(t.String({ format: 'uuid', description: 'Identifies the type of resource.' })),
    occurred_at: t.Optional(
      t.Date({ description: 'ISO 8601 formatted date indicating when the resource was created.' }),
    ),
    payload: t.Optional(NumberOrderSchema),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  { title: 'Number Order Event Data' },
)

export const NumberOrderedEventSchema = t.Object(
  { data: t.Optional(NumberOrderedSchema) },
  { title: 'Number Order Event' },
)

export const NumberReservationSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.String({
        example: '2018-01-01T00:00:00.000000Z',
        description:
          'An ISO 8901 datetime string denoting when the numbers reservation was created.',
        readOnly: true,
      }),
    ),
    customer_reference: t.Optional(
      t.String({
        example: 'MY REF 001',
        description: 'A customer reference string for customer look ups.',
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: '12ade33a-21c0-473b-b055-b3c836e1c292', readOnly: true }),
    ),
    phone_numbers: t.Optional(t.Array(ReservedPhoneNumberSchema)),
    record_type: t.ReadonlyOptional(t.String({ example: 'number_reservation', readOnly: true })),
    status: t.ReadonlyOptional(
      t.UnionEnum(['pending', 'success', 'failure'], {
        description: 'The status of the entire reservation.',
        readOnly: true,
        default: undefined,
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.String({
        example: '2018-01-01T00:00:00.000000Z',
        description: 'An ISO 8901 datetime string for when the number reservation was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    example: {
      created_at: '2018-01-01T00:00:00.000000Z',
      customer_reference: 'MY REF 001',
      id: '12ade33a-21c0-473b-b055-b3c836e1c292',
      phone_numbers: [
        {
          created_at: '2018-01-01T00:00:00.000000Z',
          errors: '',
          expired_at: '2018-01-01T00:00:00.000000Z',
          id: '12ade33a-21c0-473b-b055-b3c836e1c292',
          phone_number: '+19705555098',
          record_type: 'reserved_phone_number',
          status: 'pending',
          updated_at: '2018-01-01T00:00:00.000000Z',
        },
      ],
      record_type: 'number_reservation',
      status: 'pending',
      updated_at: '2018-01-01T00:00:00.000000Z',
    },
  },
)

export const OutboundMessagePayloadSchema = t.Object(
  {
    completed_at: t.Optional(
      t.Date({ description: 'ISO 8601 formatted date indicating when the message was finalized.' }),
    ),
    cost: t.Optional(
      t.Union([
        t.Object({
          amount: t.Optional(t.String({ description: 'The amount deducted from your account.' })),
          currency: t.Optional(t.String({ description: 'The ISO 4217 currency identifier.' })),
        }),
        t.Null(),
      ]),
    ),
    direction: t.Optional(
      t.Literal('outbound', {
        example: 'outbound',
        description:
          'The direction of the message. Inbound messages are sent to you whereas outbound messages are sent from you.',
      }),
    ),
    encoding: t.Optional(t.String({ description: 'Encoding scheme used for the message body.' })),
    errors: t.Optional(
      t.Array(ErrorSchema, {
        description:
          'These errors may point at addressees when referring to unsuccessful/unconfirmed delivery statuses.',
      }),
    ),
    from: t.Optional(
      t.Object({
        carrier: t.Optional(t.String({ description: 'The carrier of the receiver.' })),
        line_type: t.Optional(
          t.UnionEnum(['Wireline', 'Wireless', 'VoWiFi', 'VoIP', 'Pre-Paid Wireless', ''], {
            description: 'The line-type of the receiver.',
            default: undefined,
          }),
        ),
        phone_number: t.Optional(
          t.String({
            description:
              'Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short code).',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ format: 'uuid', description: 'Identifies the type of resource.' })),
    media: t.Optional(
      t.Array(
        t.Object({
          content_type: t.Optional(
            t.Union([t.String({ description: 'The MIME type of the requested media.' }), t.Null()]),
          ),
          sha256: t.Optional(
            t.Union([
              t.String({ description: 'The SHA256 hash of the requested media.' }),
              t.Null(),
            ]),
          ),
          size: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                description: 'The size of the requested media.',
              }),
              t.Null(),
            ]),
          ),
          url: t.Optional(
            t.String({ format: 'url', description: 'The url of the media requested to be sent.' }),
          ),
        }),
      ),
    ),
    messaging_profile_id: t.Optional(
      t.String({ description: 'Unique identifier for a messaging profile.' }),
    ),
    organization_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'The id of the organization the messaging profile belongs to.',
      }),
    ),
    parts: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10,
        description: "Number of parts into which the message's body must be split.",
      }),
    ),
    received_at: t.Optional(
      t.Date({
        description: 'ISO 8601 formatted date indicating when the message request was received.',
      }),
    ),
    record_type: t.Optional(
      t.Literal('message', {
        example: 'message',
        description: 'Identifies the type of the resource.',
      }),
    ),
    sent_at: t.Optional(
      t.Date({ description: 'ISO 8601 formatted date indicating when the message was sent.' }),
    ),
    subject: t.Optional(
      t.Union([t.String({ description: 'Subject of multimedia message' }), t.Null()]),
    ),
    tags: t.Optional(t.Array(t.String(), { description: 'Tags associated with the resource.' })),
    text: t.Optional(
      t.String({
        description: 'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
      }),
    ),
    to: t.Optional(
      t.Array(
        t.Object({
          carrier: t.Optional(t.String({ description: 'The carrier of the receiver.' })),
          line_type: t.Optional(
            t.UnionEnum(['Wireline', 'Wireless', 'VoWiFi', 'VoIP', 'Pre-Paid Wireless', ''], {
              description: 'The line-type of the receiver.',
              default: undefined,
            }),
          ),
          phone_number: t.Optional(
            t.String({
              description: 'Receiving address (+E.164 formatted phone number or short code).',
            }),
          ),
          status: t.Optional(
            t.UnionEnum(
              [
                'queued',
                'sending',
                'sent',
                'expired',
                'sending_failed',
                'delivery_unconfirmed',
                'delivered',
                'delivery_failed',
              ],
              { description: 'The delivery status of the message.', default: undefined },
            ),
          ),
        }),
      ),
    ),
    type: t.Optional(
      t.UnionEnum(['SMS', 'MMS'], { description: 'The type of message.', default: undefined }),
    ),
    valid_until: t.Optional(
      t.Union([
        t.Date({
          description:
            "Message must be out of the queue by this time or else it will be discarded and marked as 'sending_failed'. Once the message moves out of the queue, this field will be nulled",
        }),
        t.Null(),
      ]),
    ),
    webhook_failover_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          description:
            'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
        }),
        t.Null(),
      ]),
    ),
    webhook_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          description: 'The URL where webhooks related to this message will be sent.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      completed_at: null,
      cost: null,
      direction: 'outbound',
      encoding: 'GSM-7',
      errors: [],
      from: { carrier: 'TELNYX LLC', line_type: 'VoIP', phone_number: '+18445550001' },
      id: '40385f64-5717-4562-b3fc-2c963f66afa6',
      media: [
        {
          content_type: null,
          sha256: null,
          size: null,
          url: 'https://pbs.twimg.com/profile_images/1142168442042118144/AW3F4fFD_400x400.png',
        },
      ],
      messaging_profile_id: '4000eba1-a0c0-4563-9925-b25e842a7cb6',
      organization_id: 'b448f9cc-a842-4784-98e9-03c1a5872950',
      parts: 1,
      received_at: '2019-01-23T18:10:02.574Z',
      record_type: 'message',
      sent_at: null,
      subject: 'From Telnyx!',
      tags: ['Greetings'],
      text: 'Hello, World!',
      to: [
        {
          carrier: 'T-MOBILE USA, INC.',
          line_type: 'Wireless',
          phone_number: '+18665550001',
          status: 'queued',
        },
      ],
      type: 'MMS',
      valid_until: null,
      webhook_failover_url: 'https://backup.example.com/hooks',
      webhook_url: 'https://www.example.com/hooks',
    },
  },
)

export const OutboundMessageSchema = t.Object(
  {
    event_type: t.Optional(
      t.UnionEnum(['message.sent', 'message.finalized'], {
        example: 'message.sent',
        description: 'The type of event being delivered.',
        default: undefined,
      }),
    ),
    id: t.Optional(t.String({ format: 'uuid', description: 'Identifies the type of resource.' })),
    occurred_at: t.Optional(
      t.Date({ description: 'ISO 8601 formatted date indicating when the resource was created.' }),
    ),
    payload: t.Optional(OutboundMessagePayloadSchema),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'message.sent',
      id: '86f58db9-0fe3-4adc-9d1f-46e66e6e9323',
      occurred_at: 'date-time',
      payload: {
        completed_at: null,
        cost: null,
        direction: 'outbound',
        encoding: 'GSM-7',
        errors: [],
        from: { carrier: 'TELNYX LLC', line_type: 'VoIP', phone_number: '+18445550001' },
        id: '40385f64-5717-4562-b3fc-2c963f66afa6',
        media: [
          {
            content_type: null,
            sha256: null,
            size: null,
            url: 'https://pbs.twimg.com/profile_images/1142168442042118144/AW3F4fFD_400x400.png',
          },
        ],
        messaging_profile_id: '4000eba1-a0c0-4563-9925-b25e842a7cb6',
        organization_id: 'b448f9cc-a842-4784-98e9-03c1a5872950',
        parts: 1,
        received_at: '2019-01-23T18:10:02.574Z',
        record_type: 'message',
        sent_at: null,
        subject: 'From Telnyx!',
        tags: ['Greetings'],
        text: 'Hello, World!',
        to: [
          {
            carrier: 'T-MOBILE USA, INC.',
            line_type: 'Wireless',
            phone_number: '+18665550001',
            status: 'queued',
          },
        ],
        type: 'MMS',
        valid_until: null,
        webhook_failover_url: 'https://backup.example.com/hooks',
        webhook_url: 'https://www.example.com/hooks',
      },
      record_type: 'event',
    },
  },
)

export const OutboundMessageEventSchema = t.Object({
  data: t.Optional(OutboundMessageSchema),
  meta: t.Optional(
    t.Object({
      attempt: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Number of attempts to deliver the webhook event.',
        }),
      ),
      delivered_to: t.Optional(
        t.String({
          format: 'url',
          example: 'https://www.example.com/hooks',
          description: 'The webhook URL the event was delivered to.',
        }),
      ),
    }),
  ),
})

export const OutboundVoiceProfileSchema = t.Object(
  {
    billing_group_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
          description:
            'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    call_recording: t.Optional(OutboundCallRecordingSchema),
    concurrent_call_limit: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 10,
          description:
            'Must be no more than your global concurrent call limit. Null means no limit.',
        }),
        t.Null(),
      ]),
    ),
    connections_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 12,
        description: 'Amount of connections associated with this outbound voice profile.',
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
      }),
    ),
    daily_spend_limit: t.Optional(
      t.String({
        example: '100.00',
        description:
          'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
      }),
    ),
    daily_spend_limit_enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
        default: false,
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
        default: true,
      }),
    ),
    id: t.Optional(
      t.String({ example: '1293384261075731499', description: 'Identifies the resource.' }),
    ),
    max_destination_rate: t.Optional(
      t.Number({
        description:
          'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
      }),
    ),
    name: t.String({
      minLength: 3,
      example: 'office',
      description: 'A user-supplied name to help with organization.',
    }),
    record_type: t.Optional(
      t.String({
        example: 'outbound_voice_profile',
        description: 'Identifies the type of the resource.',
      }),
    ),
    service_plan: t.Optional(ServicePlanSchema),
    tags: t.Optional(t.Array(t.String(), { example: ['office-profile'] })),
    traffic_type: t.Optional(TrafficTypeSchema),
    updated_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
      }),
    ),
    usage_payment_method: t.Optional(UsagePaymentMethodSchema),
    whitelisted_destinations: t.Optional(
      t.Array(t.String(), {
        example: ['US', 'BR', 'AU'],
        description:
          'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
        default: ['US', 'CA'],
      }),
    ),
  },
  {
    example: {
      billing_group_id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
      call_recording: {
        call_recording_caller_phone_numbers: ['+19705555098'],
        call_recording_channels: 'dual',
        call_recording_format: 'mp3',
        call_recording_type: 'by_caller_phone_number',
      },
      concurrent_call_limit: 10,
      connections_count: 12,
      created_at: '2018-02-02T22:25:27.521Z',
      daily_spend_limit: '100.00',
      daily_spend_limit_enabled: true,
      enabled: true,
      id: '1293384261075731499',
      max_destination_rate: 10,
      name: 'office',
      record_type: 'outbound_voice_profile',
      service_plan: 'global',
      tags: ['office-profile'],
      traffic_type: 'conversational',
      updated_at: '2018-02-02T22:25:27.521Z',
      usage_payment_method: 'rate-deck',
      whitelisted_destinations: ['US', 'BR', 'AU'],
    },
    title: 'Outbound Voice Profile',
  },
)

export const PaginationMetaSimpleSchema = t.Object({
  page_number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
  page_size: t.Optional(t.Integer({ maximum: 9007199254740991, example: 25 })),
  total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3 })),
  total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 55 })),
})

export const ParticipantSchema = t.Object(
  {
    call_control_id: t.String({
      example: 'v2:v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ',
      description: 'Call Control ID associated with the partiipant of the conference',
    }),
    call_leg_id: t.String({
      example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      description: 'Uniquely identifies the call leg associated with the participant',
    }),
    conference: t.Object(
      {
        id: t.Optional(
          t.String({
            example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
            description: 'Uniquely identifies the conference',
          }),
        ),
        name: t.Optional(
          t.String({ example: 'All hands meeting', description: 'Name of the conference' }),
        ),
      },
      { description: 'Info about the conference that the participant is in' },
    ),
    created_at: t.String({
      example: '2019-01-23T18:10:02.574Z',
      description: 'ISO 8601 formatted date of when the participant was created',
    }),
    end_conference_on_exit: t.Boolean({
      example: true,
      description:
        'Whether the conference will end and all remaining participants be hung up after the participant leaves the conference.',
    }),
    id: t.String({
      example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      description: 'Uniquely identifies the participant',
    }),
    muted: t.Boolean({ example: true, description: 'Whether the participant is muted.' }),
    on_hold: t.Boolean({ example: true, description: 'Whether the participant is put on_hold.' }),
    record_type: t.Literal('participant', { example: 'participant' }),
    soft_end_conference_on_exit: t.Boolean({
      example: true,
      description: 'Whether the conference will end after the participant leaves the conference.',
    }),
    status: t.UnionEnum(['joining', 'joined', 'left'], {
      example: 'joining',
      description:
        'The status of the participant with respect to the lifecycle within the conference',
      default: undefined,
    }),
    updated_at: t.String({
      example: '2019-01-23T18:10:02.574Z',
      description: 'ISO 8601 formatted date of when the participant was last updated',
    }),
    whisper_call_control_ids: t.Array(t.String(), {
      example: [
        'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
        'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
      ],
      description: 'Array of unique call_control_ids the participant can whisper to..',
    }),
  },
  {
    example: {
      call_control_id:
        'v2:v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ',
      call_leg_id: '3a15df2d-c801-4729-adf5-b56dd42e2abb',
      conference: { id: '41b9acd4-f4da-4ff5-a85c-e07e90b53f46', name: '1' },
      created_at: '2019-01-23T18:10:02.574Z',
      end_conference_on_exit: true,
      id: 'dfadada7-af74-47bc-83a4-554275f55f5c',
      muted: false,
      on_hold: true,
      record_type: 'participant',
      soft_end_conference_on_exit: true,
      status: 'joining',
      updated_at: '2019-01-23T18:10:02.574Z',
      whisper_call_control_ids: [
        'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
        'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
      ],
    },
    title: 'Participant',
  },
)

export const PauseRecordingRequestSchema = t.Object(
  {
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
  },
  { title: 'Pause Recording Request' },
)

export const PhoneNumberBlocksJobFailedOperationSchema = t.Object({
  errors: t.Optional(t.Array(ErrorSchema)),
  id: t.Optional(t.String({ description: "The phone number's ID" })),
  phone_number: t.Optional(
    t.String({ pattern: '^\\+[0-9]{6,14}[0-9]$', description: 'The phone number in e164 format.' }),
  ),
})

export const PhoneNumberBlocksJobSuccessfulOperationSchema = t.Object({
  id: t.Optional(t.String({ description: "The phone number's ID" })),
  phone_number: t.Optional(
    t.String({ pattern: '^\\+[0-9]{6,14}[0-9]$', description: 'The phone number in e164 format.' }),
  ),
})

export const PhoneNumberBlocksJobSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.String({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    etc: t.ReadonlyOptional(
      t.Date({
        description:
          'ISO 8601 formatted date indicating when the estimated time of completion of the background job.',
        readOnly: true,
      }),
    ),
    failed_operations: t.ReadonlyOptional(
      t.Array(PhoneNumberBlocksJobFailedOperationSchema, { readOnly: true }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        example: '42587e44-3a3e-46de-9255-0c9a7a1d1ec7',
        description: 'Identifies the resource.',
        readOnly: true,
      }),
    ),
    record_type: t.ReadonlyOptional(
      t.String({
        example: 'phone_number_block_job',
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['pending', 'in_progress', 'completed', 'failed'], {
        example: 'pending',
        description: 'Indicates the completion status of the background operation.',
        default: 'pending',
        readOnly: true,
      }),
    ),
    successful_operations: t.ReadonlyOptional(
      t.Array(PhoneNumberBlocksJobSuccessfulOperationSchema, { readOnly: true }),
    ),
    type: t.ReadonlyOptional(
      t.Literal('delete_phone_number_block', {
        example: 'delete_phone_number_block',
        description: 'Identifies the type of the background job.',
        readOnly: true,
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.String({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    example: {
      created_at: '2020-10-23T18:10:00.000Z',
      etc: '2020-10-30T18:10:00.000Z',
      failed_operations: [],
      id: '42587e44-3a3e-46de-9255-0c9a7a1d1ec7',
      record_type: 'phone_numbers_job',
      status: 'pending',
      successful_operations: [],
      type: 'delete_phone_number_block',
      updated_at: '2020-10-23T18:10:01.000Z',
    },
  },
)

export const PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema = t.Object(
  { phone_number_block_id: t.String() },
  { example: { phone_number_block_id: 'f3946371-7199-4261-9c3d-81a0d7935146' } },
)

export const PhoneNumberDeletedDetailedSchema = t.Object(
  {
    billing_group_id: t.Optional(
      t.String({ description: 'Identifies the billing group associated with the phone number.' }),
    ),
    call_forwarding_enabled: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates if call forwarding will be enabled for this number if forwards_to and forwarding_type are filled in. Defaults to true for backwards compatibility with APIV1 use of numbers endpoints.',
        default: true,
        readOnly: true,
      }),
    ),
    call_recording_enabled: t.ReadonlyOptional(
      t.Boolean({
        description: 'Indicates whether call recording is enabled for this number.',
        readOnly: true,
      }),
    ),
    caller_id_name_enabled: t.ReadonlyOptional(
      t.Boolean({
        description: 'Indicates whether caller ID is enabled for this number.',
        readOnly: true,
      }),
    ),
    cnam_listing_enabled: t.ReadonlyOptional(
      t.Boolean({
        description: 'Indicates whether a CNAM listing is enabled for this number.',
        readOnly: true,
      }),
    ),
    connection_id: t.Optional(
      t.String({ description: 'Identifies the connection associated with the phone number.' }),
    ),
    connection_name: t.ReadonlyOptional(
      t.String({
        description:
          'The user-assigned name of the connection to be associated with this phone number.',
        readOnly: true,
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.String({
        description:
          'ISO 8601 formatted date indicating when the time it took to activate after the purchase.',
        readOnly: true,
      }),
    ),
    customer_reference: t.Optional(
      t.String({
        example: 'MY REF 001',
        description: 'A customer reference string for customer look ups.',
      }),
    ),
    emergency_address_id: t.ReadonlyOptional(
      t.String({
        description: 'Identifies the emergency address associated with the phone number.',
        readOnly: true,
      }),
    ),
    emergency_enabled: t.ReadonlyOptional(
      t.Boolean({
        description: 'Indicates whether emergency services are enabled for this number.',
        readOnly: true,
      }),
    ),
    external_pin: t.Optional(
      t.String({
        description:
          'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, Telnyx will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
      }),
    ),
    id: t.Optional(IntIdSchema),
    messaging_profile_id: t.Optional(
      t.String({
        description: 'Identifies the messaging profile associated with the phone number.',
      }),
    ),
    messaging_profile_name: t.Optional(
      t.String({
        example: 'regional-customers',
        description: 'The name of the messaging profile associated with the phone number.',
      }),
    ),
    number_level_routing: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        description:
          'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
        default: 'enabled',
      }),
    ),
    phone_number: t.ReadonlyOptional(
      t.String({
        description: 'The +E.164-formatted phone number associated with this record.',
        readOnly: true,
      }),
    ),
    phone_number_type: t.ReadonlyOptional(
      t.UnionEnum(['longcode', 'tollfree'], {
        description: "The phone number's type.",
        readOnly: true,
        default: undefined,
      }),
    ),
    purchased_at: t.ReadonlyOptional(
      t.String({
        description:
          'ISO 8601 formatted date indicating the time the request was made to purchase the number.',
        readOnly: true,
      }),
    ),
    record_type: t.ReadonlyOptional(
      t.String({
        example: 'phone_number',
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'purchase-pending',
          'purchase-failed',
          'port-pending',
          'port-failed',
          'active',
          'deleted',
          'emergency-only',
          'ported-out',
          'port-out-pending',
        ],
        { description: "The phone number's current status.", readOnly: true, default: undefined },
      ),
    ),
    t38_fax_gateway_enabled: t.ReadonlyOptional(
      t.Boolean({
        description: 'Indicates whether T38 Fax Gateway for inbound calls to this number.',
        readOnly: true,
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description: 'A list of user-assigned tags to help manage the phone number.',
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.String({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    example: {
      billing_group_id: '86f58db9-0fe3-4adc-9d1f-46e66e6e9323',
      call_forwarding_enabled: true,
      call_recording_enabled: true,
      caller_id_name_enabled: true,
      cnam_listing_enabled: true,
      connection_id: '1293384261075731499',
      connection_name: 'connection-name',
      created_at: '2019-10-23T18:10:00.000Z',
      customer_reference: 'customer-reference',
      emergency_address_id: '1315261609962112019',
      emergency_enabled: true,
      external_pin: '1234',
      id: '1293384261075731499',
      messaging_profile_id: 'abc85f64-5717-4562-b3fc-2c9600000000',
      messaging_profile_name: 'regional-customers',
      number_level_routing: 'disabled',
      phone_number: '+19705555098',
      phone_number_type: 'longcode',
      purchased_at: '2019-10-23T18:10:00.000Z',
      record_type: 'phone_number',
      status: 'deleted',
      t38_fax_gateway_enabled: true,
      tags: ['tag_1', 'tag_2'],
      updated_at: '2019-10-24T18:10:00.000Z',
    },
  },
)

export const PhoneNumberDetailedSchema = t.Object(
  {
    billing_group_id: t.Optional(
      t.String({ description: 'Identifies the billing group associated with the phone number.' }),
    ),
    call_forwarding_enabled: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates if call forwarding will be enabled for this number if forwards_to and forwarding_type are filled in. Defaults to true for backwards compatibility with APIV1 use of numbers endpoints.',
        default: true,
        readOnly: true,
      }),
    ),
    call_recording_enabled: t.ReadonlyOptional(
      t.Boolean({
        description: 'Indicates whether call recording is enabled for this number.',
        readOnly: true,
      }),
    ),
    caller_id_name_enabled: t.ReadonlyOptional(
      t.Boolean({
        description: 'Indicates whether caller ID is enabled for this number.',
        readOnly: true,
      }),
    ),
    cnam_listing_enabled: t.ReadonlyOptional(
      t.Boolean({
        description: 'Indicates whether a CNAM listing is enabled for this number.',
        readOnly: true,
      }),
    ),
    connection_id: t.Optional(
      t.String({ description: 'Identifies the connection associated with the phone number.' }),
    ),
    connection_name: t.ReadonlyOptional(
      t.String({
        description:
          'The user-assigned name of the connection to be associated with this phone number.',
        readOnly: true,
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.String({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    customer_reference: t.Optional(
      t.String({
        example: 'MY REF 001',
        description: 'A customer reference string for customer look ups.',
      }),
    ),
    emergency_address_id: t.ReadonlyOptional(
      t.String({
        description: 'Identifies the emergency address associated with the phone number.',
        readOnly: true,
      }),
    ),
    emergency_enabled: t.ReadonlyOptional(
      t.Boolean({
        description: 'Indicates whether emergency services are enabled for this number.',
        readOnly: true,
      }),
    ),
    external_pin: t.Optional(
      t.String({
        description:
          'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, Telnyx will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
      }),
    ),
    id: t.Optional(IntIdSchema),
    messaging_profile_id: t.Optional(
      t.String({
        description: 'Identifies the messaging profile associated with the phone number.',
      }),
    ),
    messaging_profile_name: t.Optional(
      t.String({
        example: 'regional-customers',
        description: 'The name of the messaging profile associated with the phone number.',
      }),
    ),
    number_level_routing: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        description:
          'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
        default: 'enabled',
      }),
    ),
    phone_number: t.ReadonlyOptional(
      t.String({
        description: 'The +E.164-formatted phone number associated with this record.',
        readOnly: true,
      }),
    ),
    phone_number_type: t.ReadonlyOptional(
      t.UnionEnum(['longcode', 'tollfree'], {
        description: "The phone number's type.",
        readOnly: true,
        default: undefined,
      }),
    ),
    purchased_at: t.ReadonlyOptional(
      t.String({
        description: 'ISO 8601 formatted date indicating when the resource was purchased.',
        readOnly: true,
      }),
    ),
    record_type: t.ReadonlyOptional(
      t.String({
        example: 'phone_number',
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'purchase-pending',
          'purchase-failed',
          'port-pending',
          'port-failed',
          'active',
          'deleted',
          'emergency-only',
          'ported-out',
          'port-out-pending',
        ],
        { description: "The phone number's current status.", readOnly: true, default: undefined },
      ),
    ),
    t38_fax_gateway_enabled: t.ReadonlyOptional(
      t.Boolean({
        description: 'Indicates whether T38 Fax Gateway for inbound calls to this number.',
        readOnly: true,
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description: 'A list of user-assigned tags to help manage the phone number.',
      }),
    ),
  },
  {
    example: {
      billing_group_id: '86f58db9-0fe3-4adc-9d1f-46e66e6e9323',
      call_forwarding_enabled: true,
      call_recording_enabled: true,
      caller_id_name_enabled: true,
      cnam_listing_enabled: true,
      connection_id: '1293384261075731499',
      connection_name: 'connection-name',
      created_at: '2019-10-23T18:10:00.000Z',
      customer_reference: 'customer-reference',
      emergency_address_id: '1315261609962112019',
      emergency_enabled: true,
      external_pin: '1234',
      id: '1293384261075731499',
      messaging_profile_id: 'abc85f64-5717-4562-b3fc-2c9600000000',
      messaging_profile_name: 'regional-customers',
      number_level_routing: 'disabled',
      phone_number: '+19705555098',
      phone_number_type: 'longcode',
      purchased_at: '2019-10-23T18:10:00.000Z',
      record_type: 'phone_number',
      status: 'active',
      t38_fax_gateway_enabled: true,
      tags: ['tag_1', 'tag_2'],
      updated_at: '2019-10-24T18:10:00.000Z',
    },
  },
)

export const PhoneNumberEnableEmergencyRequestSchema = t.Object(
  {
    emergency_address_id: t.String({
      description: 'Identifies the address to be used with emergency services.',
    }),
    emergency_enabled: t.Boolean({
      description: 'Indicates whether to enable emergency services on this number.',
    }),
  },
  { example: { emergency_address_id: '53829456729313', emergency_enabled: true } },
)

export const PhoneNumberWithMessagingSettingsSchema = t.Object(
  {
    country_code: t.ReadonlyOptional(
      t.String({
        pattern: '^[A-Z]{2}$',
        example: 'US',
        description: 'ISO 3166-1 alpha-2 country code.',
        readOnly: true,
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    eligible_messaging_products: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'The messaging products that this number can be registered to use',
        readOnly: true,
      }),
    ),
    features: t.ReadonlyOptional(
      t.Object(
        { mms: t.Optional(MessagingFeatureSetSchema), sms: t.Optional(MessagingFeatureSetSchema) },
        { readOnly: true },
      ),
    ),
    health: t.Optional(NumberHealthMetricsSchema),
    id: t.ReadonlyOptional(
      t.String({ description: 'Identifies the type of resource.', readOnly: true }),
    ),
    messaging_product: t.Optional(
      t.String({
        example: 'P2P',
        description: 'The messaging product that the number is registered to use',
      }),
    ),
    messaging_profile_id: t.Optional(
      t.Union([t.String({ description: 'Unique identifier for a messaging profile.' }), t.Null()]),
    ),
    phone_number: t.ReadonlyOptional(
      t.String({
        pattern: '^\\+[0-9]{6,14}[0-9]$',
        description: '+E.164 formatted phone number.',
        readOnly: true,
      }),
    ),
    record_type: t.ReadonlyOptional(
      t.UnionEnum(['messaging_phone_number', 'messaging_settings'], {
        example: 'messaging_settings',
        description: 'Identifies the type of the resource.',
        readOnly: true,
        default: undefined,
      }),
    ),
    traffic_type: t.ReadonlyOptional(
      t.String({
        example: 'P2P',
        description:
          'The messaging traffic or use case for which the number is currently configured.',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(['long-code', 'toll-free', 'short-code', 'longcode', 'tollfree', 'shortcode'], {
        description: 'The type of the phone number',
        readOnly: true,
        default: undefined,
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.Date({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    example: {
      country_code: 'US',
      created_at: '2019-01-23T18:10:02.574Z',
      eligible_messaging_products: ['A2P'],
      features: {
        mms: null,
        sms: { domestic_two_way: true, international_inbound: true, international_outbound: true },
      },
      health: {
        inbound_outbound_ratio: 0.43,
        message_count: 122,
        spam_ratio: 0.06,
        success_ratio: 0.94,
      },
      id: '1293384261075731499',
      messaging_product: 'A2P',
      messaging_profile_id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      phone_number: '+18005550001',
      record_type: 'messaging_settings',
      traffic_type: 'A2P',
      type: 'toll-free',
      updated_at: '2019-01-23T18:10:02.574Z',
    },
  },
)

export const PhoneNumberWithVoiceSettingsSchema = t.Object(
  {
    call_forwarding: t.Optional(CallForwardingSchema),
    call_recording: t.Optional(CallRecordingSchema),
    cnam_listing: t.Optional(CnamListingSchema),
    connection_id: t.Optional(
      t.String({
        example: '1d0e6cb8-8668-462e-94c6-49ae0f0ed48b',
        description: 'Identifies the connection associated with this phone number.',
      }),
    ),
    customer_reference: t.Optional(
      t.String({
        example: 'MY REF 001',
        description: 'A customer reference string for customer look ups.',
      }),
    ),
    emergency: t.Optional(EmergencySettingsSchema),
    id: t.ReadonlyOptional(
      t.String({
        example: '1293384261075731499',
        description: 'Identifies the type of resource.',
        readOnly: true,
      }),
    ),
    media_features: t.Optional(MediaFeaturesSchema),
    phone_number: t.ReadonlyOptional(
      t.String({
        example: '+13035551234',
        description: 'The phone number in +E164 format.',
        readOnly: true,
      }),
    ),
    record_type: t.ReadonlyOptional(
      t.String({
        example: 'voice_settings',
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    tech_prefix_enabled: t.Optional(
      t.Boolean({
        example: false,
        description: 'Controls whether a tech prefix is enabled for this phone number.',
        default: false,
      }),
    ),
    translated_number: t.Optional(
      t.String({
        example: '+13035559999',
        description:
          'This field allows you to rewrite the destination number of an inbound call before the call is routed to you. The value of this field may be any alphanumeric value, and the value will replace the number originally dialed.',
        default: '',
      }),
    ),
    usage_payment_method: t.Optional(
      t.UnionEnum(['pay-per-minute', 'channel'], {
        example: 'pay-per-minute',
        description:
          'Controls whether a number is billed per minute or uses your concurrent channels.',
        default: 'pay-per-minute',
      }),
    ),
  },
  {
    example: {
      call_forwarding: {
        call_forwarding_enabled: true,
        forwarding_type: 'always',
        forwards_to: '+13035559123',
      },
      call_recording: {
        inbound_call_recording_channels: 'single',
        inbound_call_recording_enabled: true,
        inbound_call_recording_format: 'wav',
      },
      cnam_listing: { cnam_listing_details: 'example', cnam_listing_enabled: true },
      connection_id: '1d0e6cb8-8668-462e-94c6-49ae0f0ed48b',
      customer_reference: 'customer-reference',
      emergency: { emergency_address_id: '1315261609962112019', emergency_enabled: true },
      id: '1293384261075731499',
      media_features: {
        accept_any_rtp_packets_enabled: true,
        media_handling_mode: 'default',
        rtp_auto_adjust_enabled: true,
        t38_fax_gateway_enabled: true,
      },
      record_type: 'voice_settings',
      tech_prefix_enabled: false,
      translated_number: '+13035559999',
      usage_payment_method: 'pay-per-minute',
    },
  },
)

export const PhoneNumbersBulkUpdateErrorSchema = t.Object({
  errors: t.Optional(t.Array(ErrorSchema)),
  phone_number: t.Optional(
    t.String({ pattern: '^\\+[0-9]{6,14}[0-9]$', description: 'The phone number in e164 format.' }),
  ),
})

export const PhoneNumbersJobFailedOperationSchema = t.Object({
  errors: t.Optional(t.Array(ErrorSchema)),
  id: t.Optional(t.String({ description: "The phone number's ID" })),
  phone_number: t.Optional(
    t.String({ pattern: '^\\+[0-9]{6,14}[0-9]$', description: 'The phone number in e164 format.' }),
  ),
})

export const PhoneNumbersJobPendingOperationSchema = t.Object({
  id: t.Optional(t.String({ description: "The phone number's ID" })),
  phone_number: t.Optional(
    t.String({ pattern: '^\\+[0-9]{6,14}[0-9]$', description: 'The phone number in e164 format.' }),
  ),
})

export const PhoneNumbersJobSuccessfulOperationSchema = t.Object({
  id: t.Optional(t.String({ description: "The phone number's ID" })),
  phone_number: t.Optional(
    t.String({ pattern: '^\\+[0-9]{6,14}[0-9]$', description: 'The phone number in e164 format.' }),
  ),
})

export const PhoneNumbersJobSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.String({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    etc: t.ReadonlyOptional(
      t.Date({
        description:
          'ISO 8601 formatted date indicating when the estimated time of completion of the background job.',
        readOnly: true,
      }),
    ),
    failed_operations: t.ReadonlyOptional(
      t.Array(PhoneNumbersJobFailedOperationSchema, { readOnly: true }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        example: '42587e44-3a3e-46de-9255-0c9a7a1d1ec7',
        description: 'Identifies the resource.',
        readOnly: true,
      }),
    ),
    pending_operations: t.ReadonlyOptional(
      t.Array(PhoneNumbersJobPendingOperationSchema, { readOnly: true }),
    ),
    record_type: t.ReadonlyOptional(
      t.String({
        example: 'phone_numbers_job',
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['pending', 'in_progress', 'completed', 'failed', 'expired'], {
        example: 'pending',
        description: 'Indicates the completion status of the background update.',
        default: 'pending',
        readOnly: true,
      }),
    ),
    successful_operations: t.ReadonlyOptional(
      t.Array(PhoneNumbersJobSuccessfulOperationSchema, { readOnly: true }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(['update_emergency_settings', 'delete_phone_numbers', 'update_phone_numbers'], {
        example: 'update_emergency_settings',
        description: 'Identifies the type of the background job.',
        readOnly: true,
        default: undefined,
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.String({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    example: {
      created_at: '2020-10-23T18:10:00.000Z',
      etc: '2020-10-30T18:10:00.000Z',
      failed_operations: [
        {
          errors: [
            {
              code: '10015',
              detail: 'The field is invalid.',
              source: '/emergency_address_id',
              title: 'Bad Request',
            },
          ],
          id: '3388768018273',
          phone_number: '+19705551234',
        },
      ],
      id: '42587e44-3a3e-46de-9255-0c9a7a1d1ec7',
      pending_operations: [{ id: '2637816387126861837', phone_number: '+19705555099' }],
      record_type: 'phone_numbers_job',
      status: 'pending',
      successful_operations: [
        { id: '2637816387126861836', phone_number: '+19705555098' },
        { id: '33081887126861836', phone_number: '+19715555098' },
      ],
      type: 'update_emergency_settings',
      updated_at: '2020-10-23T18:10:01.000Z',
    },
  },
)

export const PhoneNumbersJobDeletePhoneNumbersRequestSchema = t.Object(
  { phone_numbers: t.Array(t.String({ description: 'The phone numbers or IDs to be updated.' })) },
  { example: { phone_numbers: ['+19705555098', '+19715555098', '32873127836'] } },
)

export const PhoneNumbersJobUpdateEmergencySettingsRequestSchema = t.Object(
  {
    emergency_address_id: t.String({
      description: 'Identifies the address to be used with emergency services.',
    }),
    emergency_enabled: t.Boolean({
      description: 'Indicates whether to enable emergency services on this number.',
    }),
    phone_numbers: t.Array(t.String({ description: 'The phone numbers or IDs to be updated.' })),
  },
  {
    example: {
      emergency_address_id: '53829456729313',
      emergency_enabled: true,
      phone_numbers: ['+19705555098', '+19715555098', '32873127836'],
    },
  },
)

export const PhoneNumbersJobUpdatePhoneNumbersRequestSchema = t.Object(
  {
    billing_group_id: t.Optional(
      t.String({ description: 'Identifies the billing group associated with the phone number.' }),
    ),
    connection_id: t.Optional(
      t.String({ description: 'Identifies the connection associated with the phone number.' }),
    ),
    customer_reference: t.Optional(
      t.String({
        example: 'MY REF 001',
        description: 'A customer reference string for customer look ups.',
      }),
    ),
    external_pin: t.Optional(
      t.String({
        description:
          'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, we will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
      }),
    ),
    phone_numbers: t.Array(t.String(), {
      description: 'Array of phone number ids and/or phone numbers in E164 format to update',
    }),
    tags: t.Optional(
      t.Array(t.String(), {
        description: 'A list of user-assigned tags to help organize phone numbers.',
      }),
    ),
  },
  {
    example: {
      billing_group_id: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd494',
      connection_id: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd494',
      customer_reference: 'customer-reference',
      external_pin: '123456',
      phone_numbers: ['1583466971586889004', '+13127367254'],
      tags: ['tag'],
    },
  },
)

export const PlayAudioUrlRequestSchema = t.Object(
  {
    audio_url: t.Optional(
      t.String({
        example: 'http://example.com/message.wav',
        description:
          'The URL of a file to be played back on the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
      }),
    ),
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
    loop: t.Optional(LoopcountSchema),
    media_name: t.Optional(
      t.String({
        example: 'my_media_uploaded_to_media_storage_api',
        description:
          'The media_name of a file to be played back on the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
      }),
    ),
    overlay: t.Optional(
      t.Boolean({
        example: true,
        description:
          'When enabled, audio will be mixed on top of any other audio that is actively being played back. Note that `overlay: true` will only work if there is another audio file already being played on the call.',
        default: false,
      }),
    ),
    stop: t.Optional(
      t.String({
        example: 'current',
        description:
          'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
        default: 'all',
      }),
    ),
    target_legs: t.Optional(
      t.String({
        example: 'self',
        description:
          'Specifies the leg or legs on which audio will be played. If supplied, the value must be either `self`, `opposite` or `both`.',
        default: 'self',
      }),
    ),
  },
  {
    example: {
      audio_url: 'http://www.example.com/sounds/greeting.wav',
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      loop: 'infinity',
      overlay: true,
      stop: 'current',
      target_legs: 'self',
    },
    title: 'Play Audio URL Request',
  },
)

export const PlaybackStopRequestSchema = t.Object(
  {
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
    stop: t.Optional(
      t.String({
        example: 'current',
        description:
          'Use `current` to stop only the current audio or `all` to stop all audios in the queue.',
        default: 'all',
      }),
    ),
  },
  {
    example: {
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      stop: 'all',
    },
    title: 'Playback Stop Request',
  },
)

export const PortabilityCheckDetailsSchema = t.Object({
  fast_portable: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'Indicates whether this phone number is FastPort eligible',
      readOnly: true,
    }),
  ),
  not_portable_reason: t.ReadonlyOptional(
    t.String({
      example: 'No coverage',
      description:
        'If this phone number is not portable, explains why. Empty string if the number is portable.',
      readOnly: true,
    }),
  ),
  phone_number: t.ReadonlyOptional(
    t.String({
      example: '+13125550123',
      description: 'The +E.164 formatted phone number this result is about',
      readOnly: true,
    }),
  ),
  portable: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'Indicates whether this phone number is portable',
      readOnly: true,
    }),
  ),
  record_type: t.ReadonlyOptional(
    t.String({
      example: 'portability_check_result',
      description: 'Identifies the type of the resource.',
      readOnly: true,
    }),
  ),
})

export const PortabilityStatusSchema = t.UnionEnum(['pending', 'confirmed', 'provisional'], {
  example: 'confirmed',
  description:
    'Specifies whether Telnyx is able to confirm portability this number in the United States & Canada. International phone numbers are provisional by default.',
  default: undefined,
})

export const PortingOrderEndUserAdminSchema = t.Object({
  account_number: t.Optional(
    t.String({
      example: '123abc',
      description: "The authorized person's account number with the current service provider",
    }),
  ),
  auth_person_name: t.Optional(
    t.String({
      example: 'Porter McPortersen II',
      description: 'Name of person authorizing the porting order',
    }),
  ),
  billing_phone_number: t.Optional(
    t.String({
      example: 13035551234,
      description: 'Billing phone number associated with these phone numbers',
    }),
  ),
  business_identifier: t.Optional(
    t.String({
      example: 'abc123',
      description: 'European business identification number. Applicable only in the European Union',
    }),
  ),
  entity_name: t.Optional(
    t.String({
      example: 'Porter McPortersen',
      description: 'Person Name or Company name requesting the port',
    }),
  ),
  pin_passcode: t.Optional(
    t.String({
      example: 1234,
      description:
        'PIN/passcode possibly required by the old service provider for extra verification',
    }),
  ),
  tax_identifier: t.Optional(
    t.String({
      example: '1234abcd',
      description: 'European tax identification number. Applicable only in the European Union',
    }),
  ),
})

export const PortingOrderEndUserLocationSchema = t.Object({
  administrative_area: t.Optional(
    t.String({ example: 'IL', description: 'State, province, or similar of billing address' }),
  ),
  country_code: t.Optional(
    t.String({ example: 'US', description: 'ISO3166-1 alpha-2 country code of billing address' }),
  ),
  extended_address: t.Optional(
    t.String({ example: 'Suite 504', description: 'Second line of billing address' }),
  ),
  locality: t.Optional(
    t.String({ example: 'Chicago', description: 'City or municipality of billing address' }),
  ),
  postal_code: t.Optional(
    t.String({ example: 60654, description: 'Postal Code of billing address' }),
  ),
  street_address: t.Optional(
    t.String({ example: '311 W. Superior St', description: 'First line of billing address' }),
  ),
})

export const PortingEndUserSchema = t.Object({
  admin: t.Optional(PortingOrderEndUserAdminSchema),
  location: t.Optional(PortingOrderEndUserLocationSchema),
})

export const PortingOrderActivationSettingsSchema = t.Object({
  activation_status: t.Optional(ActivationStatusSchema),
  fast_port_eligible: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'Indicates whether this porting order is eligible for FastPort',
      readOnly: true,
    }),
  ),
  foc_datetime_actual: t.Optional(
    t.Date({
      example: '2021-03-19T10:07:15.527Z',
      description: 'ISO 8601 formatted Date/Time of the FOC date',
    }),
  ),
  foc_datetime_requested: t.Optional(
    t.Date({
      example: '2021-03-19T10:07:15.527Z',
      description: 'ISO 8601 formatted Date/Time requested for the FOC date',
    }),
  ),
})

export const RemainingNumbersActionSchema = t.UnionEnum(['keep', 'disconnect'], {
  example: 'disconnect',
  description:
    "Remaining numbers can be either kept with their current service provider or disconnected. 'new_billing_telephone_number' is required when 'remaining_numbers_action' is 'keep'.",
  default: undefined,
})

export const PortingOrderTypeSchema = t.UnionEnum(['full', 'partial'], {
  example: 'full',
  description:
    "A port can be either 'full' or 'partial'. When type is 'full' the other attributes should be omitted.",
  default: undefined,
})

export const PortingOrderMiscSchema = t.Object({
  new_billing_phone_number: t.Optional(
    t.String({
      description:
        'New billing phone number for the remaining numbers. Used in case the current billing phone number is being ported to Telnyx. This will be set on your account with your current service provider and should be one of the numbers remaining on that account.',
    }),
  ),
  remaining_numbers_action: t.Optional(RemainingNumbersActionSchema),
  type: t.Optional(PortingOrderTypeSchema),
})

export const PortingOrderPhoneNumberConfigurationSchema = t.Object({
  connection_id: t.Optional(
    t.String({
      example: 'f1486bae-f067-460c-ad43-73a92848f902',
      description: 'identifies the connection to set on the numbers when ported',
    }),
  ),
  emergency_address_id: t.Optional(
    t.String({
      example: 'f1486bae-f067-460c-ad43-73a92848f902',
      description: 'identifies the emergency address to set on the numbers when ported',
    }),
  ),
  messaging_profile_id: t.Optional(
    t.String({
      example: 'f1486bae-f067-460c-ad43-73a92848f901',
      description: 'identifies the messaging profile to set on the numbers when ported',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String({ description: 'Tag to set on the numbers when ported' }), {
      example: ['abc', '123'],
    }),
  ),
})

export const PortingOrderRequirementSchema = t.Object({
  field_type: t.Optional(
    t.Literal('document', {
      example: 'document',
      description: 'Type of value expected on field_value field',
    }),
  ),
  field_value: t.Optional(
    t.String({
      example: '9787fb5f-cbe5-4de4-b765-3303774ee9fe',
      description: 'identifies the document that satisfies this requirement',
    }),
  ),
  record_type: t.Optional(
    t.String({
      example: 'porting_requirement',
      description: 'Identifies the type of the resource.',
    }),
  ),
  requirement_type_id: t.Optional(
    t.String({
      example: '59b0762a-b274-4f76-ac32-4d5cf0272e66',
      description: 'Identifies the requirement type that meets this requirement',
    }),
  ),
})

export const PortingOrdersExceptionTypeSchema = t.Object({
  code: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        example: 'ENTITY_NAME_MISMATCH',
        description: 'Identifier of an exception type',
        default: undefined,
      },
    ),
  ),
  description: t.Optional(
    t.String({
      example: 'Entity name does not match that on the CSR',
      description: 'Description of an exception type',
    }),
  ),
})

export const PortingOrderStatusSchema = t.Object(
  {
    details: t.Optional(
      t.Array(PortingOrdersExceptionTypeSchema, {
        description: "A list of 0 or more details about this porting order's status",
      }),
    ),
    value: t.Optional(
      t.UnionEnum(
        [
          'draft',
          'in-process',
          'submitted',
          'exception',
          'foc-date-confirmed',
          'ported',
          'canceled',
          'cancel-pending',
        ],
        {
          example: 'ported',
          description: 'The current status of the porting order',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Porting order status' },
)

export const PortingOrderUserFeedbackSchema = t.Object({
  user_comment: t.Optional(
    t.String({
      example: 'I loved my experience porting numbers with Telnyx',
      description: 'A comment related to the customer rating.',
    }),
  ),
  user_rating: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description:
        'Once an order is ported, cancellation is requested or the request is canceled, the user may rate their experience',
    }),
  ),
})

export const PortingOrderSchema = t.Object({
  activation_settings: t.Optional(PortingOrderActivationSettingsSchema),
  created_at: t.ReadonlyOptional(
    t.Date({
      example: '2021-03-19T10:07:15.527Z',
      description: 'ISO 8601 formatted date indicating when the resource was created.',
      readOnly: true,
    }),
  ),
  end_user: t.Optional(PortingEndUserSchema),
  id: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      example: 'f1486bae-f067-460c-ad43-73a92848f902',
      description: 'Uniquely identifies this porting order',
      readOnly: true,
    }),
  ),
  misc: t.Optional(PortingOrderMiscSchema),
  old_service_provider_ocn: t.ReadonlyOptional(
    t.String({
      example: 'Unreal Communications',
      description: 'Identifies the old service provider',
      readOnly: true,
    }),
  ),
  phone_number_configuration: t.Optional(PortingOrderPhoneNumberConfigurationSchema),
  porting_phone_numbers_count: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Count of phone numbers associated with this porting order',
      readOnly: true,
    }),
  ),
  record_type: t.ReadonlyOptional(
    t.String({
      example: 'porting_order',
      description: 'Identifies the type of the resource.',
      readOnly: true,
    }),
  ),
  requirements: t.Optional(
    t.Array(PortingOrderRequirementSchema, {
      description: 'List of documentation requirements for porting numbers.',
    }),
  ),
  status: t.Optional(PortingOrderStatusSchema),
  support_key: t.ReadonlyOptional(
    t.String({
      example: '123abc',
      description: 'A key to reference this porting order when contacting Telnyx customer support',
      readOnly: true,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Date({
      example: '2021-03-19T10:07:15.527Z',
      description: 'ISO 8601 formatted date indicating when the resource was created.',
      readOnly: true,
    }),
  ),
  user_feedback: t.Optional(PortingOrderUserFeedbackSchema),
  user_reference: t.Optional(
    t.String({
      example: 'Acct 123abc',
      description: 'A customer-specified reference number for customer bookkeeping purposes',
    }),
  ),
  webhook_url: t.Optional(
    t.String({ format: 'uri', example: 'https://example.com/porting_webhooks' }),
  ),
})

export const PortingOrdersActivationJobSchema = t.Object({
  created_at: t.ReadonlyOptional(
    t.Date({
      example: '2021-03-19T10:07:15.527Z',
      description: 'ISO 8601 formatted date indicating when the resource was created.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      example: 'f1486bae-f067-460c-ad43-73a92848f902',
      description: 'Uniquely identifies this activation job',
      readOnly: true,
    }),
  ),
  record_type: t.ReadonlyOptional(
    t.String({
      example: 'porting_activation_job',
      description: 'Identifies the type of the resource.',
      readOnly: true,
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['created', 'in-process', 'completed', 'failed'], {
      description: 'Specifies the status of this activation job',
      default: undefined,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Date({
      example: '2021-03-19T10:07:15.527Z',
      description: 'ISO 8601 formatted date indicating when the resource was created.',
      readOnly: true,
    }),
  ),
})

export const PortingOrdersCommentSchema = t.Object({
  body: t.Optional(
    t.String({ example: 'Great experience so far', description: 'Body of comment' }),
  ),
  created_at: t.Optional(
    t.Date({
      example: '2021-03-19T10:07:15.527Z',
      description: 'ISO 8601 formatted date indicating when the resource was created.',
    }),
  ),
  id: t.Optional(t.String({ format: 'uuid', example: 'f1486bae-f067-460c-ad43-73a92848f902' })),
  porting_order_id: t.Optional(
    t.String({ format: 'uuid', example: 'f1486bae-f067-460c-ad43-73a92848f902' }),
  ),
  record_type: t.Optional(
    t.String({ example: 'porting_comment', description: 'Identifies the type of the resource.' }),
  ),
  user_type: t.Optional(
    t.UnionEnum(['admin', 'user', 'system'], {
      example: 'user',
      description: 'Indicates whether this comment was created by a Telnyx Admin, user, or system',
      default: undefined,
    }),
  ),
})

export const PortoutCommentSchema = t.Object(
  {
    body: t.String({ example: 'This is a comment', description: 'Comment body' }),
    created_at: t.String({
      example: '2018-02-02T22:25:27.521Z',
      description: 'Comment creation timestamp in ISO 8601 format',
    }),
    id: t.String({ example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0' }),
    portout_id: t.Optional(
      t.String({
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the associated port request',
        default: null,
      }),
    ),
    record_type: t.ReadonlyOptional(
      t.String({
        example: 'portout',
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    user_id: t.String({
      example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      description:
        'Identifies the user who created the comment. Will be null if created by Telnyx Admin',
    }),
  },
  {
    example: {
      body: 'This is a comment',
      created_at: '2018-02-02T22:25:27.521Z',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      portout_id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      record_type: 'portout',
      user_id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
    },
  },
)

export const PortoutDetailsSchema = t.Object(
  {
    carrier_name: t.Optional(
      t.String({ example: 'test', description: 'Carrier the number will be ported out to' }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date of when the portout was created',
      }),
    ),
    foc_date: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted Date/Time of the FOC date',
      }),
    ),
    id: t.Optional(t.String({ example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0' })),
    phone_numbers: t.Optional(
      t.Array(t.String({ description: 'E164 formatted phone number' }), {
        example: ['+35312345678'],
        description: 'Phone numbers associated with this portout',
      }),
    ),
    record_type: t.ReadonlyOptional(
      t.String({
        example: 'portout',
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    requested_foc_date: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted Date/Time of the user requested FOC date',
      }),
    ),
    spid: t.Optional(
      t.String({
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'New service provider spid',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['pending', 'authorized', 'ported', 'rejected', 'rejected-pending', 'canceled'], {
        example: 'rejected',
        description: 'Status of portout request',
        default: undefined,
      }),
    ),
    updated_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date of when the portout was last updated',
      }),
    ),
  },
  {
    example: {
      carrier_name: 'test',
      created_at: '2018-02-02T22:25:27.521Z',
      foc_date: '2018-02-02T22:25:27.521Z',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      phone_numbers: ['+35312345678'],
      record_type: 'portout',
      requested_foc_date: '2018-02-02T22:25:27.521Z',
      spid: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      status: 'pending',
      updated_at: '2018-02-02T22:25:27.521Z',
    },
  },
)

export const PrivateWirelessGatewayStatusSchema = t.Object(
  {
    error_code: t.ReadonlyOptional(
      t.String({
        example: null,
        description:
          'This attribute is an <a href="https://developers.telnyx.com/docs/api/v2/overview#errors">error code</a> related to the failure reason.',
        default: null,
        readOnly: true,
      }),
    ),
    error_description: t.ReadonlyOptional(
      t.String({
        example: null,
        description:
          'This attribute provides a human-readable explanation of why a failure happened.',
        default: null,
        readOnly: true,
      }),
    ),
    value: t.ReadonlyOptional(
      t.UnionEnum(['provisioning', 'provisioned', 'failed', 'decommissioning'], {
        example: 'provisioned',
        description:
          'The current status or failure details of the Private Wireless Gateway. <ul>\n <li><code>provisioning</code> - the Private Wireless Gateway is being provisioned.</li>\n <li><code>provisioned</code> - the Private Wireless Gateway was provisioned and able to receive connections.</li>\n <li><code>failed</code> - the provisioning had failed for a reason and it requires an intervention.</li>\n <li><code>decommissioning</code> - the Private Wireless Gateway is being removed from the network.</li>\n </ul>\n Transitioning between the provisioning and provisioned states may take some time.',
        default: 'provisioning',
        readOnly: true,
      }),
    ),
  },
  { description: 'The current status or failure details of the Private Wireless Gateway.' },
)

export const PrivateWirelessGatewaySchema = t.Object({
  created_at: t.ReadonlyOptional(
    t.String({
      example: '2018-02-02T22:25:27.521Z',
      description: 'ISO 8601 formatted date-time indicating when the resource was created.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
      description: 'Identifies the resource.',
      readOnly: true,
    }),
  ),
  ip_range: t.ReadonlyOptional(
    t.String({
      example: '100.64.1.0/24',
      description: 'IP block used to assign IPs to the SIM cards in the Private Wireless Gateway.',
      default: null,
      readOnly: true,
    }),
  ),
  name: t.Optional(
    t.String({
      example: 'My private wireless gateway',
      description: 'The private wireless gateway name.',
    }),
  ),
  network_id: t.Optional(
    t.String({
      format: 'uuid',
      example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
      description: 'The identification of the related network resource.',
    }),
  ),
  record_type: t.ReadonlyOptional(
    t.String({ example: 'private_wireless_gateway', readOnly: true }),
  ),
  region_code: t.Optional(
    t.String({
      example: 'ashburn-va',
      description: 'The geographical region where the Private Wireless Gateway is deployed to.',
      default: 'ashburn-va',
    }),
  ),
  status: t.Optional(PrivateWirelessGatewayStatusSchema),
  updated_at: t.ReadonlyOptional(
    t.String({
      example: '2018-02-02T22:25:27.521Z',
      description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
      readOnly: true,
    }),
  ),
})

export const PrivateWirelessGatewayRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        example: 'My private wireless gateway',
        description: 'The private wireless gateway name.',
      }),
    ),
    network_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description: 'The identification of the related network resource.',
      }),
    ),
  },
  {
    example: {
      name: 'My private wireless gateway',
      network_id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
    },
  },
)

export const QueueSchema = t.Object(
  {
    average_wait_time_secs: t.Integer({
      maximum: 9007199254740991,
      example: 175,
      description:
        'The average time that the calls currently in the queue have spent waiting, given in seconds.',
    }),
    created_at: t.String({
      example: '2019-01-23T18:10:02.574Z',
      description: 'ISO 8601 formatted date of when the queue was created',
    }),
    current_size: t.Integer({
      maximum: 9007199254740991,
      example: 20,
      description: 'The number of calls currently in the queue',
    }),
    id: t.String({
      example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      description: 'Uniquely identifies the queue',
    }),
    max_size: t.Integer({
      maximum: 9007199254740991,
      example: 50,
      description: 'The maximum number of calls allowed in the queue',
    }),
    name: t.String({ example: 'support', description: 'Name of the queue' }),
    record_type: t.Literal('queue', { example: 'queue' }),
    updated_at: t.String({
      example: '2019-01-23T18:10:02.574Z',
      description: 'ISO 8601 formatted date of when the queue was last updated',
    }),
  },
  {
    example: {
      average_wait_time_secs: 175,
      created_at: '2019-01-23T18:10:02.574Z',
      current_size: 20,
      id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      max_size: 50,
      name: 'support',
      record_type: 'queue',
      updated_at: '2019-01-23T18:10:02.574Z',
    },
    title: 'Queue',
  },
)

export const QueueCallSchema = t.Object(
  {
    call_control_id: t.String({
      example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
      description: 'Unique identifier and token for controlling the call.',
    }),
    call_leg_id: t.String({
      example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
      description: 'ID that is unique to the call and can be used to correlate webhook events',
    }),
    call_session_id: t.String({
      example: '428c31b6-7af4-4bcb-b68e-5013ef9657c1',
      description:
        'ID that is unique to the call session and can be used to correlate webhook events',
    }),
    connection_id: t.String({
      example: '7267xxxxxxxxxxxxxx',
      description: 'Telnyx connection ID used in the call.',
    }),
    enqueued_at: t.String({
      example: '2019-01-23T18:10:02.574Z',
      description: 'ISO 8601 formatted date of when the call was put in the queue',
    }),
    from: t.String({ example: '+35319605860', description: 'Number or SIP URI placing the call.' }),
    queue_id: t.String({
      example: 'ae1626cc-6f42-11ea-becd-02420a0f8b69',
      description: 'Unique identifier of the queue the call is in.',
    }),
    queue_position: t.Integer({
      maximum: 9007199254740991,
      example: 3,
      description: 'Current position of the call in the queue',
    }),
    record_type: t.Literal('queue_call', { example: 'queue_call' }),
    to: t.String({
      example: '+13129457420',
      description: 'Destination number or SIP URI of the call.',
    }),
    wait_time_secs: t.Integer({
      maximum: 9007199254740991,
      example: 272,
      description: 'The time the call has been waiting in the queue, given in seconds',
    }),
  },
  {
    example: {
      call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
      call_leg_id: '2dc6fc34-f9e0-11ea-b68e-02420a0f7768',
      call_session_id: '2dc1b3c8-f9e0-11ea-bc5a-02420a0f7768',
      connection_id: '7267xxxxxxxxxxxxxx',
      enqueued_at: '2019-01-23T18:10:02.574Z',
      from: '+18005550101',
      queue_id: 'ae1626cc-6f42-11ea-becd-02420a0f8b69',
      queue_position: 3,
      record_type: 'queue_call',
      to: '+18005550102',
      wait_time_secs: 145,
    },
    title: 'QueueCall',
  },
)

export const ReadCommentSchema = t.Intersect([
  CommentSchema,
  t.Object({
    read_at: t.ReadonlyOptional(
      t.String({
        example: '2018-01-01T00:00:00.000000Z',
        description: 'An ISO 8901 datetime string for when the comment was read.',
        readOnly: true,
      }),
    ),
  }),
])

export const RecordingSchema = t.Object(
  {
    call_leg_id: t.Optional(
      t.String({
        example: '11111111-5717-4562-b3fc-2c963f66afa6',
        description: 'If a call recording, uniquely identifies the recorded call leg',
      }),
    ),
    call_session_id: t.Optional(
      t.String({
        example: '22222222-5717-4562-b3fc-2c963f66afa6',
        description: 'If a call recording, uniquely identifies the recorded call session',
      }),
    ),
    channels: t.UnionEnum(['single', 'dual'], {
      example: 'single',
      description:
        'When `dual`, final audio file has the first leg on channel A, and the rest on channel B.',
      default: undefined,
    }),
    conference_id: t.Optional(
      t.String({
        example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        description: 'If a conference recording, uniquely identifies the recorded conference',
      }),
    ),
    created_at: t.String({
      example: '2019-01-23T18:10:02.574Z',
      description: 'ISO 8601 formatted date of when the recording was created',
    }),
    download_urls: t.Object(
      {
        mp3: t.Optional(t.String({ description: 'Link to download the recording in mp3 format' })),
        wav: t.Optional(t.String({ description: 'Link to download the recording in wav format' })),
      },
      { description: 'The links to download the recording files' },
    ),
    duration_millis: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 60000,
      description: 'The duration of the recording in milliseconds',
    }),
    id: t.String({
      example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      description: 'Uniquely identifies the recording',
    }),
    record_type: t.Literal('recording', { example: 'recording' }),
    recording_ended_at: t.String({
      example: '2019-01-23T18:10:02.574Z',
      description: 'ISO 8601 formatted date of when the recording ended',
    }),
    recording_started_at: t.String({
      example: '2019-01-23T18:10:02.574Z',
      description: 'ISO 8601 formatted date of when the recording started',
    }),
    source: t.UnionEnum(['conference', 'call'], {
      example: 'conference',
      description: 'The kind of event that led to this recording being created',
      default: undefined,
    }),
    status: t.Literal('completed', {
      example: 'completed',
      description:
        'The status of the recording. Only resources for `completed` recordings are currently supported',
    }),
    updated_at: t.String({
      example: '2019-01-23T18:10:02.574Z',
      description: 'ISO 8601 formatted date of when the recording was last updated',
    }),
  },
  {
    example: {
      call_leg_id: '11111111-5717-4562-b3fc-2c963f66afa6',
      call_session_id: '22222222-5717-4562-b3fc-2c963f66afa6',
      channels: 'single',
      conference_id: '41b9acd4-f4da-4ff5-a85c-e07e90b53f46',
      created_at: '2019-03-29T13:10:00Z',
      download_urls: { mp3: 'https://s3.amazonaws.com/some/path' },
      duration_millis: 50000,
      id: 'dfadada7-af74-47bc-83a4-554275f55f5c',
      record_type: 'recording',
      recording_ended_at: '2019-03-29T12:10:00Z',
      recording_started_at: '2019-03-29T11:10:00Z',
      source: 'conference',
      status: 'completed',
      updated_at: '2019-03-29T14:10:00Z',
    },
    title: 'Recording',
  },
)

export const ReferRequestSchema = t.Object(
  {
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
      }),
    ),
    custom_headers: t.Optional(
      t.Array(CustomSipHeaderSchema, {
        example: [
          { name: 'head_1', value: 'val_1' },
          { name: 'head_2', value: 'val_2' },
        ],
        description: 'Custom headers to be added to the SIP INVITE.',
      }),
    ),
    sip_address: t.String({
      example: 'sip:username@sip.non-telnyx-address.com',
      description: 'The SIP URI to which the call will be referred to.',
    }),
    sip_auth_password: t.Optional(
      t.String({ description: 'SIP Authentication password used for SIP challenges.' }),
    ),
    sip_auth_username: t.Optional(
      t.String({ description: 'SIP Authentication username used for SIP challenges.' }),
    ),
  },
  { example: { sip_address: 'sip:username@sip.non-telnyx-address.com' }, title: 'Refer request' },
)

export const RefreshRoomClientTokenRequestSchema = t.Object({
  refresh_token: t.String({
    example:
      'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
  }),
  token_ttl_secs: t.Optional(
    t.Integer({
      minimum: 10,
      maximum: 3600,
      example: 600,
      description:
        "The time to live in seconds of the Client Token, after that time the Client Token is invalid and can't be used to join a Room.",
      default: 600,
    }),
  ),
})

export const RejectRequestSchema = t.Object(
  {
    cause: t.UnionEnum(['CALL_REJECTED', 'USER_BUSY'], {
      example: 'USER_BUSY',
      description: 'Cause for call rejection.',
      default: undefined,
    }),
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
  },
  {
    example: {
      cause: 'USER_BUSY',
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
    },
    title: 'Reject Request',
  },
)

export const ReplacedLinkClickSchema = t.Object(
  {
    message_id: t.Optional(
      t.String({ format: 'uuid', description: 'The message ID associated with the clicked link.' }),
    ),
    record_type: t.Optional(
      t.String({ example: 'link_clicked', description: 'Identifies the type of the resource.' }),
    ),
    time_clicked: t.Optional(
      t.Date({
        description: 'ISO 8601 formatted date indicating when the message request was received.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short code).',
      }),
    ),
    url: t.Optional(
      t.String({
        example: 'link_clicked',
        description: 'The original link that was sent in the message.',
      }),
    ),
  },
  {
    example: {
      message_id: '7ee4241c-f127-47e5-9c34-3aac291f8058',
      record_type: 'link_clicked',
      time_clicked: '2019-04-01T14:45:45.450Z',
      to: '18445550001',
      url: 'https://telnyx.com',
    },
  },
)

export const ReplacedLinkClickEventSchema = t.Object({ data: t.Optional(ReplacedLinkClickSchema) })

export const ResumeRecordingRequestSchema = t.Object(
  {
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
  },
  { title: 'Pause Recording Request' },
)

export const RetrieveVerificationResponseSchema = t.Object(
  { data: VerificationSchema },
  { title: 'RetrieveVerificationResponse' },
)

export const RoomParticipantSchema = t.Object(
  {
    context: t.Optional(
      t.String({
        example: 'Alice',
        description: 'Context provided to the given participant through the client SDK',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the room participant.',
      }),
    ),
    joined_at: t.Optional(
      t.String({
        example: '2021-03-26T17:51:59.588408Z',
        description: 'ISO 8601 timestamp when the participant joined the session.',
      }),
    ),
    left_at: t.Optional(
      t.String({
        example: '2021-03-26T17:51:59.588408Z',
        description: 'ISO 8601 timestamp when the participant left the session.',
      }),
    ),
    record_type: t.ReadonlyOptional(t.String({ example: 'room_participant', readOnly: true })),
    session_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777b0',
        description: 'Identify the room session that participant is part of.',
      }),
    ),
    updated_at: t.Optional(
      t.String({
        example: '2021-03-26T17:51:59.588408Z',
        description: 'ISO 8601 timestamp when the participant was updated.',
      }),
    ),
  },
  {
    example: {
      context: 'Alice',
      id: '7b61621f-62e0-4aad-ab11-9fd19e272e73',
      joined_at: '2021-04-16T09:46:20.954863Z',
      left_at: '2021-04-16T10:24:55.962200Z',
      record_type: 'room_participant',
      session_id: '7b61621f-5fe4-4aad-ab11-9fd19e272e73',
      updated_at: '2021-04-16T10:24:55.962200Z',
    },
  },
)

export const RoomSessionSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({ example: false, description: 'Shows if the room session is active or not.' }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2021-03-26T17:51:59.588408Z',
        description: 'ISO 8601 timestamp when the room session was created.',
      }),
    ),
    ended_at: t.Optional(
      t.String({
        example: '2021-03-26T17:51:59.588408Z',
        description: 'ISO 8601 timestamp when the room session has ended.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the room session.',
      }),
    ),
    participants: t.Optional(t.Array(RoomParticipantSchema)),
    record_type: t.ReadonlyOptional(t.String({ example: 'room_session', readOnly: true })),
    room_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777b0',
        description: 'Identify the room hosting that room session.',
      }),
    ),
    updated_at: t.Optional(
      t.String({
        example: '2021-03-26T17:51:59.588408Z',
        description: 'ISO 8601 timestamp when the room session was updated.',
      }),
    ),
  },
  {
    example: {
      active: false,
      created_at: '2021-04-16T09:46:20.954863Z',
      ended_at: '2021-04-16T10:24:55.962200Z',
      id: '7b61621f-62e0-4aad-ab11-9fd19e272e73',
      participants: [],
      record_type: 'room_session',
      room_id: '7b61621f-5fe4-4aad-ab11-9fd19e272e73',
      updated_at: '2021-04-16T10:24:55.962200Z',
    },
  },
)

export const RoomSchema = t.Object(
  {
    active_session_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'The identifier of the active room session if any.',
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2021-03-26T17:51:59.588408Z',
        description: 'ISO 8601 timestamp when the room was created.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the room.',
      }),
    ),
    max_participants: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 50,
        description: 'Maximum participants allowed in the room.',
      }),
    ),
    record_type: t.ReadonlyOptional(t.String({ example: 'room', readOnly: true })),
    sessions: t.Optional(t.Array(RoomSessionSchema)),
    unique_name: t.Optional(
      t.String({
        example: 'My room',
        description: 'The unique (within the Telnyx account scope) name of the room.',
      }),
    ),
    updated_at: t.Optional(
      t.String({
        example: '2021-03-26T17:51:59.588408Z',
        description: 'ISO 8601 timestamp when the room was updated.',
      }),
    ),
  },
  {
    example: {
      active_session_id: '7b61621f-62e0-4aad-ab11-9fd19e272e74',
      created_at: '2021-04-16T09:46:20.954863Z',
      id: '7b61621f-62e0-4aad-ab11-9fd19e272e73',
      max_participants: 50,
      record_type: 'room',
      sessions: [
        {
          active: true,
          created_at: '2021-04-16T09:46:20.954863Z',
          id: '7b61621f-62e0-4aad-ab11-9fd19e272e74',
          participants: [],
          record_type: 'room_session',
          room_id: '7b61621f-62e0-4aad-ab11-9fd19e272e73',
          updated_at: '2021-04-16T10:24:55.962200Z',
        },
      ],
      unique_name: 'My Room',
      updated_at: '2021-04-16T10:24:55.962200Z',
    },
  },
)

export const SIMCardSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    iccid: t.ReadonlyOptional(
      t.String({
        example: '89310410106543789301',
        description:
          "The ICCID is the identifier of the specific SIM card/chip. Each SIM is internationally identified by its integrated circuit card identifier (ICCID). ICCIDs are stored in the SIM card's memory and are also engraved or printed on the SIM card body during a process called personalization.\n",
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description: 'Identifies the resource.',
        readOnly: true,
      }),
    ),
    imsi: t.ReadonlyOptional(
      t.String({
        example: 81932214823362980,
        description:
          'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
        readOnly: true,
      }),
    ),
    ipv4: t.ReadonlyOptional(
      t.String({
        example: '192.168.0.0',
        description:
          "The SIM's address in the currently connected network. This IPv4 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
        readOnly: true,
      }),
    ),
    ipv6: t.ReadonlyOptional(
      t.String({
        example: '2001:cdba:0000:0000:0000:0000:3257:9652',
        description:
          "The SIM's address in the currently connected network. This IPv6 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
        readOnly: true,
      }),
    ),
    msisdn: t.ReadonlyOptional(
      t.String({
        example: '+13109976224',
        description:
          "Mobile Station International Subscriber Directory Number (MSISDN) is a number used to identify a mobile phone number internationally. <br/>\nMSISDN is defined by the E.164 numbering plan. It includes a country code and a National Destination Code which identifies the subscriber's operator.\n",
        readOnly: true,
      }),
    ),
    record_type: t.ReadonlyOptional(t.String({ example: 'sim_card', readOnly: true })),
    sim_card_group_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description:
          "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(
        ['registering', 'enabling', 'enabled', 'disabling', 'disabled', 'data_limit_exceeded'],
        {
          example: 'enabled',
          description:
            'The current status of the SIM card. It will be one of the following: <br/>\n<ul>\n <li><code>registering</code> - the card is being registered</li>\n <li><code>enabling</code> - the card is being enabled</li>\n <li><code>enabled</code> - the card is enabled and ready for use</li>\n <li><code>disabling</code> - the card is being disabled</li>\n <li><code>disabled</code> - the card has been disabled and cannot be used</li>\n <li><code>data_limit_exceeded</code> - the card has exceeded its data consumption limit</li>\n</ul>\nTransitioning between the enabled and disabled states may take a period of time.\n',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['personal', 'customers', 'active-customers'],
        description: 'Searchable tags associated with the SIM card',
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  { title: 'SIMCard' },
)

export const SIMCardGroupSchema = t.Object(
  {
    consumed_data: t.Optional(ConsumedDataSchema),
    created_at: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    data_limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2048,
        description: 'Upper limit on the amount of data the SIM cards, within the group, can use.',
      }),
    ),
    default: t.ReadonlyOptional(
      t.Boolean({
        example: true,
        description:
          'Indicates whether the SIM card group is the users default group.<br/>The default group is created for the user and can not be removed.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description: 'Identifies the resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'My Test Group',
        description: 'A user friendly name for the SIM card group.',
      }),
    ),
    private_wireless_gateway_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description: 'The identification of the related Private Wireless Gateway resource.',
        default: null,
      }),
    ),
    record_type: t.ReadonlyOptional(
      t.String({
        example: 'sim_card_group',
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  { title: 'SIMCardGroup' },
)

export const SIMCardGroupActionSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description: 'Identifies the resource.',
        readOnly: true,
      }),
    ),
    record_type: t.ReadonlyOptional(t.String({ example: 'sim_card_group_action', readOnly: true })),
    settings: t.Optional(
      t.Object(
        {
          private_wireless_gateway_id: t.Optional(
            t.String({
              format: 'uuid',
              example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
              description: 'The identification of the related Private Wireless Gateway resource.',
            }),
          ),
        },
        { description: 'A JSON object representation of the action params.' },
      ),
    ),
    sim_card_group_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description: 'The SIM card group identification.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['in-progress', 'completed', 'failed'], {
        example: 'in-progress',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['set_private_wireless_gateway', 'remove_private_wireless_gateway'], {
        example: 'set_private_wireless_gateway',
        description: 'Represents the type of the operation requested.',
        default: undefined,
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'SIMCardGroupAction',
    description:
      'This object represents a SIM card group action request. It allows tracking the current status of an operation that impacts the SIM card group and SIM card in it.',
  },
)

export const SIMCardGroupCreateSchema = t.Object(
  {
    data_limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2048,
        description: 'Upper limit on the amount of data the SIM cards, within the group, can use.',
      }),
    ),
    name: t.String({
      example: 'My Test Group',
      description: 'A user friendly name for the SIM card group.',
    }),
  },
  { title: 'SIMCardGroupCreate' },
)

export const SIMCardGroupPatchSchema = t.Object(
  {
    data_limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2048,
        description: 'Upper limit on the amount of data the SIM cards, within the group, can use.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'My Test Group',
        description: 'A user friendly name for the SIM card group.',
      }),
    ),
  },
  { title: 'SIMCardGroupPatch' },
)

export const SIMCardNetworkPreferenceSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    mobile_operator_networks_preferences: t.Optional(
      MobileOperatorNetworksPreferencesResponseSchema,
    ),
    record_type: t.ReadonlyOptional(
      t.String({ example: 'sim_card_network_preferences', readOnly: true }),
    ),
    sim_card_id: t.Optional(
      t.String({ format: 'uuid', example: '6b14e151-8493-4fa1-8664-1cc4e6d14158' }),
    ),
    updated_at: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  { title: 'SIMCardNetworkPreference' },
)

export const SIMCardNetworkPreferenceWithOTAUpdatesSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    mobile_operator_networks_preferences: t.Optional(
      MobileOperatorNetworksPreferencesResponseSchema,
    ),
    ota_updates: t.Optional(t.Array(CompleteOTAUpdateSchema)),
    record_type: t.ReadonlyOptional(
      t.String({ example: 'sim_card_network_preferences', readOnly: true }),
    ),
    sim_card_id: t.Optional(
      t.String({ format: 'uuid', example: '6b14e151-8493-4fa1-8664-1cc4e6d14158' }),
    ),
    updated_at: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  { title: 'SIMCardNetworkPreferenceWithOTAUpdates' },
)

export const SIMCardOrderSchema = t.Object(
  {
    cost: t.Optional(
      t.Object(
        {
          amount: t.Optional(
            t.String({ example: '2.32', description: 'A string representing the cost amount.' }),
          ),
          currency: t.Optional(
            t.String({ example: 'USD', description: 'Filter by ISO 4217 currency string.' }),
          ),
        },
        {
          example: { amount: '2.52', currency: 'USD' },
          description: 'An object representing the total cost of the order.',
        },
      ),
    ),
    created_at: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was last created.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description: 'Identifies the resource.',
        readOnly: true,
      }),
    ),
    order_address: t.ReadonlyOptional(
      t.Object(
        {
          administrative_area: t.Optional(
            t.String({
              example: 'IL',
              description: 'State or province where the address is located.',
            }),
          ),
          country_code: t.Optional(
            t.String({
              example: 'US',
              description:
                'The mobile operator two-character (ISO 3166-1 alpha-2) origin country code.',
            }),
          ),
          extended_address: t.Optional(
            t.String({
              example: 'Suite 504',
              description: 'Supplemental field for address information.',
            }),
          ),
          id: t.Optional(
            t.String({
              example: '1293384261075731499',
              description: 'Uniquely identifies the address for the order.',
            }),
          ),
          locality: t.Optional(
            t.String({
              example: 'Chicago',
              description: 'The name of the city where the address is located.',
            }),
          ),
          postal_code: t.Optional(
            t.String({ example: '60654', description: 'Postal code for the address.' }),
          ),
          street_address: t.Optional(
            t.String({
              example: '311 W Superior St',
              description: 'The name of the street where the address is located.',
            }),
          ),
        },
        {
          example: {
            administrative_area: 'IL',
            country_code: 'US',
            extended_address: 'Suite 504',
            id: '1293384261075731499',
            locality: 'Chicago',
            postal_code: '60654',
            street_address: '311 W Superior St',
          },
          description:
            'An object representing the address information from when the order was submitted.',
          readOnly: true,
        },
      ),
    ),
    quantity: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 21,
        description: 'The amount of SIM cards requested in the SIM card order.',
      }),
    ),
    record_type: t.ReadonlyOptional(
      t.String({
        example: 'sim_card_order',
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['pending', 'processing', 'ready_to_ship', 'shipped', 'delivered'], {
        example: 'pending',
        description:
          'The current status of the SIM Card order.<ul> <li><code>pending</code> - the order is waiting to be processed.</li> <li><code>processing</code> - the order is currently being processed.</li> <li><code>ready_to_ship</code> - the order is ready to be shipped to the specified <b>address</b>.</li> <li><code>shipped</code> - the order was shipped and is on its way to be delivered to the specified <b>address</b>.</li> <li><code>delivered</code> - the order was delivered to the specified <b>address</b>.</li> </ul>',
        default: undefined,
      }),
    ),
    tracking_url: t.Optional(
      t.String({
        format: 'url',
        example: 'http://www.example.com/',
        description: 'The URL used to get tracking information about the order.',
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was last updated.',
        readOnly: true,
      }),
    ),
  },
  { title: 'SIMCardOrder' },
)

export const SIMCardOrderPreviewSchema = t.Object(
  {
    quantity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 21,
        description: 'The amount of SIM cards requested in the SIM card order.',
      }),
    ),
    record_type: t.ReadonlyOptional(
      t.String({
        example: 'sim_card_order_preview',
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    shipping_cost: t.Optional(
      t.Object({
        amount: t.Optional(
          t.String({ example: '2.32', description: 'A string representing the cost amount.' }),
        ),
        currency: t.Optional(
          t.String({ example: 'USD', description: 'ISO 4217 currency string.' }),
        ),
      }),
    ),
    sim_cards_cost: t.Optional(
      t.Object({
        amount: t.Optional(
          t.String({ example: '2.32', description: 'A string representing the cost amount.' }),
        ),
        currency: t.Optional(
          t.String({ example: 'USD', description: 'ISO 4217 currency string.' }),
        ),
      }),
    ),
    total_cost: t.Optional(
      t.Object({
        amount: t.Optional(
          t.String({ example: '2.32', description: 'A string representing the cost amount.' }),
        ),
        currency: t.Optional(
          t.String({ example: 'USD', description: 'ISO 4217 currency string.' }),
        ),
      }),
    ),
  },
  { title: 'SIMCardOrderPreview' },
)

export const SIMCardPublicIPStatusSchema = t.Object(
  {
    error_code: t.ReadonlyOptional(
      t.String({
        example: null,
        description:
          'This attribute is an <a href="https://developers.telnyx.com/docs/api/v2/overview#errors">error code</a> related to the failure reason.',
        default: null,
        readOnly: true,
      }),
    ),
    error_description: t.ReadonlyOptional(
      t.String({
        example: null,
        description:
          'This attribute provides a human-readable explanation of why a failure happened.',
        default: null,
        readOnly: true,
      }),
    ),
    value: t.ReadonlyOptional(
      t.UnionEnum(['provisioning', 'provisioned', 'failed', 'decommissioning'], {
        example: 'provisioned',
        description:
          "The current status or failure details of the SIM card's public IP. <ul>\n <li><code>provisioning</code> - the IP is being provisioned.</li>\n <li><code>provisioned</code> - the IP was provisioned and the SIM is reachable on the public internet.</li>\n <li><code>failed</code> - the provisioning had failed for a reason and it requires an intervention.</li>\n <li><code>decommissioning</code> - the public IP is being removed from the SIM card.</li>\n </ul>\n Transitioning between the provisioning and provisioned states may take some time.",
        default: 'provisioning',
        readOnly: true,
      }),
    ),
  },
  { description: "The current status or failure details of the SIM card's public IP." },
)

export const SIMCardPublicIPSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    ip: t.ReadonlyOptional(
      t.String({
        example: '192.168.0.0',
        description:
          'The provisioned IP address. This attribute will only be available when underlying resource status is in a "provisioned" status.',
        default: null,
        readOnly: true,
      }),
    ),
    record_type: t.ReadonlyOptional(t.String({ example: 'sim_card_public_ip', readOnly: true })),
    sim_card_id: t.Optional(
      t.String({ format: 'uuid', example: '6b14e151-8493-4fa1-8664-1cc4e6d14158' }),
    ),
    status: t.Optional(SIMCardPublicIPStatusSchema),
    type: t.ReadonlyOptional(
      t.Literal('ipv4', { example: 'ipv4', default: 'ipv4', readOnly: true }),
    ),
    updated_at: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  { title: 'SIMCardPublicIP' },
)

export const SIMCardRegistrationSchema = t.Object(
  {
    registration_codes: t.Array(t.String(), {
      example: ['0000000001', '0000000002', '0000000003'],
    }),
    sim_card_group_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description:
          "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['enabled', 'disabled', 'standby'], {
        example: 'standby',
        description: 'Status on which the SIM card will be set after being successful registered.',
        default: 'enabled',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['personal', 'customers', 'active-customers'],
        description: 'Searchable tags associated with the SIM card',
      }),
    ),
  },
  { title: 'SIMCardRegistration' },
)

export const SIMCardRegistrationCodeValidationSchema = t.Object({
  invalid_detail: t.Optional(
    t.Union([
      t.String({
        example: 'This code has already been used.',
        description: 'The validation message',
      }),
      t.Null(),
    ]),
  ),
  record_type: t.Optional(t.String({ example: 'sim_card_registration_code_validation' })),
  registration_code: t.Optional(
    t.String({ example: 123456789, description: 'The 10-digit SIM card registration code' }),
  ),
  valid: t.Optional(
    t.Boolean({
      example: false,
      description: 'The attribute that denotes whether the code is valid or not',
    }),
  ),
})

export const SIMCardRegistrationCodeValidationsSchema = t.Object({
  data: t.Optional(t.Array(SIMCardRegistrationCodeValidationSchema)),
})

export const SendDTMFRequestSchema = t.Object(
  {
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
    digits: t.String({
      example: '1www2WABCDw9',
      description:
        'DTMF digits to send. Valid digits are 0-9, A-D, *, and #. Pauses can be added using w (0.5s) and W (1s).',
    }),
    duration_millis: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 500,
        description:
          'Specifies for how many milliseconds each digit will be played in the audio stream. Ranges from 100 to 500ms',
        default: 250,
      }),
    ),
  },
  {
    example: {
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      digits: '1www2WABCDw9',
      duration_millis: 500,
    },
    title: 'Send DTMF Request',
  },
)

export const SendFaxMultipartRequestSchema = t.Object(
  {
    connection_id: t.String({
      example: '234423',
      description: 'The connection ID to send the fax with.',
    }),
    contents: t.File({
      description: 'The file you want to upload. The maximum allowed size is 20 MB.',
    }),
    from: t.String({
      example: '+13125790015',
      description: 'The phone number, in E.164 format, the fax will be sent from.',
    }),
    quality: t.Optional(
      t.String({
        example: 'high',
        description: 'The quality of the fax. Can be normal, high, very_high.',
        default: 'high',
      }),
    ),
    store_media: t.Optional(
      t.Boolean({ description: 'Should fax media be stored on temporary URL.', default: false }),
    ),
    to: t.String({
      example: '+13127367276',
      description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI.',
    }),
  },
  { title: 'Send fax multipart request' },
)

export const SendFaxRequestSchema = t.Object(
  {
    connection_id: t.String({
      example: '234423',
      description: 'The connection ID to send the fax with.',
    }),
    from: t.String({
      example: '+13125790015',
      description: 'The phone number, in E.164 format, the fax will be sent from.',
    }),
    media_name: t.Optional(
      t.String({
        example: 'my_media_uploaded_to_media_storage_api',
        description:
          "The media_name of a file to be used for the fax's media. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. media_url and media_name can't be submitted together.",
      }),
    ),
    media_url: t.Optional(
      t.String({
        example: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        description:
          "The URL to the PDF used for the fax's media. media_url and media_name can't be submitted together.",
      }),
    ),
    quality: t.Optional(
      t.String({
        example: 'high',
        description: 'The quality of the fax. Can be normal, high, very_high.',
        default: 'high',
      }),
    ),
    store_media: t.Optional(
      t.Boolean({
        description:
          "Should fax media be stored on temporary URL. It does not support media_name, they can't be submitted together.",
        default: false,
      }),
    ),
    to: t.String({
      example: '+13127367276',
      description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI.',
    }),
  },
  { title: 'Send fax request' },
)

export const ShortCodeSchema = t.Object(
  {
    country_code: t.ReadonlyOptional(
      t.String({
        pattern: '^[A-Z]{2}$',
        example: 'US',
        description: 'ISO 3166-1 alpha-2 country code.',
        readOnly: true,
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Identifies the type of resource.', readOnly: true }),
    ),
    messaging_profile_id: t.Union([
      t.String({ description: 'Unique identifier for a messaging profile.' }),
      t.Null(),
    ]),
    record_type: t.ReadonlyOptional(
      t.Literal('short_code', {
        example: 'short_code',
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    short_code: t.ReadonlyOptional(
      t.String({ description: 'Short digit sequence used to address messages.', readOnly: true }),
    ),
    updated_at: t.ReadonlyOptional(
      t.Date({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    example: {
      country_code: 'US',
      created_at: '2019-01-23T18:10:02.574Z',
      id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      messaging_profile_id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      record_type: 'short_code',
      short_code: '12345',
      updated_at: '2019-01-23T18:10:02.574Z',
    },
  },
)

export const SimCardOrderCreateSchema = t.Object(
  {
    address_id: t.String({
      example: '1293384261075731499',
      description: 'Uniquely identifies the address for the order.',
    }),
    quantity: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 23,
      description: 'The amount of SIM cards to order.',
    }),
  },
  { title: 'SimCardOrderCreate' },
)

export const SimpleSIMCardSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    iccid: t.ReadonlyOptional(
      t.String({
        example: '89310410106543789301',
        description:
          "The ICCID is the identifier of the specific SIM card/chip. Each SIM is internationally identified by its integrated circuit card identifier (ICCID). ICCIDs are stored in the SIM card's memory and are also engraved or printed on the SIM card body during a process called personalization.\n",
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description: 'Identifies the resource.',
        readOnly: true,
      }),
    ),
    imsi: t.ReadonlyOptional(
      t.String({
        example: 81932214823362980,
        description:
          'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
        readOnly: true,
      }),
    ),
    msisdn: t.ReadonlyOptional(
      t.String({
        example: '+13109976224',
        description:
          "Mobile Station International Subscriber Directory Number (MSISDN) is a number used to identify a mobile phone number internationally. <br/>\nMSISDN is defined by the E.164 numbering plan. It includes a country code and a National Destination Code which identifies the subscriber's operator.\n",
        readOnly: true,
      }),
    ),
    record_type: t.ReadonlyOptional(t.String({ example: 'sim_card', readOnly: true })),
    sim_card_group_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description:
          "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(
        ['registering', 'enabling', 'enabled', 'disabling', 'disabled', 'data_limit_exceeded'],
        {
          example: 'enabled',
          description:
            'The current status of the SIM card. It will be one of the following: <br/>\n<ul>\n <li><code>registering</code> - the card is being registered</li>\n <li><code>enabling</code> - the card is being enabled</li>\n <li><code>enabled</code> - the card is enabled and ready for use</li>\n <li><code>disabling</code> - the card is being disabled</li>\n <li><code>disabled</code> - the card has been disabled and cannot be used</li>\n <li><code>data_limit_exceeded</code> - the card has exceeded its data consumption limit</li>\n</ul>\nTransitioning between the enabled and disabled states may take a period of time.\n',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['personal', 'customers', 'active-customers'],
        description: 'Searchable tags associated with the SIM card',
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  { title: 'SIMCard' },
)

export const SimplifiedOTAUpdateSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description: 'Identifies the resource.',
        readOnly: true,
      }),
    ),
    record_type: t.ReadonlyOptional(t.String({ example: 'ota_update', readOnly: true })),
    sim_card_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description: 'The identification UUID of the related SIM card resource.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['in-progress', 'completed', 'failed'], {
        example: 'in-progress',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.Literal('sim_card_network_preferences', {
        example: 'sim_card_network_preferences',
        description:
          'Represents the type of the operation requested. This will relate directly to the source of the request.',
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'OTAUpdate',
    description:
      'This object represents an Over the Air (OTA) update request. It allows tracking the current status of a operation that apply settings in a particular SIM card. <br/><br/>',
  },
)

export const SpeakRequestSchema = t.Object(
  {
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
    language: t.UnionEnum(
      [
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
      ],
      { example: 'en-US', description: 'The language you want spoken.', default: undefined },
    ),
    payload: t.String({
      example: 'Say this on the call',
      description:
        'The text or SSML to be converted into speech. There is a 5,000 character limit.',
    }),
    payload_type: t.Optional(
      t.UnionEnum(['text', 'ssml'], {
        example: 'ssml',
        description:
          'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
        default: 'text',
      }),
    ),
    service_level: t.Optional(
      t.UnionEnum(['basic', 'premium'], {
        example: 'premium',
        description:
          'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
        default: 'premium',
      }),
    ),
    stop: t.Optional(
      t.String({
        example: 'current',
        description:
          'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
        default: null,
      }),
    ),
    voice: t.UnionEnum(['male', 'female'], {
      example: 'female',
      description: 'The gender of the voice used to speak back the text.',
      default: undefined,
    }),
  },
  {
    example: {
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      language: 'arb',
      payload: 'Say this on the call',
      payload_type: 'text',
      service_level: 'basic',
      stop: 'current',
      voice: 'female',
    },
    title: 'Speak Request',
  },
)

export const StartForkingRequestSchema = t.Object(
  {
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
    rx: t.Optional(
      t.String({
        example: '192.0.2.1:9000',
        description:
          "The network target, <udp:ip_address:port>, where the call's incoming RTP media packets should be forwarded.",
      }),
    ),
    stream_type: t.Optional(
      t.UnionEnum(['raw', 'decrypted'], {
        example: 'decrypted',
        description:
          'Optionally specify a media type to stream. If `decrpyted` selected, Telnyx will decrypt incoming SIP media before forking to the target. `rx` and `tx` are required fields if `decrypted` selected.',
        default: 'raw',
      }),
    ),
    target: t.Optional(
      t.String({
        example: 'udp:192.0.2.1:9000',
        description:
          "The network target, <udp:ip_address:port>, where the call's RTP media packets should be forwarded. Both incoming and outgoing media packets will be delivered to the specified target, and information about the stream will be included in the encapsulation protocol header, including the direction (0 = inbound; 1 = outbound), leg (0 = A-leg; 1 = B-leg), and call_leg_id.",
      }),
    ),
    tx: t.Optional(
      t.String({
        example: '192.0.2.1:9001',
        description:
          "The network target, <udp:ip_address:port>, where the call's outgoing RTP media packets should be forwarded.",
      }),
    ),
  },
  {
    example: {
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      rx: '192.0.2.1:9000',
      target: 'udp:192.0.2.1:9000',
      tx: '192.0.2.1:9001',
    },
    title: 'Start Forking Request',
  },
)

export const StartRecordingRequestSchema = t.Object(
  {
    channels: t.UnionEnum(['single', 'dual'], {
      example: 'single',
      description:
        'When `dual`, final audio file will be stereo recorded with the first leg on channel A, and the rest on channel B.',
      default: undefined,
    }),
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
    format: t.UnionEnum(['wav', 'mp3'], {
      example: 'mp3',
      description:
        'The audio file format used when storing the call recording. Can be either `mp3` or `wav`.',
      default: undefined,
    }),
    max_length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 100,
        description:
          'Defines the maximum length for the recording in seconds. Minimum value is 0. Maximum value is 14400. Default is 0 (infinite)',
        default: 0,
      }),
    ),
    play_beep: t.Optional(
      t.Boolean({
        example: true,
        description: 'If enabled, a beep sound will be played at the start of a recording.',
      }),
    ),
  },
  {
    example: {
      channels: 'single',
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      format: 'wav',
      max_length: 0,
      play_beep: true,
    },
    title: 'Start Recording Request',
  },
)

export const StopForkingRequestSchema = t.Object(
  {
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
  },
  {
    example: {
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
    },
    title: 'Stop Forking Request',
  },
)

export const StopGatherRequestSchema = t.Object(
  {
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
  },
  {
    example: {
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
    },
    title: 'Stop Gather Request',
  },
)

export const StopRecordingRequestSchema = t.Object(
  {
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
  },
  {
    example: {
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
    },
    title: 'Stop Recording Request',
  },
)

export const SubNumberOrderSchema = t.Object({
  country_code: t.ReadonlyOptional(t.String({ example: 'US', readOnly: true })),
  created_at: t.ReadonlyOptional(
    t.String({
      example: '2018-01-01T00:00:00.000000Z',
      description: 'An ISO 8901 datetime string denoting when the number order was created.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(
    t.String({ format: 'uuid', example: '12ade33a-21c0-473b-b055-b3c836e1c292', readOnly: true }),
  ),
  order_request_id: t.ReadonlyOptional(
    t.String({ format: 'uuid', example: '12ade33a-21c0-473b-b055-b3c836e1c293', readOnly: true }),
  ),
  phone_number_type: t.Optional(
    t.UnionEnum(['local', 'toll-free', 'mobile', 'national', 'shared-cost'], {
      example: 'local',
      default: undefined,
    }),
  ),
  phone_numbers_count: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The count of phone numbers in the number order.',
      readOnly: true,
    }),
  ),
  record_type: t.ReadonlyOptional(t.String({ example: 'sub_number_order', readOnly: true })),
  regulatory_requirements: t.Optional(t.Array(SubNumberOrderRegulatoryRequirementSchema)),
  requirements_met: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'True if all requirements are met for every phone number, false otherwise.',
      readOnly: true,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.String({
      example: '2018-01-01T00:00:00.000000Z',
      description: 'An ISO 8901 datetime string for when the number order was updated.',
      readOnly: true,
    }),
  ),
  user_id: t.Optional(
    t.String({ format: 'uuid', example: 'd70873cd-7c98-401a-81b6-b1ae08246995' }),
  ),
})

export const TelephonyCredentialSchema = t.Object(
  {
    created_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO-8601 formatted date indicating when the resource was created.',
      }),
    ),
    expired: t.Optional(t.Boolean({ description: 'Defaults to false' })),
    expires_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO-8601 formatted date indicating when the resource will expire.',
      }),
    ),
    id: t.Optional(
      t.String({
        example: 'c215ade3-0d39-418e-94be-c5f780760199',
        description: 'Identifies the resource.',
      }),
    ),
    name: t.Optional(t.String()),
    record_type: t.Optional(
      t.String({ example: 'credential', description: 'Identifies the type of the resource.' }),
    ),
    resource_id: t.Optional(
      t.String({
        example: 'connection:1234567890',
        description: 'Identifies the resource this credential is associated with.',
      }),
    ),
    sip_password: t.Optional(
      t.String({
        example: 'a92dbcfb60184a8cb330b0acb2f7617b',
        description: 'The randomly generated SIP password for the credential.',
      }),
    ),
    sip_username: t.Optional(
      t.String({
        example: 'gencrednCvHU5IYpSBPPsXI2iQsDX',
        description: 'The randomly generated SIP username for the credential.',
      }),
    ),
    updated_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO-8601 formatted date indicating when the resource was updated.',
      }),
    ),
  },
  {
    example: {
      created_at: '2020-06-18T21:32:38',
      expired: 'false',
      expires_at: '2042-06-18T21:32:38',
      id: 'c215ade3-0d39-418e-94be-c5f780760199',
      name: '2020-06-18 21:32:38.917732Z',
      record_type: 'credential',
      resource_id: 'connection:804252963366242252',
      sip_password: 'a92dbcfb60184a8cb330b0acb2f7617b',
      sip_username: 'gencrednCvHU5IYpSBPPsXI2iQsDX',
      updated_at: '2020-06-18T21:32:38.000Z',
      user_id: 'user-id',
    },
    title: 'On-demand Credential',
  },
)

export const TelephonyCredentialCreateRequestSchema = t.Object(
  {
    connection_id: t.String({
      example: '1234567890',
      description: 'Identifies the Credential Connection this credential is associated with.',
    }),
    expires_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO-8601 formatted date indicating when the credential will expire.',
      }),
    ),
    name: t.Optional(t.String()),
    tag: t.Optional(
      t.String({
        example: 'some_tag',
        description:
          'Tags a credential to filter for bulk operations. A single tag can hold at maximum 1000 credentials.',
      }),
    ),
  },
  {
    example: { connection_id: '1234567890', name: 'My-new-credential' },
    title: 'TelephonyCredentialCreateRequest',
  },
)

export const TelephonyCredentialUpdateRequestSchema = t.Object(
  {
    connection_id: t.Optional(
      t.String({
        example: '987654321',
        description: 'Identifies the Credential Connection this credential is associated with.',
      }),
    ),
    expires_at: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO-8601 formatted date indicating when the credential will expire.',
      }),
    ),
    name: t.Optional(t.String()),
    tag: t.Optional(
      t.String({
        example: 'some_tag',
        description:
          'Tags a credential to filter for bulk operations. A single tag can hold at maximum 1000 credentials.',
      }),
    ),
  },
  {
    example: { connection_id: '987654321', name: 'My-new-updated-credential' },
    title: 'TelephonyCredentialUpdateRequest',
  },
)

export const UpdatedAtSchema = t.String({
  example: '2020-02-03T22:25:27.521Z',
  title: 'Updated At',
  description: 'ISO 8601 formatted date indicating when the resource was updated.',
})

export const TexmlApplicationSchema = t.Object(
  {
    active: t.Optional(ConnectionActiveSchema),
    anchorsite_override: t.Optional(AnchorsiteOverrideSchema),
    created_at: t.Optional(CreatedAtSchema),
    dtmf_type: t.Optional(DtmfTypeSchema),
    first_command_timeout: t.Optional(FirstCommandTimeoutSchema),
    first_command_timeout_secs: t.Optional(FirstCommandTimeoutSecsSchema),
    friendly_name: t.Optional(ApplicationNameSchema),
    id: t.Optional(IntIdSchema),
    inbound: t.Optional(
      t.Object({
        channel_limit: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
            default: null,
          }),
        ),
        sip_subdomain: t.Optional(
          t.String({
            example: 'example',
            description:
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            default: null,
          }),
        ),
        sip_subdomain_receive_settings: t.Optional(
          t.UnionEnum(['only_my_connections', 'from_anyone'], {
            example: 'only_my_connections',
            description:
              'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
            default: 'from_anyone',
          }),
        ),
      }),
    ),
    outbound: t.Optional(
      t.Object({
        channel_limit: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
            default: null,
          }),
        ),
        outbound_voice_profile_id: t.Optional(OutboundVoiceProfileIdSchema),
      }),
    ),
    record_type: t.Optional(
      t.String({
        example: 'texml_application',
        description: 'Identifies the type of the resource.',
      }),
    ),
    status_callback: t.Optional(
      t.String({
        format: 'url',
        example: 'https://example.com',
        description:
          'URL for Telnyx to send requests to containing information about call progress events.',
        default: null,
      }),
    ),
    status_callback_method: t.Optional(
      t.UnionEnum(['get', 'post'], {
        example: 'get',
        description:
          'HTTP request method Telnyx should use when requesting the status_callback URL.',
        default: 'post',
      }),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
    voice_fallback_url: t.Optional(
      t.String({
        format: 'url',
        example: 'https://fallback.example.com',
        description:
          'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
        default: null,
      }),
    ),
    voice_method: t.Optional(
      t.UnionEnum(['get', 'post'], {
        example: 'get',
        description:
          "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
        default: 'post',
      }),
    ),
    voice_url: t.Optional(
      t.String({
        format: 'url',
        example: 'https://example.com',
        description: 'URL to which Telnyx will deliver your XML Translator webhooks.',
      }),
    ),
  },
  {
    example: {
      active: false,
      anchorsite_override: 'Amsterdam, Netherlands',
      created_at: '2020-02-02T22:25:27.521Z',
      dtmf_type: 'Inband',
      first_command_timeout: true,
      first_command_timeout_secs: 10,
      friendly_name: 'call-router',
      id: '1293384261075731499',
      inbound: {
        channel_limit: 10,
        sip_subdomain: 'example',
        sip_subdomain_receive_settings: 'only_my_connections',
      },
      outbound: { channel_limit: 10, outbound_voice_profile_id: '1293384261075731499' },
      record_type: 'texml_application',
      status_callback: 'https://example.com',
      status_callback_method: 'get',
      updated_at: '2020-02-03T22:25:27.521Z',
      voice_fallback_url: 'https://fallback.example.com',
      voice_method: 'get',
      voice_url: 'https://example.com',
    },
    title: 'Texml Application',
  },
)

export const TranscriptionSchema = t.Object(
  {
    event_type: t.Optional(
      t.Literal('call.transcription', {
        example: 'call.transcription',
        description: 'The type of event being delivered.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Identifies the type of resource.',
      }),
    ),
    occurred_at: t.Optional(
      t.Date({
        example: '2018-02-02T22:25:27.521992Z',
        description: 'ISO 8601 datetime of when the event occurred.',
      }),
    ),
    payload: t.Optional(
      t.Object({
        call_control_id: t.Optional(
          t.String({
            example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
            description: 'Unique identifier and token for controlling the call.',
          }),
        ),
        call_leg_id: t.Optional(
          t.String({
            example: '428c31b6-7af4-4bcb-b7f5-5013ef9657c1',
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
          }),
        ),
        call_session_id: t.Optional(
          t.String({
            example: '428c31b6-abf3-3bc1-b7f4-5013ef9657c1',
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
          }),
        ),
        client_state: t.Optional(
          t.String({
            example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
          }),
        ),
        connection_id: t.Optional(
          t.String({
            example: '7267xxxxxxxxxxxxxx',
            description: 'Telnyx connection ID used in the call.',
          }),
        ),
        transcription_data: t.Optional(
          t.Object({
            confidence: t.Optional(
              t.Number({
                format: 'double',
                example: 0.977219,
                description: 'Speech recognition confidence level.',
              }),
            ),
            transcript: t.Optional(
              t.String({ example: 'hello this is a test speech', description: 'Recognized text.' }),
            ),
          }),
        ),
      }),
    ),
    record_type: t.Optional(
      t.Literal('event', { example: 'event', description: 'Identifies the type of the resource.' }),
    ),
  },
  {
    example: {
      event_type: 'call.transcription',
      id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      occurred_at: '2018-02-02T22:25:27.521992Z',
      payload: {
        call_control_id: 'v2:7subYr8fLrXmaAXm8egeAMpoSJ72J3SGPUuome81-hQuaKRf9b7hKA',
        call_leg_id: '5ca81340-5beb-11eb-ae45-02420a0f8b69',
        call_session_id: '5ca81eee-5beb-11eb-ba6c-02420a0f8b69',
        client_state: null,
        connection_id: '1240401930086254526',
        transcription_data: { confidence: 0.977219, transcript: 'hello this is a test speech' },
      },
      record_type: 'event',
    },
    title: 'Transcription',
  },
)

export const TranscriptionEventSchema = t.Object(
  { data: t.Optional(TranscriptionSchema) },
  { title: 'Transcription Event' },
)

export const TranscriptionStartRequestSchema = t.Object(
  {
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
    language: t.Optional(
      t.UnionEnum(['de', 'en', 'es', 'fr', 'it', 'pl'], {
        example: 'en',
        description: 'Language to use for speech recognition',
        default: 'en',
      }),
    ),
  },
  {
    example: {
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      language: 'en',
    },
    title: 'Transcription start request',
  },
)

export const TranscriptionStopRequestSchema = t.Object(
  {
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
  },
  {
    example: {
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
    },
    title: 'Transcription stop request',
  },
)

export const TransferCallRequestSchema = t.Object(
  {
    answering_machine_detection: t.Optional(
      t.UnionEnum(['detect', 'detect_beep', 'detect_words', 'greeting_end', 'disabled'], {
        description:
          "Enables Answering Machine Detection. When a call is answered, Telnyx runs real-time detection to determine if it was picked up by a human or a machine and sends an `call.machine.detection.ended` webhook with the analysis result. If 'greeting_end' or 'detect_words' is used and a 'machine' is detected, you will receive another 'call.machine.greeting.ended' webhook when the answering machine greeting ends with a beep or silence. If `detect_beep` is used, you will only receive 'call.machine.greeting.ended' if a beep is detected.",
        default: 'disabled',
      }),
    ),
    answering_machine_detection_config: t.Optional(
      t.Object(
        {
          after_greeting_silence_millis: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 1000,
              description:
                'Silence duration threshold after a greeting message or voice for it be considered human.',
              default: 800,
            }),
          ),
          between_words_silence_millis: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 100,
              description: 'Maximum threshold for silence between words.',
              default: 50,
            }),
          ),
          greeting_duration_millis: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 1500,
              description:
                'Maximum threshold of a human greeting. If greeting longer than this value, considered machine.',
              default: 3500,
            }),
          ),
          greeting_silence_duration_millis: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 2000,
              description:
                'If machine already detected, maximum threshold for silence between words. If exceeded, the greeting is considered ended.',
              default: 1500,
            }),
          ),
          greeting_total_analysis_time_millis: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 7500,
              description:
                'If machine already detected, maximum timeout threshold to determine the end of the machine greeting.',
              default: 5000,
            }),
          ),
          initial_silence_millis: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 1800,
              description:
                'If initial silence duration is greater than this value, consider it a machine.',
              default: 3500,
            }),
          ),
          maximum_number_of_words: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 3,
              description:
                'If number of detected words is greater than this value, consder it a machine.',
              default: 5,
            }),
          ),
          maximum_word_length_millis: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 2000,
              description:
                'If a single word lasts longer than this threshold, consider it a machine.',
              default: 3500,
            }),
          ),
          silence_threshold: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 512,
              description: 'Minimum noise threshold for any analysis.',
              default: 256,
            }),
          ),
          total_analysis_time_millis: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 5000,
              description: 'Maximum timeout threshold for overall detection.',
              default: 3500,
            }),
          ),
        },
        {
          description:
            "Optional configuration parameters to modify 'answering_machine_detection' performance.",
        },
      ),
    ),
    audio_url: t.Optional(
      t.String({
        example: 'http://example.com/message.wav',
        description:
          'The URL of a file to be played back when the transfer destination answers before bridging the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
      }),
    ),
    client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      }),
    ),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      }),
    ),
    custom_headers: t.Optional(
      t.Array(CustomSipHeaderSchema, {
        example: [
          { name: 'head_1', value: 'val_1' },
          { name: 'head_2', value: 'val_2' },
        ],
        description: 'Custom headers to be added to the SIP INVITE.',
      }),
    ),
    from: t.Optional(
      t.String({
        example: '+18005550101',
        description:
          'The `from` number to be used as the caller id presented to the destination (`to` number). The number should be in +E164 format. This attribute will default to the `from` number of the original call if omitted.',
      }),
    ),
    from_display_name: t.Optional(
      t.String({
        example: 'Company Name',
        description:
          'The `from_display_name` string to be used as the caller id name (SIP From Display Name) presented to the destination (`to` number). The string should have a maximum of 128 characters, containing only letters, numbers, spaces, and -_~!.+ special characters. If ommited, the display name will be the same as the number in the `from` field.',
      }),
    ),
    media_name: t.Optional(
      t.String({
        example: 'my_media_uploaded_to_media_storage_api',
        description:
          'The media_name of a file to be played back when the transfer destination answers before bridging the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
      }),
    ),
    sip_auth_password: t.Optional(
      t.String({
        example: 'password',
        description: 'SIP Authentication password used for SIP challenges.',
      }),
    ),
    sip_auth_username: t.Optional(
      t.String({
        example: 'username',
        description: 'SIP Authentication username used for SIP challenges.',
      }),
    ),
    target_leg_client_state: t.Optional(
      t.String({
        example: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        description:
          'Use this field to add state to every subsequent webhook for the new leg. It must be a valid Base-64 encoded string.',
      }),
    ),
    time_limit_secs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 600,
        description:
          'Sets the maximum duration of a Call Control Leg in seconds. If the time limit is reached, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `time_limit` will be sent. For example, by setting a time limit of 120 seconds, a Call Leg will be automatically terminated two minutes after being answered. The default time limit is 14400 seconds or 4 hours and this is also the maximum allowed call length.',
        default: 14400,
      }),
    ),
    timeout_secs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 60,
        description:
          'The number of seconds that Telnyx will wait for the call to be answered by the destination to which it is being transferred. If the timeout is reached before an answer is received, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `timeout` will be sent. Minimum value is 5 seconds. Maximum value is 120 seconds.',
        default: 30,
      }),
    ),
    to: t.String({
      example: '+18005550100 or sip:username@sip.telnyx.com',
      description: 'The DID or SIP URI to dial out and bridge to the given call.',
    }),
    webhook_url: t.Optional(
      t.String({
        example: 'https://www.example.com/server-b/',
        description:
          'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
      }),
    ),
    webhook_url_method: t.Optional(
      t.UnionEnum(['POST', 'GET'], {
        example: 'GET',
        description: 'HTTP request type used for `webhook_url`.',
        default: 'POST',
      }),
    ),
  },
  {
    example: {
      answering_machine_detection: 'detect',
      answering_machine_detection_config: {
        after_greeting_silence_millis: 1000,
        between_words_silence_millis: 1000,
        greeting_duration_millis: 1000,
        greeting_silence_duration_millis: 2000,
        greeting_total_analysis_time_millis: 50000,
        initial_silence_millis: 1000,
        maximum_number_of_words: 1000,
        maximum_word_length_millis: 2000,
        silence_threshold: 512,
        total_analysis_time_millis: 5000,
      },
      audio_url: 'http://www.example.com/sounds/greeting.wav',
      client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      custom_headers: [
        { name: 'head_1', value: 'val_1' },
        { name: 'head_2', value: 'val_2' },
      ],
      from: '+18005550101',
      from_display_name: 'Company Name',
      sip_auth_password: 'password',
      sip_auth_username: 'username',
      timeout_limit_secs: 60,
      timeout_secs: 60,
      to: '+18005550100 or sip:username@sip.telnyx.com',
      webhook_url: 'https://www.example.com/server-b/',
      webhook_url_method: 'POST',
    },
    title: 'Transfer Call Request',
  },
)

export const UnprocessableEntityErrorSchema = t.Object({
  code: t.String(),
  detail: t.Optional(t.String()),
  meta: t.Optional(t.Object({})),
  source: t.Optional(
    t.Object({
      parameter: t.Optional(
        t.String({ description: 'Indicates which query parameter caused the error.' }),
      ),
      pointer: t.Optional(
        t.String({
          format: 'json-pointer',
          description: 'JSON pointer (RFC6901) to the offending entity.',
        }),
      ),
    }),
  ),
  title: t.String(),
})

export const UpdateAuthenticationProviderRequestSchema = t.Object(
  {
    active: t.Optional(ActiveSchema),
    name: t.Optional(Name2Schema),
    settings: t.Optional(SettingsSchema),
    settings_url: t.Optional(SettingsUrlSchema),
    short_name: t.Optional(ShortNameSchema),
  },
  {
    example: {
      active: true,
      name: 'Okta',
      settings: {
        idp_cert_fingerprint: '13:38:C7:BB:C9:FF:4A:70:38:3A:E3:D9:5C:CD:DB:2E:50:1E:80:A7',
        idp_cert_fingerprint_algorithm: 'sha1',
        idp_entity_id: 'https://myorg.myidp.com/saml/metadata',
        idp_sso_target_url: 'https://myorg.myidp.com/trust/saml2/http-post/sso',
      },
      short_name: 'myorg',
    },
    title: 'Update Authentication Provider Request',
  },
)

export const UpdateBillingGroupSchema = t.Object(
  { name: t.Optional(t.String({ description: 'A name for the billing group' })) },
  { example: { name: 'string' } },
)

export const UpdateCallControlApplicationRequestSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({ description: 'Specifies whether the connection can be used.', default: true }),
    ),
    anchorsite_override: t.Optional(
      t.UnionEnum(['"Latency"', '"Chicago, IL"', '"Ashburn, VA"', '"San Jose, CA"'], {
        example: '"Amsterdam, Netherlands"',
        description:
          "<code>Latency</code> directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
        default: '"Latency"',
      }),
    ),
    application_name: t.String({
      example: 'call-router',
      description: 'A user-assigned name to help manage the application.',
    }),
    dtmf_type: t.Optional(
      t.UnionEnum(['RFC 2833', 'Inband', 'SIP INFO'], {
        example: 'Inband',
        description:
          'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
        default: 'RFC 2833',
      }),
    ),
    first_command_timeout: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
        default: false,
      }),
    ),
    first_command_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'Specifies how many seconds to wait before timing out a dial command.',
        default: 30,
      }),
    ),
    inbound: t.Optional(CallControlApplicationInboundSchema),
    outbound: t.Optional(CallControlApplicationOutboundSchema),
    webhook_api_version: t.Optional(
      t.UnionEnum(['1', '2'], {
        example: '1',
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        default: '1',
      }),
    ),
    webhook_event_failover_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          example: 'https://failover.example.com',
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          default: '',
        }),
        t.Null(),
      ]),
    ),
    webhook_event_url: t.String({
      format: 'url',
      example: 'https://example.com',
      description:
        "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
    }),
    webhook_timeout_secs: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 30,
          example: 25,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      active: false,
      anchorsite_override: '"Latency"',
      application_name: 'call-router',
      dtmf_type: 'Inband',
      first_command_timeout: true,
      first_command_timeout_secs: 10,
      inbound: {
        channel_limit: 10,
        sip_subdomain: 'example',
        sip_subdomain_receive_settings: 'only_my_connections',
      },
      outbound: { channel_limit: 10, outbound_voice_profile_id: '1293384261075731499' },
      webhook_api_version: '1',
      webhook_event_failover_url: 'https://failover.example.com',
      webhook_event_url: 'https://example.com',
      webhook_timeout_secs: 25,
    },
    title: 'Update Call Control Application Request',
  },
)

export const UpdateConferenceRequestSchema = t.Object(
  {
    call_control_id: t.String({
      example: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
      description: 'Unique identifier and token for controlling the call',
    }),
    command_id: t.Optional(
      t.String({
        example: '891510ac-f3e4-11e8-af5b-de00688a4901',
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
      }),
    ),
    supervisor_role: t.UnionEnum(['barge', 'monitor', 'none', 'whisper'], {
      example: 'whisper',
      description:
        'Sets the participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
      default: undefined,
    }),
    whisper_call_control_ids: t.Optional(
      t.Array(t.String(), {
        example: [
          'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
          'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
        ],
        description:
          'Array of unique call_control_ids the supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
      }),
    ),
  },
  {
    example: {
      call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
      command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      supervisor_role: 'whisper',
      whisper_call_control_ids: [
        'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
        'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
      ],
    },
    title: 'Update Conference Request',
  },
)

export const UpdateCredentialConnectionRequestSchema = t.Object(
  {
    active: t.Optional(t.Boolean({ description: 'Defaults to true' })),
    anchorsite_override: t.Optional(AnchorsiteOverrideSchema),
    connection_name: t.Optional(t.String()),
    default_on_hold_comfort_noise_enabled: t.Optional(
      t.Boolean({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        default: false,
      }),
    ),
    dtmf_type: t.Optional(DtmfTypeSchema),
    encode_contact_header_enabled: t.Optional(
      t.Boolean({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        default: false,
      }),
    ),
    encrypted_media: t.Optional(EncryptedMediaSchema),
    inbound: t.Optional(CredentialInboundSchema),
    onnet_t38_passthrough_enabled: t.Optional(
      t.Boolean({
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        default: false,
      }),
    ),
    outbound: t.Optional(CredentialOutboundSchema),
    password: t.Optional(
      t.String({
        example: 'my123secure456password789',
        description:
          'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
      }),
    ),
    rtcp_settings: t.Optional(ConnectionRtcpSettingsSchema),
    sip_uri_calling_preference: t.Optional(
      t.UnionEnum(['disabled', 'unrestricted', 'internal'], {
        description:
          'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
        default: 'disabled',
      }),
    ),
    user_name: t.Optional(
      t.String({
        example: 'myusername123',
        description:
          'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
      }),
    ),
    webhook_api_version: t.Optional(
      t.UnionEnum(['1', '2'], {
        example: '1',
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        default: '1',
      }),
    ),
    webhook_event_failover_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          example: 'https://failover.example.com',
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          default: '',
        }),
        t.Null(),
      ]),
    ),
    webhook_event_url: t.Optional(
      t.String({
        format: 'url',
        example: 'https://example.com',
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
      }),
    ),
    webhook_timeout_secs: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 30,
          example: 25,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      active: true,
      anchorsite_override: 'Latency',
      connection_name: 'my name',
      default_on_hold_comfort_noise_enabled: false,
      dtmf_type: 'RFC 2833',
      encode_contact_header_enabled: true,
      encrypted_media: 'SRTP',
      inbound: {
        ani_number_format: '+E.164',
        channel_limit: 10,
        codecs: 'G722',
        default_routing_method: 'sequential',
        dnis_number_format: '+e164',
        generate_ringback_tone: true,
        isup_headers_enabled: true,
        prack_enabled: true,
        privacy_zone_enabled: true,
        sip_compact_headers_enabled: true,
        timeout_1xx_secs: 10,
        timeout_2xx_secs: 20,
      },
      onnet_t38_passthrough_enabled: true,
      outbound: {
        ani_override: 'always',
        call_parking_enabled: true,
        channel_limit: 10,
        generate_ringback_tone: true,
        instant_ringback_enabled: true,
        localization: 'US',
        outbound_voice_profile_id: '1293384261075731499',
        t38_reinvite_source: 'telnyx',
      },
      password: 'my123secure456password789',
      rtcp_settings: { capture_enabled: true, port: 'rtcp-mux', report_frequency_seconds: 10 },
      sip_uri_calling_preference: ' disabled',
      user_name: 'myusername123',
      webhook_api_version: '1',
      webhook_event_failover_url: 'https://failover.example.com',
      webhook_event_url: 'https://example.com',
      webhook_timeout_secs: 25,
    },
    title: 'Update Credential Connection Request',
  },
)

export const UpdateFaxApplicationRequestSchema = t.Object(
  {
    active: t.Optional(ConnectionActiveSchema),
    anchorsite_override: t.Optional(AnchorsiteOverrideSchema),
    application_name: ApplicationNameSchema,
    inbound: t.Optional(
      t.Object({
        channel_limit: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
            default: null,
          }),
        ),
        sip_subdomain: t.Optional(
          t.String({
            example: 'example',
            description:
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            default: null,
          }),
        ),
        sip_subdomain_receive_settings: t.Optional(
          t.UnionEnum(['only_my_connections', 'from_anyone'], {
            example: 'only_my_connections',
            description:
              'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
            default: 'from_anyone',
          }),
        ),
      }),
    ),
    outbound: t.Optional(
      t.Object({
        channel_limit: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
            default: null,
          }),
        ),
        outbound_voice_profile_id: t.Optional(OutboundVoiceProfileIdSchema),
      }),
    ),
    webhook_event_failover_url: t.Optional(WebhookEventFailoverUrlSchema),
    webhook_event_url: WebhookEventUrlSchema,
    webhook_timeout_secs: t.Optional(WebhookTimeoutSecsSchema),
  },
  {
    example: {
      active: false,
      anchorsite_override: 'Amsterdam, Netherlands',
      application_name: 'fax-router',
      inbound: {
        channel_limit: 10,
        sip_subdomain: 'example',
        sip_subdomain_receive_settings: 'only_my_connections',
      },
      outbound: { channel_limit: 10, outbound_voice_profile_id: '1293384261075731499' },
      webhook_event_failover_url: 'https://failover.example.com',
      webhook_event_url: 'https://example.com',
      webhook_timeout_secs: 25,
    },
    title: 'Update Fax Application Request',
  },
)

export const UpdateFqdnConnectionRequestSchema = t.Object(
  {
    active: t.Optional(t.Boolean({ description: 'Defaults to true' })),
    anchorsite_override: t.Optional(AnchorsiteOverrideSchema),
    connection_name: t.Optional(t.String()),
    default_on_hold_comfort_noise_enabled: t.Optional(
      t.Boolean({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        default: true,
      }),
    ),
    dtmf_type: t.Optional(DtmfTypeSchema),
    encode_contact_header_enabled: t.Optional(
      t.Boolean({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        default: false,
      }),
    ),
    encrypted_media: t.Optional(EncryptedMediaSchema),
    inbound: t.Optional(InboundFqdnSchema),
    onnet_t38_passthrough_enabled: t.Optional(
      t.Boolean({
        description:
          "Enable on-net T38 if you prefer that the sender and receiver negotiate T38 directly when both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call according to each leg's settings.",
        default: false,
      }),
    ),
    rtcp_settings: t.Optional(ConnectionRtcpSettingsSchema),
    transport_protocol: t.Optional(FqdnConnectionTransportProtocolSchema),
    webhook_api_version: t.Optional(
      t.UnionEnum(['1', '2'], {
        example: '1',
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        default: '1',
      }),
    ),
    webhook_event_failover_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          example: 'https://failover.example.com',
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          default: '',
        }),
        t.Null(),
      ]),
    ),
    webhook_event_url: t.Optional(
      t.String({
        format: 'url',
        example: 'https://example.com',
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
      }),
    ),
    webhook_timeout_secs: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 30,
          example: 25,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      active: true,
      anchorsite_override: 'Latency',
      connection_name: 'string',
      default_on_hold_comfort_noise_enabled: true,
      dtmf_type: 'RFC 2833',
      encode_contact_header_enabled: true,
      encrypted_media: 'SRTP',
      inbound: {
        ani_number_format: '+E.164',
        channel_limit: 10,
        codecs: ['G722'],
        default_routing_method: 'sequential',
        dnis_number_format: '+e164',
        generate_ringback_tone: true,
        isup_headers_enabled: true,
        prack_enabled: true,
        privacy_zone_enabled: true,
        sip_compact_headers_enabled: true,
        sip_region: 'US',
        sip_subdomain: 'string',
        sip_subdomain_receive_settings: 'only_my_connections',
        timeout_1xx_secs: 10,
        timeout_2xx_secs: 10,
      },
      onnet_t38_passthrough_enabled: true,
      rtcp_settings: { capture_enabled: true, port: 'rtcp-mux', report_frequency_secs: 10 },
      transport_protocol: 'UDP',
      webhook_api_version: '1',
      webhook_event_failover_url: 'https://failover.example.com',
      webhook_event_url: 'https://example.com',
      webhook_timeout_secs: 25,
    },
    title: 'Update FQDN Connection Request',
  },
)

export const UpdateFqdnRequestSchema = t.Object(
  {
    connection_id: t.Optional(
      t.String({ description: 'ID of the FQDN connection to which this IP should be attached.' }),
    ),
    dns_record_type: t.Optional(
      t.String({
        example: 'a',
        description:
          "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
      }),
    ),
    fqdn: t.Optional(
      t.String({ example: 'example.com', description: 'FQDN represented by this resource.' }),
    ),
    port: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 5060,
          description: 'Port to use when connecting to this FQDN.',
          default: 5060,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      connection_id: '1516447646313612565',
      dns_record_type: 'a',
      fqdn: 'example.com',
      port: 8080,
    },
    title: 'Update FQDN Request',
  },
)

export const UpdateIpConnectionRequestSchema = t.Object(
  {
    active: t.Optional(t.Boolean({ description: 'Defaults to true' })),
    anchorsite_override: t.Optional(AnchorsiteOverrideSchema),
    connection_name: t.Optional(t.String()),
    default_on_hold_comfort_noise_enabled: t.Optional(
      t.Boolean({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        default: true,
      }),
    ),
    dtmf_type: t.Optional(DtmfTypeSchema),
    encode_contact_header_enabled: t.Optional(
      t.Boolean({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        default: false,
      }),
    ),
    encrypted_media: t.Optional(EncryptedMediaSchema),
    inbound: t.Optional(InboundIpSchema),
    onnet_t38_passthrough_enabled: t.Optional(
      t.Boolean({
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        default: false,
      }),
    ),
    outbound: t.Optional(OutboundIpSchema),
    rtcp_settings: t.Optional(ConnectionRtcpSettingsSchema),
    transport_protocol: t.Optional(
      t.UnionEnum(['UDP', 'TCP', 'TLS'], {
        description:
          'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
        default: 'UDP',
      }),
    ),
    webhook_api_version: t.Optional(
      t.UnionEnum(['1', '2'], {
        example: '1',
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        default: '1',
      }),
    ),
    webhook_event_failover_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          example: 'https://failover.example.com',
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          default: '',
        }),
        t.Null(),
      ]),
    ),
    webhook_event_url: t.Optional(
      t.String({
        format: 'url',
        example: 'https://example.com',
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
      }),
    ),
    webhook_timeout_secs: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 30,
          example: 25,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      active: true,
      anchorsite_override: 'Latency',
      connection_name: 'string',
      default_on_hold_comfort_noise_enabled: true,
      dtmf_type: 'RFC 2833',
      encode_contact_header_enabled: true,
      encrypted_media: 'SRTP',
      'inbound:': {
        ani_number_format: '+E.164',
        channel_limit: 10,
        codecs: 'G722',
        default_primary_ip_id: '192.168.0.0',
        default_routing_method: 'sequential',
        default_secondary_ip_id: '192.168.0.0',
        default_tertiary_ip_id: '192.168.0.0',
        dns_number_format: '+e164',
        generate_ringback_tone: true,
        isup_headers_enabled: true,
        prack_enabled: true,
        privacy_zone_enabled: true,
        sip_compact_headers_enabled: true,
        sip_region: 'US',
        sip_subdomain: 'test',
        sip_subdomain_receive_settings: 'only_my_connections',
        timeout_1xx_secs: 10,
        timeout_2xx_secs: 20,
      },
      onnet_t38_passthrough_enabled: false,
      outbound: {
        ani_override: 'string',
        ani_override_type: 'always',
        call_parking_enabled: true,
        channel_limit: 10,
        generate_ringback_tone: true,
        instant_ringback_enabled: true,
        ip_authentication_method: 'token',
        ip_authentication_token: 'string',
        localization: 'string',
        outbound_voice_profile_id: '1293384261075731499',
        t38_reinvite_source: 'telnyx',
        tech_prefix: 'string',
      },
      rtcp_settings: { capture_enabled: true, port: 'rtcp-mux', report_frequency_secs: 10 },
      transport_protocol: 'UDP',
      webhook_api_version: '1',
      webhook_event_failover_url: 'https://failover.example.com',
      webhook_event_url: 'https://example.com',
      webhook_timeout_secs: 25,
    },
    title: 'Update Ip Connection Request',
  },
)

export const UpdateIpRequestSchema = t.Object(
  {
    connection_id: t.Optional(
      t.String({ description: 'ID of the IP Connection to which this IP should be attached.' }),
    ),
    ip_address: t.String({
      example: '192.168.0.0',
      description: 'IP adddress represented by this resource.',
    }),
    port: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5060,
        description: 'Port to use when connecting to this IP.',
        default: 5060,
      }),
    ),
  },
  {
    example: {
      connection_id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
      ip_address: '192.168.0.0',
      port: 5060,
    },
    title: 'Update Ip Request',
  },
)

export const UpdateMediaMultipartRequestSchema = t.Object(
  {
    media: t.Optional(
      t.File({ description: 'The file you want to upload. The maximum allowed size is 20 MB.' }),
    ),
    ttl_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 86400,
        description:
          'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
      }),
    ),
  },
  {
    example: { media: 'string($binary)', ttl_secs: 86400 },
    title: 'Upload media multipart request',
  },
)

export const UpdateMediaRequestSchema = t.Object(
  {
    media_url: t.Optional(
      t.String({
        example: 'http://www.example.com/audio.mp3',
        description:
          'The URL where the media to be stored in Telnyx network is currently hosted. The maximum allowed size is 20 MB.',
      }),
    ),
    ttl_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 86400,
        description:
          'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
      }),
    ),
  },
  {
    example: { media_url: 'http://www.example.com/audio.mp3', ttl_secs: 86400 },
    title: 'Upload media request',
  },
)

export const UpdateMessagingProfileRequestSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.Date({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    enabled: t.Optional(
      t.Boolean({ description: 'Specifies whether the messaging profile is enabled or not.' }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Identifies the type of resource.', readOnly: true }),
    ),
    name: t.Optional(t.String({ description: 'A user friendly name for the messaging profile.' })),
    number_pool_settings: t.Optional(NumberPoolSettingsSchema),
    record_type: t.ReadonlyOptional(
      t.Literal('messaging_profile', {
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.Date({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
    url_shortener_settings: t.Optional(UrlShortenerSettingsSchema),
    v1_secret: t.Optional(
      t.String({ description: 'Secret used to authenticate with v1 endpoints.' }),
    ),
    webhook_api_version: t.Optional(
      t.UnionEnum(['1', '2', '2010-04-01'], {
        description:
          'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
        default: undefined,
      }),
    ),
    webhook_failover_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          description:
            'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
        }),
        t.Null(),
      ]),
    ),
    webhook_url: t.Optional(
      t.Union([
        t.String({
          format: 'url',
          description: 'The URL where webhooks related to this messaging profile will be sent.',
        }),
        t.Null(),
      ]),
    ),
    whitelisted_destinations: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[A-Z]{2}$', description: 'ISO 3166-1 alpha-2 country code.' }),
          {
            description:
              'Destinations to which the messaging profile is allowed to send. If set to `null`, all destinations will be allowed. Setting a value of `["*"]` has the equivalent effect. The elements in the list must be valid ISO 3166-1 alpha-2 country codes.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      enabled: true,
      name: 'Updated Profile for Messages',
      number_pool_settings: {
        geomatch: false,
        long_code_weight: 2,
        skip_unhealthy: false,
        sticky_sender: true,
        toll_free_weight: 10,
      },
      url_shortener_settings: {
        domain: 'example.ex',
        prefix: 'cmpny',
        replace_blacklist_only: true,
        send_webhooks: false,
      },
      v1_secret: 'rP1VamejkU2v0qIUxntqLW2c',
      webhook_api_version: '2',
      webhook_failover_url: 'https://backup.example.com/hooks',
      webhook_url: 'https://www.example.com/hooks',
      whitelisted_destinations: ['US'],
    },
  },
)

export const UpdateNumberOrderDocumentRequestSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.String({
        example: '2018-01-01T00:00:00.000000Z',
        description:
          'An ISO 8901 datetime string denoting when the number order document was uploaded.',
        readOnly: true,
      }),
    ),
    customer_reference: t.Optional(
      t.String({
        example: 'MY REF 001',
        description: 'A customer reference string for customer look ups.',
      }),
    ),
    file_id: t.Optional(
      t.String({
        example: '1e3c5822-0362-4702-8e46-5a129f0d3976',
        description: 'The id of the file to associate as a number order document.',
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: '387d1e31-a218-4375-8151-103f2d5e2d2c', readOnly: true }),
    ),
    record_type: t.ReadonlyOptional(t.String({ example: 'number_order_document', readOnly: true })),
    requirement_type: t.ReadonlyOptional(
      t.UnionEnum(['address_proof', 'identification', 'reg_form'], {
        readOnly: true,
        default: undefined,
      }),
    ),
    requirements_id: t.Optional(
      t.String({
        example: '36aaf27d-986b-493c-bd1b-de16af2e4292',
        description: 'Unique id for a requirement.',
      }),
    ),
  },
  {
    example: {
      created_at: '2018-01-01T00:00:00.000000Z',
      customer_reference: 'MY REF 001',
      file_id: '1e3c5822-0362-4702-8e46-5a129f0d3976',
      id: '387d1e31-a218-4375-8151-103f2d5e2d2c',
      record_type: 'number_order_document',
      requirement_type: 'address_proof',
      requirements_id: '36aaf27d-986b-493c-bd1b-de16af2e4292',
    },
  },
)

export const UpdateRegulatoryRequirementSchema = t.Object({
  field_value: t.Optional(
    t.String({
      example: '45f45a04-b4be-4592-95b1-9306b9db2b21',
      description:
        'The value of the requirement, this could be an id to a resource or a string value.',
    }),
  ),
  requirement_id: t.Optional(
    t.String({
      format: 'uuid',
      example: '8ffb3622-7c6b-4ccc-b65f-7a3dc0099576',
      description: 'Unique id for a requirement.',
    }),
  ),
})

export const UpdateNumberOrderPhoneNumberRequestSchema = t.Object({
  regulatory_requirements: t.Optional(t.Array(UpdateRegulatoryRequirementSchema)),
})

export const UpdateNumberOrderRequestSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.String({
        example: '2018-01-01T00:00:00.000000Z',
        description: 'An ISO 8901 datetime string denoting when the number order was created.',
        readOnly: true,
      }),
    ),
    customer_reference: t.Optional(
      t.String({
        example: 'MY REF 001',
        description: 'A customer reference string for customer look ups.',
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: '12ade33a-21c0-473b-b055-b3c836e1c292', readOnly: true }),
    ),
    phone_numbers: t.Optional(t.Array(PhoneNumberSchema, { writeOnly: true })),
    phone_numbers_count: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The count of phone numbers in the number order.',
        readOnly: true,
      }),
    ),
    record_type: t.ReadonlyOptional(t.String({ example: 'number_order', readOnly: true })),
    requirements_met: t.ReadonlyOptional(
      t.Boolean({
        example: true,
        description: 'True if all requirements are met for every phone number, false otherwise.',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['pending', 'success', 'failure'], {
        description: 'The status of the order.',
        readOnly: true,
        default: undefined,
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.String({
        example: '2018-01-01T00:00:00.000000Z',
        description: 'An ISO 8901 datetime string for when the number order was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    example: {
      created_at: '2018-01-01T00:00:00.000000Z',
      customer_reference: 'MY REF 001',
      id: '12ade33a-21c0-473b-b055-b3c836e1c292',
      phone_numbers: [
        {
          id: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd494',
          phone_number: '+19705555098',
          record_type: 'number_order_phone_number',
          regulatory_group_id: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd494',
          regulatory_requirements: [
            {
              field_type: 'address',
              field_value: '45f45a04-b4be-4592-95b1-9306b9db2b21',
              record_type: 'phone_number_regulatory_requirement',
              requirement_id: '8ffb3622-7c6b-4ccc-b65f-7a3dc0099576',
            },
          ],
          requirements_met: true,
          status: 'success',
        },
      ],
      phone_numbers_count: 1,
      record_type: 'number_order',
      requirements_met: true,
      status: 'pending',
      updated_at: '2018-01-01T00:00:00.000000Z',
    },
  },
)

export const UpdateOutboundVoiceProfileRequestSchema = t.Object(
  {
    billing_group_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
          description:
            'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    call_recording: t.Optional(OutboundCallRecordingSchema),
    concurrent_call_limit: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 10,
          description:
            'Must be no more than your global concurrent call limit. Null means no limit.',
        }),
        t.Null(),
      ]),
    ),
    daily_spend_limit: t.Optional(
      t.String({
        example: '100.00',
        description:
          'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
      }),
    ),
    daily_spend_limit_enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
        default: false,
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
        default: true,
      }),
    ),
    max_destination_rate: t.Optional(
      t.Number({
        description:
          'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
      }),
    ),
    name: t.String({
      minLength: 3,
      example: 'office',
      description: 'A user-supplied name to help with organization.',
    }),
    service_plan: t.Optional(ServicePlanSchema),
    tags: t.Optional(t.Array(t.String(), { example: ['office-profile'] })),
    traffic_type: t.Optional(TrafficTypeSchema),
    usage_payment_method: t.Optional(UsagePaymentMethodSchema),
    whitelisted_destinations: t.Optional(
      t.Array(t.String(), {
        example: ['US', 'BR', 'AU'],
        description:
          'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
        default: ['US', 'CA'],
      }),
    ),
  },
  {
    example: {
      billing_group_id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
      concurrent_call_limit: 10,
      daily_spend_limit: '100.00',
      daily_spend_limit_enabled: true,
      enabled: true,
      max_destination_rate: 10,
      name: 'office',
      service_plan: 'global',
      tags: ['office-profile'],
      traffic_type: 'conversational',
      usage_payment_method: 'rate-deck',
      whitelisted_destinations: ['US', 'BR', 'AU'],
    },
    title: 'Outbound Voice Profile',
  },
)

export const UpdatePhoneNumberMessagingSettingsRequestSchema = t.Object(
  {
    messaging_product: t.Optional(
      t.String({
        example: 'P2P',
        description: 'The requested messaging product the number should be on',
      }),
    ),
    messaging_profile_id: t.Optional(
      t.String({ description: 'Unique identifier for a messaging profile.' }),
    ),
  },
  {
    example: {
      messaging_product: 'P2P',
      messaging_profile_id: 'dd50eba1-a0c0-4563-9925-b25e842a7cb6',
    },
  },
)

export const UpdatePhoneNumberRequestSchema = t.Object(
  {
    billing_group_id: t.Optional(
      t.String({ description: 'Identifies the billing group associated with the phone number.' }),
    ),
    connection_id: t.Optional(
      t.String({ description: 'Identifies the connection associated with the phone number.' }),
    ),
    customer_reference: t.Optional(
      t.String({
        example: 'MY REF 001',
        description: 'A customer reference string for customer look ups.',
      }),
    ),
    external_pin: t.Optional(
      t.String({
        description:
          'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, we will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ description: 'Identifies the type of resource.', readOnly: true }),
    ),
    number_level_routing: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        description:
          'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
        default: 'enabled',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description: 'A list of user-assigned tags to help organize phone numbers.',
      }),
    ),
  },
  {
    example: {
      address_id: 'dc8f39ac-953d-4520-b93b-786ae87db0da',
      billing_group_id: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd494',
      connection_id: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd494',
      customer_reference: 'customer-reference',
      external_pin: '1234',
      id: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd494',
      number_level_routing: 'disabled',
      tags: ['tag'],
    },
  },
)

export const UpdatePhoneNumberVoiceSettingsRequestSchema = t.Object(
  {
    call_forwarding: t.Optional(CallForwardingSchema),
    call_recording: t.Optional(CallRecordingSchema),
    cnam_listing: t.Optional(CnamListingSchema),
    media_features: t.Optional(MediaFeaturesSchema),
    tech_prefix_enabled: t.Optional(
      t.Boolean({
        description: 'Controls whether a tech prefix is enabled for this phone number.',
        default: false,
      }),
    ),
    translated_number: t.Optional(
      t.String({
        description:
          'This field allows you to rewrite the destination number of an inbound call before the call is routed to you. The value of this field may be any alphanumeric value, and the value will replace the number originally dialed.',
      }),
    ),
    usage_payment_method: t.Optional(
      t.UnionEnum(['pay-per-minute', 'channel'], {
        description:
          'Controls whether a number is billed per minute or uses your concurrent channels.',
        default: 'pay-per-minute',
      }),
    ),
  },
  {
    example: {
      call_forwarding: {
        call_forwarding_enabled: true,
        forwarding_type: 'always',
        forwards_to: '+13035559123',
      },
      call_recording: {
        inbound_call_recording_channels: 'single',
        inbound_call_recording_enabled: true,
        inbound_call_recording_format: 'wav',
      },
      cnam_listing: { cnam_listing_details: 'example', cnam_listing_enabled: true },
      media_features: {
        accept_any_rtp_packets_enabled: true,
        media_handling_mode: 'default',
        rtp_auto_adjust_enabled: true,
        t38_fax_gateway_enabled: true,
      },
      tech_prefix_enabled: true,
      translated_number: '+13035559999',
      usage_payment_method: 'pay-per-minute',
    },
  },
)

export const UpdatePortingOrderRequirementSchema = t.Object({
  field_value: t.String({
    example: '9787fb5f-cbe5-4de4-b765-3303774ee9fe',
    description: 'identifies the document that satisfies this requirement',
  }),
  requirement_type_id: t.String({
    example: '59b0762a-b274-4f76-ac32-4d5cf0272e66',
    description: 'Identifies the requirement type that meets this requirement',
  }),
})

export const UpdatePortingOrderSchema = t.Object(
  {
    activation_settings: t.Optional(
      t.Object({
        foc_datetime_requested: t.Optional(
          t.Date({
            example: '2021-03-19T10:07:15.527Z',
            description: 'ISO 8601 formatted Date/Time requested for the FOC date',
          }),
        ),
      }),
    ),
    customer_reference: t.Optional(t.String()),
    end_user: t.Optional(PortingEndUserSchema),
    misc: t.Optional(PortingOrderMiscSchema),
    phone_number_configuration: t.Optional(PortingOrderPhoneNumberConfigurationSchema),
    requirements: t.Optional(
      t.Array(UpdatePortingOrderRequirementSchema, {
        description: 'List of requirements for porting numbers.',
      }),
    ),
    user_feedback: t.Optional(PortingOrderUserFeedbackSchema),
    webhook_url: t.Optional(t.String({ format: 'uri' })),
  },
  { title: 'UpdatePortingOrder' },
)

export const UpdateShortCodeRequestSchema = t.Object(
  { messaging_profile_id: t.String({ description: 'Unique identifier for a messaging profile.' }) },
  { example: { messaging_profile_id: 'abc85f64-5717-4562-b3fc-2c9600000000' } },
)

export const UpdateSubNumberOrderRequestSchema = t.Object({
  regulatory_requirements: t.Optional(t.Array(UpdateRegulatoryRequirementSchema)),
})

export const UpdateTexmlApplicationRequestSchema = t.Object(
  {
    active: t.Optional(ConnectionActiveSchema),
    anchorsite_override: t.Optional(AnchorsiteOverrideSchema),
    dtmf_type: t.Optional(DtmfTypeSchema),
    first_command_timeout: t.Optional(FirstCommandTimeoutSchema),
    first_command_timeout_secs: t.Optional(FirstCommandTimeoutSecsSchema),
    friendly_name: ApplicationNameSchema,
    inbound: t.Optional(
      t.Object({
        channel_limit: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
            default: null,
          }),
        ),
        sip_subdomain: t.Optional(
          t.String({
            example: 'example',
            description:
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            default: null,
          }),
        ),
        sip_subdomain_receive_settings: t.Optional(
          t.UnionEnum(['only_my_connections', 'from_anyone'], {
            example: 'only_my_connections',
            description:
              'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
            default: 'from_anyone',
          }),
        ),
      }),
    ),
    outbound: t.Optional(
      t.Object({
        channel_limit: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
            default: null,
          }),
        ),
        outbound_voice_profile_id: t.Optional(OutboundVoiceProfileIdSchema),
      }),
    ),
    status_callback: t.Optional(
      t.String({
        format: 'url',
        example: 'https://example.com',
        description:
          'URL for Telnyx to send requests to containing information about call progress events.',
        default: null,
      }),
    ),
    status_callback_method: t.Optional(
      t.UnionEnum(['get', 'post'], {
        example: 'get',
        description:
          'HTTP request method Telnyx should use when requesting the status_callback URL.',
        default: 'post',
      }),
    ),
    voice_fallback_url: t.Optional(
      t.String({
        format: 'url',
        example: 'https://fallback.example.com',
        description:
          'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
        default: null,
      }),
    ),
    voice_method: t.Optional(
      t.UnionEnum(['get', 'post'], {
        example: 'get',
        description:
          "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
        default: 'post',
      }),
    ),
    voice_url: t.String({
      format: 'url',
      example: 'https://example.com',
      description: 'URL to which Telnyx will deliver your XML Translator webhooks.',
    }),
  },
  {
    example: {
      active: false,
      anchorsite_override: 'Amsterdam, Netherlands',
      dtmf_type: 'Inband',
      first_command_timeout: true,
      first_command_timeout_secs: 10,
      friendly_name: 'call-router',
      inbound: {
        channel_limit: 10,
        sip_subdomain: 'example',
        sip_subdomain_receive_settings: 'only_my_connections',
      },
      outbound: { channel_limit: 10, outbound_voice_profile_id: '1293384261075731499' },
      status_callback: 'https://example.com',
      status_callback_method: 'get',
      voice_fallback_url: 'https://fallback.example.com',
      voice_method: 'get',
      voice_url: 'https://example.com',
    },
    title: 'Update Texml Application Request',
  },
)

export const UpdateUserRequestSchema = t.Object(
  {
    webhook_url: t.String({
      example: 'https://mywebhook.com/example/endpoint',
      title: 'Webhook Url',
      description: 'The desired URL to set for your WhatsApp webhook endpoint.',
    }),
  },
  { title: 'UpdateUserRequest' },
)

export const UpdateVerifyProfileCallRequestSchema = t.Object(
  {
    default_call_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 30,
        description: 'Must be less than default_verification_timeout_secs',
        default: 45,
      }),
    ),
    default_verification_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      }),
    ),
    speech_template: t.Optional(
      t.String({
        example: 'Hello, this is the Acme Inc verification code you requested: {code}.',
        description:
          'Optionally sets a speech text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
      }),
    ),
  },
  { title: 'UpdateVerifyProfileCallRequest' },
)

export const UpdateVerifyProfileFlashcallRequestSchema = t.Object(
  {
    default_verification_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      }),
    ),
  },
  { title: 'UpdateVerifyProfileFlashcallRequest' },
)

export const UpdateVerifyProfilePSD2RequestSchema = t.Object(
  {
    default_verification_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      }),
    ),
  },
  { title: 'UpdateVerifyProfilePSD2Request' },
)

export const UpdateVerifyProfileSMSRequestSchema = t.Object(
  {
    default_verification_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      }),
    ),
    messaging_enabled: t.Optional(
      t.Boolean({
        example: true,
        description: 'Enables SMS text messaging for the Verify profile.',
      }),
    ),
    messaging_template: t.Optional(
      t.String({
        example: 'Hello, this is the Acme Inc verification code you requested: {code}.',
        description:
          'Optionally sets a messaging text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
      }),
    ),
    rcs_enabled: t.Optional(
      t.Boolean({ example: true, description: 'Enables RCS messaging for the Verify profile.' }),
    ),
    vsms_enabled: t.Optional(
      t.Boolean({ example: true, description: 'Enables VSMS for the Verify profile.' }),
    ),
  },
  { title: 'UpdateVerifyProfileSMSRequest' },
)

export const UpdateVerifyProfileWhatsappRequestSchema = t.Object(
  {
    app_name: t.Optional(
      t.String({
        example: 'Example Secure App',
        description:
          'The name that identifies the application requesting 2fa in the verification message.',
      }),
    ),
    default_verification_timeout_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300,
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      }),
    ),
  },
  { title: 'UpdateVerifyProfileWhatsappRequest' },
)

export const UploadFileMessagingHostedNumberOrderRequestSchema = t.Object(
  {
    bill: t.Optional(
      t.File({
        description:
          "Must be the last month's bill with proof of ownership of all of the numbers in the order in PDF format.",
      }),
    ),
    loa: t.Optional(
      t.File({ description: 'Must be a signed LOA for the numbers in the order in PDF format.' }),
    ),
  },
  { example: { bill: 'bill example', loa: 'example loa' } },
)

export const UploadMediaSchema = t.Object(
  {
    id: t.Optional(t.String()),
    record_type: t.ReadonlyOptional(
      t.Literal('whatsapp_media_id', {
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
  },
  {
    example: { id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68', record_type: 'whatsapp_media_id' },
    title: 'Upload Media',
    description: '',
  },
)

export const UploadMediaMultipartRequestSchema = t.Object(
  {
    media: t.File({
      description: 'The file you want to upload. The maximum allowed size is 20 MB.',
    }),
    media_name: t.Optional(
      t.String({ example: 'my_file', description: 'The unique identifier of a file.' }),
    ),
    ttl_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 86400,
        description:
          'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
      }),
    ),
  },
  {
    example: { media: 'string($binary)', media_name: 'my-file', ttl_secs: 86400 },
    title: 'Upload media multipart request',
  },
)

export const UploadMediaRequestSchema = t.Object(
  {
    media_name: t.Optional(
      t.String({ example: 'my_file', description: 'The unique identifier of a file.' }),
    ),
    media_url: t.String({
      example: 'http://www.example.com/audio.mp3',
      description:
        'The URL where the media to be stored in Telnyx network is currently hosted. The maximum allowed size is 20 MB.',
    }),
    ttl_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 86400,
        description:
          'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
      }),
    ),
  },
  {
    example: {
      media_name: 'my-file',
      media_url: 'http://www.example.com/audio.mp3',
      ttl_secs: 86400,
    },
    title: 'Upload media request',
  },
)

export const UserBalanceSchema = t.Object(
  {
    available_credit: t.Optional(
      t.String({
        example: '400.00',
        description: 'Available amount to spend (balance + credit limit)',
      }),
    ),
    balance: t.Optional(
      t.String({ example: '300.00', description: "The account's current balance." }),
    ),
    credit_limit: t.Optional(
      t.String({ example: '100.00', description: "The account's credit limit." }),
    ),
    currency: t.Optional(
      t.String({ example: 'USD', description: 'The ISO 4217 currency identifier.' }),
    ),
    record_type: t.Optional(
      t.Literal('balance', {
        example: 'balance',
        description: 'Identifies the type of the resource.',
      }),
    ),
  },
  {
    example: {
      available_credit: '400.00',
      balance: '300.00',
      credit_limit: '100.00',
      currency: 'USD',
      record_type: 'balance',
    },
  },
)

export const ValidateAddressSchema = t.Object({
  administrative_area: t.Optional(AdministrativeAreaSchema),
  country_code: t.Optional(CountryCodeSchema),
  extended_address: t.Optional(ExtendedAddressSchema),
  locality: t.Optional(LocalitySchema),
  postal_code: t.Optional(PostalCodeSchema),
  street_address: t.Optional(StreetAddressSchema),
})

export const ValidateAddressRequestSchema = t.Object({
  administrative_area: t.Optional(AdministrativeAreaSchema),
  country_code: CountryCodeSchema,
  extended_address: t.Optional(ExtendedAddressSchema),
  locality: t.Optional(LocalitySchema),
  postal_code: PostalCodeSchema,
  street_address: StreetAddressSchema,
})

export const ValidateAddressResultSchema = t.Object(
  {
    errors: t.Optional(t.Array(ErrorSchema)),
    record_type: t.Optional(
      t.String({
        example: 'address_validation',
        description: 'Identifies the type of the resource.',
      }),
    ),
    result: t.UnionEnum(['valid', 'invalid'], {
      example: 'valid',
      description: 'Indicates whether an address is valid or invalid.',
      default: undefined,
    }),
    suggested: ValidateAddressSchema,
  },
  { title: 'Validate address action result' },
)

export const VerifyProfileResponseDataWrapperSchema = t.Object(
  { data: t.Optional(VerifyProfileResponseSchema) },
  { title: 'VerifyProfileResponseDataWrapper' },
)

export const VerifyVerificationCodeRequestSchema = t.Object(
  {
    code: t.String({
      example: '17686',
      description: 'This is the code the user submits for verification.',
    }),
  },
  { title: 'VerifyVerificationCodeRequest' },
)

export const VerifyVerificationCodeResponseSchema = t.Object(
  {
    data: t.Object({
      phone_number: t.String({
        example: '+13035551234',
        description: '+E164 formatted phone number.',
      }),
      response_code: t.UnionEnum(['accepted', 'rejected'], {
        example: 'accepted',
        description: 'Identifies if the verification code has been accepted or rejected.',
        default: undefined,
      }),
    }),
  },
  { title: 'VerifyVerificationCodeResponse' },
)

export const WdrReportSchema = t.Object({
  created_at: t.ReadonlyOptional(
    t.String({
      example: '2018-02-02T22:25:27.521Z',
      description: 'ISO 8601 formatted date-time indicating when the resource was created.',
      readOnly: true,
    }),
  ),
  end_time: t.Optional(
    t.String({
      example: '2018-02-02T22:25:27.521Z',
      description: 'ISO 8601 formatted date-time indicating the end time.',
    }),
  ),
  id: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
      description: 'Identifies the resource.',
      readOnly: true,
    }),
  ),
  record_type: t.ReadonlyOptional(t.String({ example: 'detail_records_report', readOnly: true })),
  report_url: t.Optional(
    t.String({
      example: 'http://example.com',
      description: 'The URL where the report content, when generated, will be published to.',
    }),
  ),
  start_time: t.Optional(
    t.String({
      example: '2018-02-02T22:25:27.521Z',
      description: 'ISO 8601 formatted date-time indicating the start time.',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['pending', 'complete', 'failed', 'deleted'], {
      example: 'pending',
      description: 'Indicates the status of the report, which is updated asynchronously.',
      default: undefined,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.String({
      example: '2018-02-02T22:25:27.521Z',
      description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
      readOnly: true,
    }),
  ),
})

export const WdrReportRequestSchema = t.Object(
  {
    end_time: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating the end time.',
      }),
    ),
    start_time: t.Optional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating the start time.',
      }),
    ),
  },
  { example: { end_time: '2018-02-02T22:25:27.521Z', start_time: '2018-02-02T22:25:27.521Z' } },
)

export const WebhookApiVersionSchema = t.UnionEnum(['1', '2'], {
  example: '1',
  title: 'Webhook API Version',
  description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
  default: '1',
})

export const WhatsAppDetailRecordReportSchema = t.Object({
  created_at: t.Optional(t.Date({ example: '2020-05-01T00:00:00-06:00' })),
  download_link: t.Optional(t.String({ example: 'https://portal-cdrs-usage.s3.amazonaws.com' })),
  end_date: t.Optional(t.Date({ example: '2020-05-01T00:00:00-06:00' })),
  id: t.Optional(t.String({ example: 'ab76c3b6-80cd-11eb-9439-0242ac130002' })),
  record_type: t.Optional(t.String({ example: 'whatsapp_detail_record_report' })),
  start_date: t.Optional(t.Date({ example: '2020-05-01T00:00:00-06:00' })),
  status: t.Optional(
    t.UnionEnum(['PENDING', 'COMPLETE', 'FAILED', 'EXPIRED'], { default: undefined }),
  ),
})

export const WhatsAppDetailReportResponseSchema = t.Object({
  data: t.Optional(WhatsAppDetailRecordReportSchema),
})

export const WhatsAppGetAllDetailReportResponseSchema = t.Object({
  data: t.Optional(t.Array(WhatsAppDetailRecordReportSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const WhatsAppReportsReqSchema = t.Object({
  end_date: t.Date({ example: '2021-05-01T00:00:00-06:00' }),
  start_date: t.Date({ example: '2021-05-01T00:00:00-06:00' }),
})

export const WhatsAppUsageAggregationSchema = t.Object({
  cost: t.Optional(MoneySchema),
  count: t.Optional(t.String({ example: '3' })),
  direction: t.Optional(t.String({ example: 'inbound' })),
  message_type: t.Optional(t.String({ example: 'template' })),
  recipient_country_code: t.Optional(t.String({ example: '1' })),
  record_type: t.Optional(t.String({ example: 'whatsapp_usage_aggregation' })),
  status: t.Optional(t.String({ example: 'delivered' })),
  telnyx_fee: t.Optional(MoneySchema),
  whatsapp_fee: t.Optional(MoneySchema),
})

export const WhatsAppUsageAggregationsResponseContainerSchema = t.Object({
  data: t.Optional(t.Array(WhatsAppUsageAggregationSchema)),
})

export const WhatsAppUserSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '15125551212',
        description: 'The WhatsApp User ID, usually a phone number.',
      }),
    ),
    record_type: t.ReadonlyOptional(
      t.Literal('whatsapp_user', {
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    webhook_url: t.Optional(
      t.String({
        example: 'https://mywebhook.com/example/endpoint',
        title: 'Webhook Url',
        description: 'The URL that WhatsApp webhooks are sent to.',
      }),
    ),
  },
  {
    example: {
      id: '15125551212',
      record_type: 'whatsapp_user',
      webhook_url: 'https://mywebhook.com/example/endpoint',
    },
    title: 'WhatsApp User',
    description: 'The WhatsApp user object',
  },
)

export const WirelessConnectivityLogSchema = t.Object(
  {
    apn: t.ReadonlyOptional(
      t.String({
        example: 'data00.telnyx',
        description:
          'The Access Point Name (APN) identifies the packet data network that a mobile data user wants to communicate with.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 137509451,
        description: 'Uniquely identifies the session.',
        readOnly: true,
      }),
    ),
    imei: t.ReadonlyOptional(
      t.String({
        example: '490154203237518',
        description:
          'The International Mobile Equipment Identity (or IMEI) is a number, usually unique, that identifies the device currently being used connect to the network.',
        readOnly: true,
      }),
    ),
    imsi: t.ReadonlyOptional(
      t.String({
        example: 81932214823362980,
        description:
          'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
        readOnly: true,
      }),
    ),
    ipv4: t.ReadonlyOptional(
      t.String({
        example: '192.168.0.0',
        description:
          "The SIM's address in the currently connected network. This IPv4 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
        readOnly: true,
      }),
    ),
    ipv6: t.ReadonlyOptional(
      t.String({
        example: '2001:cdba:0000:0000:0000:0000:3257:9652',
        description:
          "The SIM's address in the currently connected network. This IPv6 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
        readOnly: true,
      }),
    ),
    log_type: t.ReadonlyOptional(
      t.UnionEnum(['registration', 'data'], {
        example: 'registration',
        description:
          "The type of the session, 'registration' being the initial authentication session and 'data' the actual data transfer sessions.",
        readOnly: true,
        default: undefined,
      }),
    ),
    mobile_country_code: t.ReadonlyOptional(
      t.String({
        example: '310',
        description:
          "It's a three decimal digit that identifies a country.<br/><br/>\nThis code is commonly seen joined with a Mobile Network Code (MNC) in a tuple that allows identifying a carrier known as PLMN (Public Land Mobile Network) code.",
        readOnly: true,
      }),
    ),
    mobile_network_code: t.ReadonlyOptional(
      t.String({
        example: '410',
        description:
          "It's a two to three decimal digits that identify a network.<br/><br/>\n This code is commonly seen joined with a Mobile Country Code (MCC) in a tuple that allows identifying a carrier known as PLMN (Public Land Mobile Network) code.",
        readOnly: true,
      }),
    ),
    radio_access_technology: t.ReadonlyOptional(
      t.String({
        example: 'LTE',
        description: 'The radio technology the SIM card used during the session.',
        readOnly: true,
      }),
    ),
    record_type: t.ReadonlyOptional(
      t.String({ example: 'wireless_connectivity_log', readOnly: true }),
    ),
    sim_card_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        description: 'The identification UUID of the related SIM card resource.',
      }),
    ),
    start_time: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the session started.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.String({
        example: 'provisioned',
        description: 'The state of the SIM card after when the session happened.',
        readOnly: true,
      }),
    ),
    stop_time: t.ReadonlyOptional(
      t.String({
        example: '2018-02-02T22:25:27.521Z',
        description: 'ISO 8601 formatted date-time indicating when the session ended.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'WirelessConnectivityLog',
    description:
      'This object represents a wireless connectivity session log that happened through a SIM card. It aids in finding out potential problems when the SIM is not able to attach properly.',
  },
)

export const Error2Schema = t.Object({
  code: t.Optional(t.String()),
  detail: t.Optional(t.String()),
  title: t.Optional(t.String()),
})

export const HttpHeadersSchema = t.Array(t.String({ example: 'Header-Name: header value' }), {
  description: 'List of headers, limited to 10kB.',
})

export const HttpSchema = t.Object(
  {
    request: t.Optional(
      t.Object(
        {
          headers: t.Optional(HttpHeadersSchema),
          url: t.Optional(t.String({ example: 'https://example.com/webhooks' })),
        },
        { description: 'Request details.' },
      ),
    ),
    response: t.Optional(
      t.Union([
        t.Object(
          {
            body: t.Optional(t.String({ description: 'Raw response body, limited to 10kB.' })),
            headers: t.Optional(HttpHeadersSchema),
            status: t.Optional(t.Integer({ maximum: 9007199254740991, example: 200 })),
          },
          { description: 'Response details, optional.' },
        ),
        t.Null(),
      ]),
    ),
  },
  { description: 'HTTP request and response information.' },
)

export const AttemptSchema = t.Object(
  {
    errors: t.Optional(t.Array(Error2Schema, { description: 'Webhook delivery errors.' })),
    finished_at: t.Optional(
      t.Date({ description: 'ISO 8601 timestamp indicating when the attempt has finished.' }),
    ),
    http: t.Optional(HttpSchema),
    started_at: t.Optional(
      t.Date({ description: 'ISO 8601 timestamp indicating when the attempt was initiated.' }),
    ),
    status: t.Optional(t.UnionEnum(['delivered', 'failed'], { default: undefined })),
  },
  {
    example: [
      {
        finished_at: '2020-08-10T14:00:05.595Z',
        http: {
          request: { headers: ['Accept: */*'], url: 'https://fallback.example.com/webhooks' },
          response: { body: 'All good.', headers: ['Content-Type: text/html'], status: 200 },
        },
        started_at: '2020-08-10T14:00:05.364Z',
        status: 'delivered',
      },
      {
        errors: [
          {
            code: '75499',
            detail: 'The server returned another HTTP 4XX error',
            title: 'Webhook host returned HTTP 4XX',
          },
        ],
        finished_at: '2020-08-10T14:00:05.360Z',
        http: {
          request: { headers: ['Accept: */*'], url: 'https://typo.example.com/webhooks' },
          response: {
            body: 'Oops. Not found.',
            headers: ['Content-Type: text/html', 'Pragma: no-cache'],
            status: 404,
          },
        },
        started_at: '2020-08-10T14:00:05.004Z',
        status: 'failed',
      },
      {
        errors: [
          {
            code: '75001',
            detail: 'Unable to resolve the webhook URL domain name',
            title: 'Could not resolve name',
          },
        ],
        finished_at: '2020-08-10T14:00:05.000Z',
        http: {
          reponse: null,
          request: { headers: ['Accept: */*'], url: 'https://slow.example.com/webhooks' },
        },
        started_at: '2020-08-10T14:00:00.000Z',
        status: 'failed',
      },
    ],
    description: 'Webhook delivery attempt details.',
  },
)

export const WebhookDeliverySchema = t.Object(
  {
    attempts: t.Optional(
      t.Array(AttemptSchema, {
        example: [
          {
            finished_at: '2020-08-10T14:00:05.595Z',
            http: {
              request: { headers: ['Accept: */*'], url: 'https://fallback.example.com/webhooks' },
              response: { body: 'All good.', headers: ['Content-Type: text/html'], status: 200 },
            },
            started_at: '2020-08-10T14:00:05.364Z',
            status: 'delivered',
          },
          {
            errors: [
              {
                code: '75499',
                detail: 'The server returned another HTTP 4XX error',
                title: 'Webhook host returned HTTP 4XX',
              },
            ],
            finished_at: '2020-08-10T14:00:05.360Z',
            http: {
              request: { headers: ['Accept: */*'], url: 'https://typo.example.com/webhooks' },
              response: {
                body: 'Oops. Not found.',
                headers: ['Content-Type: text/html', 'Pragma: no-cache'],
                status: 404,
              },
            },
            started_at: '2020-08-10T14:00:05.004Z',
            status: 'failed',
          },
        ],
        description: 'Detailed delivery attempts, ordered by most recent.',
      }),
    ),
    finished_at: t.Optional(
      t.Date({
        example: '2020-08-10T14:00:05.595Z',
        description:
          'ISO 8601 timestamp indicating when the last webhook response has been received.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: 'f5586561-8ff0-4291-a0ac-84fe544797bd',
        description: 'Uniquely identifies the webhook_delivery record.',
      }),
    ),
    record_type: t.Optional(
      t.String({
        example: 'webhook_delivery',
        description: 'Identifies the type of the resource.',
      }),
    ),
    started_at: t.Optional(
      t.Date({
        example: '2020-08-10T14:00:00.000Z',
        description: 'ISO 8601 timestamp indicating when the first request attempt was initiated.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['delivered', 'failed'], {
        description:
          "Delivery status: 'delivered' when successfuly delivered or 'failed' if all attempts have failed.",
        default: undefined,
      }),
    ),
    user_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        description: 'Uniquely identifies the user that owns the webhook_delivery record.',
      }),
    ),
    webhook: t.Optional(
      t.Object(
        {
          event_type: t.Optional(
            t.Literal('webhook.command', {
              example: 'webhook.command',
              description: 'The type of event being delivered.',
            }),
          ),
          id: t.Optional(
            t.String({
              format: 'uuid',
              example: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
              description: 'Identifies the type of resource.',
            }),
          ),
          occurred_at: t.Optional(
            t.Date({
              example: '2018-02-02T22:25:27.521992Z',
              description: 'ISO 8601 datetime of when the event occurred.',
            }),
          ),
          payload: t.Optional(t.Object({})),
          record_type: t.Optional(
            t.Literal('event', {
              example: 'event',
              description: 'Identifies the type of the resource.',
            }),
          ),
        },
        {
          example: {
            event_type: 'call_initiated',
            id: 'C9C0797E-901D-4349-A33C-C2C8F31A92C2',
            occurred_at: '2020-08-10T13:02:01.000Z',
            payload: { useful: 'information' },
            record_type: 'event',
          },
          description: 'Original webhook JSON data. Payload fields vary according to event type.',
        },
      ),
    ),
  },
  { description: 'Record of all attempts to deliver a webhook.' },
)
