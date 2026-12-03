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

export const ActivationStatusSchema = Type.Union(
  [
    Type.Literal('New'),
    Type.Literal('Pending'),
    Type.Literal('Conflict'),
    Type.Literal('Cancel Pending'),
    Type.Literal('Failed'),
    Type.Literal('Concurred'),
    Type.Literal('Activate RDY'),
    Type.Literal('Disconnect Pending'),
    Type.Literal('Concurrence Sent'),
    Type.Literal('Old'),
    Type.Literal('Sending'),
    Type.Literal('Active'),
    Type.Literal('Canceled'),
  ],
  { ref: 'ActivationStatus', description: 'Activation status', examples: ['Active'] },
)

export type ActivationStatus = Static<typeof ActivationStatusSchema>

export const AddressBookSchema = Type.Optional(
  Type.Boolean({
    ref: 'address_book',
    description:
      'Indicates whether or not the address should be considered part of your list of addresses that appear for regular use.',
    examples: [false],
    default: true,
  }),
)

export type AddressBook = Static<typeof AddressBookSchema>

export const AdministrativeAreaSchema = Type.String({
  ref: 'administrative_area',
  description:
    'The locality of the address. For US addresses, this corresponds to the state of the address.',
  examples: ['IL'],
})

export type AdministrativeArea = Static<typeof AdministrativeAreaSchema>

export const BoroughSchema = Type.String({
  ref: 'borough',
  description:
    'The borough of the address. This field is not used for addresses in the US but is used for some international addresses.',
  examples: ['Guadalajara'],
})

export type Borough = Static<typeof BoroughSchema>

export const BusinessNameSchema = Type.String({
  ref: 'business_name',
  description:
    'The business name associated with the address. An address must have either a first last name or a business name.',
  examples: ["Toy-O'Kon"],
})

export type BusinessName = Static<typeof BusinessNameSchema>

export const CountryCodeSchema = Type.String({
  ref: 'country_code',
  description: 'The two-character (ISO 3166-1 alpha-2) country code of the address.',
  examples: ['US'],
})

export type CountryCode = Static<typeof CountryCodeSchema>

export const CustomerReferenceSchema = Type.String({
  ref: 'customer_reference',
  description: 'A customer reference string for customer look ups.',
  examples: ['MY REF 001'],
})

export type CustomerReference = Static<typeof CustomerReferenceSchema>

export const ExtendedAddressSchema = Type.String({
  ref: 'extended_address',
  description:
    'Additional street address information about the address such as, but not limited to, unit number or apartment number.',
  examples: ['#504'],
})

export type ExtendedAddress = Static<typeof ExtendedAddressSchema>

export const FirstNameSchema = Type.String({
  ref: 'first_name',
  description:
    'The first name associated with the address. An address must have either a first last name or a business name.',
  examples: ['Alfred'],
})

export type FirstName = Static<typeof FirstNameSchema>

export const LastNameSchema = Type.String({
  ref: 'last_name',
  description:
    'The last name associated with the address. An address must have either a first last name or a business name.',
  examples: ['Foster'],
})

export type LastName = Static<typeof LastNameSchema>

export const LocalitySchema = Type.String({
  ref: 'locality',
  description:
    'The locality of the address. For US addresses, this corresponds to the city of the address.',
  examples: ['Chicago'],
})

export type Locality = Static<typeof LocalitySchema>

export const NeighborhoodSchema = Type.String({
  ref: 'neighborhood',
  description:
    'The neighborhood of the address. This field is not used for addresses in the US but is used for some international addresses.',
  examples: ['Ciudad de los deportes'],
})

export type Neighborhood = Static<typeof NeighborhoodSchema>

export const PhoneNumber2Schema = Type.String({
  ref: 'phone_number',
  description: 'The phone number associated with the address.',
  examples: ['+12125559000'],
})

export type PhoneNumber2 = Static<typeof PhoneNumber2Schema>

export const PostalCodeSchema = Type.String({
  ref: 'postal_code',
  description: 'The postal code of the address.',
  examples: ['60654'],
})

export type PostalCode = Static<typeof PostalCodeSchema>

export const StreetAddressSchema = Type.String({
  ref: 'street_address',
  description: 'The primary street address information about the address.',
  examples: ['311 W Superior Street'],
})

export type StreetAddress = Static<typeof StreetAddressSchema>

export const ValidateAddress2Schema = Type.Optional(
  Type.Boolean({
    ref: 'validate_address',
    description:
      'Indicates whether or not the address should be validated for emergency use upon creation or not. This should be left with the default value of `true` unless you have used the `/addresses/actions/validate` endpoint to validate the address separately prior to creation. If an address is not validated for emergency use upon creation and it is not valid, it will not be able to be used for emergency services.',
    examples: [true],
    default: true,
  }),
)

export type ValidateAddress2 = Static<typeof ValidateAddress2Schema>

export const AddressSchema = Type.Object(
  {
    address_book: Type.Optional(AddressBookSchema),
    administrative_area: Type.Optional(AdministrativeAreaSchema),
    borough: Type.Optional(BoroughSchema),
    business_name: Type.Optional(BusinessNameSchema),
    country_code: Type.Optional(CountryCodeSchema),
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    customer_reference: Type.Optional(CustomerReferenceSchema),
    extended_address: Type.Optional(ExtendedAddressSchema),
    first_name: Type.Optional(FirstNameSchema),
    id: Type.Optional(
      Type.String({
        description: 'Uniquely identifies the address.',
        examples: ['1293384261075731499'],
      }),
    ),
    last_name: Type.Optional(LastNameSchema),
    locality: Type.Optional(LocalitySchema),
    neighborhood: Type.Optional(NeighborhoodSchema),
    phone_number: Type.Optional(PhoneNumber2Schema),
    postal_code: Type.Optional(PostalCodeSchema),
    record_type: Type.Optional(
      Type.String({ description: 'Identifies the type of the resource.', examples: ['address'] }),
    ),
    street_address: Type.Optional(StreetAddressSchema),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    validate_address: Type.Optional(ValidateAddress2Schema),
  },
  { ref: 'Address' },
)

export type Address = Static<typeof AddressSchema>

export const AddressCreateSchema = Type.Object(
  {
    address_book: Type.Optional(AddressBookSchema),
    administrative_area: Type.Optional(AdministrativeAreaSchema),
    borough: Type.Optional(BoroughSchema),
    business_name: BusinessNameSchema,
    country_code: CountryCodeSchema,
    customer_reference: Type.Optional(CustomerReferenceSchema),
    extended_address: Type.Optional(ExtendedAddressSchema),
    first_name: FirstNameSchema,
    last_name: LastNameSchema,
    locality: LocalitySchema,
    neighborhood: Type.Optional(NeighborhoodSchema),
    phone_number: Type.Optional(PhoneNumber2Schema),
    postal_code: Type.Optional(PostalCodeSchema),
    street_address: StreetAddressSchema,
    validate_address: Type.Optional(ValidateAddress2Schema),
  },
  { ref: 'AddressCreate' },
)

export type AddressCreate = Static<typeof AddressCreateSchema>

export const AnchorsiteOverrideSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('Latency'),
      Type.Literal('Chicago, IL'),
      Type.Literal('Ashburn, VA'),
      Type.Literal('San Jose, CA'),
      Type.Literal('Sydney, Australia'),
      Type.Literal('Amsterdam, Netherlands'),
      Type.Literal('London, UK'),
      Type.Literal('Toronto, Canada'),
      Type.Literal('Vancouver, Canada'),
      Type.Literal('Frankfurt, Germany'),
    ],
    {
      ref: 'AnchorsiteOverride',
      description:
        "`Latency` directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.",
      examples: ['Amsterdam, Netherlands'],
      default: 'Latency',
    },
  ),
)

export type AnchorsiteOverride = Static<typeof AnchorsiteOverrideSchema>

export const AnswerRequestSchema = Type.Object(
  {
    billing_group_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Use this field to set the Billing Group ID for the call. Must be a valid and existing Billing Group ID.',
        examples: ['f5586561-8ff0-4291-a0ac-84fe544797bd'],
      }),
    ),
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
    webhook_url: Type.Optional(
      Type.String({
        description:
          'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
        examples: ['https://www.example.com/server-b/'],
      }),
    ),
    webhook_url_method: Type.Optional(
      Type.Union([Type.Literal('POST'), Type.Literal('GET')], {
        description: 'HTTP request type used for `webhook_url`.',
        examples: ['GET'],
        default: 'POST',
      }),
    ),
  },
  {
    ref: 'AnswerRequest',
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        webhook_url: 'https://www.example.com/server-b/',
        webhook_url_method: 'POST',
      },
    ],
  },
)

export type AnswerRequest = Static<typeof AnswerRequestSchema>

export const ApplicationNameSchema = Type.String({
  ref: 'ApplicationName',
  description: 'A user-assigned name to help manage the application.',
  examples: ['call-router'],
})

export type ApplicationName = Static<typeof ApplicationNameSchema>

export const AudioSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The media object ID returned when the media is successfully uploaded to the media endpoint.',
        examples: ['your-media-id'],
      }),
    ),
    link: Type.Optional(
      Type.String({
        description:
          'The protocol and URL of the media to be sent. Use only with HTTP/HTTPS URLs. Either id or link must be provided, not both.',
        examples: ['http://www.example.com/file'],
      }),
    ),
  },
  {
    ref: 'Audio',
    description: 'The media object containing audio details.',
    examples: [{ id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' }],
  },
)

export type Audio = Static<typeof AudioSchema>

export const ActiveSchema = Type.Optional(
  Type.Boolean({
    ref: 'active',
    description: 'The active status of the authentication provider',
    examples: [true],
    default: true,
  }),
)

export type Active = Static<typeof ActiveSchema>

export const Name2Schema = Type.String({
  ref: 'name',
  description: 'The name associated with the authentication provider.',
  examples: ['Okta'],
})

export type Name2 = Static<typeof Name2Schema>

export const OrganizationIdSchema = Type.String({
  ref: 'organization_id',
  format: 'uuid',
  description: 'The id from the Organization the authentication provider belongs to.',
  examples: ['24b4a4bb-c4df-46ad-bbcb-23fc741c5ad7'],
})

export type OrganizationId = Static<typeof OrganizationIdSchema>

export const ShortNameSchema = Type.String({
  ref: 'short_name',
  description:
    "The short name associated with the authentication provider. This must be unique and URL-friendly, as it's going to be part of the login URL.",
  examples: ['myorg'],
})

export type ShortName = Static<typeof ShortNameSchema>

export const AuthenticationProviderSchema = Type.Object(
  {
    active: Type.Optional(ActiveSchema),
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Uniquely identifies the authentication provider.',
        examples: ['35146afd-df93-4963-b1e9-1a085e2ae874'],
      }),
    ),
    name: Type.Optional(Name2Schema),
    organization_id: Type.Optional(OrganizationIdSchema),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['authentication_provider'],
      }),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          assertion_consumer_service_url: Type.Optional(
            Type.String({
              description: 'The Assertion Consumer Service URL for the service provider (Telnyx).',
              examples: ['https://api.telnyx.com/sso/saml/auth/myorg'],
            }),
          ),
          idp_cert_fingerprint: Type.Optional(
            Type.String({
              description: 'The certificate fingerprint for the identity provider (IdP)',
              examples: ['13:38:C7:BB:C9:FF:4A:70:38:3A:E3:D9:5C:CD:DB:2E:50:1E:80:A7'],
            }),
          ),
          idp_cert_fingerprint_algorithm: Type.Optional(
            Type.Union(
              [
                Type.Literal('sha1'),
                Type.Literal('sha256'),
                Type.Literal('sha384'),
                Type.Literal('sha512'),
              ],
              {
                description:
                  "The algorithm used to generate the identity provider's (IdP) certificate fingerprint",
                examples: ['sha256'],
                default: 'sha1',
              },
            ),
          ),
          idp_entity_id: Type.Optional(
            Type.String({
              description: 'The Entity ID for the identity provider (IdP).',
              examples: ['https://myorg.myidp.com/saml/metadata'],
            }),
          ),
          idp_sso_target_url: Type.Optional(
            Type.String({
              description: 'The SSO target url for the identity provider (IdP).',
              examples: ['https://myorg.myidp.com/trust/saml2/http-post/sso'],
            }),
          ),
          name_identifier_format: Type.Optional(
            Type.String({
              description:
                'The name identifier format associated with the authentication provider. This must be the same for both the Identity Provider (IdP) and the service provider (Telnyx).',
              examples: ['urn:oasis:names:tc:SAML:1.1:nameid-format'],
            }),
          ),
          service_provider_entity_id: Type.Optional(
            Type.String({
              description: 'The Entity ID for the service provider (Telnyx).',
              examples: ['https://api.telnyx.com/sso/saml/metadata/myorg'],
            }),
          ),
        },
        { description: 'The settings associated with the authentication provider.' },
      ),
    ),
    short_name: Type.Optional(ShortNameSchema),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
  },
  { ref: 'AuthenticationProvider' },
)

export type AuthenticationProvider = Static<typeof AuthenticationProviderSchema>

export const SettingsSchema = Type.Object(
  {
    idp_cert_fingerprint: Type.String({
      description: 'The certificate fingerprint for the identity provider (IdP)',
      examples: ['13:38:C7:BB:C9:FF:4A:70:38:3A:E3:D9:5C:CD:DB:2E:50:1E:80:A7'],
    }),
    idp_cert_fingerprint_algorithm: Type.Optional(
      Type.Union(
        [
          Type.Literal('sha1'),
          Type.Literal('sha256'),
          Type.Literal('sha384'),
          Type.Literal('sha512'),
        ],
        {
          description:
            "The algorithm used to generate the identity provider's (IdP) certificate fingerprint",
          examples: ['sha256'],
          default: 'sha1',
        },
      ),
    ),
    idp_entity_id: Type.String({
      description: 'The Entity ID for the identity provider (IdP).',
      examples: ['https://myorg.myidp.com/saml/metadata'],
    }),
    idp_sso_target_url: Type.String({
      description: 'The SSO target url for the identity provider (IdP).',
      examples: ['https://myorg.myidp.com/trust/saml2/http-post/sso'],
    }),
  },
  { ref: 'settings', description: 'The settings associated with the authentication provider.' },
)

export type Settings = Static<typeof SettingsSchema>

export const SettingsUrlSchema = Type.String({
  ref: 'settings_url',
  description:
    'The URL for the identity provider metadata file to populate the settings automatically. If the settings attribute is provided, that will be used instead.',
  examples: ['https://myorg.myidp.com/saml/metadata'],
})

export type SettingsUrl = Static<typeof SettingsUrlSchema>

export const AuthenticationProviderCreateSchema = Type.Object(
  {
    active: Type.Optional(ActiveSchema),
    name: Name2Schema,
    settings: SettingsSchema,
    settings_url: Type.Optional(SettingsUrlSchema),
    short_name: ShortNameSchema,
  },
  { ref: 'AuthenticationProviderCreate' },
)

export type AuthenticationProviderCreate = Static<typeof AuthenticationProviderCreateSchema>

export const CostInformationSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({ description: 'The ISO 4217 code for the currency.', examples: ['USD'] }),
    ),
    monthly_cost: Type.Optional(Type.String({ examples: ['6.54'] })),
    upfront_cost: Type.Optional(Type.String({ examples: ['3.21'] })),
  },
  {
    ref: 'CostInformation',
    examples: [{ currency: 'USD', monthly_cost: '6.54', upfront_cost: '3.21' }],
  },
)

export type CostInformation = Static<typeof CostInformationSchema>

export const FeatureSchema = Type.Object(
  { name: Type.Optional(Type.String({ examples: ['sms'] })) },
  { ref: 'Feature', examples: [{ name: 'sms' }] },
)

export type Feature = Static<typeof FeatureSchema>

export const RegionInformationSchema = Type.Object(
  {
    region_name: Type.Optional(Type.String({ examples: ['US'] })),
    region_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('country_code'),
          Type.Literal('rate_center'),
          Type.Literal('state'),
          Type.Literal('location'),
        ],
        { examples: ['country_code'] },
      ),
    ),
  },
  { ref: 'RegionInformation', examples: [{ region_name: 'US', region_type: 'country_code' }] },
)

export type RegionInformation = Static<typeof RegionInformationSchema>

export const AvailablePhoneNumberSchema = Type.Object(
  {
    best_effort: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether the phone number is an exact match based on the search criteria or not.',
        examples: [false],
      }),
    ),
    cost_information: Type.Optional(CostInformationSchema),
    features: Type.Optional(Type.Array(FeatureSchema)),
    phone_number: Type.Optional(Type.String({ examples: ['+19705555098'] })),
    quickship: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether the phone number can receive calls immediately after purchase or not.',
        examples: [true],
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('available_phone_number', { examples: ['available_phone_number'] }),
    ),
    region_information: Type.Optional(Type.Array(RegionInformationSchema)),
    reservable: Type.Optional(
      Type.Boolean({
        description: 'Specifies whether the phone number can be reserved before purchase or not.',
        examples: [true],
      }),
    ),
    vanity_format: Type.Optional(Type.String()),
  },
  {
    ref: 'AvailablePhoneNumber',
    examples: [
      {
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
    ],
  },
)

export type AvailablePhoneNumber = Static<typeof AvailablePhoneNumberSchema>

export const AvailablePhoneNumberBlockSchema = Type.Object(
  {
    cost_information: Type.Optional(CostInformationSchema),
    features: Type.Optional(Type.Array(FeatureSchema)),
    range: Type.Optional(Type.Integer({ examples: [10] })),
    record_type: Type.Optional(
      Type.Literal('available_phone_number_block', { examples: ['available_phone_number_block'] }),
    ),
    region_information: Type.Optional(Type.Array(RegionInformationSchema)),
    starting_number: Type.Optional(Type.String({ examples: ['+19705555000'] })),
  },
  {
    ref: 'AvailablePhoneNumberBlock',
    examples: [
      {
        cost_information: { currency: 'USD', monthly_cost: '6.54', upfront_cost: '3.21' },
        features: [{ name: 'sms' }, { name: 'voice' }],
        phone_number: '+19705555000',
        range: 10,
        record_type: 'available_phone_number_block',
        region_information: [{ region_name: 'US', region_type: 'country_code' }],
      },
    ],
  },
)

export type AvailablePhoneNumberBlock = Static<typeof AvailablePhoneNumberBlockSchema>

export const AvailablePhoneNumbersMetadataSchema = Type.Object(
  {
    best_effort_results: Type.Optional(Type.Integer({ examples: [0] })),
    total_results: Type.Optional(Type.Integer({ examples: [1] })),
  },
  {
    ref: 'AvailablePhoneNumbersMetadata',
    examples: [{ best_effort_results: 50, total_results: 100 }],
  },
)

export type AvailablePhoneNumbersMetadata = Static<typeof AvailablePhoneNumbersMetadataSchema>

export const BillingGroupSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2019-10-15T10:07:15.527Z'],
      }),
    ),
    deleted_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was removed.',
        examples: [null],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['f5586561-8ff0-4291-a0ac-84fe544797bd'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'A user-specified name for the billing group',
        examples: ['My billing group name'],
      }),
    ),
    organization_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the organization that owns the resource.',
        examples: ['f1486bae-f067-460c-ad43-73a92848f902'],
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('billing_group', {
        description: 'Identifies the type of the resource.',
        examples: ['billing_group'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2019-10-15T10:07:15.527Z'],
      }),
    ),
  },
  {
    ref: 'BillingGroup',
    examples: [
      {
        created_at: '2019-10-15T10:07:15.527Z',
        deleted_at: null,
        id: 'f5586561-8ff0-4291-a0ac-84fe544797bd',
        name: 'My billing group name',
        organization_id: 'f1486bae-f067-460c-ad43-73a92848f902',
        record_type: 'billing_group',
        updated_at: '2019-10-15T10:07:15.527Z',
      },
    ],
  },
)

export type BillingGroup = Static<typeof BillingGroupSchema>

export const BridgeRequestSchema = Type.Object(
  {
    call_control_id: Type.String({
      description: 'The Call Control ID of the call you want to bridge with.',
      examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
    }),
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
    park_after_unbridge: Type.Optional(
      Type.String({
        description:
          'Specifies behavior after the bridge ends (i.e. the opposite leg either hangs up or is transferred). If supplied with the value `self`, the current leg will be parked after unbridge. If not set, the default behavior is to hang up the leg.',
        examples: ['self'],
      }),
    ),
    queue: Type.Optional(
      Type.String({
        description:
          "The name of the queue you want to bridge with, can't be used together with call_control_id parameter. Bridging with a queue means bridging with the first call in the queue. The call will always be removed from the queue regardless of whether bridging succeeds. Returns an error when the queue is empty.",
        examples: ['support'],
      }),
    ),
  },
  {
    ref: 'BridgeRequest',
    examples: [
      {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        park_after_unbridge: 'self',
      },
    ],
  },
)

export type BridgeRequest = Static<typeof BridgeRequestSchema>

export const BulkCredentialRequestSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Integer({
        description:
          'Amount of credentials to be created. A single tag can hold at maximum 1000 credentials',
        examples: [100],
      }),
    ),
    connection_id: Type.String({
      description: 'Identifies the connection this credential is associated with.',
      examples: ['1234567890'],
    }),
    name: Type.Optional(
      Type.String({
        description: 'A default name for all credentials.',
        examples: ['Default Credentials'],
      }),
    ),
    tag: Type.String({
      description:
        'Tags a credential for bulk operations. A single tag can hold at maximum 1000 credentials.',
      examples: ['My Credentials'],
    }),
  },
  {
    ref: 'BulkCredentialRequest',
    examples: [
      { connection_id: '804252963366242252', name: 'Default Name', tag: 'My Credentials' },
    ],
  },
)

export type BulkCredentialRequest = Static<typeof BulkCredentialRequestSchema>

export const CallSchema = Type.Object(
  {
    call_control_id: Type.String({
      description: 'Unique identifier and token for controlling the call.',
      examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
    }),
    call_leg_id: Type.String({
      description: 'ID that is unique to the call and can be used to correlate webhook events',
      examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
    }),
    call_session_id: Type.String({
      description:
        'ID that is unique to the call session and can be used to correlate webhook events',
      examples: ['428c31b6-7af4-4bcb-b68e-5013ef9657c1'],
    }),
    is_alive: Type.Boolean({
      description:
        'Indicates whether the call is alive or not. For Dial command it will always be `false` (dialing is asynchronous).',
      examples: [true],
    }),
    record_type: Type.Literal('call', { examples: ['call'] }),
  },
  {
    ref: 'Call',
    examples: [
      {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '2dc6fc34-f9e0-11ea-b68e-02420a0f7768',
        call_session_id: '2dc1b3c8-f9e0-11ea-bc5a-02420a0f7768',
        is_alive: false,
        record_type: 'call',
      },
    ],
  },
)

export type Call = Static<typeof CallSchema>

export const CallAnsweredSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.answered', {
        description: 'The type of event being delivered.',
        examples: ['call.answered'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        from: Type.Optional(
          Type.String({
            description: 'Number or SIP URI placing the call.',
            examples: ['+35319605860'],
          }),
        ),
        state: Type.Optional(
          Type.Literal('answered', {
            description: 'State received from a command.',
            examples: ['answered'],
          }),
        ),
        to: Type.Optional(
          Type.String({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'CallAnswered',
    examples: [
      {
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
    ],
  },
)

export type CallAnswered = Static<typeof CallAnsweredSchema>

export const CallAnsweredEventSchema = Type.Object(
  { data: Type.Optional(CallAnsweredSchema) },
  { ref: 'CallAnsweredEvent' },
)

export type CallAnsweredEvent = Static<typeof CallAnsweredEventSchema>

export const CallBridgedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.bridged', {
        description: 'The type of event being delivered.',
        examples: ['call.bridged'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        from: Type.Optional(
          Type.String({
            description: 'Number or SIP URI placing the call.',
            examples: ['+35319605860'],
          }),
        ),
        state: Type.Optional(
          Type.Literal('bridged', {
            description: 'State received from a command.',
            examples: ['bridged'],
          }),
        ),
        to: Type.Optional(
          Type.String({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'CallBridged',
    examples: [
      {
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
    ],
  },
)

export type CallBridged = Static<typeof CallBridgedSchema>

export const CallBridgedEventSchema = Type.Object(
  { data: Type.Optional(CallBridgedSchema) },
  { ref: 'CallBridgedEvent' },
)

export type CallBridgedEvent = Static<typeof CallBridgedEventSchema>

export const CallControlApplicationInboundSchema = Type.Object(
  {
    channel_limit: Type.Optional(
      Type.Integer({
        description:
          'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
        examples: [10],
      }),
    ),
    sip_subdomain: Type.Optional(
      Type.String({
        description:
          'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
        examples: ['example'],
      }),
    ),
    sip_subdomain_receive_settings: Type.Optional(
      Type.Union([Type.Literal('only_my_connections'), Type.Literal('from_anyone')], {
        description:
          'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
        examples: ['only_my_connections'],
        default: 'from_anyone',
      }),
    ),
  },
  { ref: 'CallControlApplicationInbound' },
)

export type CallControlApplicationInbound = Static<typeof CallControlApplicationInboundSchema>

export const CallControlApplicationOutboundSchema = Type.Object(
  {
    channel_limit: Type.Optional(
      Type.Integer({
        description:
          'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
        examples: [10],
      }),
    ),
    outbound_voice_profile_id: Type.Optional(
      Type.String({
        description: 'Identifies the associated outbound voice profile.',
        examples: ['1293384261075731499'],
      }),
    ),
  },
  { ref: 'CallControlApplicationOutbound' },
)

export type CallControlApplicationOutbound = Static<typeof CallControlApplicationOutboundSchema>

export const CallControlApplicationSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'Specifies whether the connection can be used.', default: true }),
    ),
    anchorsite_override: Type.Optional(
      Type.Union(
        [
          Type.Literal('"Latency"'),
          Type.Literal('"Chicago, IL"'),
          Type.Literal('"Ashburn, VA"'),
          Type.Literal('"San Jose, CA"'),
        ],
        {
          description:
            "`Latency` directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
          examples: ['"Amsterdam, Netherlands"'],
          default: '"Latency"',
        },
      ),
    ),
    application_name: Type.Optional(
      Type.String({
        description: 'A user-assigned name to help manage the application.',
        examples: ['call-router'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date of when the resource was created',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    dtmf_type: Type.Optional(
      Type.Union([Type.Literal('RFC 2833'), Type.Literal('Inband'), Type.Literal('SIP INFO')], {
        description:
          'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
        examples: ['Inband'],
        default: 'RFC 2833',
      }),
    ),
    first_command_timeout: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
        examples: [true],
        default: false,
      }),
    ),
    first_command_timeout_secs: Type.Optional(
      Type.Integer({
        description: 'Specifies how many seconds to wait before timing out a dial command.',
        examples: [10],
        default: 30,
      }),
    ),
    id: Type.Optional(Type.String({ examples: ['1293384261075731499'] })),
    inbound: Type.Optional(CallControlApplicationInboundSchema),
    outbound: Type.Optional(CallControlApplicationOutboundSchema),
    record_type: Type.Optional(
      Type.Literal('call_control_application', { default: 'call_control_application' }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date of when the resource was last updated',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    webhook_api_version: Type.Optional(
      Type.Union([Type.Literal('1'), Type.Literal('2')], {
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
        default: '1',
      }),
    ),
    webhook_event_failover_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as `https`.',
          examples: ['https://failover.example.com'],
          default: '',
        }),
        Type.Null(),
      ]),
    ),
    webhook_event_url: Type.Optional(
      Type.String({
        description:
          'The URL where webhooks related to this connection will be sent. Must include a scheme, such as `https`.',
        examples: ['https://example.com'],
      }),
    ),
    webhook_timeout_secs: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, maximum: 30, examples: [25], default: null }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CallControlApplication',
    examples: [
      {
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
    ],
  },
)

export type CallControlApplication = Static<typeof CallControlApplicationSchema>

export const CallControlCommandResultSchema = Type.Object(
  { result: Type.Optional(Type.String({ examples: ['ok'] })) },
  { ref: 'CallControlCommandResult', examples: [{ result: 'ok' }] },
)

export type CallControlCommandResult = Static<typeof CallControlCommandResultSchema>

export const CallDtmfReceivedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.dtmf.received', {
        description: 'The type of event being delivered.',
        examples: ['call.dtmf.received'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Identifies the type of resource.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        digit: Type.Optional(
          Type.String({ description: 'The received DTMF digit or symbol.', examples: ['#'] }),
        ),
        from: Type.Optional(
          Type.String({
            description: 'Number or SIP URI placing the call.',
            examples: ['+35319605860'],
          }),
        ),
        to: Type.Optional(
          Type.String({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'CallDtmfReceived',
    examples: [
      {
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
    ],
  },
)

export type CallDtmfReceived = Static<typeof CallDtmfReceivedSchema>

export const CallDtmfReceivedEventSchema = Type.Object(
  { data: Type.Optional(CallDtmfReceivedSchema) },
  { ref: 'CallDtmfReceivedEvent' },
)

export type CallDtmfReceivedEvent = Static<typeof CallDtmfReceivedEventSchema>

export const CallEnqueuedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.enqueued', {
        description: 'The type of event being delivered.',
        examples: ['call.enqueued'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Telnyx connection ID used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        current_position: Type.Optional(
          Type.Integer({
            description: 'Current position of the call in the queue.',
            examples: [7],
          }),
        ),
        queue: Type.Optional(
          Type.String({ description: 'The name of the queue', examples: ['support'] }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'CallEnqueued',
    examples: [
      {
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
    ],
  },
)

export type CallEnqueued = Static<typeof CallEnqueuedSchema>

export const CallEnqueuedEventSchema = Type.Object(
  { data: Type.Optional(CallEnqueuedSchema) },
  { ref: 'CallEnqueuedEvent' },
)

export type CallEnqueuedEvent = Static<typeof CallEnqueuedEventSchema>

export const CallEventSchema = Type.Object(
  {
    call_leg_id: Type.String({
      description: 'Uniquely identifies an individual call leg.',
      examples: ['308fe500-5213-11e9-ace7-02420a0f0668'],
    }),
    call_session_id: Type.String({
      description:
        'Uniquely identifies the call control session. A session may include multiple call leg events.',
      examples: ['308fec30-5213-11e9-9d3f-02420a0f0668'],
    }),
    event_timestamp: Type.String({
      description: 'Event timestamp',
      examples: ['2019-03-29T11:10:19.127783Z'],
    }),
    metadata: Type.Object(
      {},
      {
        description:
          'Event metadata, which includes raw event, and extra information based on event type',
      },
    ),
    name: Type.String({ description: 'Event name', examples: ['call.hangup'] }),
    record_type: Type.Literal('call_event', { examples: ['call_event'] }),
    type: Type.Union([Type.Literal('command'), Type.Literal('webhook')], {
      description: 'Event type',
      examples: ['webhook'],
    }),
  },
  {
    ref: 'CallEvent',
    examples: [
      {
        call_leg_id: '308fe500-5213-11e9-ace7-02420a0f0668',
        call_session_id: '308fec30-5213-11e9-9d3f-02420a0f0668',
        event_timestamp: '2019-03-29T11:10:19.127783Z',
        metadata: {},
        name: 'call.hangup',
        record_type: 'call_event',
        type: 'webhook',
      },
    ],
  },
)

export type CallEvent = Static<typeof CallEventSchema>

export const CallForkStartedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.fork.started', {
        description: 'The type of event being delivered.',
        examples: ['call.fork.started'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'CallForkStarted',
    examples: [
      {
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
    ],
  },
)

export type CallForkStarted = Static<typeof CallForkStartedSchema>

export const CallForkStartedEventSchema = Type.Object(
  { data: Type.Optional(CallForkStartedSchema) },
  { ref: 'CallForkStartedEvent' },
)

export type CallForkStartedEvent = Static<typeof CallForkStartedEventSchema>

export const CallForkStoppedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.fork.stopped', {
        description: 'The type of event being delivered.',
        examples: ['call.fork.stopped'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'CallForkStopped',
    examples: [
      {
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
    ],
  },
)

export type CallForkStopped = Static<typeof CallForkStoppedSchema>

export const CallForkStoppedEventSchema = Type.Object(
  { data: Type.Optional(CallForkStoppedSchema) },
  { ref: 'CallForkStoppedEvent' },
)

export type CallForkStoppedEvent = Static<typeof CallForkStoppedEventSchema>

export const CallForwardingSchema = Type.Object(
  {
    call_forwarding_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if call forwarding will be enabled for this number if forwards_to and forwarding_type are filled in. Defaults to true for backwards compatibility with APIV1 use of numbers endpoints.',
        examples: [true],
        default: true,
      }),
    ),
    forwarding_type: Type.Optional(
      Type.Union([Type.Literal('always'), Type.Literal('on_failure')], {
        description: "Call forwarding type. 'forwards_to' must be set for this to have an effect.",
        examples: ['always'],
      }),
    ),
    forwards_to: Type.Optional(
      Type.String({
        description:
          'The phone number to which inbound calls to this number are forwarded. Inbound calls will not be forwarded if this field is left blank. If set, must be a +E.164-formatted phone number.',
      }),
    ),
  },
  {
    ref: 'CallForwarding',
    description: 'The call forwarding settings for a phone number.',
    examples: [
      { call_forwarding_enabled: true, forwarding_type: 'always', forwards_to: '+13035559123' },
    ],
  },
)

export type CallForwarding = Static<typeof CallForwardingSchema>

export const CallGatherEndedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.gather.ended', {
        description: 'The type of event being delivered.',
        examples: ['call.gather.ended'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        digits: Type.Optional(
          Type.String({ description: 'The received DTMF digit or symbol.', examples: ['5503'] }),
        ),
        from: Type.Optional(
          Type.String({
            description: 'Number or SIP URI placing the call.',
            examples: ['+35319605860'],
          }),
        ),
        status: Type.Optional(
          Type.Union(
            [
              Type.Literal('valid'),
              Type.Literal('invalid'),
              Type.Literal('call_hangup'),
              Type.Literal('cancelled'),
              Type.Literal('cancelled_amd'),
            ],
            { description: 'Reflects how command ended.', examples: ['valid'] },
          ),
        ),
        to: Type.Optional(
          Type.String({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'CallGatherEnded',
    examples: [
      {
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
    ],
  },
)

export type CallGatherEnded = Static<typeof CallGatherEndedSchema>

export const CallGatherEndedEventSchema = Type.Object(
  { data: Type.Optional(CallGatherEndedSchema) },
  { ref: 'CallGatherEndedEvent' },
)

export type CallGatherEndedEvent = Static<typeof CallGatherEndedEventSchema>

export const CallHangupSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.hangup', {
        description: 'The type of event being delivered.',
        examples: ['call.hangup'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        from: Type.Optional(
          Type.String({
            description: 'Number or SIP URI placing the call.',
            examples: ['+35319605860'],
          }),
        ),
        hangup_cause: Type.Optional(
          Type.Union(
            [
              Type.Literal('call_rejected'),
              Type.Literal('normal_clearing'),
              Type.Literal('originator_cancel'),
              Type.Literal('timeout'),
              Type.Literal('time_limit'),
              Type.Literal('user_busy'),
              Type.Literal('not_found'),
              Type.Literal('unspecified'),
            ],
            {
              description:
                'The reason the call was ended (`call_rejected`, `normal_clearing`, `originator_cancel`, `timeout`, `time_limit`, `user_busy`, `not_found` or `unspecified`).',
              examples: ['call_rejected'],
            },
          ),
        ),
        hangup_source: Type.Optional(
          Type.Union([Type.Literal('caller'), Type.Literal('callee'), Type.Literal('unknown')], {
            description: 'The party who ended the call (`callee`, `caller`, `unknown`).',
            examples: ['caller'],
          }),
        ),
        sip_hangup_cause: Type.Optional(
          Type.String({
            description:
              'The reason the call was ended (SIP response code). If the SIP response is unavailable (in inbound calls for example) this is set to `unspecified`.',
            examples: ['603'],
          }),
        ),
        start_time: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'ISO 8601 datetime of when the call started.',
            examples: ['2018-02-02T22:20:27.521992Z'],
          }),
        ),
        state: Type.Optional(
          Type.Literal('hangup', {
            description: 'State received from a command.',
            examples: ['hangup'],
          }),
        ),
        to: Type.Optional(
          Type.String({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'CallHangup',
    examples: [
      {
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
    ],
  },
)

export type CallHangup = Static<typeof CallHangupSchema>

export const CallHangupEventSchema = Type.Object(
  { data: Type.Optional(CallHangupSchema) },
  { ref: 'CallHangupEvent' },
)

export type CallHangupEvent = Static<typeof CallHangupEventSchema>

export const CallInitiatedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.initiated', {
        description: 'The type of event being delivered.',
        examples: ['call.initiated'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        direction: Type.Optional(
          Type.Union([Type.Literal('incoming'), Type.Literal('outgoing')], {
            description: 'Whether the call is `incoming` or `outgoing`.',
            examples: ['incoming'],
          }),
        ),
        from: Type.Optional(
          Type.String({
            description: 'Number or SIP URI placing the call.',
            examples: ['+35319605860'],
          }),
        ),
        state: Type.Optional(
          Type.Union([Type.Literal('parked'), Type.Literal('bridging')], {
            description: 'State received from a command.',
            examples: ['parked'],
          }),
        ),
        to: Type.Optional(
          Type.String({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'CallInitiated',
    examples: [
      {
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
    ],
  },
)

export type CallInitiated = Static<typeof CallInitiatedSchema>

export const CallInitiatedEventSchema = Type.Object(
  { data: Type.Optional(CallInitiatedSchema) },
  { ref: 'CallInitiatedEvent' },
)

export type CallInitiatedEvent = Static<typeof CallInitiatedEventSchema>

export const CallLeftQueueSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.left.queue', {
        description: 'The type of event being delivered.',
        examples: ['call.left.queue'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Telnyx connection ID used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        queue: Type.Optional(
          Type.String({ description: 'The name of the queue', examples: ['support'] }),
        ),
        reason: Type.Optional(
          Type.Union(
            [
              Type.Literal('bridged'),
              Type.Literal('bridging-in-process'),
              Type.Literal('hangup'),
              Type.Literal('leave'),
              Type.Literal('timeout'),
            ],
            { description: 'The reason for leaving the queue', examples: ['bridged'] },
          ),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'CallLeftQueue',
    examples: [
      {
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
    ],
  },
)

export type CallLeftQueue = Static<typeof CallLeftQueueSchema>

export const CallLeftQueueEventSchema = Type.Object(
  { data: Type.Optional(CallLeftQueueSchema) },
  { ref: 'CallLeftQueueEvent' },
)

export type CallLeftQueueEvent = Static<typeof CallLeftQueueEventSchema>

export const CallMachineDetectionEndedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.machine.detection.ended', {
        description: 'The type of event being delivered.',
        examples: ['call.machine.detection.ended'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        from: Type.Optional(
          Type.String({
            description: 'Number or SIP URI placing the call.',
            examples: ['+35319605860'],
          }),
        ),
        result: Type.Optional(
          Type.Union([Type.Literal('human'), Type.Literal('machine'), Type.Literal('not_sure')], {
            description: 'Answering machine detection result.',
            examples: ['machine'],
          }),
        ),
        to: Type.Optional(
          Type.String({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'CallMachineDetectionEnded',
    examples: [
      {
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
    ],
  },
)

export type CallMachineDetectionEnded = Static<typeof CallMachineDetectionEndedSchema>

export const CallMachineDetectionEndedEventSchema = Type.Object(
  { data: Type.Optional(CallMachineDetectionEndedSchema) },
  { ref: 'CallMachineDetectionEndedEvent' },
)

export type CallMachineDetectionEndedEvent = Static<typeof CallMachineDetectionEndedEventSchema>

export const CallMachineGreetingEndedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.machine.greeting.ended', {
        description: 'The type of event being delivered.',
        examples: ['call.machine.greeting.ended'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        from: Type.Optional(
          Type.String({
            description: 'Number or SIP URI placing the call.',
            examples: ['+35319605860'],
          }),
        ),
        result: Type.Optional(
          Type.Union([Type.Literal('ended'), Type.Literal('not_sure')], {
            description: 'Answering machine greeting ended result.',
            examples: ['ended'],
          }),
        ),
        to: Type.Optional(
          Type.String({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'CallMachineGreetingEnded',
    examples: [
      {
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
    ],
  },
)

export type CallMachineGreetingEnded = Static<typeof CallMachineGreetingEndedSchema>

export const CallMachineGreetingEndedEventSchema = Type.Object(
  { data: Type.Optional(CallMachineGreetingEndedSchema) },
  { ref: 'CallMachineGreetingEndedEvent' },
)

export type CallMachineGreetingEndedEvent = Static<typeof CallMachineGreetingEndedEventSchema>

export const CallPlaybackEndedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.playback.ended', {
        description: 'The type of event being delivered.',
        examples: ['call.playback.ended'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        media_name: Type.Optional(
          Type.String({
            description:
              'The name of the audio media file being played back, if media_name has been used to start.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          }),
        ),
        media_url: Type.Optional(
          Type.String({
            description: 'The audio URL being played back, if audio_url has been used to start.',
            examples: ['http://example.com/audio.wav'],
          }),
        ),
        overlay: Type.Optional(
          Type.Boolean({
            description: 'Whether the audio is going to be played in overlay mode or not.',
            examples: [false],
          }),
        ),
        status: Type.Optional(
          Type.Union(
            [Type.Literal('valid'), Type.Literal('invalid'), Type.Literal('call_hangup')],
            { description: 'Reflects how command ended.', examples: ['valid'] },
          ),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'CallPlaybackEnded',
    examples: [
      {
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
    ],
  },
)

export type CallPlaybackEnded = Static<typeof CallPlaybackEndedSchema>

export const CallPlaybackEndedEventSchema = Type.Object(
  { data: Type.Optional(CallPlaybackEndedSchema) },
  { ref: 'CallPlaybackEndedEvent' },
)

export type CallPlaybackEndedEvent = Static<typeof CallPlaybackEndedEventSchema>

export const CallPlaybackStartedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.playback.started', {
        description: 'The type of event being delivered.',
        examples: ['call.playback.started'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        media_name: Type.Optional(
          Type.String({
            description:
              'The name of the audio media file being played back, if media_name has been used to start.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          }),
        ),
        media_url: Type.Optional(
          Type.String({
            description: 'The audio URL being played back, if audio_url has been used to start.',
            examples: ['http://example.com/audio.wav'],
          }),
        ),
        overlay: Type.Optional(
          Type.Boolean({
            description: 'Whether the audio is going to be played in overlay mode or not.',
            examples: [false],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'CallPlaybackStarted',
    examples: [
      {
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
    ],
  },
)

export type CallPlaybackStarted = Static<typeof CallPlaybackStartedSchema>

export const CallPlaybackStartedEventSchema = Type.Object(
  { data: Type.Optional(CallPlaybackStartedSchema) },
  { ref: 'CallPlaybackStartedEvent' },
)

export type CallPlaybackStartedEvent = Static<typeof CallPlaybackStartedEventSchema>

export const CallRecordingSchema = Type.Object(
  {
    inbound_call_recording_channels: Type.Optional(
      Type.Union([Type.Literal('single'), Type.Literal('dual')], {
        description:
          "When using 'dual' channels, final audio file will be stereo recorded with the first leg on channel A, and the rest on channel B.",
        default: 'single',
      }),
    ),
    inbound_call_recording_enabled: Type.Optional(
      Type.Boolean({
        description: 'When enabled, any inbound call to this number will be recorded.',
        default: false,
      }),
    ),
    inbound_call_recording_format: Type.Optional(
      Type.Union([Type.Literal('wav'), Type.Literal('mp3')], {
        description: 'The audio file format for calls being recorded.',
        default: 'wav',
      }),
    ),
  },
  {
    ref: 'CallRecording',
    description: 'The call recording settings for a phone number.',
    examples: [
      {
        inbound_call_recording_channels: 'single',
        inbound_call_recording_enabled: true,
        inbound_call_recording_format: 'wav',
      },
    ],
  },
)

export type CallRecording = Static<typeof CallRecordingSchema>

export const CallRecordingSavedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.recording.saved', {
        description: 'The type of event being delivered.',
        examples: ['call.recording.saved'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        channels: Type.Optional(
          Type.Union([Type.Literal('single'), Type.Literal('dual')], {
            description: 'Whether recording was recorded in `single` or `dual` channel.',
            examples: ['single'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        public_recording_urls: Type.Optional(
          Type.Object(
            {
              mp3: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Recording URL in requested `mp3` format.',
                    examples: ['http://example.com/recording.mp3'],
                  }),
                  Type.Null(),
                ]),
              ),
              wav: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Recording URL in requested `wav` format.',
                    examples: ['http://example.com/recording.wav'],
                  }),
                  Type.Null(),
                ]),
              ),
            },
            {
              description:
                'Recording URLs in requested format. The URL is valid for as long as the file exists. For security purposes, this feature is activated on a per request basis.  Please contact customer support with your Account ID to request activation.',
            },
          ),
        ),
        recording_ended_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'ISO 8601 datetime of when recording ended.',
            examples: ['2018-02-02T22:25:27.521992Z'],
          }),
        ),
        recording_started_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'ISO 8601 datetime of when recording started.',
            examples: ['2018-02-02T22:20:27.521992Z'],
          }),
        ),
        recording_urls: Type.Optional(
          Type.Object(
            {
              mp3: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Recording URL in requested `mp3` format.',
                    examples: ['http://example.com/recording.mp3'],
                  }),
                  Type.Null(),
                ]),
              ),
              wav: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Recording URL in requested `wav` format.',
                    examples: ['http://example.com/recording.wav'],
                  }),
                  Type.Null(),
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
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'CallRecordingSaved',
    examples: [
      {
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
    ],
  },
)

export type CallRecordingSaved = Static<typeof CallRecordingSavedSchema>

export const CallRecordingSavedEventSchema = Type.Object(
  { data: Type.Optional(CallRecordingSavedSchema) },
  { ref: 'CallRecordingSavedEvent' },
)

export type CallRecordingSavedEvent = Static<typeof CallRecordingSavedEventSchema>

export const CallReferCompletedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.refer.completed', {
        description: 'The type of event being delivered.',
        examples: ['call.refer.completed'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Unique ID for controlling the call.',
            examples: ['v2:OycMASgvIjsGIAVEx8x3n9rYeKnUJx6a3V8VGhs5futnr17KZhujZA'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        from: Type.Optional(
          Type.String({
            description: 'Number or SIP URI placing the call.',
            examples: ['+35319605860'],
          }),
        ),
        sip_notify_response: Type.Optional(
          Type.Integer({
            description: 'SIP NOTIFY event status for tracking the REFER attempt.',
            examples: [200],
          }),
        ),
        to: Type.Optional(
          Type.String({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'CallReferCompleted',
    examples: [
      {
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
    ],
  },
)

export type CallReferCompleted = Static<typeof CallReferCompletedSchema>

export const CallReferCompletedEventSchema = Type.Object(
  { data: Type.Optional(CallReferCompletedSchema) },
  { ref: 'CallReferCompletedEvent' },
)

export type CallReferCompletedEvent = Static<typeof CallReferCompletedEventSchema>

export const CallReferFailedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.refer.failed', {
        description: 'The type of event being delivered.',
        examples: ['call.refer.failed'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Unique ID for controlling the call.',
            examples: ['v2:OycMASgvIjsGIAVEx8x3n9rYeKnUJx6a3V8VGhs5futnr17KZhujZA'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        from: Type.Optional(
          Type.String({
            description: 'Number or SIP URI placing the call.',
            examples: ['+35319605860'],
          }),
        ),
        sip_notify_response: Type.Optional(
          Type.Integer({
            description: 'SIP NOTIFY event status for tracking the REFER attempt.',
            examples: [603],
          }),
        ),
        to: Type.Optional(
          Type.String({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'CallReferFailed',
    examples: [
      {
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
    ],
  },
)

export type CallReferFailed = Static<typeof CallReferFailedSchema>

export const CallReferFailedEventSchema = Type.Object(
  { data: Type.Optional(CallReferFailedSchema) },
  { ref: 'CallReferFailedEvent' },
)

export type CallReferFailedEvent = Static<typeof CallReferFailedEventSchema>

export const CallReferStartedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.refer.started', {
        description: 'The type of event being delivered.',
        examples: ['call.refer.started'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Unique ID for controlling the call.',
            examples: ['v2:OycMASgvIjsGIAVEx8x3n9rYeKnUJx6a3V8VGhs5futnr17KZhujZA'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        from: Type.Optional(
          Type.String({
            description: 'Number or SIP URI placing the call.',
            examples: ['+35319605860'],
          }),
        ),
        sip_notify_response: Type.Optional(
          Type.Integer({
            description: 'SIP NOTIFY event status for tracking the REFER attempt.',
            examples: [100],
          }),
        ),
        to: Type.Optional(
          Type.String({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'CallReferStarted',
    examples: [
      {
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
    ],
  },
)

export type CallReferStarted = Static<typeof CallReferStartedSchema>

export const CallReferStartedEventSchema = Type.Object(
  { data: Type.Optional(CallReferStartedSchema) },
  { ref: 'CallReferStartedEvent' },
)

export type CallReferStartedEvent = Static<typeof CallReferStartedEventSchema>

export const CustomSipHeaderSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the header to add.', examples: ['head_1'] }),
    value: Type.String({ description: 'The value of the header.', examples: ['val_1'] }),
  },
  { ref: 'CustomSipHeader', examples: [{ name: 'head_1', value: 'val_1' }] },
)

export type CustomSipHeader = Static<typeof CustomSipHeaderSchema>

export const CallRequestSchema = Type.Object(
  {
    answering_machine_detection: Type.Optional(
      Type.Union(
        [
          Type.Literal('detect'),
          Type.Literal('detect_beep'),
          Type.Literal('detect_words'),
          Type.Literal('greeting_end'),
          Type.Literal('disabled'),
        ],
        {
          description:
            "Enables Answering Machine Detection. When a call is answered, Telnyx runs real-time detection to determine if it was picked up by a human or a machine and sends an `call.machine.detection.ended` webhook with the analysis result. If 'greeting_end' or 'detect_words' is used and a 'machine' is detected, you will receive another 'call.machine.greeting.ended' webhook when the answering machine greeting ends with a beep or silence. If `detect_beep` is used, you will only receive 'call.machine.greeting.ended' if a beep is detected.",
          default: 'disabled',
        },
      ),
    ),
    answering_machine_detection_config: Type.Optional(
      Type.Object(
        {
          after_greeting_silence_millis: Type.Optional(
            Type.Integer({
              description:
                'Silence duration threshold after a greeting message or voice for it be considered human.',
              examples: [1000],
              default: 800,
            }),
          ),
          between_words_silence_millis: Type.Optional(
            Type.Integer({
              description: 'Maximum threshold for silence between words.',
              examples: [100],
              default: 50,
            }),
          ),
          greeting_duration_millis: Type.Optional(
            Type.Integer({
              description:
                'Maximum threshold of a human greeting. If greeting longer than this value, considered machine.',
              examples: [1500],
              default: 3500,
            }),
          ),
          greeting_silence_duration_millis: Type.Optional(
            Type.Integer({
              description:
                'If machine already detected, maximum threshold for silence between words. If exceeded, the greeting is considered ended.',
              examples: [2000],
              default: 1500,
            }),
          ),
          greeting_total_analysis_time_millis: Type.Optional(
            Type.Integer({
              description:
                'If machine already detected, maximum timeout threshold to determine the end of the machine greeting.',
              examples: [7500],
              default: 5000,
            }),
          ),
          initial_silence_millis: Type.Optional(
            Type.Integer({
              description:
                'If initial silence duration is greater than this value, consider it a machine.',
              examples: [1800],
              default: 3500,
            }),
          ),
          maximum_number_of_words: Type.Optional(
            Type.Integer({
              description:
                'If number of detected words is greater than this value, consder it a machine.',
              examples: [3],
              default: 5,
            }),
          ),
          maximum_word_length_millis: Type.Optional(
            Type.Integer({
              description:
                'If a single word lasts longer than this threshold, consider it a machine.',
              examples: [2000],
              default: 3500,
            }),
          ),
          silence_threshold: Type.Optional(
            Type.Integer({
              description: 'Minimum noise threshold for any analysis.',
              examples: [512],
              default: 256,
            }),
          ),
          total_analysis_time_millis: Type.Optional(
            Type.Integer({
              description: 'Maximum timeout threshold for overall detection.',
              examples: [5000],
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
    audio_url: Type.Optional(
      Type.String({
        description:
          'The URL of a file to be played back to the callee when the call is answered. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
        examples: ['http://example.com/message.wav'],
      }),
    ),
    billing_group_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Use this field to set the Billing Group ID for the call. Must be a valid and existing Billing Group ID.',
        examples: ['f5586561-8ff0-4291-a0ac-84fe544797bd'],
      }),
    ),
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
    connection_id: Type.String({
      description:
        'The ID of the Call Control App (formerly ID of the connection) to be used when dialing the destination.',
    }),
    custom_headers: Type.Optional(
      Type.Array(CustomSipHeaderSchema, {
        description: 'Custom headers to be added to the SIP INVITE.',
        examples: [
          [
            { name: 'head_1', value: 'val_1' },
            { name: 'head_2', value: 'val_2' },
          ],
        ],
      }),
    ),
    from: Type.String({
      description:
        'The `from` number to be used as the caller id presented to the destination (`to` number). The number should be in +E164 format. This attribute will default to the `from` number of the original call if omitted.',
      examples: ['+18005550101'],
    }),
    from_display_name: Type.Optional(
      Type.String({
        description:
          'The `from_display_name` string to be used as the caller id name (SIP From Display Name) presented to the destination (`to` number). The string should have a maximum of 128 characters, containing only letters, numbers, spaces, and -_~!.+ special characters. If ommited, the display name will be the same as the number in the `from` field.',
        examples: ['Company Name'],
      }),
    ),
    link_to: Type.Optional(
      Type.String({
        description: "Use another call's control id for sharing the same call session id",
        examples: ['ilditnZK_eVysupV21KzmzN_sM29ygfauQojpm4BgFtfX5hXAcjotg=='],
      }),
    ),
    media_name: Type.Optional(
      Type.String({
        description:
          'The media_name of a file to be played back to the callee when the call is answered. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        examples: ['my_media_uploaded_to_media_storage_api'],
      }),
    ),
    sip_auth_password: Type.Optional(
      Type.String({ description: 'SIP Authentication password used for SIP challenges.' }),
    ),
    sip_auth_username: Type.Optional(
      Type.String({ description: 'SIP Authentication username used for SIP challenges.' }),
    ),
    time_limit_secs: Type.Optional(
      Type.Integer({
        description:
          'Sets the maximum duration of a Call Control Leg in seconds. If the time limit is reached, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `time_limit` will be sent. For example, by setting a time limit of 120 seconds, a Call Leg will be automatically terminated two minutes after being answered. The default time limit is 14400 seconds or 4 hours and this is also the maximum allowed call length.',
        examples: [600],
        default: 14400,
      }),
    ),
    timeout_secs: Type.Optional(
      Type.Integer({
        description:
          'The number of seconds that Telnyx will wait for the call to be answered by the destination to which it is being called. If the timeout is reached before an answer is received, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `timeout` will be sent. Minimum value is 5 seconds. Maximum value is 120 seconds.',
        examples: [60],
        default: 30,
      }),
    ),
    to: Type.String({
      description: 'The DID or SIP URI to dial out to.',
      examples: ['+18005550100 or sip:username@sip.telnyx.com'],
    }),
    webhook_url: Type.Optional(
      Type.String({
        description:
          'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
        examples: ['https://www.example.com/server-b/'],
      }),
    ),
    webhook_url_method: Type.Optional(
      Type.Union([Type.Literal('POST'), Type.Literal('GET')], {
        description: 'HTTP request type used for `webhook_url`.',
        examples: ['GET'],
        default: 'POST',
      }),
    ),
  },
  {
    ref: 'CallRequest',
    examples: [
      {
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
    ],
  },
)

export type CallRequest = Static<typeof CallRequestSchema>

export const CallSpeakEndedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.speak.ended', {
        description: 'The type of event being delivered.',
        examples: ['call.speak.ended'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('completed'), Type.Literal('call_hangup')], {
            description: 'Reflects how `speak` ended.',
            examples: ['completed'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'CallSpeakEnded',
    examples: [
      {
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
    ],
  },
)

export type CallSpeakEnded = Static<typeof CallSpeakEndedSchema>

export const CallSpeakEndedEventSchema = Type.Object(
  { data: Type.Optional(CallSpeakEndedSchema) },
  { ref: 'CallSpeakEndedEvent' },
)

export type CallSpeakEndedEvent = Static<typeof CallSpeakEndedEventSchema>

export const CallSpeakStartedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.speak.started', {
        description: 'The type of event being delivered.',
        examples: ['call.speak.started'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'CallSpeakStarted',
    examples: [
      {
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
    ],
  },
)

export type CallSpeakStarted = Static<typeof CallSpeakStartedSchema>

export const CallSpeakStartedEventSchema = Type.Object(
  { data: Type.Optional(CallSpeakStartedSchema) },
  { ref: 'CallSpeakStartedEvent' },
)

export type CallSpeakStartedEvent = Static<typeof CallSpeakStartedEventSchema>

export const CallerNameSchema = Type.Object(
  {
    caller_name: Type.Optional(
      Type.String({
        description: "The name of the requested phone number's owner as per the CNAM database",
        examples: ['TELNYX LLC'],
      }),
    ),
    error_code: Type.Optional(
      Type.String({
        description:
          'A caller-name lookup specific error code, expressed as a stringified 5-digit integer',
        examples: ['10001'],
      }),
    ),
  },
  { ref: 'CallerName' },
)

export type CallerName = Static<typeof CallerNameSchema>

export const CarrierSchema = Type.Object(
  {
    error_code: Type.Optional(Type.String({ description: 'Unused', examples: [null] })),
    mobile_country_code: Type.Optional(
      Type.String({
        description:
          'Region code that matches the specific country calling code if the requested phone number type is mobile',
        examples: ['US'],
      }),
    ),
    mobile_network_code: Type.Optional(
      Type.String({
        description:
          'National destination code (NDC), with a 0 prefix, if an NDC is found and the requested phone number type is mobile',
        examples: [866],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'SPID (Service Provider ID) name, if the requested phone number has been ported; otherwise, the name of carrier who owns the phone number block',
        examples: ['Telnyx/4'],
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('fixed line'),
          Type.Literal('mobile'),
          Type.Literal('voip'),
          Type.Literal('fixed line or mobile'),
          Type.Literal('toll free'),
          Type.Literal('premium rate'),
          Type.Literal('shared cost'),
          Type.Literal('personal number'),
          Type.Literal('pager'),
          Type.Literal('uan'),
          Type.Literal('voicemail'),
          Type.Literal('unknown'),
        ],
        {
          description:
            'A phone number type that identifies the type of service associated with the requested phone number',
          examples: ['voip'],
        },
      ),
    ),
  },
  { ref: 'Carrier' },
)

export type Carrier = Static<typeof CarrierSchema>

export const CdrUsageReportResponseSchema = Type.Object(
  {
    aggregation_type: Type.Optional(
      Type.Union([
        Type.Literal('NO_AGGREGATION'),
        Type.Literal('CONNECTION'),
        Type.Literal('TAG'),
        Type.Literal('BILLING_GROUP'),
      ]),
    ),
    connections: Type.Optional(
      Type.Object(
        { empty: Type.Optional(Type.Boolean()) },
        { examples: ['[1234567890L, 9876543210L]'] },
      ),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2018-02-02T22:25:27.521Z'] }),
    ),
    end_time: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2018-02-02T22:25:27.521Z'] }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Identifies the resource' })),
    product_breakdown: Type.Optional(
      Type.Union([
        Type.Literal('NO_BREAKDOWN'),
        Type.Literal('DID_VS_TOLL_FREE'),
        Type.Literal('COUNTRY'),
        Type.Literal('DID_VS_TOLL_FREE_PER_COUNTRY'),
      ]),
    ),
    record_type: Type.Optional(Type.String({ examples: ['cdr_usage_report'] })),
    report_url: Type.Optional(
      Type.String({ examples: ['http://portal.telnyx.com/downloads/report_name_8hvb45Gu.csv'] }),
    ),
    result: Type.Optional(Type.Object({})),
    start_time: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2018-02-02T22:25:27.521Z'] }),
    ),
    status: Type.Optional(
      Type.Union([
        Type.Literal('PENDING'),
        Type.Literal('COMPLETE'),
        Type.Literal('FAILED'),
        Type.Literal('EXPIRED'),
      ]),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2018-02-02T22:25:27.521Z'] }),
    ),
  },
  { ref: 'CdrUsageReportResponse' },
)

export type CdrUsageReportResponse = Static<typeof CdrUsageReportResponseSchema>

export const CdrGetSyncUsageReportResponseSchema = Type.Object(
  { data: Type.Optional(CdrUsageReportResponseSchema) },
  { ref: 'CdrGetSyncUsageReportResponse' },
)

export type CdrGetSyncUsageReportResponse = Static<typeof CdrGetSyncUsageReportResponseSchema>

export const CheckContactSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'WhatsApp user identifier that can be used in other API calls. Only returned if the status is valid.',
      }),
    ),
    input: Type.Optional(
      Type.String({ description: 'The value you sent in the contacts field of the JSON request.' }),
    ),
    record_type: Type.Optional(
      Type.Literal('whatsapp_contact', {
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('processing'), Type.Literal('valid'), Type.Literal('invalid')], {
        description: 'Status of the user.',
      }),
    ),
  },
  {
    ref: 'CheckContact',
    description: '',
    examples: [
      {
        id: '15125551234',
        input: '+1 (512) 555-1234',
        record_type: 'whatsapp_contact',
        status: 'valid',
      },
    ],
  },
)

export type CheckContact = Static<typeof CheckContactSchema>

export const CheckContactRequestBodySchema = Type.Object(
  {
    blocking: Type.Optional(
      Type.Union([Type.Literal('no_wait'), Type.Literal('wait')], {
        description:
          'Blocking determines whether the request should wait for the processing to complete (synchronous) or not (asynchronous).',
        default: 'no_wait',
      }),
    ),
    contacts: Type.Array(Type.String(), {
      description:
        'Array of contact phone numbers. The numbers can be in any standard telephone number format.',
    }),
    whatsapp_user_id: Type.String({ description: "The sender's WhatsApp ID." }),
  },
  {
    ref: 'CheckContactRequestBody',
    examples: [
      {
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
    ],
  },
)

export type CheckContactRequestBody = Static<typeof CheckContactRequestBodySchema>

export const CnamListingSchema = Type.Object(
  {
    cnam_listing_details: Type.Optional(
      Type.String({
        description:
          'The CNAM listing details for this number. Must be alphanumeric characters or spaces with a maximum length of 15. Requires cnam_listing_enabled to also be set to true.',
      }),
    ),
    cnam_listing_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Enables CNAM listings for this number. Requires cnam_listing_details to also be set.',
        default: false,
      }),
    ),
  },
  {
    ref: 'CnamListing',
    description: 'The CNAM listing settings for a phone number.',
    examples: [{ cnam_listing_details: 'example', cnam_listing_enabled: true }],
  },
)

export type CnamListing = Static<typeof CnamListingSchema>

export const CommentSchema = Type.Object(
  {
    body: Type.Optional(Type.String({ examples: ['Hi there, ....'] })),
    comment_record_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['8ffb3622-7c6b-4ccc-b65f-7a3dc0099576'] }),
    ),
    comment_record_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('number_order'),
          Type.Literal('sub_number_order'),
          Type.Literal('number_order_phone_number'),
        ],
        { examples: ['sub_number_order'] },
      ),
    ),
    commenter: Type.Optional(Type.String({ examples: ['user@company.com'], readOnly: true })),
    commenter_type: Type.Optional(
      Type.Union([Type.Literal('admin'), Type.Literal('user')], {
        examples: ['user'],
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'An ISO 8901 datetime string denoting when the comment was created.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
        readOnly: true,
      }),
    ),
    read_at: Type.Optional(
      Type.String({
        description: 'An ISO 8901 datetime string for when the comment was read.',
        examples: [null],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'An ISO 8901 datetime string for when the comment was updated.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'Comment' },
)

export type Comment = Static<typeof CommentSchema>

export const MobileOperatorNetworkPreferencesResponseSchema = Type.Object(
  {
    mobile_operator_network_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The mobile operator network resource identification UUID.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      }),
    ),
    mobile_operator_network_name: Type.Optional(
      Type.String({
        description: 'The mobile operator network resource name.',
        examples: ['AT&T Mobility (USACG)'],
      }),
    ),
    priority: Type.Optional(
      Type.Integer({
        description:
          'It determines what is the priority of a specific operator network that should be assumed by a SIM card when connecting to a network. The highest priority is 0, the second highest is 1 and so on.',
        examples: [0],
      }),
    ),
  },
  { ref: 'MobileOperatorNetworkPreferencesResponse', description: '' },
)

export type MobileOperatorNetworkPreferencesResponse = Static<
  typeof MobileOperatorNetworkPreferencesResponseSchema
>

export const MobileOperatorNetworksPreferencesResponseSchema = Type.Array(
  MobileOperatorNetworkPreferencesResponseSchema,
  {
    ref: 'MobileOperatorNetworksPreferencesResponse',
    description:
      'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
  },
)

export type MobileOperatorNetworksPreferencesResponse = Static<
  typeof MobileOperatorNetworksPreferencesResponseSchema
>

export const CompleteOTAUpdateSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(Type.String({ examples: ['ota_update'], readOnly: true })),
    settings: Type.Optional(
      Type.Object(
        {
          mobile_operator_networks_preferences: Type.Optional(
            MobileOperatorNetworksPreferencesResponseSchema,
          ),
        },
        {
          description:
            'A JSON object representation of the operation. The information present here will relate directly to the source of the OTA request.',
        },
      ),
    ),
    sim_card_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The identification UUID of the related SIM card resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('in-progress'), Type.Literal('completed'), Type.Literal('failed')], {
        examples: ['in-progress'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('sim_card_network_preferences', {
        description:
          'Represents the type of the operation requested. This will relate directly to the source of the request.',
        examples: ['sim_card_network_preferences'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'CompleteOTAUpdate',
    description:
      'This object represents an Over the Air (OTA) update request. It allows tracking the current status of a operation that apply settings in a particular SIM card. <br/><br/>',
    examples: [
      {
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
    ],
  },
)

export type CompleteOTAUpdate = Static<typeof CompleteOTAUpdateSchema>

export const ConferenceSchema = Type.Object(
  {
    connection_id: Type.Optional(
      Type.String({
        description: 'Identifies the connection (Call Control App) associated with the conference',
        examples: ['3fa85f64-9191-4567-b3fc-2c963f66afa6'],
      }),
    ),
    created_at: Type.String({
      description: 'ISO 8601 formatted date of when the conference was created',
      examples: ['2019-01-23T18:10:02.574Z'],
    }),
    end_reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('all_left'),
          Type.Literal('ended_via_api'),
          Type.Literal('host_left'),
          Type.Literal('time_exceeded'),
        ],
        { description: 'Reason why the conference ended', examples: ['all_left'] },
      ),
    ),
    ended_by: Type.Optional(
      Type.Object(
        {
          call_control_id: Type.Optional(
            Type.String({
              description: 'Call Control ID which ended the conference',
              examples: [
                'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
              ],
            }),
          ),
          call_session_id: Type.Optional(
            Type.String({
              description: 'Call Session ID which ended the conference',
              examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
            }),
          ),
        },
        {
          description:
            'IDs related to who ended the conference. It is expected for them to all be there or all be null',
        },
      ),
    ),
    expires_at: Type.String({
      description: 'ISO 8601 formatted date of when the conference will expire',
      examples: ['2019-01-23T18:10:02.574Z'],
    }),
    id: Type.String({
      description: 'Uniquely identifies the conference',
      examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
    }),
    name: Type.String({ description: 'Name of the conference', examples: ['All hands meeting'] }),
    record_type: Type.Literal('conference', { examples: ['conference'] }),
    region: Type.Optional(
      Type.String({ description: 'Region where the conference is hosted', examples: ['sv1'] }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('init'), Type.Literal('in_progress'), Type.Literal('completed')], {
        description: 'Status of the conference',
        examples: ['completed'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date of when the conference was last updated',
        examples: ['2019-01-23T18:10:02.574Z'],
      }),
    ),
  },
  {
    ref: 'Conference',
    examples: [
      {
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
    ],
  },
)

export type Conference = Static<typeof ConferenceSchema>

export const ConferenceCallRequestSchema = Type.Object(
  {
    call_control_id: Type.String({
      description: 'Unique identifier and token for controlling the call',
      examples: [
        'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
      ],
    }),
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
    from: Type.String({
      description:
        'The `from` number to be used as the caller id presented to the destination (`to` number).',
      examples: ['+18005550101'],
    }),
    hold: Type.Optional(
      Type.Boolean({
        description:
          'Whether the participant should be put on hold immediately after joining the conference.',
        examples: [true],
        default: false,
      }),
    ),
    hold_audio_url: Type.Optional(
      Type.String({
        description:
          'The URL of a file to be played to the participant when they are put on hold after joining the conference. If media_name is also supplied, this is currently ignored. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
        examples: ['http://example.com/message.wav'],
      }),
    ),
    hold_media_name: Type.Optional(
      Type.String({
        description:
          'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
        examples: ['my_media_uploaded_to_media_storage_api'],
      }),
    ),
    mute: Type.Optional(
      Type.Boolean({
        description:
          'Whether the participant should be muted immediately after joining the conference.',
        examples: [false],
        default: false,
      }),
    ),
    start_conference_on_enter: Type.Optional(
      Type.Boolean({
        description:
          'Whether the conference should be started after the participant joins the conference.',
        examples: [true],
        default: false,
      }),
    ),
    supervisor_role: Type.Optional(
      Type.Union(
        [
          Type.Literal('barge'),
          Type.Literal('monitor'),
          Type.Literal('none'),
          Type.Literal('whisper'),
        ],
        {
          description:
            'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
          examples: ['whisper'],
        },
      ),
    ),
    to: Type.String({
      description: 'The DID or SIP URI to dial out and bridge to the given call.',
      examples: ['+18005550100 or sip:username@sip.telnyx.com'],
    }),
    whisper_call_control_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
        examples: [
          [
            'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
            'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
          ],
        ],
      }),
    ),
  },
  {
    ref: 'ConferenceCallRequest',
    examples: [
      {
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
    ],
  },
)

export type ConferenceCallRequest = Static<typeof ConferenceCallRequestSchema>

export const ConferenceCommandResultSchema = Type.Object(
  { result: Type.String({ examples: ['ok'] }) },
  { ref: 'ConferenceCommandResult', examples: [{ result: 'ok' }] },
)

export type ConferenceCommandResult = Static<typeof ConferenceCommandResultSchema>

export const ConferenceCreatedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('conference.created', {
        description: 'The type of event being delivered.',
        examples: ['conference.created'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        conference_id: Type.Optional(
          Type.String({
            description: 'Conference ID that the participant joined.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        occurred_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'ConferenceCreated',
    examples: [
      {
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
    ],
  },
)

export type ConferenceCreated = Static<typeof ConferenceCreatedSchema>

export const ConferenceCreatedEventSchema = Type.Object(
  { data: Type.Optional(ConferenceCreatedSchema) },
  { ref: 'ConferenceCreatedEvent' },
)

export type ConferenceCreatedEvent = Static<typeof ConferenceCreatedEventSchema>

export const ConferenceDetailRecordSchema = Type.Object(
  {
    call_leg_id: Type.Optional(
      Type.String({
        description: 'Telnyx UUID that identifies the conference call leg',
        examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'],
      }),
    ),
    call_sec: Type.Optional(
      Type.Integer({ description: 'Duration of the conference call in seconds', examples: [100] }),
    ),
    call_session_id: Type.Optional(
      Type.String({
        description: 'Telnyx UUID that identifies with conference call session',
        examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'],
      }),
    ),
    connection_id: Type.Optional(
      Type.String({ description: 'Connection id', examples: ['1583941447772537867'] }),
    ),
    ended_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Conference end time',
        examples: ['2020-07-01T00:00:00-06:00'],
      }),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Conference expiry time',
        examples: ['2020-07-01T00:00:00-06:00'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Conference id',
        examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'],
      }),
    ),
    is_telnyx_billable: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether Telnyx billing charges might be applicable',
        examples: [false],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Conference name', examples: ['My Conference'] }),
    ),
    participant_call_sec: Type.Optional(
      Type.Integer({
        description: 'Sum of the conference call duration for all participants in seconds',
        examples: [100],
      }),
    ),
    participant_count: Type.Optional(
      Type.Integer({
        description: 'Number of participants that joined the conference call',
        examples: [5],
      }),
    ),
    record_type: Type.Optional(
      Type.String({ examples: ['conference_detail_record'], default: 'conference_detail_record' }),
    ),
    region: Type.Optional(
      Type.String({ description: 'Region where the conference is hosted', examples: ['ch1'] }),
    ),
    started_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Conference start time',
        examples: ['2020-07-01T00:00:00-06:00'],
      }),
    ),
    user_id: Type.Optional(
      Type.String({ description: 'User id', examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] }),
    ),
  },
  { ref: 'ConferenceDetailRecord' },
)

export type ConferenceDetailRecord = Static<typeof ConferenceDetailRecordSchema>

export const ConferenceEndedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('conference.ended', {
        description: 'The type of event being delivered.',
        examples: ['conference.ended'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        conference_id: Type.Optional(
          Type.String({
            description: 'Conference ID that the participant joined.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        occurred_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          }),
        ),
        reason: Type.Optional(
          Type.Union(
            [Type.Literal('all_left'), Type.Literal('host_left'), Type.Literal('time_exceeded')],
            { description: 'Reason the conference ended.' },
          ),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'ConferenceEnded',
    examples: [
      {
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
    ],
  },
)

export type ConferenceEnded = Static<typeof ConferenceEndedSchema>

export const ConferenceEndedEventSchema = Type.Object(
  { data: Type.Optional(ConferenceEndedSchema) },
  { ref: 'ConferenceEndedEvent' },
)

export type ConferenceEndedEvent = Static<typeof ConferenceEndedEventSchema>

export const ConferenceFloorChangedEventSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('conference.floor.changed', {
        description: 'The type of event being delivered.',
        examples: ['conference.floor.changed'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Call Control ID of the new speaker.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description: 'Call Leg ID of the new speaker.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description: 'Call Session ID of the new speaker.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        conference_id: Type.Optional(
          Type.String({
            description: 'Conference ID that had a speaker change event.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Telnyx connection ID used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        occurred_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'ConferenceFloorChangedEvent',
    examples: [
      {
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
    ],
  },
)

export type ConferenceFloorChangedEvent = Static<typeof ConferenceFloorChangedEventSchema>

export const ConferenceHoldRequestSchema = Type.Object(
  {
    audio_url: Type.Optional(
      Type.String({
        description:
          'The URL of a file to be played to the participants when they are put on hold. media_name and audio_url cannot be used together in one request.',
        examples: ['http://example.com/message.wav'],
      }),
    ),
    call_control_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of unique identifiers and tokens for controlling the call. When empty all participants will be placed on hold.',
      }),
    ),
    media_name: Type.Optional(
      Type.String({
        description:
          'The media_name of a file to be played to the participants when they are put on hold. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        examples: ['my_media_uploaded_to_media_storage_api'],
      }),
    ),
  },
  {
    ref: 'ConferenceHoldRequest',
    examples: [
      {
        audio_url: 'http://example.com/message.wav',
        call_control_ids: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
      },
    ],
  },
)

export type ConferenceHoldRequest = Static<typeof ConferenceHoldRequestSchema>

export const ConferenceMuteRequestSchema = Type.Object(
  {
    call_control_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Array of unique identifiers and tokens for controlling the call. When empty all participants will be muted.',
      }),
    ),
  },
  {
    ref: 'ConferenceMuteRequest',
    examples: [{ call_control_ids: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }],
  },
)

export type ConferenceMuteRequest = Static<typeof ConferenceMuteRequestSchema>

export const ConferenceParticipantDetailRecordSchema = Type.Object(
  {
    billed_sec: Type.Optional(
      Type.Integer({
        description: 'Duration of the conference call for billing purposes',
        examples: [120],
      }),
    ),
    call_leg_id: Type.Optional(
      Type.String({
        description: 'Telnyx UUID that identifies the conference call leg',
        examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'],
      }),
    ),
    call_sec: Type.Optional(
      Type.Integer({ description: 'Duration of the conference call in seconds', examples: [100] }),
    ),
    call_session_id: Type.Optional(
      Type.String({
        description: 'Telnyx UUID that identifies with conference call session',
        examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'],
      }),
    ),
    conference_id: Type.Optional(
      Type.String({
        description: 'Conference id',
        examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'],
      }),
    ),
    cost: Type.Optional(
      Type.String({ description: 'Currency amount for Telnyx billing cost', examples: ['0.004'] }),
    ),
    currency: Type.Optional(
      Type.String({
        description:
          'Telnyx account currency used to describe monetary values, including billing cost',
        examples: ['USD'],
      }),
    ),
    destination_number: Type.Optional(
      Type.String({
        description: 'Number called by the participant to join the conference',
        examples: ['+18005550199'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Participant id',
        examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'],
      }),
    ),
    is_telnyx_billable: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether Telnyx billing charges might be applicable',
        examples: [true],
      }),
    ),
    joined_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Participant join time',
        examples: ['2020-07-01T00:00:00-06:00'],
      }),
    ),
    left_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Participant leave time',
        examples: ['2020-07-01T00:00:00-06:00'],
      }),
    ),
    originating_number: Type.Optional(
      Type.String({
        description: 'Participant origin number used in the conference call',
        examples: ['+18005550199'],
      }),
    ),
    rate: Type.Optional(
      Type.String({
        description: 'Currency amount per billing unit used to calculate the Telnyx billing cost',
        examples: ['0.002'],
      }),
    ),
    rate_measured_in: Type.Optional(
      Type.String({
        description: 'Billing unit used to calculate the Telnyx billing cost',
        examples: ['minutes'],
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        examples: ['conference_participant_detail_record'],
        default: 'conference_participant_detail_record',
      }),
    ),
    user_id: Type.Optional(
      Type.String({ description: 'User id', examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] }),
    ),
  },
  { ref: 'ConferenceParticipantDetailRecord' },
)

export type ConferenceParticipantDetailRecord = Static<
  typeof ConferenceParticipantDetailRecordSchema
>

export const ConferenceParticipantJoinedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('conference.participant.joined', {
        description: 'The type of event being delivered.',
        examples: ['conference.participant.joined'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        conference_id: Type.Optional(
          Type.String({
            description: 'Conference ID that the participant joined.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'ConferenceParticipantJoined',
    examples: [
      {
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
    ],
  },
)

export type ConferenceParticipantJoined = Static<typeof ConferenceParticipantJoinedSchema>

export const ConferenceParticipantJoinedEventSchema = Type.Object(
  { data: Type.Optional(ConferenceParticipantJoinedSchema) },
  { ref: 'ConferenceParticipantJoinedEvent' },
)

export type ConferenceParticipantJoinedEvent = Static<typeof ConferenceParticipantJoinedEventSchema>

export const ConferenceParticipantLeftSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('conference.participant.left', {
        description: 'The type of event being delivered.',
        examples: ['conference.participant.left'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        conference_id: Type.Optional(
          Type.String({
            description: 'Conference ID that the participant joined.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'ConferenceParticipantLeft',
    examples: [
      {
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
    ],
  },
)

export type ConferenceParticipantLeft = Static<typeof ConferenceParticipantLeftSchema>

export const ConferenceParticipantLeftEventSchema = Type.Object(
  { data: Type.Optional(ConferenceParticipantLeftSchema) },
  { ref: 'ConferenceParticipantLeftEvent' },
)

export type ConferenceParticipantLeftEvent = Static<typeof ConferenceParticipantLeftEventSchema>

export const ConferenceParticipantPlaybackEndedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('conference.participant.playback.ended', {
        description: 'The type of event being delivered.',
        examples: ['conference.participant.playback.ended'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: "Participant's call ID used to issue commands via Call Control API.",
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        conference_id: Type.Optional(
          Type.String({
            description: 'ID of the conference the text was spoken in.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        creator_call_session_id: Type.Optional(
          Type.String({
            description: 'ID that is unique to the call session that started the conference.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        media_name: Type.Optional(
          Type.String({
            description:
              'The name of the audio media file being played back, if media_name has been used to start.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          }),
        ),
        media_url: Type.Optional(
          Type.String({
            description: 'The audio URL being played back, if audio_url has been used to start.',
            examples: ['http://example.com/audio.wav'],
          }),
        ),
        occurred_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'ConferenceParticipantPlaybackEnded',
    examples: [
      {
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
    ],
  },
)

export type ConferenceParticipantPlaybackEnded = Static<
  typeof ConferenceParticipantPlaybackEndedSchema
>

export const ConferenceParticipantPlaybackEndedEventSchema = Type.Object(
  { data: Type.Optional(ConferenceParticipantPlaybackEndedSchema) },
  { ref: 'ConferenceParticipantPlaybackEndedEvent' },
)

export type ConferenceParticipantPlaybackEndedEvent = Static<
  typeof ConferenceParticipantPlaybackEndedEventSchema
>

export const ConferenceParticipantPlaybackStartedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('conference.participant.playback.started', {
        description: 'The type of event being delivered.',
        examples: ['conference.participant.playback.started'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: "Participant's call ID used to issue commands via Call Control API.",
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        conference_id: Type.Optional(
          Type.String({
            description: 'ID of the conference the text was spoken in.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        creator_call_session_id: Type.Optional(
          Type.String({
            description: 'ID that is unique to the call session that started the conference.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        media_name: Type.Optional(
          Type.String({
            description:
              'The name of the audio media file being played back, if media_name has been used to start.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          }),
        ),
        media_url: Type.Optional(
          Type.String({
            description: 'The audio URL being played back, if audio_url has been used to start.',
            examples: ['http://example.com/audio.wav'],
          }),
        ),
        occurred_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'ConferenceParticipantPlaybackStarted',
    examples: [
      {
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
    ],
  },
)

export type ConferenceParticipantPlaybackStarted = Static<
  typeof ConferenceParticipantPlaybackStartedSchema
>

export const ConferenceParticipantPlaybackStartedEventSchema = Type.Object(
  { data: Type.Optional(ConferenceParticipantPlaybackStartedSchema) },
  { ref: 'ConferenceParticipantPlaybackStartedEvent' },
)

export type ConferenceParticipantPlaybackStartedEvent = Static<
  typeof ConferenceParticipantPlaybackStartedEventSchema
>

export const ConferenceParticipantSpeakEndedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('conference.participant.speak.ended', {
        description: 'The type of event being delivered.',
        examples: ['conference.participant.speak.ended'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: "Participant's call ID used to issue commands via Call Control API.",
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        conference_id: Type.Optional(
          Type.String({
            description: 'ID of the conference the text was spoken in.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        creator_call_session_id: Type.Optional(
          Type.String({
            description: 'ID that is unique to the call session that started the conference.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        occurred_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'ConferenceParticipantSpeakEnded',
    examples: [
      {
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
    ],
  },
)

export type ConferenceParticipantSpeakEnded = Static<typeof ConferenceParticipantSpeakEndedSchema>

export const ConferenceParticipantSpeakEndedEventSchema = Type.Object(
  { data: Type.Optional(ConferenceParticipantSpeakEndedSchema) },
  { ref: 'ConferenceParticipantSpeakEndedEvent' },
)

export type ConferenceParticipantSpeakEndedEvent = Static<
  typeof ConferenceParticipantSpeakEndedEventSchema
>

export const ConferenceParticipantSpeakStartedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('conference.participant.speak.started', {
        description: 'The type of event being delivered.',
        examples: ['conference.participant.speak.started'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: "Participant's call ID used to issue commands via Call Control API.",
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        conference_id: Type.Optional(
          Type.String({
            description: 'ID of the conference the text was spoken in.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        creator_call_session_id: Type.Optional(
          Type.String({
            description: 'ID that is unique to the call session that started the conference.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        occurred_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'ConferenceParticipantSpeakStarted',
    examples: [
      {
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
    ],
  },
)

export type ConferenceParticipantSpeakStarted = Static<
  typeof ConferenceParticipantSpeakStartedSchema
>

export const ConferenceParticipantSpeakStartedEventSchema = Type.Object(
  { data: Type.Optional(ConferenceParticipantSpeakStartedSchema) },
  { ref: 'ConferenceParticipantSpeakStartedEvent' },
)

export type ConferenceParticipantSpeakStartedEvent = Static<
  typeof ConferenceParticipantSpeakStartedEventSchema
>

export const LoopcountSchema = Type.Union([Type.String(), Type.Integer()], { ref: 'Loopcount' })

export type Loopcount = Static<typeof LoopcountSchema>

export const ConferencePlayRequestSchema = Type.Object(
  {
    audio_url: Type.Optional(
      Type.String({
        description:
          'The URL of a file to be played back in the conference. media_name and audio_url cannot be used together in one request.',
        examples: ['http://example.com/message.wav'],
      }),
    ),
    call_control_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of call control ids identifying participants the audio file should be played to. If not given, the audio file will be played to the entire conference.',
      }),
    ),
    loop: Type.Optional(Type.Intersect([LoopcountSchema], { default: 1 })),
    media_name: Type.Optional(
      Type.String({
        description:
          'The media_name of a file to be played back in the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        examples: ['my_media_uploaded_to_media_storage_api'],
      }),
    ),
  },
  {
    ref: 'ConferencePlayRequest',
    examples: [{ audio_url: 'http://www.example.com/sounds/greeting.wav' }],
  },
)

export type ConferencePlayRequest = Static<typeof ConferencePlayRequestSchema>

export const ConferencePlaybackEndedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('conference.playback.ended', {
        description: 'The type of event being delivered.',
        examples: ['conference.playback.ended'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        conference_id: Type.Optional(
          Type.String({
            description: 'ID of the conference the text was spoken in.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        creator_call_session_id: Type.Optional(
          Type.String({
            description: 'ID that is unique to the call session that started the conference.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        media_name: Type.Optional(
          Type.String({
            description:
              'The name of the audio media file being played back, if media_name has been used to start.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          }),
        ),
        media_url: Type.Optional(
          Type.String({
            description: 'The audio URL being played back, if audio_url has been used to start.',
            examples: ['http://example.com/audio.wav'],
          }),
        ),
        occurred_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'ConferencePlaybackEnded',
    examples: [
      {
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
    ],
  },
)

export type ConferencePlaybackEnded = Static<typeof ConferencePlaybackEndedSchema>

export const ConferencePlaybackEndedEventSchema = Type.Object(
  { data: Type.Optional(ConferencePlaybackEndedSchema) },
  { ref: 'ConferencePlaybackEndedEvent' },
)

export type ConferencePlaybackEndedEvent = Static<typeof ConferencePlaybackEndedEventSchema>

export const ConferencePlaybackStartedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('conference.playback.started', {
        description: 'The type of event being delivered.',
        examples: ['conference.playback.started'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        conference_id: Type.Optional(
          Type.String({
            description: 'ID of the conference the text was spoken in.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        creator_call_session_id: Type.Optional(
          Type.String({
            description: 'ID that is unique to the call session that started the conference.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        media_name: Type.Optional(
          Type.String({
            description:
              'The name of the audio media file being played back, if media_name has been used to start.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          }),
        ),
        media_url: Type.Optional(
          Type.String({
            description: 'The audio URL being played back, if audio_url has been used to start.',
            examples: ['http://example.com/audio.wav'],
          }),
        ),
        occurred_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'ConferencePlaybackStarted',
    examples: [
      {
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
    ],
  },
)

export type ConferencePlaybackStarted = Static<typeof ConferencePlaybackStartedSchema>

export const ConferencePlaybackStartedEventSchema = Type.Object(
  { data: Type.Optional(ConferencePlaybackStartedSchema) },
  { ref: 'ConferencePlaybackStartedEvent' },
)

export type ConferencePlaybackStartedEvent = Static<typeof ConferencePlaybackStartedEventSchema>

export const ConferenceRecordingSavedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('conference.recording.saved', {
        description: 'The type of event being delivered.',
        examples: ['conference.recording.saved'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: "Participant's call ID used to issue commands via Call Control API.",
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        channels: Type.Optional(
          Type.Union([Type.Literal('single'), Type.Literal('dual')], {
            description: 'Whether recording was recorded in `single` or `dual` channel.',
            examples: ['single'],
          }),
        ),
        conference_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'ID of the conference that is being recorded.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        format: Type.Optional(
          Type.Union([Type.Literal('wav'), Type.Literal('mp3')], {
            description:
              'The audio file format used when storing the call recording. Can be either `mp3` or `wav`.',
            examples: ['mp3'],
          }),
        ),
        public_recording_urls: Type.Optional(
          Type.Object(
            {
              mp3: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Recording URL in requested `mp3` format.',
                    examples: ['http://example.com/recording.mp3'],
                  }),
                  Type.Null(),
                ]),
              ),
              wav: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Recording URL in requested `wav` format.',
                    examples: ['http://example.com/recording.wav'],
                  }),
                  Type.Null(),
                ]),
              ),
            },
            {
              description:
                'Recording URLs in requested format. The URL is valid for as long as the file exists. For security purposes, this feature is activated on a per request basis.  Please contact customer support with your Account ID to request activation.',
            },
          ),
        ),
        recording_ended_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'ISO 8601 datetime of when recording ended.',
            examples: ['2018-02-02T22:25:27.521992Z'],
          }),
        ),
        recording_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'ID of the conference recording.',
            examples: ['4577f9a2-cf0e-44f3-ac57-9f95fb03fa47'],
          }),
        ),
        recording_started_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'ISO 8601 datetime of when recording started.',
            examples: ['2018-02-02T22:20:27.521992Z'],
          }),
        ),
        recording_urls: Type.Optional(
          Type.Object(
            {
              mp3: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Recording URL in requested `mp3` format.',
                    examples: ['http://example.com/recording.mp3'],
                  }),
                  Type.Null(),
                ]),
              ),
              wav: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Recording URL in requested `wav` format.',
                    examples: ['http://example.com/recording.wav'],
                  }),
                  Type.Null(),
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
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'ConferenceRecordingSaved',
    examples: [
      {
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
    ],
  },
)

export type ConferenceRecordingSaved = Static<typeof ConferenceRecordingSavedSchema>

export const ConferenceRecordingSavedEventSchema = Type.Object(
  { data: Type.Optional(ConferenceRecordingSavedSchema) },
  { ref: 'ConferenceRecordingSavedEvent' },
)

export type ConferenceRecordingSavedEvent = Static<typeof ConferenceRecordingSavedEventSchema>

export const ConferenceSpeakEndedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('conference.speak.ended', {
        description: 'The type of event being delivered.',
        examples: ['conference.speak.ended'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        conference_id: Type.Optional(
          Type.String({
            description: 'ID of the conference the text was spoken in.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        creator_call_session_id: Type.Optional(
          Type.String({
            description: 'ID that is unique to the call session that started the conference.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        occurred_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'ConferenceSpeakEnded',
    examples: [
      {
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
    ],
  },
)

export type ConferenceSpeakEnded = Static<typeof ConferenceSpeakEndedSchema>

export const ConferenceSpeakEndedEventSchema = Type.Object(
  { data: Type.Optional(ConferenceSpeakEndedSchema) },
  { ref: 'ConferenceSpeakEndedEvent' },
)

export type ConferenceSpeakEndedEvent = Static<typeof ConferenceSpeakEndedEventSchema>

export const ConferenceSpeakRequestSchema = Type.Object(
  {
    call_control_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Call Control IDs of participants who will hear the spoken text. When empty all participants will hear the spoken text.',
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
    language: Type.Union(
      [
        Type.Literal('arb'),
        Type.Literal('cmn-CN'),
        Type.Literal('cy-GB'),
        Type.Literal('da-DK'),
        Type.Literal('de-DE'),
        Type.Literal('en-AU'),
        Type.Literal('en-GB'),
        Type.Literal('en-GB-WLS'),
        Type.Literal('en-IN'),
        Type.Literal('en-US'),
        Type.Literal('es-ES'),
        Type.Literal('es-MX'),
        Type.Literal('es-US'),
        Type.Literal('fr-CA'),
        Type.Literal('fr-FR'),
        Type.Literal('hi-IN'),
        Type.Literal('is-IS'),
        Type.Literal('it-IT'),
        Type.Literal('ja-JP'),
        Type.Literal('ko-KR'),
        Type.Literal('nb-NO'),
        Type.Literal('nl-NL'),
        Type.Literal('pl-PL'),
        Type.Literal('pt-BR'),
        Type.Literal('pt-PT'),
        Type.Literal('ro-RO'),
        Type.Literal('ru-RU'),
        Type.Literal('sv-SE'),
        Type.Literal('tr-TR'),
      ],
      { description: 'The language used to speak the text.', examples: ['en-US'] },
    ),
    payload: Type.String({
      description:
        'The text or SSML to be converted into speech. There is a 5,000 character limit.',
      examples: ['Say this to participants'],
    }),
    payload_type: Type.Optional(
      Type.Union([Type.Literal('text'), Type.Literal('ssml')], {
        description:
          'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
        examples: ['ssml'],
        default: 'text',
      }),
    ),
    voice: Type.Union([Type.Literal('male'), Type.Literal('female')], {
      description: 'The gender of the voice used to speak the text.',
      examples: ['female'],
    }),
  },
  {
    ref: 'ConferenceSpeakRequest',
    examples: [
      {
        call_control_ids: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        language: 'en-US',
        payload: 'Say this to participants',
        payload_type: 'text',
        voice: 'female',
      },
    ],
  },
)

export type ConferenceSpeakRequest = Static<typeof ConferenceSpeakRequestSchema>

export const ConferenceSpeakStartedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('conference.speak.started', {
        description: 'The type of event being delivered.',
        examples: ['conference.speak.started'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        conference_id: Type.Optional(
          Type.String({
            description: 'ID of the conference the text was spoken in.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        creator_call_session_id: Type.Optional(
          Type.String({
            description: 'ID that is unique to the call session that started the conference.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        occurred_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'ConferenceSpeakStarted',
    examples: [
      {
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
    ],
  },
)

export type ConferenceSpeakStarted = Static<typeof ConferenceSpeakStartedSchema>

export const ConferenceSpeakStartedEventSchema = Type.Object(
  { data: Type.Optional(ConferenceSpeakStartedSchema) },
  { ref: 'ConferenceSpeakStartedEvent' },
)

export type ConferenceSpeakStartedEvent = Static<typeof ConferenceSpeakStartedEventSchema>

export const ConferenceStopRequestSchema = Type.Object(
  {
    call_control_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of call control ids identifying participants the audio file should stop be played to. If not given, the audio will be stoped to the entire conference.',
      }),
    ),
  },
  { ref: 'ConferenceStopRequest' },
)

export type ConferenceStopRequest = Static<typeof ConferenceStopRequestSchema>

export const ConferenceUnholdRequestSchema = Type.Object(
  {
    call_control_ids: Type.Array(Type.String(), {
      description:
        'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unheld.',
    }),
  },
  {
    ref: 'ConferenceUnholdRequest',
    examples: [{ call_control_ids: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }],
  },
)

export type ConferenceUnholdRequest = Static<typeof ConferenceUnholdRequestSchema>

export const ConferenceUnmuteRequestSchema = Type.Object(
  {
    call_control_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unmuted. When empty all participants will be unmuted.',
      }),
    ),
  },
  {
    ref: 'ConferenceUnmuteRequest',
    examples: [{ call_control_ids: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }],
  },
)

export type ConferenceUnmuteRequest = Static<typeof ConferenceUnmuteRequestSchema>

export const OutboundVoiceProfileIdSchema = Type.String({
  ref: 'OutboundVoiceProfileId',
  description: 'Identifies the associated outbound voice profile.',
  examples: ['1293384261075731499'],
})

export type OutboundVoiceProfileId = Static<typeof OutboundVoiceProfileIdSchema>

export const ConnectionSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean({ description: 'Defaults to true', examples: [true] })),
    anchorsite_override: Type.Optional(AnchorsiteOverrideSchema),
    connection_name: Type.Optional(Type.String({ examples: ['string'] })),
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Identifies the specific resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      }),
    ),
    outbound_voice_profile_id: Type.Optional(OutboundVoiceProfileIdSchema),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['ip_connection'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    webhook_api_version: Type.Optional(
      Type.Union([Type.Literal('1'), Type.Literal('2')], {
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
        default: '1',
      }),
    ),
    webhook_event_failover_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails.',
          examples: ['https://failover.example.com'],
          default: '',
        }),
        Type.Null(),
      ]),
    ),
    webhook_event_url: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The URL where webhooks related to this connection will be sent.',
          examples: ['https://example.com'],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Connection',
    examples: [
      {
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
    ],
  },
)

export type Connection = Static<typeof ConnectionSchema>

export const ConnectionActiveSchema = Type.Optional(
  Type.Boolean({
    ref: 'ConnectionActive',
    description: 'Specifies whether the connection can be used.',
    examples: [false],
    default: true,
  }),
)

export type ConnectionActive = Static<typeof ConnectionActiveSchema>

export const ConnectionNameSchema = Type.String({
  ref: 'ConnectionName',
  description: 'A user-assigned name to help manage the connection.',
  examples: ['office-connection'],
})

export type ConnectionName = Static<typeof ConnectionNameSchema>

export const ConnectionRtcpSettingsSchema = Type.Object(
  {
    capture_enabled: Type.Optional(
      Type.Boolean({
        description:
          'BETA - Enable the capture and storage of RTCP messages to create QoS reports on the Telnyx Mission Control Portal.',
        examples: [true],
        default: false,
      }),
    ),
    port: Type.Optional(
      Type.Union([Type.Literal('rtcp-mux'), Type.Literal('rtp+1')], {
        description: 'RTCP port by default is rtp+1, it can also be set to rtcp-mux',
        default: 'rtp+1',
      }),
    ),
    report_frequency_secs: Type.Optional(
      Type.Integer({
        description:
          'RTCP reports are sent to customers based on the frequency set. Frequency is in seconds and it can be set to values from 5 to 3000 seconds.',
        examples: [10],
        default: 5,
      }),
    ),
  },
  {
    ref: 'ConnectionRtcpSettings',
    examples: [{ capture_enabled: true, port: 'rtcp-mux', report_frequency_secs: 10 }],
  },
)

export type ConnectionRtcpSettings = Static<typeof ConnectionRtcpSettingsSchema>

export const ConsumedDataSchema = Type.Object(
  {
    amount: Type.Optional(Type.Integer({ examples: [10] })),
    unit: Type.Optional(Type.String({ examples: ['B'], default: 'B' })),
  },
  { ref: 'ConsumedData', description: 'Represents the amount of data consumed.' },
)

export type ConsumedData = Static<typeof ConsumedDataSchema>

export const WhatsAppContactAddressSchema = Type.Object(
  {
    city: Type.String({ description: 'City name' }),
    country: Type.String({ description: 'Full country name' }),
    country_code: Type.String({ description: 'Two-letter country abbreviation' }),
    state: Type.String({ description: 'State abbreviation' }),
    street: Type.String({ description: 'Street number and name' }),
    type: Type.String({ description: 'Standard Values: HOME, WORK' }),
    zip: Type.String({ description: 'ZIP code' }),
  },
  {
    ref: 'WhatsAppContactAddress',
    examples: [
      {
        city: 'Menlo Park',
        country: 'United States',
        country_code: 'us',
        state: 'CA',
        street: '1 Hacker Way',
        type: 'HOME',
        zip: '94025',
      },
    ],
  },
)

export type WhatsAppContactAddress = Static<typeof WhatsAppContactAddressSchema>

export const EmailSchema = Type.Object(
  { email: Type.String(), type: Type.String() },
  { ref: 'Email', examples: [{ email: "<Contact's Email>", type: "<Contact's Email Type>" }] },
)

export type Email = Static<typeof EmailSchema>

export const NameSchema = Type.Object(
  {
    first_name: Type.Optional(Type.String({ description: 'First name' })),
    formatted_name: Type.String({ description: 'Full name as it normally appears' }),
    last_name: Type.Optional(Type.String({ description: 'Last name' })),
    prefix: Type.Optional(Type.String({ description: 'Name preffix' })),
    suffix: Type.Optional(Type.String({ description: 'Name suffix' })),
  },
  {
    ref: 'Name',
    description: 'Full contact name',
    examples: [{ first_name: 'John', formatted_name: 'John Smith', last_name: 'Smith' }],
  },
)

export type Name = Static<typeof NameSchema>

export const OrganizationSchema = Type.Object(
  {
    company: Type.String({ description: "Name of the contact's company" }),
    department: Type.Optional(Type.String({ description: "Name of the contact's department" })),
    title: Type.Optional(Type.String({ description: "Contact's business title" })),
  },
  {
    ref: 'Organization',
    description: 'Contact organization information',
    examples: [{ company: 'WhatsApp', department: 'Design', title: 'Manager' }],
  },
)

export type Organization = Static<typeof OrganizationSchema>

export const PhoneSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'WhatsApp ID' })),
    phone: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.String({ description: 'Standard Values: CELL, MAIN, IPHONE, HOME, WORK' }),
    ),
  },
  { ref: 'Phone', examples: [{ id: '16505551234', phone: '+1 (650) 555-1234', type: 'WORK' }] },
)

export type Phone = Static<typeof PhoneSchema>

export const UrlSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ description: 'Standard Values: HOME, WORK' })),
    url: Type.Optional(Type.String({ description: 'URL' })),
  },
  {
    ref: 'Url',
    description: 'Standard Values: HOME, WORK',
    examples: [{ type: 'WORK', url: 'https://www.facebook.com' }],
  },
)

export type Url = Static<typeof UrlSchema>

export const ContactSchema = Type.Object(
  {
    addresses: Type.Optional(
      Type.Array(WhatsAppContactAddressSchema, { description: 'Full contact address(es)' }),
    ),
    birthday: Type.Optional(Type.String({ description: 'YYYY-MM-DD formatted string' })),
    emails: Type.Optional(Type.Array(EmailSchema, { description: 'Contact email address(es)' })),
    ims: Type.Optional(Type.Array(Type.String(), { description: '' })),
    name: Type.Optional(NameSchema),
    org: Type.Optional(OrganizationSchema),
    phones: Type.Optional(Type.Array(PhoneSchema, { description: 'Contact phone number(s)' })),
    urls: Type.Optional(Type.Array(UrlSchema, { description: 'Contact URL(s)' })),
  },
  {
    ref: 'Contact',
    examples: [
      {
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
    ],
  },
)

export type Contact = Static<typeof ContactSchema>

export const CreateCallControlApplicationRequestSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'Specifies whether the connection can be used.', default: true }),
    ),
    anchorsite_override: Type.Optional(
      Type.Union(
        [
          Type.Literal('"Latency"'),
          Type.Literal('"Chicago, IL"'),
          Type.Literal('"Ashburn, VA"'),
          Type.Literal('"San Jose, CA"'),
        ],
        {
          description:
            "<code>Latency</code> directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
          examples: ['"Amsterdam, Netherlands"'],
          default: '"Latency"',
        },
      ),
    ),
    application_name: Type.String({
      description: 'A user-assigned name to help manage the application.',
      examples: ['call-router'],
    }),
    dtmf_type: Type.Optional(
      Type.Union([Type.Literal('RFC 2833'), Type.Literal('Inband'), Type.Literal('SIP INFO')], {
        description:
          'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
        examples: ['Inband'],
        default: 'RFC 2833',
      }),
    ),
    first_command_timeout: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
        examples: [true],
        default: false,
      }),
    ),
    first_command_timeout_secs: Type.Optional(
      Type.Integer({
        description: 'Specifies how many seconds to wait before timing out a dial command.',
        examples: [10],
        default: 30,
      }),
    ),
    inbound: Type.Optional(CallControlApplicationInboundSchema),
    outbound: Type.Optional(CallControlApplicationOutboundSchema),
    webhook_api_version: Type.Optional(
      Type.Union([Type.Literal('1'), Type.Literal('2')], {
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
        default: '1',
      }),
    ),
    webhook_event_failover_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          examples: ['https://failover.example.com'],
          default: '',
        }),
        Type.Null(),
      ]),
    ),
    webhook_event_url: Type.String({
      description:
        "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
      examples: ['https://example.com'],
    }),
    webhook_timeout_secs: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 30,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          examples: [25],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CreateCallControlApplicationRequest',
    examples: [
      {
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
    ],
  },
)

export type CreateCallControlApplicationRequest = Static<
  typeof CreateCallControlApplicationRequestSchema
>

export const CreateConferenceRequestSchema = Type.Object(
  {
    beep_enabled: Type.Optional(
      Type.Union(
        [
          Type.Literal('always'),
          Type.Literal('never'),
          Type.Literal('on_enter'),
          Type.Literal('on_exit'),
        ],
        {
          description:
            'Whether a beep sound should be played when participants join and/or leave the conference.',
          examples: ['on_exit'],
          default: 'never',
        },
      ),
    ),
    call_control_id: Type.String({
      description: 'Unique identifier and token for controlling the call',
      examples: [
        'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
      ],
    }),
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    comfort_noise: Type.Optional(
      Type.Boolean({
        description: 'Toggle background comfort noise.',
        examples: [false],
        default: true,
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
    duration_minutes: Type.Optional(
      Type.Integer({
        description: 'Time length (minutes) after which the conference will end.',
        examples: [5],
      }),
    ),
    hold_audio_url: Type.Optional(
      Type.String({
        description:
          'The URL of a file to be played to participants joining the conference. The URL can point to either a WAV or MP3 file. hold_media_name and hold_audio_url cannot be used together in one request. Takes effect only when "start_conference_on_create" is set to "false".',
        examples: ['http://example.com/message.wav'],
      }),
    ),
    hold_media_name: Type.Optional(
      Type.String({
        description:
          'The media_name of a file to be played to participants joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false".',
        examples: ['my_media_uploaded_to_media_storage_api'],
      }),
    ),
    name: Type.String({ description: 'Name of the conference', examples: ['Business'] }),
    start_conference_on_create: Type.Optional(
      Type.Boolean({
        description:
          'Whether the conference should be started on creation. If the conference isn\'t started all participants that join are automatically put on hold. Defaults to "true".',
        examples: [false],
      }),
    ),
  },
  {
    ref: 'CreateConferenceRequest',
    examples: [
      {
        beep_enabled: 'always',
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        duration_minutes: 5,
        hold_audio_url: 'http://www.example.com/audio.wav',
        name: 'Business',
        start_conference_on_create: false,
      },
    ],
  },
)

export type CreateConferenceRequest = Static<typeof CreateConferenceRequestSchema>

export const DtmfTypeSchema = Type.Optional(
  Type.Union([Type.Literal('RFC 2833'), Type.Literal('Inband'), Type.Literal('SIP INFO')], {
    ref: 'DtmfType',
    description:
      'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
    examples: ['Inband'],
    default: 'RFC 2833',
  }),
)

export type DtmfType = Static<typeof DtmfTypeSchema>

export const EncryptedMediaSchema = Type.Union([
  Type.Union([Type.Literal('SRTP'), Type.Literal('ZRTP')], {
    ref: 'EncryptedMedia',
    description:
      'Enable use of SRTP or ZRTP for encryption. Valid values are those listed or null. Cannot be set to non-null if the transport_portocol is TLS.',
    examples: ['SRTP'],
  }),
  Type.Null(),
])

export type EncryptedMedia = Static<typeof EncryptedMediaSchema>

export const CredentialInboundSchema = Type.Object(
  {
    ani_number_format: Type.Optional(
      Type.Union(
        [
          Type.Literal('+E.164'),
          Type.Literal('E.164'),
          Type.Literal('+E.164-national'),
          Type.Literal('E.164-national'),
        ],
        {
          description:
            "This setting allows you to set the format with which the caller's number (ANI) is sent for inbound phone calls.",
          default: 'E.164-national',
        },
      ),
    ),
    channel_limit: Type.Optional(
      Type.Integer({
        description:
          'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
      }),
    ),
    codecs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Defines the list of codecs that Telnyx will send for inbound calls to a specific number on your portal account, in priority order. This only works when the Connection the number is assigned to uses Media Handling mode: default. OPUS and H.264 codecs are available only when using TCP or TLS transport for SIP.',
        default: ['G722', 'G711U', 'G711A', 'G729', 'OPUS', 'H.264'],
      }),
    ),
    dnis_number_format: Type.Optional(
      Type.Union(
        [
          Type.Literal('+e164'),
          Type.Literal('e164'),
          Type.Literal('national'),
          Type.Literal('sip_username'),
        ],
        { default: 'e164' },
      ),
    ),
    generate_ringback_tone: Type.Optional(
      Type.Boolean({
        description:
          'Generate ringback tone through 183 session progress message with early media.',
        default: false,
      }),
    ),
    isup_headers_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When set, inbound phone calls will receive ISUP parameters via SIP headers. (Only when available and only when using TCP or TLS transport.)',
        default: false,
      }),
    ),
    prack_enabled: Type.Optional(
      Type.Boolean({ description: 'Enable PRACK messages as defined in RFC3262.', default: false }),
    ),
    privacy_zone_enabled: Type.Optional(
      Type.Boolean({
        description:
          'By default, Telnyx does not send caller-id information when the caller has chosen to hide this information. When this option is enabled, Telnyx will send the SIP header Privacy:id plus the caller-id information so that the receiver side can choose when to hide it.',
        default: false,
      }),
    ),
    sip_compact_headers_enabled: Type.Optional(
      Type.Boolean({ description: 'Defaults to true.', default: true }),
    ),
    timeout_1xx_secs: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 120,
        description: 'Time(sec) before aborting if connection is not made.',
        default: 3,
      }),
    ),
    timeout_2xx_secs: Type.Optional(
      Type.String({
        description: 'Time(sec) before aborting if call is unanswered (min: 1, max: 600).',
        default: '90',
      }),
    ),
  },
  {
    ref: 'CredentialInbound',
    examples: [
      {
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
    ],
  },
)

export type CredentialInbound = Static<typeof CredentialInboundSchema>

export const CredentialOutboundSchema = Type.Object(
  {
    ani_override: Type.Optional(
      Type.String({
        description:
          'Set a phone number as the ani_override value to override caller id number on outbound calls.',
        default: '',
      }),
    ),
    ani_override_type: Type.Optional(
      Type.Union([Type.Literal('always'), Type.Literal('normal'), Type.Literal('emergency')], {
        description:
          'Specifies when we apply your ani_override setting. Only applies when ani_override is not blank.',
        default: 'always',
      }),
    ),
    call_parking_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Forces all SIP calls originated on this connection to be "parked" instead of "bridged" to the destination specified on the URI. Parked calls will return ringback to the caller and will await for a Call Control command to define which action will be taken next.',
        default: false,
      }),
    ),
    channel_limit: Type.Optional(
      Type.Integer({
        description:
          'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
      }),
    ),
    generate_ringback_tone: Type.Optional(
      Type.Boolean({
        description:
          'Generate ringback tone through 183 session progress message with early media.',
        default: false,
      }),
    ),
    instant_ringback_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When set, ringback will not wait for indication before sending ringback tone to calling party.',
        default: true,
      }),
    ),
    localization: Type.Optional(
      Type.String({
        description:
          'A 2-character country code specifying the country whose national dialing rules should be used. For example, if set to `US` then any US number can be dialed without preprending +1 to the number. When left blank, Telnyx will try US and GB dialing rules, in that order, by default.',
        examples: ['US'],
        default: 'US',
      }),
    ),
    outbound_voice_profile_id: Type.Optional(OutboundVoiceProfileIdSchema),
    t38_reinvite_source: Type.Optional(
      Type.Union(
        [
          Type.Literal('telnyx'),
          Type.Literal('customer'),
          Type.Literal('disabled'),
          Type.Literal('passthru'),
          Type.Literal('caller-passthru'),
          Type.Literal('callee-passthru'),
        ],
        {
          description:
            'This setting only affects connections with Fax-type Outbound Voice Profiles. The setting dictates whether or not Telnyx sends a t.38 reinvite.<br/><br/> By default, Telnyx will send the re-invite. If set to `customer`, the caller is expected to send the t.38 reinvite.',
          default: 'telnyx',
        },
      ),
    ),
  },
  {
    ref: 'CredentialOutbound',
    examples: [
      {
        ani_override: 'always',
        call_parking_enabled: true,
        channel_limit: 10,
        generate_ringback_tone: true,
        instant_ringback_enabled: true,
        localization: 'US',
        outbound_voice_profile_id: '1293384261075731499',
        t38_reinvite_source: 'telnyx',
      },
    ],
  },
)

export type CredentialOutbound = Static<typeof CredentialOutboundSchema>

export const CreateCredentialConnectionRequestSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean({ description: 'Defaults to true' })),
    anchorsite_override: Type.Optional(AnchorsiteOverrideSchema),
    connection_name: Type.String(),
    default_on_hold_comfort_noise_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        default: false,
      }),
    ),
    dtmf_type: Type.Optional(DtmfTypeSchema),
    encode_contact_header_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        default: false,
      }),
    ),
    encrypted_media: Type.Optional(EncryptedMediaSchema),
    inbound: Type.Optional(CredentialInboundSchema),
    onnet_t38_passthrough_enabled: Type.Optional(
      Type.Boolean({
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        default: false,
      }),
    ),
    outbound: Type.Optional(CredentialOutboundSchema),
    password: Type.String({
      description:
        'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
      examples: ['my123secure456password789'],
    }),
    rtcp_settings: Type.Optional(ConnectionRtcpSettingsSchema),
    sip_uri_calling_preference: Type.Optional(
      Type.Union(
        [Type.Literal('disabled'), Type.Literal('unrestricted'), Type.Literal('internal')],
        {
          description:
            'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
          default: 'disabled',
        },
      ),
    ),
    user_name: Type.String({
      description:
        'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
      examples: ['myusername123'],
    }),
    webhook_api_version: Type.Optional(
      Type.Union([Type.Literal('1'), Type.Literal('2')], {
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
        default: '1',
      }),
    ),
    webhook_event_failover_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          examples: ['https://failover.example.com'],
          default: '',
        }),
        Type.Null(),
      ]),
    ),
    webhook_event_url: Type.Optional(
      Type.String({
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        examples: ['https://example.com'],
      }),
    ),
    webhook_timeout_secs: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 30,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          examples: [25],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CreateCredentialConnectionRequest',
    examples: [
      {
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
    ],
  },
)

export type CreateCredentialConnectionRequest = Static<
  typeof CreateCredentialConnectionRequestSchema
>

export const DocServiceDocumentUploadURLSchema = Type.Object(
  {
    url: Type.String({
      description:
        'If the file is already hosted publicly, you can provide a URL and have the documents service fetch it for you.',
      examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
    }),
  },
  { ref: 'DocServiceDocumentUploadURL' },
)

export type DocServiceDocumentUploadURL = Static<typeof DocServiceDocumentUploadURLSchema>

export const DocServiceDocumentUploadInlineSchema = Type.Object(
  {
    file: Type.String({
      description: 'The Base64 encoded contents of the file you are uploading.',
      examples: ['[Base64 encoded content]'],
    }),
  },
  { ref: 'DocServiceDocumentUploadInline' },
)

export type DocServiceDocumentUploadInline = Static<typeof DocServiceDocumentUploadInlineSchema>

export const CreateDocServiceDocumentRequestSchema = Type.Union(
  [DocServiceDocumentUploadURLSchema, DocServiceDocumentUploadInlineSchema],
  { ref: 'CreateDocServiceDocumentRequest' },
)

export type CreateDocServiceDocumentRequest = Static<typeof CreateDocServiceDocumentRequestSchema>

export const WebhookEventFailoverUrlSchema = Type.Optional(
  Type.Union([
    Type.String({
      ref: 'WebhookEventFailoverUrl',
      description:
        "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
      examples: ['https://failover.example.com'],
      default: '',
    }),
    Type.Null(),
  ]),
)

export type WebhookEventFailoverUrl = Static<typeof WebhookEventFailoverUrlSchema>

export const WebhookEventUrlSchema = Type.String({
  ref: 'WebhookEventUrl',
  description:
    "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
  examples: ['https://example.com'],
})

export type WebhookEventUrl = Static<typeof WebhookEventUrlSchema>

export const WebhookTimeoutSecsSchema = Type.Optional(
  Type.Union([
    Type.Integer({
      ref: 'WebhookTimeoutSecs',
      minimum: 0,
      maximum: 30,
      description: 'Specifies how many seconds to wait before timing out a webhook.',
      examples: [25],
      default: null,
    }),
    Type.Null(),
  ]),
)

export type WebhookTimeoutSecs = Static<typeof WebhookTimeoutSecsSchema>

export const CreateFaxApplicationRequestSchema = Type.Object(
  {
    active: Type.Optional(ConnectionActiveSchema),
    anchorsite_override: Type.Optional(AnchorsiteOverrideSchema),
    application_name: ApplicationNameSchema,
    inbound: Type.Optional(
      Type.Object({
        channel_limit: Type.Optional(
          Type.Integer({
            description:
              'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
            examples: [10],
          }),
        ),
        sip_subdomain: Type.Optional(
          Type.String({
            description:
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            examples: ['example'],
          }),
        ),
        sip_subdomain_receive_settings: Type.Optional(
          Type.Union([Type.Literal('only_my_connections'), Type.Literal('from_anyone')], {
            description:
              'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
            examples: ['only_my_connections'],
            default: 'from_anyone',
          }),
        ),
      }),
    ),
    outbound: Type.Optional(
      Type.Object({
        channel_limit: Type.Optional(
          Type.Integer({
            description:
              'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
            examples: [10],
          }),
        ),
        outbound_voice_profile_id: Type.Optional(OutboundVoiceProfileIdSchema),
      }),
    ),
    webhook_event_failover_url: Type.Optional(WebhookEventFailoverUrlSchema),
    webhook_event_url: WebhookEventUrlSchema,
    webhook_timeout_secs: Type.Optional(WebhookTimeoutSecsSchema),
  },
  {
    ref: 'CreateFaxApplicationRequest',
    examples: [
      {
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
    ],
  },
)

export type CreateFaxApplicationRequest = Static<typeof CreateFaxApplicationRequestSchema>

export const InboundFqdnSchema = Type.Object(
  {
    ani_number_format: Type.Optional(
      Type.Union(
        [
          Type.Literal('+E.164'),
          Type.Literal('E.164'),
          Type.Literal('+E.164-national'),
          Type.Literal('E.164-national'),
        ],
        {
          description:
            "This setting allows you to set the format with which the caller's number (ANI) is sent for inbound phone calls.",
          default: 'E.164-national',
        },
      ),
    ),
    channel_limit: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    codecs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Defines the list of codecs that Telnyx will send for inbound calls to a specific number on your portal account, in priority order. This only works when the Connection the number is assigned to uses Media Handling mode: default. OPUS and H.264 codecs are available only when using TCP or TLS transport for SIP.',
        default: ['G722', 'G711U', 'G711A', 'G729', 'OPUS', 'H.264'],
      }),
    ),
    default_routing_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('sequential'), Type.Literal('round-robin')], {
          description:
            'Default routing method to be used when a number is associated with the connection. Must be one of the routing method types or null, other values are not allowed.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    dnis_number_format: Type.Optional(
      Type.Union(
        [
          Type.Literal('+e164'),
          Type.Literal('e164'),
          Type.Literal('national'),
          Type.Literal('sip_username'),
        ],
        { default: 'e164' },
      ),
    ),
    generate_ringback_tone: Type.Optional(
      Type.Boolean({
        description:
          'Generate ringback tone through 183 session progress message with early media.',
        default: false,
      }),
    ),
    isup_headers_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When set, inbound phone calls will receive ISUP parameters via SIP headers. (Only when available and only when using TCP or TLS transport.)',
        default: false,
      }),
    ),
    prack_enabled: Type.Optional(
      Type.Boolean({ description: 'Enable PRACK messages as defined in RFC3262.', default: false }),
    ),
    privacy_zone_enabled: Type.Optional(
      Type.Boolean({
        description:
          'By default, Telnyx does not send caller-id information when the caller has chosen to hide this information. When this option is enabled, Telnyx will send the SIP header Privacy:id plus the caller-id information so that the receiver side can choose when to hide it.',
        default: false,
      }),
    ),
    sip_compact_headers_enabled: Type.Optional(
      Type.Boolean({ description: 'Defaults to true.', default: true }),
    ),
    sip_region: Type.Optional(
      Type.Union([Type.Literal('US'), Type.Literal('Europe'), Type.Literal('Australia')], {
        description:
          'Selects which `sip_region` to receive inbound calls from. If null, the default region (US) will be used.',
        default: 'US',
      }),
    ),
    sip_subdomain: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    sip_subdomain_receive_settings: Type.Optional(
      Type.Union([Type.Literal('only_my_connections'), Type.Literal('from_anyone')], {
        description:
          'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
        default: 'from_anyone',
      }),
    ),
    timeout_1xx_secs: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 120,
        description: 'Time(sec) before aborting if connection is not made.',
        default: 3,
      }),
    ),
    timeout_2xx_secs: Type.Optional(
      Type.Integer({
        description: 'Time(sec) before aborting if call is unanswered (min: 1, max: 600).',
        default: 90,
      }),
    ),
  },
  {
    ref: 'InboundFqdn',
    examples: [
      {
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
    ],
  },
)

export type InboundFqdn = Static<typeof InboundFqdnSchema>

export const FqdnConnectionTransportProtocolSchema = Type.Optional(
  Type.Union([Type.Literal('UDP'), Type.Literal('TCP'), Type.Literal('TLS')], {
    ref: 'FqdnConnectionTransportProtocol',
    description:
      'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
    default: 'UDP',
  }),
)

export type FqdnConnectionTransportProtocol = Static<typeof FqdnConnectionTransportProtocolSchema>

export const CreateFqdnConnectionRequestSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean({ description: 'Defaults to true', default: true })),
    anchorsite_override: Type.Optional(AnchorsiteOverrideSchema),
    connection_name: Type.String(),
    default_on_hold_comfort_noise_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        default: true,
      }),
    ),
    dtmf_type: Type.Optional(DtmfTypeSchema),
    encode_contact_header_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        default: false,
      }),
    ),
    encrypted_media: Type.Optional(EncryptedMediaSchema),
    inbound: Type.Optional(InboundFqdnSchema),
    onnet_t38_passthrough_enabled: Type.Optional(
      Type.Boolean({
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        default: false,
      }),
    ),
    rtcp_settings: Type.Optional(ConnectionRtcpSettingsSchema),
    transport_protocol: Type.Optional(FqdnConnectionTransportProtocolSchema),
    webhook_api_version: Type.Optional(
      Type.Union([Type.Literal('1'), Type.Literal('2')], {
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
        default: '1',
      }),
    ),
    webhook_event_failover_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          examples: ['https://failover.example.com'],
          default: '',
        }),
        Type.Null(),
      ]),
    ),
    webhook_event_url: Type.Optional(
      Type.String({
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        examples: ['https://example.com'],
      }),
    ),
    webhook_timeout_secs: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 30,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          examples: [25],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CreateFqdnConnectionRequest',
    examples: [
      {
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
    ],
  },
)

export type CreateFqdnConnectionRequest = Static<typeof CreateFqdnConnectionRequestSchema>

export const CreateFqdnRequestSchema = Type.Object(
  {
    connection_id: Type.String({
      description: 'ID of the FQDN connection to which this IP should be attached.',
    }),
    dns_record_type: Type.String({
      description:
        "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
      examples: ['a'],
    }),
    fqdn: Type.String({
      description: 'FQDN represented by this resource.',
      examples: ['example.com'],
    }),
    port: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Port to use when connecting to this FQDN.',
          examples: [5060],
          default: 5060,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CreateFqdnRequest',
    examples: [
      {
        connection_id: '1516447646313612565',
        dns_record_type: 'a',
        fqdn: 'example.com',
        port: 8080,
      },
    ],
  },
)

export type CreateFqdnRequest = Static<typeof CreateFqdnRequestSchema>

export const CreateInboundIpRequestSchema = Type.Object(
  {
    ani_number_format: Type.Optional(
      Type.Union(
        [
          Type.Literal('+E.164'),
          Type.Literal('E.164'),
          Type.Literal('+E.164-national'),
          Type.Literal('E.164-national'),
        ],
        {
          description:
            "This setting allows you to set the format with which the caller's number (ANI) is sent for inbound phone calls.",
          default: 'E.164-national',
        },
      ),
    ),
    channel_limit: Type.Optional(
      Type.Integer({
        description:
          'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
      }),
    ),
    codecs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Defines the list of codecs that Telnyx will send for inbound calls to a specific number on your portal account, in priority order. This only works when the Connection the number is assigned to uses Media Handling mode: default. OPUS and H.264 codecs are available only when using TCP or TLS transport for SIP.',
        default: ['G722', 'G711U', 'G711A', 'G729', 'OPUS', 'H.264'],
      }),
    ),
    default_routing_method: Type.Optional(
      Type.Union([Type.Literal('sequential'), Type.Literal('round-robin')], {
        description:
          'Default routing method to be used when a number is associated with the connection. Must be one of the routing method types or left blank, other values are not allowed.',
      }),
    ),
    dnis_number_format: Type.Optional(
      Type.Union(
        [
          Type.Literal('+e164'),
          Type.Literal('e164'),
          Type.Literal('national'),
          Type.Literal('sip_username'),
        ],
        { default: 'e164' },
      ),
    ),
    generate_ringback_tone: Type.Optional(
      Type.Boolean({
        description:
          'Generate ringback tone through 183 session progress message with early media.',
        default: false,
      }),
    ),
    isup_headers_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When set, inbound phone calls will receive ISUP parameters via SIP headers. (Only when available and only when using TCP or TLS transport.)',
        default: false,
      }),
    ),
    prack_enabled: Type.Optional(
      Type.Boolean({ description: 'Enable PRACK messages as defined in RFC3262.', default: false }),
    ),
    privacy_zone_enabled: Type.Optional(
      Type.Boolean({
        description:
          'By default, Telnyx does not send caller-id information when the caller has chosen to hide this information. When this option is enabled, Telnyx will send the SIP header Privacy:id plus the caller-id information so that the receiver side can choose when to hide it.',
        default: false,
      }),
    ),
    sip_compact_headers_enabled: Type.Optional(
      Type.Boolean({ description: 'Defaults to true.', default: true }),
    ),
    sip_region: Type.Optional(
      Type.Union([Type.Literal('US'), Type.Literal('Europe'), Type.Literal('Australia')], {
        description:
          'Selects which `sip_region` to receive inbound calls from. If null, the default region (US) will be used.',
        default: 'US',
      }),
    ),
    sip_subdomain: Type.Optional(
      Type.String({
        description:
          'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
      }),
    ),
    sip_subdomain_receive_settings: Type.Optional(
      Type.Union([Type.Literal('only_my_connections'), Type.Literal('from_anyone')], {
        description:
          'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
      }),
    ),
    timeout_1xx_secs: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 120,
        description: 'Time(sec) before aborting if connection is not made.',
        default: 3,
      }),
    ),
    timeout_2xx_secs: Type.Optional(
      Type.Integer({
        description: 'Time(sec) before aborting if call is unanswered (min: 1, max: 600).',
        default: 90,
      }),
    ),
  },
  {
    ref: 'CreateInboundIpRequest',
    examples: [
      {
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
    ],
  },
)

export type CreateInboundIpRequest = Static<typeof CreateInboundIpRequestSchema>

export const OutboundIpSchema = Type.Object(
  {
    ani_override: Type.Optional(
      Type.String({
        description:
          'Set a phone number as the ani_override value to override caller id number on outbound calls.',
        default: '',
      }),
    ),
    ani_override_type: Type.Optional(
      Type.Union([Type.Literal('always'), Type.Literal('normal'), Type.Literal('emergency')], {
        description:
          'Specifies when we apply your ani_override setting. Only applies when ani_override is not blank.',
        default: 'always',
      }),
    ),
    call_parking_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Forces all SIP calls originated on this connection to be "parked" instead of "bridged" to the destination specified on the URI. Parked calls will return ringback to the caller and will await for a Call Control command to define which action will be taken next.',
        default: false,
      }),
    ),
    channel_limit: Type.Optional(
      Type.Integer({
        description:
          'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
      }),
    ),
    generate_ringback_tone: Type.Optional(
      Type.Boolean({
        description:
          'Generate ringback tone through 183 session progress message with early media.',
        default: false,
      }),
    ),
    instant_ringback_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When set, ringback will not wait for indication before sending ringback tone to calling party.',
        default: true,
      }),
    ),
    ip_authentication_method: Type.Optional(
      Type.Union([Type.Literal('tech-prefixp-charge-info'), Type.Literal('token')], {
        examples: ['tech-prefixp-charge-info'],
        default: 'tech-prefixp-charge-info',
      }),
    ),
    ip_authentication_token: Type.Optional(Type.String()),
    localization: Type.Optional(
      Type.String({
        description:
          'A 2-character country code specifying the country whose national dialing rules should be used. For example, if set to `US` then any US number can be dialed without preprending +1 to the number. When left blank, Telnyx will try US and GB dialing rules, in that order, by default.',
      }),
    ),
    outbound_voice_profile_id: Type.Optional(OutboundVoiceProfileIdSchema),
    t38_reinvite_source: Type.Optional(
      Type.Union(
        [
          Type.Literal('telnyx'),
          Type.Literal('customer'),
          Type.Literal('disabled'),
          Type.Literal('passthru'),
          Type.Literal('caller-passthru'),
          Type.Literal('callee-passthru'),
        ],
        {
          description:
            'This setting only affects connections with Fax-type Outbound Voice Profiles. The setting dictates whether or not Telnyx sends a t.38 reinvite.<br/><br/> By default, Telnyx will send the re-invite. If set to `customer`, the caller is expected to send the t.38 reinvite.',
          default: 'telnyx',
        },
      ),
    ),
    tech_prefix: Type.Optional(
      Type.String({ description: 'Numerical chars only, exactly 4 characters.', default: '' }),
    ),
  },
  {
    ref: 'OutboundIp',
    examples: [
      {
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
    ],
  },
)

export type OutboundIp = Static<typeof OutboundIpSchema>

export const CreateIpConnectionRequestSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean({ description: 'Defaults to true', examples: [true] })),
    anchorsite_override: Type.Optional(AnchorsiteOverrideSchema),
    connection_name: Type.Optional(Type.String({ examples: ['string'] })),
    default_on_hold_comfort_noise_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        examples: [true],
        default: true,
      }),
    ),
    dtmf_type: Type.Optional(DtmfTypeSchema),
    encode_contact_header_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        examples: [true],
        default: false,
      }),
    ),
    encrypted_media: Type.Optional(EncryptedMediaSchema),
    inbound: Type.Optional(CreateInboundIpRequestSchema),
    onnet_t38_passthrough_enabled: Type.Optional(
      Type.Boolean({
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        examples: [false],
        default: false,
      }),
    ),
    outbound: Type.Optional(OutboundIpSchema),
    rtcp_settings: Type.Optional(ConnectionRtcpSettingsSchema),
    transport_protocol: Type.Optional(
      Type.Union([Type.Literal('UDP'), Type.Literal('TCP'), Type.Literal('TLS')], {
        description:
          'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
        examples: ['UDP'],
        default: 'UDP',
      }),
    ),
    webhook_api_version: Type.Optional(
      Type.Union([Type.Literal('1'), Type.Literal('2')], {
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
        default: '1',
      }),
    ),
    webhook_event_failover_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          examples: ['https://failover.example.com'],
          default: '',
        }),
        Type.Null(),
      ]),
    ),
    webhook_event_url: Type.Optional(
      Type.String({
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        examples: ['https://example.com'],
      }),
    ),
    webhook_timeout_secs: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 30,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          examples: [25],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CreateIpConnectionRequest',
    examples: [
      {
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
    ],
  },
)

export type CreateIpConnectionRequest = Static<typeof CreateIpConnectionRequestSchema>

export const CreateIpRequestSchema = Type.Object(
  {
    connection_id: Type.Optional(
      Type.String({ description: 'ID of the IP Connection to which this IP should be attached.' }),
    ),
    ip_address: Type.String({
      description: 'IP adddress represented by this resource.',
      examples: ['192.168.0.0'],
    }),
    port: Type.Optional(
      Type.Integer({
        description: 'Port to use when connecting to this IP.',
        examples: [5060],
        default: 5060,
      }),
    ),
  },
  {
    ref: 'CreateIpRequest',
    examples: [
      {
        connection_id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        ip_address: '192.168.0.0',
        port: 5060,
      },
    ],
  },
)

export type CreateIpRequest = Static<typeof CreateIpRequestSchema>

export const ToNumberSchema = Type.String({
  ref: 'ToNumber',
  description: 'Receiving address (+E.164 formatted phone number or short code).',
  examples: ['+E.164'],
})

export type ToNumber = Static<typeof ToNumberSchema>

export const CreateLongCodeMessageRequestSchema = Type.Object(
  {
    auto_detect: Type.Optional(
      Type.Boolean({
        description:
          'Automatically detect if an SMS message is unusually long and exceeds a recommended limit of message parts.',
        default: false,
      }),
    ),
    from: Type.String({ description: 'Phone number, in +E.164 format, used to send the message.' }),
    media_urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of media URLs. The total media size must be less than 1 MB.\n\n**Required for MMS**',
      }),
    ),
    subject: Type.Optional(Type.String({ description: 'Subject of multimedia message' })),
    text: Type.Optional(
      Type.String({
        description: 'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
      }),
    ),
    to: ToNumberSchema,
    type: Type.Optional(
      Type.Union([Type.Literal('SMS'), Type.Literal('MMS')], {
        description: 'The protocol for sending the message, either SMS or MMS.',
      }),
    ),
    use_profile_webhooks: Type.Optional(
      Type.Boolean({
        description:
          'If the profile this number is associated with has webhooks, use them for delivery notifications. If webhooks are also specified on the message itself, they will be attempted first, then those on the profile.',
        default: true,
      }),
    ),
    webhook_failover_url: Type.Optional(
      Type.String({
        description:
          'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
      }),
    ),
    webhook_url: Type.Optional(
      Type.String({ description: 'The URL where webhooks related to this message will be sent.' }),
    ),
  },
  {
    ref: 'CreateLongCodeMessageRequest',
    examples: [
      {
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
    ],
  },
)

export type CreateLongCodeMessageRequest = Static<typeof CreateLongCodeMessageRequestSchema>

export const CreateManagedAccountRequestSchema = Type.Object(
  {
    business_name: Type.String({
      description:
        "The name of the business for which the new managed account is being created, that will be used as the managed accounts's organization's name.",
      examples: ["Larry's Cat Food Inc"],
    }),
    email: Type.Optional(
      Type.String({
        description:
          'The email address for the managed account. If not provided, the email address will be generated based on the email address of the manager account.',
        examples: ['new_managed_account@customer.org'],
      }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'Password for the managed account. If a password is not supplied, the account will not be able to be signed into directly. (A password reset may still be performed later to enable sign-in via password.)',
        examples: ['3jVjLq!tMuWKyWx4NN*CvhnB'],
      }),
    ),
  },
  {
    ref: 'CreateManagedAccountRequest',
    examples: [
      {
        business_name: "Larry's Cat Food Inc",
        email: 'larry_cat_food@customer.org',
        password: '3jVjLq!tMuWKyWx4NN*CvhnB',
      },
    ],
  },
)

export type CreateManagedAccountRequest = Static<typeof CreateManagedAccountRequestSchema>

export const CreateMessageRequestSchema = Type.Object(
  {
    auto_detect: Type.Optional(
      Type.Boolean({
        description:
          'Automatically detect if an SMS message is unusually long and exceeds a recommended limit of message parts.',
        default: false,
      }),
    ),
    from: Type.Optional(
      Type.String({
        description:
          'Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short code).\n\n**Required if sending with a phone number, short code, or alphanumeric sender ID.**\n',
      }),
    ),
    media_urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of media URLs. The total media size must be less than 1 MB.\n\n**Required for MMS**',
      }),
    ),
    messaging_profile_id: Type.Optional(
      Type.String({
        description:
          'Unique identifier for a messaging profile.\n\n**Required if sending via number pool or with an alphanumeric sender ID.**\n',
      }),
    ),
    subject: Type.Optional(Type.String({ description: 'Subject of multimedia message' })),
    text: Type.Optional(
      Type.String({
        description: 'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
      }),
    ),
    to: ToNumberSchema,
    type: Type.Optional(
      Type.Union([Type.Literal('SMS'), Type.Literal('MMS')], {
        description: 'The protocol for sending the message, either SMS or MMS.',
      }),
    ),
    use_profile_webhooks: Type.Optional(
      Type.Boolean({
        description:
          'If the profile this number is associated with has webhooks, use them for delivery notifications. If webhooks are also specified on the message itself, they will be attempted first, then those on the profile.',
        default: true,
      }),
    ),
    webhook_failover_url: Type.Optional(
      Type.String({
        description:
          'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
      }),
    ),
    webhook_url: Type.Optional(
      Type.String({ description: 'The URL where webhooks related to this message will be sent.' }),
    ),
  },
  {
    ref: 'CreateMessageRequest',
    examples: [
      {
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
    ],
  },
)

export type CreateMessageRequest = Static<typeof CreateMessageRequestSchema>

export const CreateMessagingHostedNumberOrderRequestSchema = Type.Object(
  {
    messaging_profile_id: Type.Optional(
      Type.String({
        description:
          'Automatically associate the number with this messaging profile ID when the order is complete.',
      }),
    ),
    phone_numbers: Type.Optional(
      Type.Array(Type.String(), { description: 'Phone numbers to be used for hosted messaging.' }),
    ),
  },
  {
    ref: 'CreateMessagingHostedNumberOrderRequest',
    examples: [
      {
        messaging_profile_id: 'dc8f39ac-953d-4520-b93b-786ae87db0da',
        phone_numbers: ['+18665550001', '+18665550002'],
      },
    ],
  },
)

export type CreateMessagingHostedNumberOrderRequest = Static<
  typeof CreateMessagingHostedNumberOrderRequestSchema
>

export const NumberPoolSettingsSchema = Type.Union([
  Type.Object(
    {
      geomatch: Type.Optional(
        Type.Boolean({
          description:
            'If set to true, Number Pool will try to choose a sending number with the same area code as the destination\nnumber. If there are no such numbers available, a nunber with a different area code will be chosen. Currently\nonly NANP numbers are supported.\n',
          default: false,
        }),
      ),
      long_code_weight: Type.Number({
        description:
          'Defines the probability weight for a Long Code number to be selected when sending a message.\nThe higher the weight the higher the probability. The sum of the weights for all number types\ndoes not necessarily need to add to 100.  Weight must be a non-negative number, and when equal\nto zero it will remove the number type from the pool.\n',
        examples: [1],
      }),
      skip_unhealthy: Type.Boolean({
        description:
          'If set to true all unhealthy numbers will be automatically excluded from the pool.\nHealth metrics per number are calculated on a regular basis, taking into account the deliverability\nrate and the amount of messages marked as spam by upstream carriers.\nNumbers with a deliverability rate below 25% or spam ratio over 75% will be considered unhealthy.\n',
        examples: [true],
      }),
      sticky_sender: Type.Optional(
        Type.Boolean({
          description:
            'If set to true, Number Pool will try to choose the same sending number for all messages to a particular\nrecipient. If the sending number becomes unhealthy and `skip_unhealthy` is set to true, a new\nnumber will be chosen.\n',
          default: false,
        }),
      ),
      toll_free_weight: Type.Number({
        description:
          'Defines the probability weight for a Toll Free number to be selected when sending a message.\nThe higher the weight the higher the probability. The sum of the weights for all number types\ndoes not necessarily need to add to 100. Weight must be a non-negative number, and when equal\nto zero it will remove the number type from the pool.\n',
        examples: [10],
      }),
    },
    {
      ref: 'NumberPoolSettings',
      description:
        'Number Pool allows you to send messages from a pool of numbers of different types, assigning\nweights to each type. The pool consists of all the long code and toll free numbers\nassigned to the messaging profile.\n\nTo disable this feature, set the object field to `null`.\n',
      examples: [
        {
          geomatch: false,
          long_code_weight: 1,
          skip_unhealthy: true,
          sticky_sender: false,
          toll_free_weight: 10,
        },
      ],
    },
  ),
  Type.Null(),
])

export type NumberPoolSettings = Static<typeof NumberPoolSettingsSchema>

export const UrlShortenerSettingsSchema = Type.Union([
  Type.Object(
    {
      domain: Type.String({
        description: 'One of the domains provided by the Telnyx URL shortener service.\n',
        examples: ['acct.fyi'],
      }),
      prefix: Type.Optional(
        Type.String({
          description:
            'Optional prefix that can be used to identify your brand, and will appear in the Telnyx generated URLs after the domain name.\n',
          examples: [''],
        }),
      ),
      replace_blacklist_only: Type.Optional(
        Type.Boolean({
          description:
            'Use the link replacement tool only for links that are specifically blacklisted by Telnyx.\n',
          examples: [true],
        }),
      ),
      send_webhooks: Type.Optional(
        Type.Boolean({
          description:
            'Receive webhooks for when your replaced links are clicked. Webhooks are sent to the webhooks on the messaging profile.\n',
          examples: [false],
        }),
      ),
    },
    {
      ref: 'UrlShortenerSettings',
      description:
        'The URL shortener feature allows automatic replacement of URLs that were generated using\na public URL shortener service. Some examples include bit.do, bit.ly, goo.gl, ht.ly,\nis.gd, ow.ly, rebrand.ly, t.co, tiny.cc, and tinyurl.com. Such URLs are replaced with\nwith links generated by Telnyx. The use of custom links can improve branding and message\ndeliverability.\n\nTo disable this feature, set the object field to `null`.\n',
      examples: [
        { domain: 'example.ex', prefix: '', replace_blacklist_only: true, send_webhooks: false },
      ],
    },
  ),
  Type.Null(),
])

export type UrlShortenerSettings = Static<typeof UrlShortenerSettingsSchema>

export const CreateMessagingProfileRequestSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Specifies whether the messaging profile is enabled or not.',
        default: true,
      }),
    ),
    name: Type.String({ description: 'A user friendly name for the messaging profile.' }),
    number_pool_settings: Type.Optional(NumberPoolSettingsSchema),
    url_shortener_settings: Type.Optional(UrlShortenerSettingsSchema),
    webhook_api_version: Type.Optional(
      Type.Union([Type.Literal('1'), Type.Literal('2'), Type.Literal('2010-04-01')], {
        description:
          'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
        default: '2',
      }),
    ),
    webhook_failover_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
          default: '',
        }),
        Type.Null(),
      ]),
    ),
    webhook_url: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The URL where webhooks related to this messaging profile will be sent.',
          default: '',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CreateMessagingProfileRequest',
    examples: [
      {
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
    ],
  },
)

export type CreateMessagingProfileRequest = Static<typeof CreateMessagingProfileRequestSchema>

export const CreateMultiPartDocServiceDocumentRequestSchema = Type.Object(
  { file: Type.Optional(Type.String({ description: 'The file you are uploading.' })) },
  { ref: 'CreateMultiPartDocServiceDocumentRequest' },
)

export type CreateMultiPartDocServiceDocumentRequest = Static<
  typeof CreateMultiPartDocServiceDocumentRequestSchema
>

export const CreateNumberBlockOrderRequestSchema = Type.Object(
  {
    connection_id: Type.Optional(
      Type.String({
        description: 'Identifies the connection associated with this phone number.',
        examples: ['346789098765567'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'An ISO 8901 datetime string denoting when the number order was created.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
    customer_reference: Type.Optional(
      Type.String({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      }),
    ),
    errors: Type.Optional(
      Type.String({
        description: 'Errors the reservation could happen upon',
        examples: ['Number is already on hold'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
        readOnly: true,
      }),
    ),
    messaging_profile_id: Type.Optional(
      Type.String({
        description: 'Identifies the messaging profile associated with the phone number.',
        examples: ['abc85f64-5717-4562-b3fc-2c9600'],
      }),
    ),
    phone_numbers_count: Type.Optional(
      Type.Integer({
        description: 'The count of phone numbers in the number order.',
        examples: [10],
        readOnly: true,
      }),
    ),
    range: Type.Integer({
      description: 'The phone number range included in the block.',
      examples: [10],
      writeOnly: true,
    }),
    record_type: Type.Optional(Type.String({ examples: ['number_block_order'], readOnly: true })),
    requirements_met: Type.Optional(
      Type.Boolean({
        description: 'True if all requirements are met for every phone number, false otherwise.',
        examples: [true],
        readOnly: true,
      }),
    ),
    starting_number: Type.String({
      description: 'Starting phone number block',
      examples: ['+19705555000'],
      writeOnly: true,
    }),
    status: Type.Optional(
      Type.Union([Type.Literal('pending'), Type.Literal('success'), Type.Literal('failure')], {
        description: 'The status of the order.',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'An ISO 8901 datetime string for when the number order was updated.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'CreateNumberBlockOrderRequest',
    examples: [{ range: 10, starting_number: '+19705555000' }],
  },
)

export type CreateNumberBlockOrderRequest = Static<typeof CreateNumberBlockOrderRequestSchema>

export const CreateNumberOrderDocumentRequestSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description:
          'An ISO 8901 datetime string denoting when the number order document was uploaded.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
    customer_reference: Type.Optional(
      Type.String({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      }),
    ),
    file_id: Type.Optional(
      Type.String({
        description: 'The id of the file to associate as a number order document.',
        examples: ['1e3c5822-0362-4702-8e46-5a129f0d3976'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['387d1e31-a218-4375-8151-103f2d5e2d2c'],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(
      Type.String({ examples: ['number_order_document'], readOnly: true }),
    ),
    requirement_type: Type.Optional(
      Type.Union(
        [Type.Literal('address_proof'), Type.Literal('identification'), Type.Literal('reg_form')],
        { readOnly: true },
      ),
    ),
    requirements_id: Type.Optional(
      Type.String({
        description: 'Unique id for a requirement.',
        examples: ['36aaf27d-986b-493c-bd1b-de16af2e4292'],
      }),
    ),
  },
  {
    ref: 'CreateNumberOrderDocumentRequest',
    examples: [
      {
        created_at: '2018-01-01T00:00:00.000000Z',
        customer_reference: 'MY REF 001',
        file_id: '1e3c5822-0362-4702-8e46-5a129f0d3976',
        id: '387d1e31-a218-4375-8151-103f2d5e2d2c',
        record_type: 'number_order_document',
        requirement_type: 'address_proof',
        requirements_id: '36aaf27d-986b-493c-bd1b-de16af2e4292',
      },
    ],
  },
)

export type CreateNumberOrderDocumentRequest = Static<typeof CreateNumberOrderDocumentRequestSchema>

export const SubNumberOrderRegulatoryRequirementSchema = Type.Object(
  {
    field_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('textual'),
          Type.Literal('datetime'),
          Type.Literal('address'),
          Type.Literal('document'),
        ],
        { examples: ['address'], readOnly: true },
      ),
    ),
    record_type: Type.Optional(
      Type.String({ examples: ['phone_number_regulatory_requirement'], readOnly: true }),
    ),
    requirement_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique id for a requirement.',
        examples: ['8ffb3622-7c6b-4ccc-b65f-7a3dc0099576'],
      }),
    ),
  },
  { ref: 'SubNumberOrderRegulatoryRequirement' },
)

export type SubNumberOrderRegulatoryRequirement = Static<
  typeof SubNumberOrderRegulatoryRequirementSchema
>

export const PhoneNumberRegulatoryRequirementSchema = Type.Intersect(
  [
    SubNumberOrderRegulatoryRequirementSchema,
    Type.Object({
      field_value: Type.Optional(
        Type.String({
          description:
            'The value of the requirement, this could be an id to a resource or a string value.',
          examples: ['45f45a04-b4be-4592-95b1-9306b9db2b21'],
        }),
      ),
    }),
  ],
  { ref: 'PhoneNumberRegulatoryRequirement' },
)

export type PhoneNumberRegulatoryRequirement = Static<typeof PhoneNumberRegulatoryRequirementSchema>

export const PhoneNumberSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['dc8e4d67-33a0-4cbb-af74-7b58f05bd494'],
        readOnly: true,
      }),
    ),
    phone_number: Type.Optional(Type.String({ examples: ['+19705555098'] })),
    record_type: Type.Optional(
      Type.String({ examples: ['number_order_phone_number'], readOnly: true }),
    ),
    regulatory_group_id: Type.Optional(
      Type.String({ examples: ['dc8e4d67-33a0-4cbb-af74-7b58f05bd494'], readOnly: true }),
    ),
    regulatory_requirements: Type.Optional(Type.Array(PhoneNumberRegulatoryRequirementSchema)),
    requirements_met: Type.Optional(
      Type.Boolean({
        description: 'True if all requirements are met for a phone number, false otherwise.',
        examples: [true],
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('pending'), Type.Literal('success'), Type.Literal('failure')], {
        description: 'The status of the phone number in the order.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PhoneNumber',
    examples: [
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
  },
)

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const CreateNumberOrderRequestSchema = Type.Object(
  {
    billing_group_id: Type.Optional(
      Type.String({
        description: 'Identifies the billing group associated with the phone number.',
        examples: ['abc85f64-5717-4562-b3fc-2c9600'],
      }),
    ),
    connection_id: Type.Optional(
      Type.String({
        description: 'Identifies the connection associated with this phone number.',
        examples: ['346789098765567'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'An ISO 8901 datetime string denoting when the number order was created.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
    customer_reference: Type.Optional(
      Type.String({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
        readOnly: true,
      }),
    ),
    messaging_profile_id: Type.Optional(
      Type.String({
        description: 'Identifies the messaging profile associated with the phone number.',
        examples: ['abc85f64-5717-4562-b3fc-2c9600'],
      }),
    ),
    phone_numbers: Type.Optional(Type.Array(PhoneNumberSchema, { writeOnly: true })),
    phone_numbers_count: Type.Optional(
      Type.Integer({
        description: 'The count of phone numbers in the number order.',
        examples: [1],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(Type.String({ examples: ['number_order'], readOnly: true })),
    requirements_met: Type.Optional(
      Type.Boolean({
        description: 'True if all requirements are met for every phone number, false otherwise.',
        examples: [true],
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('pending'), Type.Literal('success'), Type.Literal('failure')], {
        description: 'The status of the order.',
        examples: ['success'],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'An ISO 8901 datetime string for when the number order was updated.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'CreateNumberOrderRequest',
    examples: [
      {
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
    ],
  },
)

export type CreateNumberOrderRequest = Static<typeof CreateNumberOrderRequestSchema>

export const CreateNumberPoolMessageRequestSchema = Type.Object(
  {
    auto_detect: Type.Optional(
      Type.Boolean({
        description:
          'Automatically detect if an SMS message is unusually long and exceeds a recommended limit of message parts.',
        default: false,
      }),
    ),
    media_urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of media URLs. The total media size must be less than 1 MB.\n\n**Required for MMS**',
      }),
    ),
    messaging_profile_id: Type.String({
      description: 'Unique identifier for a messaging profile.',
    }),
    subject: Type.Optional(Type.String({ description: 'Subject of multimedia message' })),
    text: Type.Optional(
      Type.String({
        description: 'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
      }),
    ),
    to: ToNumberSchema,
    type: Type.Optional(
      Type.Union([Type.Literal('SMS'), Type.Literal('MMS')], {
        description: 'The protocol for sending the message, either SMS or MMS.',
      }),
    ),
    use_profile_webhooks: Type.Optional(
      Type.Boolean({
        description:
          'If the profile this number is associated with has webhooks, use them for delivery notifications. If webhooks are also specified on the message itself, they will be attempted first, then those on the profile.',
        default: true,
      }),
    ),
    webhook_failover_url: Type.Optional(
      Type.String({
        description:
          'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
      }),
    ),
    webhook_url: Type.Optional(
      Type.String({ description: 'The URL where webhooks related to this message will be sent.' }),
    ),
  },
  {
    ref: 'CreateNumberPoolMessageRequest',
    examples: [
      {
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
    ],
  },
)

export type CreateNumberPoolMessageRequest = Static<typeof CreateNumberPoolMessageRequestSchema>

export const ReservedPhoneNumberSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description:
          'An ISO 8901 datetime string denoting when the individual number reservation was created.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
    expired_at: Type.Optional(
      Type.String({
        description:
          'An ISO 8901 datetime string for when the individual number reservation is going to expire',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
        readOnly: true,
      }),
    ),
    phone_number: Type.Optional(Type.String({ examples: ['+19705555098'] })),
    record_type: Type.Optional(
      Type.String({ examples: ['reserved_phone_number'], readOnly: true }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('pending'), Type.Literal('success'), Type.Literal('failure')], {
        description: "The status of the phone number's reservation.",
        examples: ['success'],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description:
          'An ISO 8901 datetime string for when the the individual number reservation was updated.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ReservedPhoneNumber',
    examples: [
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
  },
)

export type ReservedPhoneNumber = Static<typeof ReservedPhoneNumberSchema>

export const CreateNumberReservationRequestSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description:
          'An ISO 8901 datetime string denoting when the numbers reservation was created.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
    customer_reference: Type.Optional(
      Type.String({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
        readOnly: true,
      }),
    ),
    phone_numbers: Type.Optional(Type.Array(ReservedPhoneNumberSchema)),
    record_type: Type.Optional(Type.String({ examples: ['number_reservation'], readOnly: true })),
    status: Type.Optional(
      Type.Union([Type.Literal('pending'), Type.Literal('success'), Type.Literal('failure')], {
        description: 'The status of the entire reservation.',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'An ISO 8901 datetime string for when the number reservation was updated.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'CreateNumberReservationRequest',
    examples: [
      {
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
    ],
  },
)

export type CreateNumberReservationRequest = Static<typeof CreateNumberReservationRequestSchema>

export const OutboundCallRecordingSchema = Type.Object(
  {
    call_recording_caller_phone_numbers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "When call_recording_type is 'by_caller_phone_number', only outbound calls using one of these numbers will be recorded. Numbers must be specified in E164 format.",
        examples: [['+19705555098']],
      }),
    ),
    call_recording_channels: Type.Optional(
      Type.Union([Type.Literal('single'), Type.Literal('dual')], {
        description:
          "When using 'dual' channels, the final audio file will be a stereo recording with the first leg on channel A, and the rest on channel B.",
        examples: ['dual'],
        default: 'single',
      }),
    ),
    call_recording_format: Type.Optional(
      Type.Union([Type.Literal('wav'), Type.Literal('mp3')], {
        description: 'The audio file format for calls being recorded.',
        examples: ['mp3'],
        default: 'wav',
      }),
    ),
    call_recording_type: Type.Optional(
      Type.Union(
        [Type.Literal('all'), Type.Literal('none'), Type.Literal('by_caller_phone_number')],
        { description: 'Specifies which calls are recorded.' },
      ),
    ),
  },
  {
    ref: 'OutboundCallRecording',
    examples: [
      {
        call_recording_caller_phone_numbers: ['+19705555098'],
        call_recording_channels: 'dual',
        call_recording_format: 'mp3',
        call_recording_type: 'by_caller_phone_number',
      },
    ],
  },
)

export type OutboundCallRecording = Static<typeof OutboundCallRecordingSchema>

export const ServicePlanSchema = Type.Optional(
  Type.Union([Type.Literal('us'), Type.Literal('international'), Type.Literal('global')], {
    ref: 'ServicePlan',
    description:
      'Indicates the coverage of the termination regions. International and Global are the same but International may only be used for high volume/short duration Outbound Voice Profiles.',
    examples: ['global'],
    default: 'global',
  }),
)

export type ServicePlan = Static<typeof ServicePlanSchema>

export const TrafficTypeSchema = Type.Optional(
  Type.Union([Type.Literal('conversational'), Type.Literal('short_duration')], {
    ref: 'TrafficType',
    description: 'Specifies the type of traffic allowed in this profile.',
    examples: ['conversational'],
    default: 'conversational',
  }),
)

export type TrafficType = Static<typeof TrafficTypeSchema>

export const UsagePaymentMethodSchema = Type.Optional(
  Type.Union([Type.Literal('tariff'), Type.Literal('rate-deck')], {
    ref: 'UsagePaymentMethod',
    description: 'Setting for how costs for outbound profile are calculated.',
    examples: ['tariff'],
    default: 'rate-deck',
  }),
)

export type UsagePaymentMethod = Static<typeof UsagePaymentMethodSchema>

export const CreateOutboundVoiceProfileRequestSchema = Type.Object(
  {
    billing_group_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
          examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    call_recording: Type.Optional(OutboundCallRecordingSchema),
    concurrent_call_limit: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Must be no more than your global concurrent call limit. Null means no limit.',
          examples: [10],
        }),
        Type.Null(),
      ]),
    ),
    daily_spend_limit: Type.Optional(
      Type.String({
        description:
          'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
        examples: ['100.00'],
      }),
    ),
    daily_spend_limit_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
        examples: [true],
        default: false,
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
        examples: [true],
        default: true,
      }),
    ),
    max_destination_rate: Type.Optional(
      Type.Number({
        description:
          'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
      }),
    ),
    name: Type.String({
      minLength: 3,
      description: 'A user-supplied name to help with organization.',
      examples: ['office'],
    }),
    service_plan: Type.Optional(ServicePlanSchema),
    tags: Type.Optional(Type.Array(Type.String(), { examples: [['office-profile']] })),
    traffic_type: Type.Optional(TrafficTypeSchema),
    usage_payment_method: Type.Optional(UsagePaymentMethodSchema),
    whitelisted_destinations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
        examples: [['US', 'BR', 'AU']],
        default: ['US', 'CA'],
      }),
    ),
  },
  {
    ref: 'CreateOutboundVoiceProfileRequest',
    examples: [
      {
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
    ],
  },
)

export type CreateOutboundVoiceProfileRequest = Static<
  typeof CreateOutboundVoiceProfileRequestSchema
>

export const CreatePortingOrderSchema = Type.Object(
  {
    phone_numbers: Type.Array(Type.String(), {
      description: 'The list of +E.164 formatted phone numbers',
      examples: [['+13035550000', '+13035550001', '+13035550002']],
    }),
  },
  { ref: 'CreatePortingOrder' },
)

export type CreatePortingOrder = Static<typeof CreatePortingOrderSchema>

export const CreatePortingOrderCommentSchema = Type.Object(
  {
    body: Type.Optional(Type.String({ examples: ['Please, let me know when the port completes'] })),
  },
  { ref: 'CreatePortingOrderComment' },
)

export type CreatePortingOrderComment = Static<typeof CreatePortingOrderCommentSchema>

export const CreateRoomClientTokenRequestSchema = Type.Object(
  {
    refresh_token_ttl_secs: Type.Optional(
      Type.Integer({
        minimum: 60,
        maximum: 86400,
        description:
          "The time to live in seconds of the Refresh Token, after that time the Refresh Token is invalid and can't be used to refresh Client Token.",
        examples: [3600],
        default: 3600,
      }),
    ),
    token_ttl_secs: Type.Optional(
      Type.Integer({
        minimum: 10,
        maximum: 3600,
        description:
          "The time to live in seconds of the Client Token, after that time the Client Token is invalid and can't be used to join a Room.",
        examples: [600],
        default: 600,
      }),
    ),
  },
  { ref: 'CreateRoomClientTokenRequest' },
)

export type CreateRoomClientTokenRequest = Static<typeof CreateRoomClientTokenRequestSchema>

export const CreateRoomRequestSchema = Type.Object(
  {
    max_participants: Type.Optional(
      Type.Integer({
        minimum: 2,
        maximum: 50,
        description:
          'The maximum amount of participants allowed in a room. If new participants try to join after that limit is reached, their request will be rejected.',
        examples: [10],
        default: 10,
      }),
    ),
    unique_name: Type.Optional(
      Type.String({
        description: 'The unique (within the Telnyx account scope) name of the room.',
        examples: ['My room'],
      }),
    ),
  },
  { ref: 'CreateRoomRequest' },
)

export type CreateRoomRequest = Static<typeof CreateRoomRequestSchema>

export const CreateShortCodeMessageRequestSchema = Type.Object(
  {
    auto_detect: Type.Optional(
      Type.Boolean({
        description:
          'Automatically detect if an SMS message is unusually long and exceeds a recommended limit of message parts.',
        default: false,
      }),
    ),
    from: Type.String({ description: 'Phone number, in +E.164 format, used to send the message.' }),
    media_urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of media URLs. The total media size must be less than 1 MB.\n\n**Required for MMS**',
      }),
    ),
    subject: Type.Optional(Type.String({ description: 'Subject of multimedia message' })),
    text: Type.Optional(
      Type.String({
        description: 'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
      }),
    ),
    to: ToNumberSchema,
    type: Type.Optional(
      Type.Union([Type.Literal('SMS'), Type.Literal('MMS')], {
        description: 'The protocol for sending the message, either SMS or MMS.',
      }),
    ),
    use_profile_webhooks: Type.Optional(
      Type.Boolean({
        description:
          'If the profile this number is associated with has webhooks, use them for delivery notifications. If webhooks are also specified on the message itself, they will be attempted first, then those on the profile.',
        default: true,
      }),
    ),
    webhook_failover_url: Type.Optional(
      Type.String({
        description:
          'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
      }),
    ),
    webhook_url: Type.Optional(
      Type.String({ description: 'The URL where webhooks related to this message will be sent.' }),
    ),
  },
  {
    ref: 'CreateShortCodeMessageRequest',
    examples: [
      {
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
    ],
  },
)

export type CreateShortCodeMessageRequest = Static<typeof CreateShortCodeMessageRequestSchema>

export const FirstCommandTimeoutSchema = Type.Optional(
  Type.Boolean({
    ref: 'FirstCommandTimeout',
    description:
      'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
    examples: [true],
    default: false,
  }),
)

export type FirstCommandTimeout = Static<typeof FirstCommandTimeoutSchema>

export const FirstCommandTimeoutSecsSchema = Type.Optional(
  Type.Integer({
    ref: 'FirstCommandTimeoutSecs',
    description: 'Specifies how many seconds to wait before timing out a dial command.',
    examples: [10],
    default: 30,
  }),
)

export type FirstCommandTimeoutSecs = Static<typeof FirstCommandTimeoutSecsSchema>

export const CreateTexmlApplicationRequestSchema = Type.Object(
  {
    active: Type.Optional(ConnectionActiveSchema),
    anchorsite_override: Type.Optional(AnchorsiteOverrideSchema),
    dtmf_type: Type.Optional(DtmfTypeSchema),
    first_command_timeout: Type.Optional(FirstCommandTimeoutSchema),
    first_command_timeout_secs: Type.Optional(FirstCommandTimeoutSecsSchema),
    friendly_name: ApplicationNameSchema,
    inbound: Type.Optional(
      Type.Object({
        channel_limit: Type.Optional(
          Type.Integer({
            description:
              'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
            examples: [10],
          }),
        ),
        sip_subdomain: Type.Optional(
          Type.String({
            description:
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            examples: ['example'],
          }),
        ),
        sip_subdomain_receive_settings: Type.Optional(
          Type.Union([Type.Literal('only_my_connections'), Type.Literal('from_anyone')], {
            description:
              'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
            examples: ['only_my_connections'],
            default: 'from_anyone',
          }),
        ),
      }),
    ),
    outbound: Type.Optional(
      Type.Object({
        channel_limit: Type.Optional(
          Type.Integer({
            description:
              'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
            examples: [10],
          }),
        ),
        outbound_voice_profile_id: Type.Optional(OutboundVoiceProfileIdSchema),
      }),
    ),
    status_callback: Type.Optional(
      Type.String({
        description:
          'URL for Telnyx to send requests to containing information about call progress events.',
        examples: ['https://example.com'],
      }),
    ),
    status_callback_method: Type.Optional(
      Type.Union([Type.Literal('get'), Type.Literal('post')], {
        description:
          'HTTP request method Telnyx should use when requesting the status_callback URL.',
        examples: ['get'],
        default: 'post',
      }),
    ),
    voice_fallback_url: Type.Optional(
      Type.String({
        description:
          'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
        examples: ['https://fallback.example.com'],
      }),
    ),
    voice_method: Type.Optional(
      Type.Union([Type.Literal('get'), Type.Literal('post')], {
        description:
          "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
        examples: ['get'],
        default: 'post',
      }),
    ),
    voice_url: Type.String({
      description: 'URL to which Telnyx will deliver your XML Translator webhooks.',
      examples: ['https://example.com'],
    }),
  },
  {
    ref: 'CreateTexmlApplicationRequest',
    examples: [
      {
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
    ],
  },
)

export type CreateTexmlApplicationRequest = Static<typeof CreateTexmlApplicationRequestSchema>

export const CreateVerificationRequestCallSchema = Type.Object(
  {
    call_timeout_secs: Type.Optional(
      Type.Integer({
        description:
          "Must be less than the profile's default_verification_timeout_secs or timeout_secs, whichever is lesser.",
        examples: [30],
      }),
    ),
    phone_number: Type.String({
      description: '+E164 formatted phone number.',
      examples: ['+13035551234'],
    }),
    timeout_secs: Type.Optional(
      Type.Integer({
        description: 'The number of seconds the verification code is valid for.',
        examples: [300],
      }),
    ),
    verify_profile_id: Type.String({
      format: 'uuid',
      description: 'The identifier of the associated Verify profile.',
      examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
    }),
  },
  {
    ref: 'CreateVerificationRequestCall',
    description: 'The request body when creating a verification.',
  },
)

export type CreateVerificationRequestCall = Static<typeof CreateVerificationRequestCallSchema>

export const CreateVerificationRequestFlashcallSchema = Type.Object(
  {
    phone_number: Type.String({
      description: '+E164 formatted phone number.',
      examples: ['+13035551234'],
    }),
    timeout_secs: Type.Optional(
      Type.Integer({
        description: 'The number of seconds the verification code is valid for.',
        examples: [300],
      }),
    ),
    verify_profile_id: Type.String({
      format: 'uuid',
      description: 'The identifier of the associated Verify profile.',
      examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
    }),
  },
  {
    ref: 'CreateVerificationRequestFlashcall',
    description: 'The request body when creating a verification.',
  },
)

export type CreateVerificationRequestFlashcall = Static<
  typeof CreateVerificationRequestFlashcallSchema
>

export const CurrenciesSchema = Type.Union(
  [
    Type.Literal('USD'),
    Type.Literal('EUR'),
    Type.Literal('GBP'),
    Type.Literal('AUD'),
    Type.Literal('CAD'),
  ],
  { ref: 'Currencies', description: 'The supported currencies.', examples: ['USD'] },
)

export type Currencies = Static<typeof CurrenciesSchema>

export const CreateVerificationRequestPSD2Schema = Type.Object(
  {
    amount: Type.String({ examples: ['99.99'] }),
    currency: CurrenciesSchema,
    payee: Type.String({ examples: ['Acme Corp Inc. LTD'] }),
    phone_number: Type.String({
      description: '+E164 formatted phone number.',
      examples: ['+13035551234'],
    }),
    timeout_secs: Type.Optional(
      Type.Integer({
        description: 'The number of seconds the verification code is valid for.',
        examples: [300],
      }),
    ),
    verify_profile_id: Type.String({
      format: 'uuid',
      description: 'The identifier of the associated Verify profile.',
      examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
    }),
  },
  {
    ref: 'CreateVerificationRequestPSD2',
    description: 'The request body when creating a verification.',
  },
)

export type CreateVerificationRequestPSD2 = Static<typeof CreateVerificationRequestPSD2Schema>

export const CreateVerificationRequestSMSSchema = Type.Object(
  {
    phone_number: Type.String({
      description: '+E164 formatted phone number.',
      examples: ['+13035551234'],
    }),
    timeout_secs: Type.Optional(
      Type.Integer({
        description: 'The number of seconds the verification code is valid for.',
        examples: [300],
      }),
    ),
    verify_profile_id: Type.String({
      format: 'uuid',
      description: 'The identifier of the associated Verify profile.',
      examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
    }),
  },
  {
    ref: 'CreateVerificationRequestSMS',
    description: 'The request body when creating a verification.',
  },
)

export type CreateVerificationRequestSMS = Static<typeof CreateVerificationRequestSMSSchema>

export const CreateVerificationRequestWhatsappSchema = Type.Object(
  {
    phone_number: Type.String({
      description: '+E164 formatted phone number.',
      examples: ['+13035551234'],
    }),
    timeout_secs: Type.Optional(
      Type.Integer({
        description: 'The number of seconds the verification code is valid for.',
        examples: [300],
      }),
    ),
    verify_profile_id: Type.String({
      format: 'uuid',
      description: 'The identifier of the associated Verify profile.',
      examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
    }),
  },
  {
    ref: 'CreateVerificationRequestWhatsapp',
    description: 'The request body when creating a verification.',
  },
)

export type CreateVerificationRequestWhatsapp = Static<
  typeof CreateVerificationRequestWhatsappSchema
>

export const VerificationRecordTypeSchema = Type.Literal('verification', {
  ref: 'VerificationRecordType',
  description: 'The possible verification record types.',
  examples: ['verification'],
})

export type VerificationRecordType = Static<typeof VerificationRecordTypeSchema>

export const VerificationStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('sms_delivery_failed'),
    Type.Literal('accepted'),
    Type.Literal('expired'),
    Type.Literal('not_enough_credit'),
    Type.Literal('network_error'),
    Type.Literal('number_unreachable'),
    Type.Literal('internal_error'),
    Type.Literal('invalid_destination'),
    Type.Literal('timed_out'),
  ],
  {
    ref: 'VerificationStatus',
    description: 'The possible statuses of the verification request.',
    examples: ['accepted'],
  },
)

export type VerificationStatus = Static<typeof VerificationStatusSchema>

export const VerificationTypeSchema = Type.Union(
  [
    Type.Literal('sms_verification'),
    Type.Literal('psd2_verification'),
    Type.Literal('whatsapp_verification'),
    Type.Literal('call_verification'),
    Type.Literal('flashcall_verification'),
  ],
  {
    ref: 'VerificationType',
    description: 'The possible types of verification.',
    examples: ['sms_verification'],
  },
)

export type VerificationType = Static<typeof VerificationTypeSchema>

export const VerificationSchema = Type.Object(
  {
    call_timeout_secs: Type.Optional(
      Type.Integer({
        description:
          'This is the number of seconds before the call ends, if the verification makes a call. Note: this will override the `default_call_timeout_secs` on the Verify profile.',
        examples: [299],
      }),
    ),
    created_at: Type.Optional(Type.String({ examples: ['2020-09-14T17:03:32.965812'] })),
    id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
    ),
    phone_number: Type.Optional(
      Type.String({ description: '+E164 formatted phone number.', examples: ['+13035551234'] }),
    ),
    record_type: Type.Optional(VerificationRecordTypeSchema),
    status: Type.Optional(VerificationStatusSchema),
    timeout_secs: Type.Optional(
      Type.Integer({
        description:
          'This is the number of seconds before the code of the request is expired. Once this request has expired, the code will no longer verify the user. Note: this will override the `default_verification_timeout_secs` on the Verify profile.',
        examples: [300],
      }),
    ),
    updated_at: Type.Optional(Type.String({ examples: ['2020-09-14T17:03:32.965812'] })),
    verification_type: Type.Optional(VerificationTypeSchema),
    verify_profile_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The identifier of the associated Verify profile.',
        examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
      }),
    ),
  },
  { ref: 'Verification' },
)

export type Verification = Static<typeof VerificationSchema>

export const CreateVerificationResponseSchema = Type.Object(
  { data: VerificationSchema },
  { ref: 'CreateVerificationResponse' },
)

export type CreateVerificationResponse = Static<typeof CreateVerificationResponseSchema>

export const CreateVerifyProfileCallRequestSchema = Type.Object(
  {
    default_call_timeout_secs: Type.Optional(
      Type.Integer({
        description: 'Must be less than default_verification_timeout_secs',
        examples: [30],
        default: 45,
      }),
    ),
    default_verification_timeout_secs: Type.Optional(
      Type.Integer({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      }),
    ),
    speech_template: Type.Optional(
      Type.String({
        description:
          'Optionally sets a speech text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
        examples: ['Hello, this is the Acme Inc verification code you requested: {code}.'],
      }),
    ),
    name: Type.Unknown(),
  },
  { ref: 'CreateVerifyProfileCallRequest' },
)

export type CreateVerifyProfileCallRequest = Static<typeof CreateVerifyProfileCallRequestSchema>

export const CreateVerifyProfileFlashcallRequestSchema = Type.Object(
  {
    default_verification_timeout_secs: Type.Optional(
      Type.Integer({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      }),
    ),
    name: Type.Unknown(),
  },
  { ref: 'CreateVerifyProfileFlashcallRequest' },
)

export type CreateVerifyProfileFlashcallRequest = Static<
  typeof CreateVerifyProfileFlashcallRequestSchema
>

export const CreateVerifyProfilePSD2RequestSchema = Type.Object(
  {
    default_verification_timeout_secs: Type.Optional(
      Type.Integer({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      }),
    ),
  },
  { ref: 'CreateVerifyProfilePSD2Request' },
)

export type CreateVerifyProfilePSD2Request = Static<typeof CreateVerifyProfilePSD2RequestSchema>

export const CreateVerifyProfileSMSRequestSchema = Type.Object(
  {
    default_verification_timeout_secs: Type.Optional(
      Type.Integer({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      }),
    ),
    messaging_enabled: Type.Optional(
      Type.Boolean({
        description: 'Enables SMS text messaging for the Verify profile.',
        examples: [true],
      }),
    ),
    messaging_template: Type.Optional(
      Type.String({
        description:
          'Optionally sets a messaging text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
        examples: ['Hello, this is the Acme Inc verification code you requested: {code}.'],
      }),
    ),
    rcs_enabled: Type.Optional(
      Type.Boolean({
        description: 'Enables RCS messaging for the Verify profile.',
        examples: [true],
      }),
    ),
    vsms_enabled: Type.Optional(
      Type.Boolean({ description: 'Enables VSMS for the Verify profile.', examples: [true] }),
    ),
  },
  { ref: 'CreateVerifyProfileSMSRequest' },
)

export type CreateVerifyProfileSMSRequest = Static<typeof CreateVerifyProfileSMSRequestSchema>

export const CreateVerifyProfileWhatsappRequestSchema = Type.Object(
  {
    app_name: Type.Optional(
      Type.String({
        description:
          'The name that identifies the application requesting 2fa in the verification message.',
        examples: ['Example Secure App'],
      }),
    ),
    default_verification_timeout_secs: Type.Optional(
      Type.Integer({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      }),
    ),
  },
  { ref: 'CreateVerifyProfileWhatsappRequest' },
)

export type CreateVerifyProfileWhatsappRequest = Static<
  typeof CreateVerifyProfileWhatsappRequestSchema
>

export const DocumentSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({ description: 'Describes the specified media.', examples: ['My cool media!'] }),
    ),
    filename: Type.Optional(
      Type.String({
        description: 'Describes the filename for the specific document.',
        examples: ['example.pdf'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The media object ID returned when the media is successfully uploaded to the media endpoint.',
        examples: ['f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68'],
      }),
    ),
    link: Type.Optional(
      Type.String({
        description:
          'The protocol and URL of the media to be sent. Use only with HTTP/HTTPS URLs. Either id or link must be provided, not both.',
        examples: ['http://www.example.com/file'],
      }),
    ),
  },
  {
    ref: 'Document',
    description: 'The media object containing a document reference',
    examples: [
      {
        caption: 'Very important document',
        filename: 'example.pdf',
        id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68',
      },
    ],
  },
)

export type Document = Static<typeof DocumentSchema>

export const LanguageSchema = Type.Object(
  {
    code: Type.String({
      description:
        'The code of the language or locale to use — Accepts both language and language_locale formats (e.g., en and en_US).',
    }),
    policy: Type.Union([Type.Literal('fallback'), Type.Literal('deterministic')], {
      description: 'The language policy the message should follow',
    }),
  },
  { ref: 'Language', examples: [{ code: 'en', policy: 'deterministic' }] },
)

export type Language = Static<typeof LanguageSchema>

export const CurrencySchema = Type.Object(
  {
    amount_1000: Type.Integer(),
    currency_code: Type.String(),
    fallback_value: Type.Optional(Type.String()),
  },
  { ref: 'Currency', description: '', examples: [{ amount_1000: 100990, currency_code: 'USD' }] },
)

export type Currency = Static<typeof CurrencySchema>

export const DateTimeComponentSchema = Type.Object(
  {
    day_of_month: Type.Optional(Type.Integer({ description: 'The day of month' })),
    day_of_week: Type.Optional(
      Type.Union(
        [
          Type.Literal(1),
          Type.Literal(2),
          Type.Literal(3),
          Type.Literal(4),
          Type.Literal(5),
          Type.Literal(6),
          Type.Literal(7),
        ],
        {
          description:
            'Both strings and numbers are accepted. If different from the value derived from the date (if specified), use the derived value.',
        },
      ),
    ),
    hour: Type.Optional(Type.Integer({ description: 'The hour' })),
    minute: Type.Optional(Type.Integer({ description: 'The minute' })),
    month: Type.Optional(Type.Integer({ description: 'The month' })),
    year: Type.Optional(Type.Integer({ description: 'The year' })),
  },
  {
    ref: 'DateTimeComponent',
    description: 'Date/time by component',
    examples: [{ day_of_month: 25, day_of_week: 5, hour: 15, minute: 33, month: 2, year: 1977 }],
  },
)

export type DateTimeComponent = Static<typeof DateTimeComponentSchema>

export const DateTimeUnixEpochSchema = Type.Object(
  { timestamp: Type.Optional(Type.Integer({ description: 'Epoch timestamp in seconds' })) },
  {
    ref: 'DateTimeUnixEpoch',
    description: 'Date/time by Unix epoch',
    examples: [{ timestamp: 123456789 }],
  },
)

export type DateTimeUnixEpoch = Static<typeof DateTimeUnixEpochSchema>

export const DateTimeObjectSchema = Type.Object(
  {
    component: Type.Optional(DateTimeComponentSchema),
    unix_epoch: Type.Optional(DateTimeUnixEpochSchema),
  },
  {
    ref: 'DateTimeObject',
    description:
      'The Whatsapp Business API Client will attempt to format the date/time based on a specified localization.',
    examples: [
      {
        component: { day_of_month: 25, day_of_week: 5, hour: 15, minute: 33, month: 2, year: 1977 },
      },
    ],
  },
)

export type DateTimeObject = Static<typeof DateTimeObjectSchema>

export const LocalizableParamSchema = Type.Object(
  {
    currency: Type.Optional(CurrencySchema),
    date_time: Type.Optional(DateTimeObjectSchema),
    default: Type.String({ description: 'Default text if localization fails' }),
  },
  { ref: 'LocalizableParam', examples: [{ default: '<param value>' }] },
)

export type LocalizableParam = Static<typeof LocalizableParamSchema>

export const HsmSchema = Type.Object(
  {
    element_name: Type.String({
      description: 'The element name that indicates which template to use within the namespace',
    }),
    language: LanguageSchema,
    localizable_params: Type.Array(LocalizableParamSchema, {
      description: 'This field is an array of values to apply to variables in the template',
    }),
    namespace: Type.String({ description: 'The namespace that will be used' }),
  },
  {
    ref: 'Hsm',
    description:
      'The containing element for the message content — Indicates that the message is highly structured. Parameters contained within provide the structure.',
    examples: [
      {
        element_name: 'hello_world',
        language: { code: 'en', policy: 'deterministic' },
        localizable_params: [{ default: '1234' }],
        namespace: 'business_a_namespace',
      },
    ],
  },
)

export type Hsm = Static<typeof HsmSchema>

export const ImageSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({ description: 'Describes the specified media.', examples: ['My cool media!'] }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The media object ID returned when the media is successfully uploaded to the media endpoint.',
        examples: ['f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68'],
      }),
    ),
    link: Type.Optional(
      Type.String({
        description:
          'The protocol and URL of the media to be sent. Use only with HTTP/HTTPS URLs. Either id or link must be provided, not both.',
        examples: ['http://www.example.com/file'],
      }),
    ),
  },
  {
    ref: 'Image',
    description: 'The media object containing an image',
    examples: [{ caption: 'My cool media!', id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' }],
  },
)

export type Image = Static<typeof ImageSchema>

export const LocationSchema = Type.Object(
  {
    address: Type.String({
      description: 'Address of the location. Only displayed if name is present.',
    }),
    latitude: Type.String({ description: 'Latitude of the location' }),
    longitude: Type.String({ description: 'Longitude of the location' }),
    name: Type.String({ description: 'Name of the location' }),
  },
  {
    ref: 'Location',
    examples: [
      {
        address: "<Location's Address>",
        latitude: '<Latitude>',
        longitude: '<Longitude>',
        name: '<Location Name>',
      },
    ],
  },
)

export type Location = Static<typeof LocationSchema>

export const VideoSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({ description: 'Describes the specified media.', examples: ['My cool media!'] }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The media object ID returned when the media is successfully uploaded to the media endpoint.',
        examples: ['f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68'],
      }),
    ),
    link: Type.Optional(
      Type.String({
        description:
          'The protocol and URL of the media to be sent. Use only with HTTP/HTTPS URLs. Either id or link must be provided, not both.',
        examples: ['http://www.example.com/file'],
      }),
    ),
  },
  {
    ref: 'Video',
    description: 'The media object containing a video',
    examples: [{ caption: 'My cool media!', id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' }],
  },
)

export type Video = Static<typeof VideoSchema>

export const TemplateParametersSchema = Type.Array(
  Type.Object(
    {
      currency: Type.Optional(CurrencySchema),
      date_time: Type.Optional(DateTimeObjectSchema),
      document: Type.Optional(DocumentSchema),
      image: Type.Optional(ImageSchema),
      text: Type.Optional(Type.String()),
      type: Type.Union(
        [
          Type.Literal('text'),
          Type.Literal('currency'),
          Type.Literal('date_time'),
          Type.Literal('image'),
          Type.Literal('document'),
          Type.Literal('video'),
        ],
        { description: 'Describes the parameter type.' },
      ),
      video: Type.Optional(VideoSchema),
    },
    { description: 'Array containing the content of the message.' },
  ),
  { ref: 'TemplateParameters' },
)

export type TemplateParameters = Static<typeof TemplateParametersSchema>

export const TemplateComponentsSchema = Type.Array(
  Type.Object(
    {
      parameters: Type.Optional(TemplateParametersSchema),
      type: Type.Union([Type.Literal('header'), Type.Literal('body'), Type.Literal('footer')], {
        description: 'Describes the component type.',
      }),
    },
    { description: '' },
  ),
  { ref: 'TemplateComponents' },
)

export type TemplateComponents = Static<typeof TemplateComponentsSchema>

export const TemplateSchema = Type.Object(
  {
    components: Type.Optional(TemplateComponentsSchema),
    language: LanguageSchema,
    name: Type.String({ description: 'Name of the template.' }),
    namespace: Type.String({
      description:
        'Namespace of the template. This must be the namespace associated with the WhatsApp business account that owns the phone number associated with the current WhatsApp Business API client or the message fails to send.',
    }),
  },
  { ref: 'Template' },
)

export type Template = Static<typeof TemplateSchema>

export const TextSchema = Type.Object(
  { body: Type.String() },
  { ref: 'Text', examples: [{ body: '<Message Text>' }] },
)

export type Text = Static<typeof TextSchema>

export const MessageTypeSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('audio'),
      Type.Literal('contacts'),
      Type.Literal('document'),
      Type.Literal('hsm'),
      Type.Literal('image'),
      Type.Literal('location'),
      Type.Literal('template'),
      Type.Literal('text'),
      Type.Literal('video'),
      Type.Literal('voice'),
      Type.Literal('unknown'),
    ],
    { ref: 'MessageType', description: 'type of the message', default: 'text' },
  ),
)

export type MessageType = Static<typeof MessageTypeSchema>

export const CreateWhatsAppMessageRequestSchema = Type.Object(
  {
    audio: Type.Optional(AudioSchema),
    contacts: Type.Optional(Type.Array(ContactSchema, { description: '' })),
    document: Type.Optional(DocumentSchema),
    hsm: Type.Optional(HsmSchema),
    image: Type.Optional(ImageSchema),
    location: Type.Optional(LocationSchema),
    preview_url: Type.Optional(
      Type.Boolean({
        description:
          'Specifying preview_url in the request is optional when not including a URL in your message.\nTo include a URL preview, set preview_url to true in the message body and make sure the URL begins with http:// or https://.',
      }),
    ),
    template: Type.Optional(TemplateSchema),
    text: Type.Optional(TextSchema),
    to: Type.String({
      description: 'The WhatsApp ID (phone number) returned from contacts endpoint.',
    }),
    type: Type.Optional(MessageTypeSchema),
    video: Type.Optional(VideoSchema),
    whatsapp_user_id: Type.String({ description: "The sender's WhatsApp ID." }),
  },
  {
    ref: 'CreateWhatsAppMessageRequest',
    examples: [
      {
        preview_url: true,
        text: { body: 'Check out this site: http://www.telnyx.com' },
        to: '15125557878',
        type: 'text',
      },
    ],
  },
)

export type CreateWhatsAppMessageRequest = Static<typeof CreateWhatsAppMessageRequestSchema>

export const CreatedAtSchema = Type.String({
  ref: 'CreatedAt',
  description: 'ISO 8601 formatted date indicating when the resource was created.',
  examples: ['2020-02-02T22:25:27.521Z'],
})

export type CreatedAt = Static<typeof CreatedAtSchema>

export const CredentialConnectionSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean({ description: 'Defaults to true' })),
    anchorsite_override: Type.Optional(AnchorsiteOverrideSchema),
    connection_name: Type.Optional(Type.String()),
    created_at: Type.Optional(
      Type.String({
        description: 'ISO-8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    default_on_hold_comfort_noise_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        default: true,
      }),
    ),
    dtmf_type: Type.Optional(DtmfTypeSchema),
    encode_contact_header_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        default: false,
      }),
    ),
    encrypted_media: Type.Optional(EncryptedMediaSchema),
    id: Type.Optional(
      Type.String({
        description: 'Identifies the type of resource.',
        examples: ['1293384261075731499'],
      }),
    ),
    inbound: Type.Optional(CredentialInboundSchema),
    onnet_t38_passthrough_enabled: Type.Optional(
      Type.Boolean({
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        default: false,
      }),
    ),
    outbound: Type.Optional(CredentialOutboundSchema),
    password: Type.Optional(
      Type.String({
        description:
          'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
        examples: ['my123secure456password789'],
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['credential_connection'],
      }),
    ),
    rtcp_settings: Type.Optional(ConnectionRtcpSettingsSchema),
    sip_uri_calling_preference: Type.Optional(
      Type.Union(
        [Type.Literal('disabled'), Type.Literal('unrestricted'), Type.Literal('internal')],
        {
          description:
            'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
          examples: ['disabled'],
        },
      ),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO-8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    user_name: Type.Optional(
      Type.String({
        description:
          'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
        examples: ['myusername123'],
      }),
    ),
    webhook_api_version: Type.Optional(
      Type.Union([Type.Literal('1'), Type.Literal('2')], {
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
        default: '1',
      }),
    ),
    webhook_event_failover_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          examples: ['https://failover.example.com'],
          default: '',
        }),
        Type.Null(),
      ]),
    ),
    webhook_event_url: Type.Optional(
      Type.String({
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        examples: ['https://example.com'],
      }),
    ),
    webhook_timeout_secs: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 30,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          examples: [25],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CredentialConnection',
    examples: [
      {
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
    ],
  },
)

export type CredentialConnection = Static<typeof CredentialConnectionSchema>

export const CsvDownloadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Identifies the resource.',
        examples: ['42587e44-3a3e-46de-9255-0c9a7a1d1ec7'],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['csv_download'],
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('complete'),
          Type.Literal('failed'),
          Type.Literal('expired'),
        ],
        {
          description:
            'Indicates the completion level of the CSV report. Only complete CSV download requests will be able to be retrieved.',
          examples: ['pending'],
          default: 'pending',
        },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The URL at which the CSV file can be retrieved.',
        examples: ['https://www.telnyx.com/sample/42587e44-3a3e-46de-9255-0c9a7a1d1ec7'],
      }),
    ),
  },
  {
    ref: 'CsvDownload',
    examples: [
      {
        id: '42587e44-3a3e-46de-9255-0c9a7a1d1ec7',
        record_type: 'csv_download',
        status: 'pending',
        url: 'https://www.telnyx.com/sample/42587e44-3a3e-46de-9255-0c9a7a1d1ec7',
      },
    ],
  },
)

export type CsvDownload = Static<typeof CsvDownloadSchema>

export const MessageDetailRecordSchema = Type.Object(
  {
    carrier: Type.Optional(
      Type.String({
        description: 'Country-specific carrier used to send or receive the message',
        examples: ['T-Mobile USA'],
      }),
    ),
    carrier_fee: Type.Optional(
      Type.String({
        description:
          'Fee charged by certain carriers in order to deliver certain message types. Telnyx passes this fee on to the customer according to our pricing table',
        examples: ['0.003'],
      }),
    ),
    cld: Type.Optional(
      Type.String({
        description: 'The recipient of the message (to parameter in the Messaging API)',
        examples: ['+1555123456'],
      }),
    ),
    cli: Type.Optional(
      Type.String({
        description:
          'The sender of the message (from parameter in the Messaging API). For Alphanumeric ID messages, this is the sender ID value',
        examples: ['+1555123456'],
      }),
    ),
    completed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Message completion time',
        examples: ['2020-07-01T00:00:00Z'],
      }),
    ),
    cost: Type.Optional(
      Type.String({
        description: 'Amount, in the user currency, for the Telnyx billing cost',
        examples: ['0.003'],
      }),
    ),
    country_code: Type.Optional(
      Type.String({
        description:
          'Two-letter representation of the country of the cld property using the ISO 3166-1 alpha-2 format',
        examples: ['US'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Message creation time',
        examples: ['2020-07-01T00:00:00Z'],
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description:
          'Telnyx account currency used to describe monetary values, including billing cost',
        examples: ['USD'],
      }),
    ),
    delivery_status: Type.Optional(
      Type.String({
        description: 'Final webhook delivery status',
        examples: ['success: webhook succeeded'],
      }),
    ),
    delivery_status_failover_url: Type.Optional(
      Type.String({
        description:
          'Failover customer-provided URL which Telnyx posts delivery status webhooks to',
        examples: ['https://api.example.com/sms/telnyx/inbound'],
      }),
    ),
    delivery_status_webhook_url: Type.Optional(
      Type.String({
        description: 'Primary customer-provided URL which Telnyx posts delivery status webhooks to',
        examples: ['https://api.example.com/sms/telnyx/inbound'],
      }),
    ),
    direction: Type.Optional(
      Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
        description:
          "Logical direction of the message from the Telnyx customer's perspective. It's inbound when the Telnyx customer receives the message, or outbound otherwise",
        examples: ['outbound'],
      }),
    ),
    errors: Type.Optional(
      Type.Array(Type.String({ examples: ['40001'] }), {
        description: 'Telnyx API error codes returned by the Telnyx gateway',
      }),
    ),
    fteu: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether this is a Free-To-End-User (FTEU) short code message',
        examples: [false],
      }),
    ),
    mcc: Type.Optional(
      Type.String({
        description:
          'Mobile country code. Only available for certain products, such as Global Outbound-Only from Alphanumeric Sender ID',
        examples: ['204'],
      }),
    ),
    message_type: Type.Optional(
      Type.Union([Type.Literal('SMS'), Type.Literal('MMS'), Type.Literal('RCS')], {
        description:
          'Describes the Messaging service used to send the message. Available services are: Short Message Service (SMS), Multimedia Messaging Service (MMS), and Rich Communication Services (RCS)',
        examples: ['SMS'],
      }),
    ),
    mnc: Type.Optional(
      Type.String({
        description:
          'Mobile network code. Only available for certain products, such as Global Outbound-Only from Alphanumeric Sender ID',
        examples: ['01'],
      }),
    ),
    on_net: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether both sender and recipient numbers are Telnyx-managed',
        examples: [true],
      }),
    ),
    parts: Type.Optional(
      Type.Integer({
        description:
          'Number of message parts. The message is broken down in multiple parts when its length surpasses the limit of 160 characters',
        examples: [2],
      }),
    ),
    profile_id: Type.Optional(
      Type.String({
        description:
          'Unique identifier of the Messaging Profile used to send or receive the message',
        examples: ['30ef55db-c4a2-4c4a-9804-a68077973d07'],
      }),
    ),
    profile_name: Type.Optional(
      Type.String({
        description: 'Name of the Messaging Profile used to send or receive the message',
        examples: ['My Messaging Profile'],
      }),
    ),
    rate: Type.Optional(
      Type.String({
        description: 'Currency amount per billing unit used to calculate the Telnyx billing cost',
        examples: ['0.003'],
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the record schema',
        examples: ['message_detail_record'],
        default: 'message_detail_record',
      }),
    ),
    sent_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time when the message was sent',
        examples: ['2020-07-01T00:00:00Z'],
      }),
    ),
    source_country_code: Type.Optional(
      Type.String({
        description:
          'Two-letter representation of the country of the cli property using the ISO 3166-1 alpha-2 format',
        examples: ['US'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('gw_timeout'),
          Type.Literal('delivered'),
          Type.Literal('dlr_unconfirmed'),
          Type.Literal('dlr_timeout'),
          Type.Literal('received'),
          Type.Literal('gw_reject'),
          Type.Literal('failed'),
        ],
        {
          description: 'Final status of the message after the delivery attempt',
          examples: ['delivered'],
        },
      ),
    ),
    tags: Type.Optional(
      Type.String({
        description:
          'Comma-separated tags assigned to the Telnyx number associated with the message',
        examples: ['tag1,tag2,tag3'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Message updated time',
        examples: ['2020-07-01T00:00:00Z'],
      }),
    ),
    user_id: Type.Optional(
      Type.String({
        description: 'Identifier of the Telnyx account who owns the message',
        examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'],
      }),
    ),
    uuid: Type.Optional(
      Type.String({
        description: 'Unique identifier of the message',
        examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'],
      }),
    ),
  },
  { ref: 'MessageDetailRecord' },
)

export type MessageDetailRecord = Static<typeof MessageDetailRecordSchema>

export const DetailRecordSchema = Type.Union(
  [
    Type.Intersect([
      MessageDetailRecordSchema,
      Type.Object({ record_type: Type.Literal('MessageDetailRecord') }),
    ]),
    Type.Intersect([
      ConferenceDetailRecordSchema,
      Type.Object({ record_type: Type.Literal('ConferenceDetailRecord') }),
    ]),
    Type.Intersect([
      ConferenceParticipantDetailRecordSchema,
      Type.Object({ record_type: Type.Literal('ConferenceParticipantDetailRecord') }),
    ]),
  ],
  {
    ref: 'DetailRecord',
    description:
      'An object following one of the schemas published in https://developers.telnyx.com/docs/api/v2/detail-records',
  },
)

export type DetailRecord = Static<typeof DetailRecordSchema>

export const PaginationMetaSchema = Type.Object(
  {
    page_number: Type.Optional(Type.Integer({ examples: [2] })),
    page_size: Type.Optional(Type.Integer({ examples: [25] })),
    total_pages: Type.Optional(Type.Integer({ examples: [3] })),
    total_results: Type.Optional(Type.Integer({ examples: [55] })),
  },
  { ref: 'PaginationMeta' },
)

export type PaginationMeta = Static<typeof PaginationMetaSchema>

export const DetailRecordsSearchResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(DetailRecordSchema)),
    meta: Type.Optional(PaginationMetaSchema),
  },
  { ref: 'DetailRecordsSearchResponse' },
)

export type DetailRecordsSearchResponse = Static<typeof DetailRecordsSearchResponseSchema>

export const DirectionSchema = Type.Union([Type.Literal('INBOUND'), Type.Literal('OUTBOUND')], {
  ref: 'Direction',
})

export type Direction = Static<typeof DirectionSchema>

export const DocReqsRequirementTypeSchema = Type.Object(
  {
    acceptance_criteria: Type.Optional(
      Type.Object(
        {
          locality_limit: Type.Optional(
            Type.String({
              description: 'Specifies geography-based acceptance criteria',
              examples: ['Issued by the same country that the phone number belongs to'],
              readOnly: false,
            }),
          ),
          time_limit: Type.Optional(
            Type.String({
              description: 'Specifies time-based acceptance criteria',
              examples: ['Current and not expired'],
              readOnly: false,
            }),
          ),
        },
        { description: 'Specifies objective criteria for acceptance' },
      ),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2021-04-09T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Describes the requirement type',
        examples: [
          'Proves the customer has a physical address in the same locality as the phone number',
        ],
        readOnly: false,
      }),
    ),
    example: Type.Optional(
      Type.String({
        description: 'Provides one or more examples of acceptable documents',
        examples: ['Utility bill, internet bill, phone bill, or lease'],
        readOnly: false,
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the associated document',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'A short descriptive name for this requirement_type',
        examples: ['Proof of Address'],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource',
        examples: ['requirement_type'],
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('document'), Type.Literal('address'), Type.Literal('textual')], {
        description: 'Defines the type of this requirement type',
        examples: ['document'],
        readOnly: false,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was last updated.',
        examples: ['2021-04-12T20:20:20.020Z'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'DocReqsRequirementType' },
)

export type DocReqsRequirementType = Static<typeof DocReqsRequirementTypeSchema>

export const DocReqsRequirementSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union([Type.Literal('both'), Type.Literal('ordering'), Type.Literal('porting')], {
        description: 'Indicates whether this requirement applies to ordering, porting, or both',
        examples: ['ordering'],
        readOnly: false,
      }),
    ),
    country_code: Type.Optional(
      Type.String({
        description:
          'The 2-character (ISO 3166-1 alpha-2) country code where this requirement applies',
        examples: ['FR'],
        readOnly: false,
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2021-04-09T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the associated document',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      }),
    ),
    locality: Type.Optional(
      Type.String({
        description: 'The locality where this requirement applies',
        examples: ['Nice'],
        readOnly: false,
      }),
    ),
    phone_number_type: Type.Optional(
      Type.Union([Type.Literal('local'), Type.Literal('national'), Type.Literal('toll_free')], {
        description:
          'Indicates the phone_number_type this requirement applies to. Leave blank if this requirement applies to all number_types.',
        examples: ['local'],
        readOnly: false,
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['requirement'],
        readOnly: true,
      }),
    ),
    requirements_types: Type.Optional(
      Type.Array(DocReqsRequirementTypeSchema, {
        description: 'Lists the requirement types necessary to fulfill this requirement',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was last updated.',
        examples: ['2021-04-12T20:20:20.020Z'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'DocReqsRequirement' },
)

export type DocReqsRequirement = Static<typeof DocReqsRequirementSchema>

export const DocReqsRequirementListSchema = Type.Array(DocReqsRequirementSchema, {
  ref: 'DocReqsRequirementList',
})

export type DocReqsRequirementList = Static<typeof DocReqsRequirementListSchema>

export const DocReqsRequirementTypeListSchema = Type.Array(DocReqsRequirementTypeSchema, {
  ref: 'DocReqsRequirementTypeList',
})

export type DocReqsRequirementTypeList = Static<typeof DocReqsRequirementTypeListSchema>

export const DocServiceRecordSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['sample_record_type'],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'DocServiceRecord' },
)

export type DocServiceRecord = Static<typeof DocServiceRecordSchema>

export const DocServiceDocumentSchema = Type.Intersect(
  [
    DocServiceRecordSchema,
    Type.Object({
      content_type: Type.Optional(
        Type.String({
          description: "The document's content_type.",
          examples: ['application/pdf'],
          readOnly: true,
        }),
      ),
      filename: Type.Optional(
        Type.String({
          description: 'The filename of the document.',
          examples: ['test-document.pdf'],
        }),
      ),
      record_type: Type.Optional(
        Type.String({
          description: 'Identifies the type of the resource.',
          examples: ['document'],
          readOnly: true,
        }),
      ),
      sha256: Type.Optional(
        Type.String({
          description: "The document's SHA256 hash provided for optional verification purposes.",
          examples: ['08a96c641c3a74e44eb59afb61a24f2cb9f4d7188748e76ba4bb5edfa3cb7d1c'],
          readOnly: true,
        }),
      ),
      size: Type.Optional(
        Type.Object(
          {
            amount: Type.Optional(
              Type.Integer({
                description: 'The number of bytes',
                examples: [123456],
                readOnly: true,
              }),
            ),
            unit: Type.Optional(
              Type.String({
                description: 'Identifies the unit',
                examples: ['bytes'],
                readOnly: true,
              }),
            ),
          },
          { description: "Indicates the document's filesize", readOnly: true },
        ),
      ),
      status: Type.Optional(
        Type.Union([Type.Literal('pending'), Type.Literal('verified'), Type.Literal('denied')], {
          description: 'Indicates the current document reviewing status',
          examples: ['pending'],
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'DocServiceDocument' },
)

export type DocServiceDocument = Static<typeof DocServiceDocumentSchema>

export const DocServiceDocumentLinkSchema = Type.Intersect(
  [
    DocServiceRecordSchema,
    Type.Object({
      document_id: Type.Optional(
        Type.String({
          format: 'uuid',
          description: 'Identifies the associated document.',
          examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          readOnly: true,
        }),
      ),
      linked_record_type: Type.Optional(
        Type.String({
          description: "The linked resource's record type.",
          examples: ['porting_order'],
          readOnly: true,
        }),
      ),
      linked_resource_id: Type.Optional(
        Type.String({
          description: 'Identifies the linked resource.',
          examples: ['132091b4-442b-4a2a-b87f-61e707e46d54'],
          readOnly: true,
        }),
      ),
      record_type: Type.Optional(
        Type.String({
          description: 'Identifies the type of the resource.',
          examples: ['document_link'],
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'DocServiceDocumentLink' },
)

export type DocServiceDocumentLink = Static<typeof DocServiceDocumentLinkSchema>

export const DownlinkDataSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'Downlink data', examples: [1] })),
    unit: Type.Optional(
      Type.Union([Type.Literal('B'), Type.Literal('KB'), Type.Literal('MB')], {
        description: 'Transmission unit',
        default: 'MB',
      }),
    ),
  },
  { ref: 'DownlinkData' },
)

export type DownlinkData = Static<typeof DownlinkDataSchema>

export const EmergencySettingsSchema = Type.Object(
  {
    emergency_address_id: Type.Optional(
      Type.String({ description: 'Identifies the address to be used with emergency services.' }),
    ),
    emergency_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Allows you to enable or disable emergency services on the phone number. In order to enable emergency services, you must also set an emergency_address_id.',
        default: false,
      }),
    ),
    emergency_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('disabled'),
          Type.Literal('active'),
          Type.Literal('provisioning'),
          Type.Literal('deprovisioning'),
        ],
        {
          description: 'Represents the state of the number regarding emergency activation.',
          default: 'disabled',
        },
      ),
    ),
  },
  {
    ref: 'EmergencySettings',
    description: 'The emergency services settings for a phone number.',
    examples: [{ emergency_address_id: '1315261609962112019', emergency_enabled: true }],
  },
)

export type EmergencySettings = Static<typeof EmergencySettingsSchema>

export const EnqueueRequestSchema = Type.Object(
  {
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
    max_size: Type.Optional(
      Type.Integer({
        description:
          "The maximum number of calls allowed in the queue at a given time. Can't be modified for an existing queue.",
        examples: [200],
        default: 100,
      }),
    ),
    max_wait_time_secs: Type.Optional(
      Type.Integer({
        description: 'The number of seconds after which the call will be removed from the queue.',
        examples: [600],
      }),
    ),
    queue_name: Type.Optional(
      Type.String({
        description:
          "The name of the queue the call should be put in. If a queue with a given name doesn't exist yet it will be created.",
        examples: ['tier_1_support'],
      }),
    ),
  },
  {
    ref: 'EnqueueRequest',
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        max_size: 20,
        max_wait_time_secs: 600,
        queue: 'support',
      },
    ],
  },
)

export type EnqueueRequest = Static<typeof EnqueueRequestSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.String(),
    detail: Type.Optional(Type.String()),
    meta: Type.Optional(Type.Object({})),
    source: Type.Optional(
      Type.Object({
        parameter: Type.Optional(
          Type.String({ description: 'Indicates which query parameter caused the error.' }),
        ),
        pointer: Type.Optional(
          Type.String({ description: 'JSON pointer (RFC6901) to the offending entity.' }),
        ),
      }),
    ),
    title: Type.String(),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorSourceSchema = Type.Object(
  {
    parameter: Type.Optional(
      Type.String({ description: 'Indicates which query parameter caused the error.' }),
    ),
    pointer: Type.Optional(
      Type.String({ description: 'JSON pointer (RFC6901) to the offending entity.' }),
    ),
  },
  { ref: 'ErrorSource' },
)

export type ErrorSource = Static<typeof ErrorSourceSchema>

export const ErrorsSchema = Type.Object(
  { errors: Type.Optional(Type.Array(ErrorSchema)) },
  { ref: 'Errors' },
)

export type Errors = Static<typeof ErrorsSchema>

export const MessageCostSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Number({
        description: 'Final cost. Cost is calculated as rate * parts',
        examples: [0.1],
      }),
    ),
    currency: Type.Optional(CurrencySchema),
  },
  { ref: 'MessageCost' },
)

export type MessageCost = Static<typeof MessageCostSchema>

export const PassThroughFeeSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Number({ description: 'Normalized carrier pass through fee', examples: [0.1] }),
    ),
    currency: Type.Optional(CurrencySchema),
  },
  { ref: 'PassThroughFee' },
)

export type PassThroughFee = Static<typeof PassThroughFeeSchema>

export const ProductSchema = Type.Union(
  [
    Type.Literal('LONG_CODE'),
    Type.Literal('SHORT_CODE'),
    Type.Literal('SHORT_CODE_FTEU'),
    Type.Literal('TOLL_FREE'),
    Type.Literal('ALPHANUMERIC_ID'),
    Type.Literal('RCS'),
  ],
  { ref: 'Product', description: 'Used product', examples: ['LONG_CODE'] },
)

export type Product = Static<typeof ProductSchema>

export const MessageRateSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Number({ description: 'Rate applied to the message', examples: [0.1] }),
    ),
    currency: Type.Optional(CurrencySchema),
  },
  { ref: 'MessageRate' },
)

export type MessageRate = Static<typeof MessageRateSchema>

export const MessageStatusSchema = Type.Union(
  [
    Type.Literal('GW_TIMEOUT'),
    Type.Literal('DELIVERED'),
    Type.Literal('DLR_UNCONFIRMED'),
    Type.Literal('DLR_TIMEOUT'),
    Type.Literal('RECEIVED'),
    Type.Literal('GW_REJECT'),
    Type.Literal('FAILED'),
  ],
  { ref: 'MessageStatus', description: 'Message status', examples: ['DELIVERED'] },
)

export type MessageStatus = Static<typeof MessageStatusSchema>

export const ExternalMessageDetailRecordDtoSchema = Type.Object(
  {
    cld: Type.Optional(
      Type.String({
        description: 'The destination number for a call, or the callee',
        examples: ['+1555123456'],
      }),
    ),
    cli: Type.Optional(
      Type.String({
        description: 'The number associated with the person initiating the call, or the caller',
        examples: ['+1555123456'],
      }),
    ),
    cost: Type.Optional(MessageCostSchema),
    country_iso: Type.Optional(
      Type.String({ description: 'Cld number ISO country code.', examples: ['US'] }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Message sent time',
        examples: ['2020-07-01T00:00:00-06:00'],
      }),
    ),
    direction: Type.Optional(DirectionSchema),
    errors: Type.Optional(
      Type.Object(
        { empty: Type.Optional(Type.Boolean()) },
        {
          description: 'Error returned by the gateway in case sending of message failed.',
          examples: ['US'],
        },
      ),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Message id',
        examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'],
      }),
    ),
    mcc: Type.Optional(Type.String({ description: 'Mobile country code.', examples: ['204'] })),
    message_type: Type.Optional(MessageTypeSchema),
    mnc: Type.Optional(Type.String({ description: 'Mobile network code.', examples: ['01'] })),
    normalized_carrier: Type.Optional(
      Type.String({ description: 'Cld carrier.', examples: ['T-Mobile'] }),
    ),
    outbound_profile_id: Type.Optional(
      Type.String({
        description:
          'Configured profile id. New profiles can be created and configured on Telnyx portal',
        examples: ['30ef55db-c4a2-4c4a-9804-a68077973d07'],
      }),
    ),
    outbound_profile_name: Type.Optional(
      Type.String({
        description:
          'Configured profile name. New profiles can be created and configured on Telnyx portal',
        examples: ['configured-profile-name'],
      }),
    ),
    parts: Type.Optional(
      Type.Integer({
        description:
          'Number of parts this message has. Max number of character is 160. If message contains more characters then that it will be broken down in multiple parts',
        examples: [2],
      }),
    ),
    pass_through_fee: Type.Optional(PassThroughFeeSchema),
    product: Type.Optional(ProductSchema),
    rate: Type.Optional(MessageRateSchema),
    record_type: Type.Optional(
      Type.String({ examples: ['message_detail_record'], default: 'message_detail_record' }),
    ),
    status: Type.Optional(MessageStatusSchema),
    tags: Type.Optional(Type.String({ description: 'User tag.', examples: ['tag1'] })),
  },
  { ref: 'ExternalMessageDetailRecordDto' },
)

export type ExternalMessageDetailRecordDto = Static<typeof ExternalMessageDetailRecordDtoSchema>

export const WirelessCostSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.String({
        description: 'Final cost. Cost is calculated as rate * unit',
        examples: [0.1],
      }),
    ),
    currency: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUD'),
          Type.Literal('CAD'),
          Type.Literal('EUR'),
          Type.Literal('GBP'),
          Type.Literal('USD'),
        ],
        { description: 'Currency of the rate and cost', examples: ['USD'] },
      ),
    ),
  },
  { ref: 'WirelessCost' },
)

export type WirelessCost = Static<typeof WirelessCostSchema>

export const WirelessRateSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.String({ description: 'Rate from which cost is calculated', examples: [0.1] }),
    ),
    currency: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUD'),
          Type.Literal('CAD'),
          Type.Literal('EUR'),
          Type.Literal('GBP'),
          Type.Literal('USD'),
        ],
        { description: 'Currency of the rate and cost', examples: ['USD'] },
      ),
    ),
  },
  { ref: 'WirelessRate' },
)

export type WirelessRate = Static<typeof WirelessRateSchema>

export const UplinkDataSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'Uplink data', examples: [1] })),
    unit: Type.Optional(
      Type.Union([Type.Literal('B'), Type.Literal('KB'), Type.Literal('MB')], {
        description: 'Transmission unit',
        default: 'MB',
      }),
    ),
  },
  { ref: 'UplinkData' },
)

export type UplinkData = Static<typeof UplinkDataSchema>

export const ExternalWdrDetailRecordDtoSchema = Type.Object(
  {
    cost: Type.Optional(WirelessCostSchema),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Record created time',
        examples: ['2020-07-01T00:00:00-06:00'],
      }),
    ),
    downlink_data: Type.Optional(DownlinkDataSchema),
    duration_seconds: Type.Optional(
      Type.Number({ description: 'Session duration in seconds.', examples: [1] }),
    ),
    id: Type.Optional(
      Type.String({ description: 'WDR id', examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] }),
    ),
    imsi: Type.Optional(
      Type.String({ description: 'International mobile subscriber identity', examples: ['123'] }),
    ),
    mcc: Type.Optional(Type.String({ description: 'Mobile country code.', examples: ['204'] })),
    mnc: Type.Optional(Type.String({ description: 'Mobile network code.', examples: ['01'] })),
    phone_number: Type.Optional(
      Type.String({ description: 'Phone number', examples: ['+12345678910'] }),
    ),
    rate: Type.Optional(WirelessRateSchema),
    record_type: Type.Optional(Type.String({ examples: ['wdr'] })),
    sim_card_id: Type.Optional(
      Type.String({
        description: 'Sim card unique identifier',
        examples: ['877f80a6-e5b2-4687-9a04-88076265720f'],
      }),
    ),
    sim_group_id: Type.Optional(
      Type.String({
        description: 'Sim group unique identifier',
        examples: ['f05a189f-7c46-4531-ac56-1460dc465a42'],
      }),
    ),
    sim_group_name: Type.Optional(
      Type.String({ description: 'Defined sim group name', examples: ['sim name'] }),
    ),
    uplink_data: Type.Optional(UplinkDataSchema),
  },
  { ref: 'ExternalWdrDetailRecordDto' },
)

export type ExternalWdrDetailRecordDto = Static<typeof ExternalWdrDetailRecordDtoSchema>

export const ExternalWdrGetDetailResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ExternalWdrDetailRecordDtoSchema)),
    meta: Type.Optional(PaginationMetaSchema),
  },
  { ref: 'ExternalWdrGetDetailResponse' },
)

export type ExternalWdrGetDetailResponse = Static<typeof ExternalWdrGetDetailResponseSchema>

export const FaxSchema = Type.Object(
  {
    connection_id: Type.Optional(
      Type.String({ description: 'The connection ID to send the fax with.', examples: ['234423'] }),
    ),
    created_at: Type.Optional(
      Type.String({ description: 'ISO 8601 timestamp when resource was created' }),
    ),
    direction: Type.Optional(
      Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
        description: 'The direction of the fax.',
        examples: ['outbound'],
      }),
    ),
    from: Type.Optional(
      Type.String({
        description: 'The phone number, in E.164 format, the fax will be sent from.',
        examples: ['+13125790015'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the fax.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    media_name: Type.Optional(
      Type.String({
        description: "The media_name of a file used for the fax's media.",
        examples: ['my_media_uploaded_to_media_storage_api'],
      }),
    ),
    media_url: Type.Optional(
      Type.String({
        description:
          "The URL to the PDF used for the fax's media. If media_name was supplied, this is omitted.",
        examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
      }),
    ),
    quality: Type.Optional(
      Type.String({
        description: 'The quality of the fax. Can be normal, high, very_high',
        examples: ['high'],
        default: 'high',
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('fax', {
        description: 'Identifies the type of the resource.',
        examples: ['fax'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('queued'),
          Type.Literal('media.processed'),
          Type.Literal('sending'),
          Type.Literal('delivered'),
          Type.Literal('failed'),
          Type.Literal('initiated'),
          Type.Literal('receiving'),
          Type.Literal('media.processing'),
          Type.Literal('received'),
        ],
        { description: 'Status of the fax', examples: ['queued'] },
      ),
    ),
    store_media: Type.Optional(
      Type.Boolean({ description: 'Should fax media be stored on temporary URL.' }),
    ),
    stored_media_url: Type.Optional(
      Type.String({
        description:
          'If store_media was set to true, this is a link to temporary location. Link expires after 7 days.',
      }),
    ),
    to: Type.Optional(
      Type.String({
        description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI',
        examples: ['+13127367276'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({ description: 'ISO 8601 timestamp when resource was updated' }),
    ),
    webhook_failover_url: Type.Optional(
      Type.String({
        description:
          "Optional failover URL that will receive fax webhooks if webhook_url doesn't return a 2XX response",
      }),
    ),
    webhook_url: Type.Optional(Type.String({ description: 'URL that will receive fax webhooks' })),
  },
  {
    ref: 'Fax',
    examples: [
      {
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
    ],
  },
)

export type Fax = Static<typeof FaxSchema>

export const IntIdSchema = Type.String({
  ref: 'IntId',
  description: 'Uniquely identifies the resource.',
  examples: ['1293384261075731499'],
})

export type IntId = Static<typeof IntIdSchema>

export const FaxApplicationSchema = Type.Object(
  {
    active: Type.Optional(ConnectionActiveSchema),
    anchorsite_override: Type.Optional(AnchorsiteOverrideSchema),
    application_name: Type.Optional(ApplicationNameSchema),
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    id: Type.Optional(IntIdSchema),
    inbound: Type.Optional(
      Type.Object({
        channel_limit: Type.Optional(
          Type.Integer({
            description:
              'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
            examples: [10],
          }),
        ),
        sip_subdomain: Type.Optional(
          Type.String({
            description:
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            examples: ['example'],
          }),
        ),
        sip_subdomain_receive_settings: Type.Optional(
          Type.Union([Type.Literal('only_my_connections'), Type.Literal('from_anyone')], {
            description:
              'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
            examples: ['only_my_connections'],
            default: 'from_anyone',
          }),
        ),
      }),
    ),
    outbound: Type.Optional(
      Type.Object({
        channel_limit: Type.Optional(
          Type.Integer({
            description:
              'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
            examples: [10],
          }),
        ),
        outbound_voice_profile_id: Type.Optional(OutboundVoiceProfileIdSchema),
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['fax_application'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    webhook_event_failover_url: Type.Optional(WebhookEventFailoverUrlSchema),
    webhook_event_url: Type.Optional(WebhookEventUrlSchema),
    webhook_timeout_secs: Type.Optional(WebhookTimeoutSecsSchema),
  },
  {
    ref: 'FaxApplication',
    examples: [
      {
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
    ],
  },
)

export type FaxApplication = Static<typeof FaxApplicationSchema>

export const FaxDeliveredSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('fax.delivered', {
        description: 'The type of event being delivered.',
        examples: ['fax.delivered'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_duration_secs: Type.Optional(
          Type.Integer({ description: 'The duration of the call in seconds.', examples: [25] }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'The ID of the connection that was used to send the fax.',
            examples: ['234423'],
          }),
        ),
        direction: Type.Optional(
          Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
            description: 'The direction of the fax.',
            examples: ['outbound'],
          }),
        ),
        fax_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Identifies the fax.',
            examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
          }),
        ),
        from: Type.Optional(
          Type.String({
            description: 'The phone number, in E.164 format, the fax will be sent from.',
            examples: ['+13125790015'],
          }),
        ),
        media_name: Type.Optional(
          Type.String({
            description:
              "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
            examples: ['my_media_uploaded_to_media_storage_api'],
          }),
        ),
        original_media_url: Type.Optional(
          Type.String({
            description:
              "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
            examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
          }),
        ),
        page_count: Type.Optional(
          Type.Integer({ description: 'Number of transferred pages', examples: [2] }),
        ),
        status: Type.Optional(
          Type.Literal('delivered', {
            description: 'The status of the fax.',
            examples: ['delivered'],
          }),
        ),
        to: Type.Optional(
          Type.String({
            description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI',
            examples: ['+13127367276'],
          }),
        ),
        user_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Identifier of the user to whom the fax belongs',
            examples: ['yfff7c54-4df3-4bca-a65a-3da1ecc777f0'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'FaxDelivered',
    examples: [
      {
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
    ],
  },
)

export type FaxDelivered = Static<typeof FaxDeliveredSchema>

export const FaxFailedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('fax.failed', {
        description: 'The type of event being delivered.',
        examples: ['fax.failed'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        connection_id: Type.Optional(
          Type.String({
            description: 'The ID of the connection that was used to send the fax.',
            examples: ['234423'],
          }),
        ),
        direction: Type.Optional(
          Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
            description: 'The direction of the fax.',
            examples: ['outbound'],
          }),
        ),
        failure_reason: Type.Optional(
          Type.Literal('rejected', { description: 'Cause of the sending failure' }),
        ),
        fax_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Identifies the fax.',
            examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
          }),
        ),
        from: Type.Optional(
          Type.String({
            description: 'The phone number, in E.164 format, the fax will be sent from.',
            examples: ['+13125790015'],
          }),
        ),
        media_name: Type.Optional(
          Type.String({
            description:
              "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
            examples: ['my_media_uploaded_to_media_storage_api'],
          }),
        ),
        original_media_url: Type.Optional(
          Type.String({
            description:
              "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
            examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
          }),
        ),
        status: Type.Optional(
          Type.Literal('failed', { description: 'The status of the fax.', examples: ['failed'] }),
        ),
        to: Type.Optional(
          Type.String({
            description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI',
            examples: ['+13127367276'],
          }),
        ),
        user_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Identifier of the user to whom the fax belongs',
            examples: ['yfff7c54-4df3-4bca-a65a-3da1ecc777f0'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'FaxFailed',
    examples: [
      {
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
    ],
  },
)

export type FaxFailed = Static<typeof FaxFailedSchema>

export const FaxMediaProcessedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('fax.media.processed', {
        description: 'The type of event being delivered.',
        examples: ['fax.media.processed'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        connection_id: Type.Optional(
          Type.String({
            description: 'The ID of the connection that was used to send the fax.',
            examples: ['234423'],
          }),
        ),
        direction: Type.Optional(
          Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
            description: 'The direction of the fax.',
            examples: ['outbound'],
          }),
        ),
        fax_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Identifies the fax.',
            examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
          }),
        ),
        from: Type.Optional(
          Type.String({
            description: 'The phone number, in E.164 format, the fax will be sent from.',
            examples: ['+13125790015'],
          }),
        ),
        media_name: Type.Optional(
          Type.String({
            description:
              "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
            examples: ['my_media_uploaded_to_media_storage_api'],
          }),
        ),
        original_media_url: Type.Optional(
          Type.String({
            description:
              "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
            examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
          }),
        ),
        status: Type.Optional(
          Type.Literal('media.processed', {
            description: 'The status of the fax.',
            examples: ['media.processed'],
          }),
        ),
        to: Type.Optional(
          Type.String({
            description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI',
            examples: ['+13127367276'],
          }),
        ),
        user_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Identifier of the user to whom the fax belongs',
            examples: ['yfff7c54-4df3-4bca-a65a-3da1ecc777f0'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'FaxMediaProcessed',
    examples: [
      {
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
    ],
  },
)

export type FaxMediaProcessed = Static<typeof FaxMediaProcessedSchema>

export const FaxQueuedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('fax.queued', {
        description: 'The type of event being delivered.',
        examples: ['fax.queued'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        connection_id: Type.Optional(
          Type.String({
            description: 'The ID of the connection that was used to send the fax.',
            examples: ['234423'],
          }),
        ),
        direction: Type.Optional(
          Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
            description: 'The direction of the fax.',
            examples: ['outbound'],
          }),
        ),
        fax_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Identifies the fax.',
            examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
          }),
        ),
        from: Type.Optional(
          Type.String({
            description: 'The phone number, in E.164 format, the fax will be sent from.',
            examples: ['+13125790015'],
          }),
        ),
        media_name: Type.Optional(
          Type.String({
            description:
              "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
            examples: ['my_media_uploaded_to_media_storage_api'],
          }),
        ),
        original_media_url: Type.Optional(
          Type.String({
            description:
              "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
            examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
          }),
        ),
        status: Type.Optional(
          Type.Literal('queued', { description: 'The status of the fax.', examples: ['queued'] }),
        ),
        to: Type.Optional(
          Type.String({
            description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI',
            examples: ['+13127367276'],
          }),
        ),
        user_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Identifier of the user to whom the fax belongs',
            examples: ['yfff7c54-4df3-4bca-a65a-3da1ecc777f0'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'FaxQueued',
    examples: [
      {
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
    ],
  },
)

export type FaxQueued = Static<typeof FaxQueuedSchema>

export const FaxSendingStartedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('fax.sending.started', {
        description: 'The type of event being delivered.',
        examples: ['fax.sending.started'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        connection_id: Type.Optional(
          Type.String({
            description: 'The ID of the connection that was used to send the fax.',
            examples: ['234423'],
          }),
        ),
        direction: Type.Optional(
          Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
            description: 'The direction of the fax.',
            examples: ['outbound'],
          }),
        ),
        fax_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Identifies the fax.',
            examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
          }),
        ),
        from: Type.Optional(
          Type.String({
            description: 'The phone number, in E.164 format, the fax will be sent from.',
            examples: ['+13125790015'],
          }),
        ),
        media_name: Type.Optional(
          Type.String({
            description:
              "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
            examples: ['my_media_uploaded_to_media_storage_api'],
          }),
        ),
        original_media_url: Type.Optional(
          Type.String({
            description:
              "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
            examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
          }),
        ),
        status: Type.Optional(
          Type.Literal('sending', { description: 'The status of the fax.', examples: ['sending'] }),
        ),
        to: Type.Optional(
          Type.String({
            description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI',
            examples: ['+13127367276'],
          }),
        ),
        user_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Identifier of the user to whom the fax belongs',
            examples: ['yfff7c54-4df3-4bca-a65a-3da1ecc777f0'],
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'FaxSendingStarted',
    examples: [
      {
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
    ],
  },
)

export type FaxSendingStarted = Static<typeof FaxSendingStartedSchema>

export const FilterSchema = Type.Object(
  {
    billing_group: Type.Optional(
      Type.String({ examples: ['adfaa016-f921-4b6c-97bb-e4c1dad231c5'] }),
    ),
    cld: Type.Optional(Type.String({ examples: ['+13129457420'] })),
    cld_filter: Type.Optional(
      Type.Union([
        Type.Literal('contains'),
        Type.Literal('starts_with'),
        Type.Literal('ends_with'),
      ]),
    ),
    cli: Type.Optional(Type.String({ examples: ['+13129457420'] })),
    cli_filter: Type.Optional(
      Type.Union([
        Type.Literal('contains'),
        Type.Literal('starts_with'),
        Type.Literal('ends_with'),
      ]),
    ),
    filter_type: Type.Optional(Type.Union([Type.Literal('and'), Type.Literal('or')])),
    tags_list: Type.Optional(Type.String({ examples: ['tag1'] })),
  },
  { ref: 'Filter' },
)

export type Filter = Static<typeof FilterSchema>

export const FqdnSchema = Type.Object(
  {
    connection_id: Type.Optional(
      Type.String({ description: 'ID of the FQDN connection to which this FQDN is attached.' }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    dns_record_type: Type.Optional(
      Type.String({
        description:
          "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
        examples: ['a'],
      }),
    ),
    fqdn: Type.Optional(
      Type.String({ description: 'FQDN represented by this resource.', examples: ['example.com'] }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Identifies the resource.', examples: ['1293384261075731499'] }),
    ),
    port: Type.Optional(
      Type.Integer({
        description: 'Port to use when connecting to this FQDN.',
        examples: [5060],
        default: 5060,
      }),
    ),
    record_type: Type.Optional(
      Type.String({ description: 'Identifies the type of the resource.', examples: ['fqdn'] }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
  },
  {
    ref: 'Fqdn',
    examples: [
      {
        connection_id: '1516447646313612565',
        created_at: '2018-02-02T22:25:27.521Z',
        dns_record_type: 'a',
        fqdn: 'example.com',
        id: '1293384261075731499',
        port: 5060,
        record_type: 'fqdn',
        updated_at: '2018-02-02T22:25:27.521Z',
      },
    ],
  },
)

export type Fqdn = Static<typeof FqdnSchema>

export const FqdnConnectionSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean({ description: 'Defaults to true' })),
    anchorsite_override: Type.Optional(AnchorsiteOverrideSchema),
    connection_name: Type.String(),
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    default_on_hold_comfort_noise_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        default: true,
      }),
    ),
    dtmf_type: Type.Optional(DtmfTypeSchema),
    encode_contact_header_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        default: false,
      }),
    ),
    encrypted_media: Type.Optional(EncryptedMediaSchema),
    id: Type.Optional(
      Type.String({ description: 'Identifies the resource.', examples: ['1293384261075731499'] }),
    ),
    inbound: Type.Optional(InboundFqdnSchema),
    onnet_t38_passthrough_enabled: Type.Optional(
      Type.Boolean({
        description:
          "Enable on-net T38 if you prefer that the sender and receiver negotiate T38 directly when both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call according to each leg's settings.",
        default: false,
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['fqdn_connection'],
      }),
    ),
    rtcp_settings: Type.Optional(ConnectionRtcpSettingsSchema),
    transport_protocol: Type.Optional(FqdnConnectionTransportProtocolSchema),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    webhook_api_version: Type.Optional(
      Type.Union([Type.Literal('1'), Type.Literal('2')], {
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
        default: '1',
      }),
    ),
    webhook_event_failover_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          examples: ['https://failover.example.com'],
          default: '',
        }),
        Type.Null(),
      ]),
    ),
    webhook_event_url: Type.Optional(
      Type.String({
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        examples: ['https://example.com'],
      }),
    ),
    webhook_timeout_secs: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 30,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          examples: [25],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'FqdnConnection',
    examples: [
      {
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
    ],
  },
)

export type FqdnConnection = Static<typeof FqdnConnectionSchema>

export const GatherUsingAudioRequestSchema = Type.Object(
  {
    audio_url: Type.Optional(
      Type.String({
        description:
          'The URL of a file to be played back at the beginning of each prompt. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
        examples: ['http://example.com/message.wav'],
      }),
    ),
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
    inter_digit_timeout_millis: Type.Optional(
      Type.Integer({
        description: 'The number of milliseconds to wait for input between digits.',
        examples: [10000],
        default: 5000,
      }),
    ),
    invalid_audio_url: Type.Optional(
      Type.String({
        description:
          "The URL of a file to play when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The URL can point to either a WAV or MP3 file. invalid_media_name and invalid_audio_url cannot be used together in one request.",
        examples: ['http://example.com/invalid.wav'],
      }),
    ),
    invalid_media_name: Type.Optional(
      Type.String({
        description:
          "The media_name of a file to be played back when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.",
        examples: ['my_media_uploaded_to_media_storage_api'],
      }),
    ),
    maximum_digits: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
        examples: [10],
        default: 128,
      }),
    ),
    maximum_tries: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of times the file should be played if there is no input from the user on the call.',
        examples: [3],
        default: 3,
      }),
    ),
    media_name: Type.Optional(
      Type.String({
        description:
          'The media_name of a file to be played back at the beginning of each prompt. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        examples: ['my_media_uploaded_to_media_storage_api'],
      }),
    ),
    minimum_digits: Type.Optional(
      Type.Integer({
        description:
          'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
        examples: [1],
        default: 1,
      }),
    ),
    terminating_digit: Type.Optional(
      Type.String({
        description:
          'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
        examples: ['#'],
        default: '#',
      }),
    ),
    timeout_millis: Type.Optional(
      Type.Integer({
        description:
          'The number of milliseconds to wait for a DTMF response after file playback ends before a replaying the sound file.',
        examples: [60000],
        default: 60000,
      }),
    ),
    valid_digits: Type.Optional(
      Type.String({
        description: 'A list of all digits accepted as valid.',
        examples: ['123'],
        default: '0123456789#*',
      }),
    ),
  },
  {
    ref: 'GatherUsingAudioRequest',
    examples: [
      {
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
    ],
  },
)

export type GatherUsingAudioRequest = Static<typeof GatherUsingAudioRequestSchema>

export const GatherUsingSpeakRequestSchema = Type.Object(
  {
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
    inter_digit_timeout_millis: Type.Optional(
      Type.Integer({
        description: 'The number of milliseconds to wait for input between digits.',
        examples: [10000],
        default: 5000,
      }),
    ),
    invalid_payload: Type.Optional(
      Type.String({
        description:
          "The text or SSML to be converted into speech when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. There is a 5,000 character limit.",
        examples: ['Say this on the call'],
      }),
    ),
    language: Type.Union(
      [
        Type.Literal('arb'),
        Type.Literal('cmn-CN'),
        Type.Literal('cy-GB'),
        Type.Literal('da-DK'),
        Type.Literal('de-DE'),
        Type.Literal('en-AU'),
        Type.Literal('en-GB'),
        Type.Literal('en-GB-WLS'),
        Type.Literal('en-IN'),
        Type.Literal('en-US'),
        Type.Literal('es-ES'),
        Type.Literal('es-MX'),
        Type.Literal('es-US'),
        Type.Literal('fr-CA'),
        Type.Literal('fr-FR'),
        Type.Literal('hi-IN'),
        Type.Literal('is-IS'),
        Type.Literal('it-IT'),
        Type.Literal('ja-JP'),
        Type.Literal('ko-KR'),
        Type.Literal('nb-NO'),
        Type.Literal('nl-NL'),
        Type.Literal('pl-PL'),
        Type.Literal('pt-BR'),
        Type.Literal('pt-PT'),
        Type.Literal('ro-RO'),
        Type.Literal('ru-RU'),
        Type.Literal('sv-SE'),
        Type.Literal('tr-TR'),
      ],
      { description: 'The language you want spoken.', examples: ['en-US'] },
    ),
    maximum_digits: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
        examples: [10],
        default: 128,
      }),
    ),
    maximum_tries: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of times that a file should be played back if there is no input from the user on the call.',
        examples: [3],
        default: 3,
      }),
    ),
    minimum_digits: Type.Optional(
      Type.Integer({
        description:
          'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
        examples: [1],
        default: 1,
      }),
    ),
    payload: Type.String({
      description:
        'The text or SSML to be converted into speech. There is a 5,000 character limit.',
      examples: ['Say this on the call'],
    }),
    payload_type: Type.Optional(
      Type.Union([Type.Literal('text'), Type.Literal('ssml')], {
        description:
          'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
        examples: ['ssml'],
        default: 'text',
      }),
    ),
    service_level: Type.Optional(
      Type.Union([Type.Literal('basic'), Type.Literal('premium')], {
        description:
          'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
        examples: ['premium'],
        default: 'premium',
      }),
    ),
    terminating_digit: Type.Optional(
      Type.String({
        description:
          'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
        examples: ['#'],
        default: '#',
      }),
    ),
    timeout_millis: Type.Optional(
      Type.Integer({
        description:
          'The number of milliseconds to wait for a DTMF response after speak ends before a replaying the sound file.',
        examples: [60000],
        default: 60000,
      }),
    ),
    valid_digits: Type.Optional(
      Type.String({
        description: 'A list of all digits accepted as valid.',
        examples: ['123'],
        default: '0123456789#*',
      }),
    ),
    voice: Type.Union([Type.Literal('male'), Type.Literal('female')], {
      description: 'The gender of the voice used to speak back the text.',
      examples: ['female'],
    }),
  },
  {
    ref: 'GatherUsingSpeakRequest',
    examples: [
      {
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
    ],
  },
)

export type GatherUsingSpeakRequest = Static<typeof GatherUsingSpeakRequestSchema>

export const HangupRequestSchema = Type.Object(
  {
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
  },
  {
    ref: 'HangupRequest',
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  },
)

export type HangupRequest = Static<typeof HangupRequestSchema>

export const HostedNumberSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        readOnly: true,
      }),
    ),
    phone_number: Type.Optional(
      Type.String({ description: 'The messaging hosted phone number (+E.164 format)' }),
    ),
    record_type: Type.Optional(Type.String({ examples: ['messaging_hosted_number'] })),
    status: Type.Optional(
      Type.Union([
        Type.Literal('deleted'),
        Type.Literal('failed'),
        Type.Literal('pending'),
        Type.Literal('successful'),
      ]),
    ),
  },
  {
    ref: 'HostedNumber',
    examples: [
      [
        {
          id: 'bf6307bd-884d-4c1f-b6ea-c62b8c495d3c',
          phone_number: '+18665550001',
          record_type: 'messaging_hosted_number',
          status: 'successful',
        },
      ],
    ],
  },
)

export type HostedNumber = Static<typeof HostedNumberSchema>

export const ImmutableListStringSchema = Type.Object(
  { empty: Type.Optional(Type.Boolean()) },
  {
    ref: 'ImmutableListString',
    description: 'Error returned by the gateway in case sending of message failed.',
    examples: ['US'],
  },
)

export type ImmutableListString = Static<typeof ImmutableListStringSchema>

export const ImmutableSetLongSchema = Type.Object(
  { empty: Type.Optional(Type.Boolean()) },
  { ref: 'ImmutableSetLong', examples: ['[1234567890L, 9876543210L]'] },
)

export type ImmutableSetLong = Static<typeof ImmutableSetLongSchema>

export const InboundIpSchema = Type.Object(
  {
    ani_number_format: Type.Optional(
      Type.Union(
        [
          Type.Literal('+E.164'),
          Type.Literal('E.164'),
          Type.Literal('+E.164-national'),
          Type.Literal('E.164-national'),
        ],
        {
          description:
            "This setting allows you to set the format with which the caller's number (ANI) is sent for inbound phone calls.",
          default: 'E.164-national',
        },
      ),
    ),
    channel_limit: Type.Optional(
      Type.Integer({
        description:
          'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
        examples: [10],
      }),
    ),
    codecs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Defines the list of codecs that Telnyx will send for inbound calls to a specific number on your portal account, in priority order. This only works when the Connection the number is assigned to uses Media Handling mode: default. OPUS and H.264 codecs are available only when using TCP or TLS transport for SIP.',
        default: ['G722', 'G711U', 'G711A', 'G729', 'OPUS', 'H.264'],
      }),
    ),
    default_primary_ip_id: Type.Optional(
      Type.String({
        description:
          'The default primary IP to use for the number. Only settable if the connection is\n              of IP authentication type. Value must be the ID of an authorized IP set on the connection.',
        examples: ['192.168.0.0'],
      }),
    ),
    default_routing_method: Type.Optional(
      Type.Union([Type.Literal('sequential'), Type.Literal('round-robin')], {
        description:
          'Default routing method to be used when a number is associated with the connection. Must be one of the routing method types or left blank, other values are not allowed.',
      }),
    ),
    default_secondary_ip_id: Type.Optional(
      Type.String({
        description:
          'The default secondary IP to use for the number. Only settable if the connection is\n              of IP authentication type. Value must be the ID of an authorized IP set on the connection.',
        examples: ['192.168.0.0'],
      }),
    ),
    default_tertiary_ip_id: Type.Optional(
      Type.String({
        description:
          'The default tertiary IP to use for the number. Only settable if the connection is\n              of IP authentication type. Value must be the ID of an authorized IP set on the connection.',
        examples: ['192.168.0.0'],
      }),
    ),
    dnis_number_format: Type.Optional(
      Type.Union(
        [
          Type.Literal('+e164'),
          Type.Literal('e164'),
          Type.Literal('national'),
          Type.Literal('sip_username'),
        ],
        { default: 'e164' },
      ),
    ),
    generate_ringback_tone: Type.Optional(
      Type.Boolean({
        description:
          'Generate ringback tone through 183 session progress message with early media.',
        default: false,
      }),
    ),
    isup_headers_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When set, inbound phone calls will receive ISUP parameters via SIP headers. (Only when available and only when using TCP or TLS transport.)',
        default: false,
      }),
    ),
    prack_enabled: Type.Optional(
      Type.Boolean({ description: 'Enable PRACK messages as defined in RFC3262.', default: false }),
    ),
    privacy_zone_enabled: Type.Optional(
      Type.Boolean({
        description:
          'By default, Telnyx does not send caller-id information when the caller has chosen to hide this information. When this option is enabled, Telnyx will send the SIP header Privacy:id plus the caller-id information so that the receiver side can choose when to hide it.',
        default: false,
      }),
    ),
    sip_compact_headers_enabled: Type.Optional(
      Type.Boolean({ description: 'Defaults to true.', default: true }),
    ),
    sip_region: Type.Optional(
      Type.Union([Type.Literal('US'), Type.Literal('Europe'), Type.Literal('Australia')], {
        description:
          'Selects which `sip_region` to receive inbound calls from. If null, the default region (US) will be used.',
        default: 'US',
      }),
    ),
    sip_subdomain: Type.Optional(
      Type.String({
        description:
          'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
      }),
    ),
    sip_subdomain_receive_settings: Type.Optional(
      Type.Union([Type.Literal('only_my_connections'), Type.Literal('from_anyone')], {
        description:
          'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
      }),
    ),
    timeout_1xx_secs: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 120,
        description: 'Time(sec) before aborting if connection is not made.',
        default: 3,
      }),
    ),
    timeout_2xx_secs: Type.Optional(
      Type.Integer({
        description: 'Time(sec) before aborting if call is unanswered (min: 1, max: 600).',
        default: 90,
      }),
    ),
  },
  {
    ref: 'InboundIp',
    examples: [
      {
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
    ],
  },
)

export type InboundIp = Static<typeof InboundIpSchema>

export const InboundMessagePayloadSchema = Type.Object(
  {
    cc: Type.Optional(
      Type.Array(
        Type.Object({
          carrier: Type.Optional(Type.String({ description: 'The carrier of the receiver.' })),
          line_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('Wireline'),
                Type.Literal('Wireless'),
                Type.Literal('VoWiFi'),
                Type.Literal('VoIP'),
                Type.Literal('Pre-Paid Wireless'),
                Type.Literal(''),
              ],
              { description: 'The line-type of the receiver.' },
            ),
          ),
          phone_number: Type.Optional(
            Type.String({
              description: 'Receiving address (+E.164 formatted phone number or short code).',
            }),
          ),
          status: Type.Optional(
            Type.Union([
              Type.Literal('queued'),
              Type.Literal('sending'),
              Type.Literal('sent'),
              Type.Literal('delivered'),
              Type.Literal('sending_failed'),
              Type.Literal('delivery_failed'),
              Type.Literal('delivery_unconfirmed'),
            ]),
          ),
        }),
      ),
    ),
    completed_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Not used for inbound messages.' }),
        Type.Null(),
      ]),
    ),
    cost: Type.Optional(
      Type.Union([
        Type.Object({
          amount: Type.Optional(
            Type.String({ description: 'The amount deducted from your account.' }),
          ),
          currency: Type.Optional(
            Type.String({ description: 'The ISO 4217 currency identifier.' }),
          ),
        }),
        Type.Null(),
      ]),
    ),
    direction: Type.Optional(
      Type.Literal('inbound', {
        description:
          'The direction of the message. Inbound messages are sent to you whereas outbound messages are sent from you.',
        examples: ['inbound'],
      }),
    ),
    encoding: Type.Optional(
      Type.String({ description: 'Encoding scheme used for the message body.' }),
    ),
    errors: Type.Optional(
      Type.Array(ErrorSchema, {
        description:
          'These errors may point at addressees when referring to unsuccessful/unconfirmed delivery statuses.',
      }),
    ),
    from: Type.Optional(
      Type.Object({
        carrier: Type.Optional(Type.String({ description: 'The carrier of the sender.' })),
        line_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('Wireline'),
              Type.Literal('Wireless'),
              Type.Literal('VoWiFi'),
              Type.Literal('VoIP'),
              Type.Literal('Pre-Paid Wireless'),
              Type.Literal(''),
            ],
            { description: 'The line-type of the sender.' },
          ),
        ),
        phone_number: Type.Optional(
          Type.String({
            description:
              'Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short code).',
          }),
        ),
        status: Type.Optional(Type.Union([Type.Literal('received'), Type.Literal('delivered')])),
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Identifies the type of resource.' }),
    ),
    media: Type.Optional(
      Type.Array(
        Type.Object({
          content_type: Type.Optional(
            Type.String({ description: 'The MIME type of the requested media.' }),
          ),
          hash_sha256: Type.Optional(
            Type.String({
              minLength: 32,
              maxLength: 32,
              description: 'The SHA256 hash of the requested media.',
            }),
          ),
          size: Type.Optional(Type.Integer({ description: 'The size of the requested media.' })),
          url: Type.Optional(
            Type.String({ description: 'The url of the media requested to be sent.' }),
          ),
        }),
      ),
    ),
    messaging_profile_id: Type.Optional(
      Type.String({ description: 'Unique identifier for a messaging profile.' }),
    ),
    parts: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10,
        description: "Number of parts into which the message's body must be split.",
      }),
    ),
    received_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the message request was received.',
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('message', {
        description: 'Identifies the type of the resource.',
        examples: ['message'],
      }),
    ),
    sent_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Not used for inbound messages.' }),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'Tags associated with the resource.' }),
    ),
    text: Type.Optional(
      Type.String({
        description: 'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
      }),
    ),
    to: Type.Optional(
      Type.Array(
        Type.Object({
          carrier: Type.Optional(Type.String({ description: 'The carrier of the receiver.' })),
          line_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('Wireline'),
                Type.Literal('Wireless'),
                Type.Literal('VoWiFi'),
                Type.Literal('VoIP'),
                Type.Literal('Pre-Paid Wireless'),
                Type.Literal(''),
              ],
              { description: 'The line-type of the receiver.' },
            ),
          ),
          phone_number: Type.Optional(
            Type.String({
              description: 'Receiving address (+E.164 formatted phone number or short code).',
            }),
          ),
          status: Type.Optional(
            Type.Union([
              Type.Literal('queued'),
              Type.Literal('sending'),
              Type.Literal('sent'),
              Type.Literal('delivered'),
              Type.Literal('sending_failed'),
              Type.Literal('delivery_failed'),
              Type.Literal('delivery_unconfirmed'),
              Type.Literal('webhook_delivered'),
            ]),
          ),
        }),
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('SMS'), Type.Literal('MMS')], {
        description: "The type of message. This value can be either 'sms' or 'mms'.",
      }),
    ),
    valid_until: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Not used for inbound messages.' }),
        Type.Null(),
      ]),
    ),
    webhook_failover_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
        }),
        Type.Null(),
      ]),
    ),
    webhook_url: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The URL where webhooks related to this message will be sent.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'InboundMessagePayload',
    examples: [
      {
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
    ],
  },
)

export type InboundMessagePayload = Static<typeof InboundMessagePayloadSchema>

export const InboundMessageSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('message.received', {
        description: 'The type of event being delivered.',
        examples: ['message.received'],
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Identifies the type of resource.' }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
      }),
    ),
    payload: Type.Optional(InboundMessagePayloadSchema),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'InboundMessage',
    examples: [
      {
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
    ],
  },
)

export type InboundMessage = Static<typeof InboundMessageSchema>

export const InboundMessageEventSchema = Type.Object(
  { data: Type.Optional(InboundMessageSchema) },
  { ref: 'InboundMessageEvent' },
)

export type InboundMessageEvent = Static<typeof InboundMessageEventSchema>

export const InventoryCoverageSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ examples: [3] })),
    coverage_type: Type.Optional(
      Type.Union([Type.Literal('number'), Type.Literal('block')], { examples: ['number'] }),
    ),
    group: Type.Optional(Type.String({ examples: ['318'] })),
    group_type: Type.Optional(Type.String({ examples: ['npa'] })),
    number_range: Type.Optional(Type.Integer({ examples: [1] })),
    number_type: Type.Optional(
      Type.Union([Type.Literal('did'), Type.Literal('toll-free')], { examples: ['did'] }),
    ),
    phone_number_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('local'),
          Type.Literal('toll_free'),
          Type.Literal('national'),
          Type.Literal('landline'),
          Type.Literal('shared_cost'),
          Type.Literal('mobile'),
        ],
        { examples: ['local'] },
      ),
    ),
    record_type: Type.Optional(Type.String({ examples: ['inventory_coverage_group'] })),
  },
  {
    ref: 'InventoryCoverage',
    examples: [
      {
        count: 3,
        coverage_type: 'number',
        group: '318',
        group_type: 'npa',
        number_range: 1,
        number_type: 'did',
        phone_number_type: 'local',
        record_type: 'inventory_coverage_group',
      },
    ],
  },
)

export type InventoryCoverage = Static<typeof InventoryCoverageSchema>

export const InventoryCoverageMetadataSchema = Type.Object(
  { total_results: Type.Optional(Type.Integer({ examples: [25] })) },
  { ref: 'InventoryCoverageMetadata', examples: [{ total_results: 25 }] },
)

export type InventoryCoverageMetadata = Static<typeof InventoryCoverageMetadataSchema>

export const IpSchema = Type.Object(
  {
    connection_id: Type.Optional(
      Type.String({ description: 'ID of the IP Connection to which this IP should be attached.' }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Identifies the type of resource.',
        examples: ['1293384261075731499'],
      }),
    ),
    ip_address: Type.Optional(
      Type.String({
        description: 'IP adddress represented by this resource.',
        examples: ['192.168.0.0'],
      }),
    ),
    port: Type.Optional(
      Type.Integer({
        description: 'Port to use when connecting to this IP.',
        examples: [5060],
        default: 5060,
      }),
    ),
    record_type: Type.Optional(
      Type.String({ description: 'Identifies the type of the resource.', examples: ['ip'] }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
  },
  {
    ref: 'Ip',
    examples: [
      {
        connection_id: '3456789987654',
        created_at: '2018-02-02T22:25:27.521Z',
        id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        ip_address: '192.168.0.0',
        port: 5060,
        record_type: 'ip',
        updated_at: '2018-02-02T22:25:27.521Z',
      },
    ],
  },
)

export type Ip = Static<typeof IpSchema>

export const IpConnectionSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean({ description: 'Defaults to true', examples: [true] })),
    anchorsite_override: Type.Optional(AnchorsiteOverrideSchema),
    connection_name: Type.Optional(Type.String({ examples: ['string'] })),
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    default_on_hold_comfort_noise_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        examples: [true],
        default: true,
      }),
    ),
    dtmf_type: Type.Optional(DtmfTypeSchema),
    encode_contact_header_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        examples: [true],
        default: false,
      }),
    ),
    encrypted_media: Type.Optional(EncryptedMediaSchema),
    id: Type.Optional(
      Type.String({
        description: 'Identifies the type of resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      }),
    ),
    inbound: Type.Optional(InboundIpSchema),
    onnet_t38_passthrough_enabled: Type.Optional(
      Type.Boolean({
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        examples: [false],
        default: false,
      }),
    ),
    outbound: Type.Optional(OutboundIpSchema),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['ip_connection'],
      }),
    ),
    rtcp_settings: Type.Optional(ConnectionRtcpSettingsSchema),
    transport_protocol: Type.Optional(
      Type.Union([Type.Literal('UDP'), Type.Literal('TCP'), Type.Literal('TLS')], {
        description:
          'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
        examples: ['UDP'],
        default: 'UDP',
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    webhook_api_version: Type.Optional(
      Type.Union([Type.Literal('1'), Type.Literal('2')], {
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
        default: '1',
      }),
    ),
    webhook_event_failover_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          examples: ['https://failover.example.com'],
          default: '',
        }),
        Type.Null(),
      ]),
    ),
    webhook_event_url: Type.Optional(
      Type.String({
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        examples: ['https://example.com'],
      }),
    ),
    webhook_timeout_secs: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 30,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          examples: [25],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'IpConnection',
    examples: [
      {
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
    ],
  },
)

export type IpConnection = Static<typeof IpConnectionSchema>

export const JoinConferenceRequestSchema = Type.Object(
  {
    beep_enabled: Type.Optional(
      Type.Union(
        [
          Type.Literal('always'),
          Type.Literal('never'),
          Type.Literal('on_enter'),
          Type.Literal('on_exit'),
        ],
        {
          description:
            'Whether a beep sound should be played when the participant joins and/or leaves the conference. Can be used to override the conference-level setting.',
          examples: ['on_exit'],
        },
      ),
    ),
    call_control_id: Type.String({
      description: 'Unique identifier and token for controlling the call',
      examples: [
        'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
      ],
    }),
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
    end_conference_on_exit: Type.Optional(
      Type.Boolean({
        description:
          'Whether the conference should end and all remaining participants be hung up after the participant leaves the conference. Defaults to "false".',
        examples: [true],
      }),
    ),
    hold: Type.Optional(
      Type.Boolean({
        description:
          'Whether the participant should be put on hold immediately after joining the conference. Defaults to "false".',
        examples: [true],
      }),
    ),
    hold_audio_url: Type.Optional(
      Type.String({
        description:
          'The URL of a file to be played to the participant when they are put on hold after joining the conference. hold_media_name and hold_audio_url cannot be used together in one request. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
        examples: ['http://example.com/message.wav'],
      }),
    ),
    hold_media_name: Type.Optional(
      Type.String({
        description:
          'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
        examples: ['my_media_uploaded_to_media_storage_api'],
      }),
    ),
    mute: Type.Optional(
      Type.Boolean({
        description:
          'Whether the participant should be muted immediately after joining the conference. Defaults to "false".',
        examples: [true],
      }),
    ),
    soft_end_conference_on_exit: Type.Optional(
      Type.Boolean({
        description:
          'Whether the conference should end after the participant leaves the conference. NOTE this doesn\'t hang up the other participants. Defaults to "false".',
        examples: [true],
      }),
    ),
    start_conference_on_enter: Type.Optional(
      Type.Boolean({
        description:
          'Whether the conference should be started after the participant joins the conference. Defaults to "false".',
        examples: [true],
      }),
    ),
    supervisor_role: Type.Optional(
      Type.Union(
        [
          Type.Literal('barge'),
          Type.Literal('monitor'),
          Type.Literal('none'),
          Type.Literal('whisper'),
        ],
        {
          description:
            'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
          examples: ['whisper'],
        },
      ),
    ),
    whisper_call_control_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
        examples: [
          [
            'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
            'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
          ],
        ],
      }),
    ),
  },
  {
    ref: 'JoinConferenceRequest',
    examples: [
      {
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
    ],
  },
)

export type JoinConferenceRequest = Static<typeof JoinConferenceRequestSchema>

export const LeaveConferenceRequestSchema = Type.Object(
  {
    beep_enabled: Type.Optional(
      Type.Union(
        [
          Type.Literal('always'),
          Type.Literal('never'),
          Type.Literal('on_enter'),
          Type.Literal('on_exit'),
        ],
        {
          description:
            'Whether a beep sound should be played when the participant leaves the conference. Can be used to override the conference-level setting.',
          examples: ['on_exit'],
        },
      ),
    ),
    call_control_id: Type.String({
      description: 'Unique identifier and token for controlling the call',
      examples: ['f91269aa-61d1-417f-97b3-10e020e8bc47'],
    }),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
  },
  {
    ref: 'LeaveConferenceRequest',
    examples: [{ beep_enabled: 'never', call_control_id: 'c46e06d7-b78f-4b13-96b6-c576af9640ff' }],
  },
)

export type LeaveConferenceRequest = Static<typeof LeaveConferenceRequestSchema>

export const LeaveQueueRequestSchema = Type.Object(
  {
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
  },
  {
    ref: 'LeaveQueueRequest',
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  },
)

export type LeaveQueueRequest = Static<typeof LeaveQueueRequestSchema>

export const LedgerBillingGroupReportSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Identifies the type of resource.' }),
    ),
    organization_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Uniquely identifies the organization that owns the resource.',
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('ledger_billing_group_report', {
        description: 'Identifies the type of the resource.',
        examples: ['ledger_billing_group_report'],
      }),
    ),
    report_url: Type.Optional(
      Type.Union([
        Type.String({
          description: 'External url of the ledger billing group report, if the status is complete',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('complete'),
          Type.Literal('failed'),
          Type.Literal('deleted'),
        ],
        { description: 'Status of the ledger billing group report' },
      ),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
      }),
    ),
  },
  {
    ref: 'LedgerBillingGroupReport',
    examples: [
      {
        created_at: '2019-10-15T10:07:15.527Z',
        id: 'f5586561-8ff0-4291-a0ac-84fe544797bd',
        organization_id: 'f5586561-8ff0-4291-a0ac-84fe544797bd',
        record_type: 'ledger_billing_group_report',
        report_url: 'https://example.com',
        updated_at: '2019-10-15T10:07:15.527Z',
      },
    ],
  },
)

export type LedgerBillingGroupReport = Static<typeof LedgerBillingGroupReportSchema>

export const MetaSchema = Type.Object(
  {
    page_number: Type.Optional(Type.Integer({ examples: [2] })),
    page_size: Type.Optional(Type.Integer({ examples: [25] })),
    total_pages: Type.Optional(Type.Integer({ examples: [3] })),
    total_results: Type.Optional(Type.Integer({ examples: [55] })),
  },
  { ref: 'Meta' },
)

export type Meta = Static<typeof MetaSchema>

export const ListVerificationsResponseSchema = Type.Object(
  { data: Type.Array(VerificationSchema), meta: MetaSchema },
  { ref: 'ListVerificationsResponse' },
)

export type ListVerificationsResponse = Static<typeof ListVerificationsResponseSchema>

export const VerifyProfileCallResponseSchema = Type.Object(
  {
    default_call_timeout_secs: Type.Optional(
      Type.Integer({
        description: 'Must be less than default_verification_timeout_secs',
        examples: [30],
        default: 45,
      }),
    ),
    default_verification_timeout_secs: Type.Optional(
      Type.Integer({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      }),
    ),
    speech_template: Type.Optional(
      Type.String({
        description:
          'Optionally sets a speech text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
        examples: ['Hello, this is the Acme Inc verification code you requested: {code}.'],
      }),
    ),
  },
  { ref: 'VerifyProfileCallResponse' },
)

export type VerifyProfileCallResponse = Static<typeof VerifyProfileCallResponseSchema>

export const VerifyProfileFlashcallResponseSchema = Type.Object(
  {
    default_verification_timeout_secs: Type.Optional(
      Type.Integer({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      }),
    ),
  },
  { ref: 'VerifyProfileFlashcallResponse' },
)

export type VerifyProfileFlashcallResponse = Static<typeof VerifyProfileFlashcallResponseSchema>

export const VerifyProfilePSD2ResponseSchema = Type.Object(
  {
    default_verification_timeout_secs: Type.Optional(
      Type.Integer({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      }),
    ),
  },
  { ref: 'VerifyProfilePSD2Response' },
)

export type VerifyProfilePSD2Response = Static<typeof VerifyProfilePSD2ResponseSchema>

export const VerificationProfileRecordTypeSchema = Type.Literal('verification_profile', {
  ref: 'VerificationProfileRecordType',
  description: 'The possible verification profile record types.',
  examples: ['verification_profile'],
})

export type VerificationProfileRecordType = Static<typeof VerificationProfileRecordTypeSchema>

export const VerifyProfileSMSResponseSchema = Type.Object(
  {
    default_verification_timeout_secs: Type.Optional(
      Type.Integer({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      }),
    ),
    messaging_enabled: Type.Optional(
      Type.Boolean({
        description: 'Enables SMS text messaging for the Verify profile.',
        examples: [true],
      }),
    ),
    messaging_template: Type.Optional(
      Type.String({
        description:
          'Optionally sets a messaging text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
        examples: ['Hello, this is the Acme Inc verification code you requested: {code}.'],
      }),
    ),
    rcs_enabled: Type.Optional(
      Type.Boolean({
        description: 'Enables RCS messaging for the Verify profile.',
        examples: [true],
      }),
    ),
    vsms_enabled: Type.Optional(
      Type.Boolean({ description: 'Enables VSMS for the Verify profile.', examples: [true] }),
    ),
  },
  { ref: 'VerifyProfileSMSResponse' },
)

export type VerifyProfileSMSResponse = Static<typeof VerifyProfileSMSResponseSchema>

export const VerifyProfileWhatsappResponseSchema = Type.Object(
  {
    app_name: Type.Optional(
      Type.String({
        description:
          'The name that identifies the application requesting 2fa in the verification message.',
        examples: ['Example Secure App'],
      }),
    ),
    default_verification_timeout_secs: Type.Optional(
      Type.Integer({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      }),
    ),
  },
  { ref: 'VerifyProfileWhatsappResponse' },
)

export type VerifyProfileWhatsappResponse = Static<typeof VerifyProfileWhatsappResponseSchema>

export const VerifyProfileResponseSchema = Type.Object(
  {
    call: Type.Optional(VerifyProfileCallResponseSchema),
    created_at: Type.Optional(Type.String({ examples: ['2020-09-14T17:03:32.965812'] })),
    flashcall: Type.Optional(VerifyProfileFlashcallResponseSchema),
    id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
    ),
    language: Type.Optional(Type.String({ examples: ['en-US'] })),
    name: Type.Optional(Type.String({ examples: ['Test Profile'] })),
    psd2: Type.Optional(VerifyProfilePSD2ResponseSchema),
    record_type: Type.Optional(VerificationProfileRecordTypeSchema),
    sms: Type.Optional(VerifyProfileSMSResponseSchema),
    updated_at: Type.Optional(Type.String({ examples: ['2020-09-14T17:03:32.965812'] })),
    webhook_failover_url: Type.Optional(
      Type.String({ examples: ['http://example.com/webhook/failover'] }),
    ),
    webhook_url: Type.Optional(Type.String({ examples: ['http://example.com/webhook'] })),
    whatsapp: Type.Optional(VerifyProfileWhatsappResponseSchema),
  },
  { ref: 'VerifyProfileResponse' },
)

export type VerifyProfileResponse = Static<typeof VerifyProfileResponseSchema>

export const ListVerifyProfilesResponseSchema = Type.Object(
  { data: Type.Array(VerifyProfileResponseSchema), meta: MetaSchema },
  { ref: 'ListVerifyProfilesResponse', description: 'A paginated list of Verify profiles' },
)

export type ListVerifyProfilesResponse = Static<typeof ListVerifyProfilesResponseSchema>

export const ManagedAccountBalanceSchema = Type.Object(
  {
    available_credit: Type.Optional(
      Type.String({
        description: 'Available amount to spend (balance + credit limit)',
        examples: ['400.00'],
      }),
    ),
    balance: Type.Optional(
      Type.String({ description: "The account's current balance.", examples: ['300.00'] }),
    ),
    credit_limit: Type.Optional(
      Type.String({ description: "The account's credit limit.", examples: ['100.00'] }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'The ISO 4217 currency identifier.', examples: ['USD'] }),
    ),
    record_type: Type.Optional(
      Type.Literal('balance', {
        description: 'Identifies the type of the resource.',
        examples: ['balance'],
      }),
    ),
  },
  {
    ref: 'ManagedAccountBalance',
    examples: [
      {
        available_credit: '400.00',
        balance: '300.00',
        credit_limit: '100.00',
        currency: 'USD',
        record_type: 'balance',
      },
    ],
  },
)

export type ManagedAccountBalance = Static<typeof ManagedAccountBalanceSchema>

export const ManagedAccountSchema = Type.Object(
  {
    api_key: Type.String({
      description: "The managed account's V2 API access key",
      examples: ['KEY0174227C1D16D1B180A8FF742AD37F70_1bA4vlJKHpZcJGaSXaadFu'],
    }),
    api_token: Type.String({
      description: "The managed account's V1 API token",
      examples: ['x6oexQNHTs-fZ7-QsDMOeg'],
    }),
    api_user: Type.String({
      description: "The manager account's email, which serves as the V1 API user identifier",
      examples: ['managed_account@example.com'],
    }),
    balance: Type.Optional(ManagedAccountBalanceSchema),
    created_at: Type.String({
      description: 'ISO 8601 formatted date indicating when the resource was created.',
      examples: ['2018-02-02T22:25:27.521Z'],
    }),
    email: Type.String({
      format: 'email',
      description: "The managed account's email.",
      examples: ['user@example.com'],
    }),
    id: Type.String({
      description: 'Uniquely identifies the managed account.',
      examples: ['f65ceda4-6522-4ad6-aede-98de83385123'],
    }),
    manager_account_id: Type.String({
      description: 'The ID of the manager account associated with the managed account.',
      examples: ['f65ceda4-6522-4ad6-aede-98de83385123'],
    }),
    organization_name: Type.Optional(
      Type.String({
        description: 'The organization the managed account is associated with.',
        examples: ['Example Company LLC'],
      }),
    ),
    record_type: Type.Literal('managed_account', {
      description: 'Identifies the type of the resource.',
      examples: ['managed_account'],
    }),
    updated_at: Type.String({
      description: 'ISO 8601 formatted date indicating when the resource was updated.',
      examples: ['2018-02-02T22:25:27.521Z'],
    }),
  },
  { ref: 'ManagedAccount' },
)

export type ManagedAccount = Static<typeof ManagedAccountSchema>

export const MarkMessageAsReadRequestBodySchema = Type.Object(
  {
    status: Type.Optional(Type.String({ default: 'read' })),
    whatsapp_user_id: Type.String({
      description: "The user's WhatsApp ID.",
      examples: ['15125551212'],
    }),
  },
  {
    ref: 'MarkMessageAsReadRequestBody',
    examples: [{ status: 'read', whatsapp_user_id: '15125551212' }],
  },
)

export type MarkMessageAsReadRequestBody = Static<typeof MarkMessageAsReadRequestBodySchema>

export const MdrDetailReportResponseSchema = Type.Object(
  {
    connections: Type.Optional(Type.Array(Type.Integer())),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
    directions: Type.Optional(
      Type.Array(Type.Union([Type.Literal('INBOUND'), Type.Literal('OUTBOUND')])),
    ),
    end_date: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
    filters: Type.Optional(Type.Array(FilterSchema)),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Identifies the resource' })),
    profiles: Type.Optional(Type.String({ examples: ['My profile'] })),
    record_type: Type.Optional(Type.String({ examples: ['mdr_report'] })),
    record_types: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('INCOMPLETE'), Type.Literal('COMPLETED'), Type.Literal('ERRORS')]),
      ),
    ),
    report_name: Type.Optional(Type.String({ examples: ['report_name_8hvb45Gu'] })),
    report_url: Type.Optional(
      Type.String({ examples: ['http://portal.telnyx.com/downloads/report_name_8hvb45Gu.csv'] }),
    ),
    start_date: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
    status: Type.Optional(
      Type.Union([
        Type.Literal('PENDING'),
        Type.Literal('COMPLETE'),
        Type.Literal('FAILED'),
        Type.Literal('EXPIRED'),
      ]),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
  },
  { ref: 'MdrDetailReportResponse' },
)

export type MdrDetailReportResponse = Static<typeof MdrDetailReportResponseSchema>

export const MdrDeleteDetailReportResponseSchema = Type.Object(
  { data: Type.Optional(MdrDetailReportResponseSchema) },
  { ref: 'MdrDeleteDetailReportResponse' },
)

export type MdrDeleteDetailReportResponse = Static<typeof MdrDeleteDetailReportResponseSchema>

export const MdrUsageRecordSchema = Type.Object(
  {
    carrier_passthrough_fee: Type.Optional(Type.String({ examples: ['0'] })),
    connection: Type.Optional(Type.String({ examples: ['all'] })),
    cost: Type.Optional(Type.String({ examples: ['0'] })),
    currency: Type.Optional(Type.String({ examples: ['USD'] })),
    delivered: Type.Optional(Type.String({ examples: ['0'] })),
    direction: Type.Optional(Type.String({ examples: ['outbound'] })),
    message_type: Type.Optional(Type.String({ examples: ['SMS'] })),
    parts: Type.Optional(Type.String({ examples: ['0'] })),
    product: Type.Optional(Type.String({ examples: ['outbound'] })),
    profile_id: Type.Optional(Type.String({ examples: ['All'] })),
    received: Type.Optional(Type.String({ examples: ['0'] })),
    sent: Type.Optional(Type.String({ examples: ['0'] })),
    tags: Type.Optional(Type.String({ examples: ['All'] })),
    tn_type: Type.Optional(Type.String({ examples: ['TF'] })),
  },
  { ref: 'MdrUsageRecord' },
)

export type MdrUsageRecord = Static<typeof MdrUsageRecordSchema>

export const MdrUsageReportResponseSchema = Type.Object(
  {
    aggregation_type: Type.Optional(
      Type.Union([Type.Literal('NO_AGGREGATION'), Type.Literal('PROFILE'), Type.Literal('TAGS')]),
    ),
    connections: Type.Optional(Type.Array(Type.Integer())),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
    end_date: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Identifies the resource' })),
    profiles: Type.Optional(Type.String({ examples: ['My profile'] })),
    record_type: Type.Optional(Type.String({ examples: ['mdr_usage_report'] })),
    report_url: Type.Optional(
      Type.String({ examples: ['http://portal.telnyx.com/downloads/report_name_8hvb45Gu.csv'] }),
    ),
    result: Type.Optional(Type.Array(MdrUsageRecordSchema)),
    start_date: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
    status: Type.Optional(
      Type.Union([
        Type.Literal('PENDING'),
        Type.Literal('COMPLETE'),
        Type.Literal('FAILED'),
        Type.Literal('EXPIRED'),
      ]),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
  },
  { ref: 'MdrUsageReportResponse' },
)

export type MdrUsageReportResponse = Static<typeof MdrUsageReportResponseSchema>

export const MdrDeleteUsageReportsResponseSchema = Type.Object(
  { data: Type.Optional(MdrUsageReportResponseSchema) },
  { ref: 'MdrDeleteUsageReportsResponse' },
)

export type MdrDeleteUsageReportsResponse = Static<typeof MdrDeleteUsageReportsResponseSchema>

export const MdrDetailResponseSchema = Type.Object(
  {
    cld: Type.Optional(
      Type.String({
        description: 'The destination number for a call, or the callee',
        examples: ['+1555123456'],
      }),
    ),
    cli: Type.Optional(
      Type.String({
        description: 'The number associated with the person initiating the call, or the caller',
        examples: ['+1555123456'],
      }),
    ),
    cost: Type.Optional(
      Type.String({
        description: 'Final cost. Cost is calculated as rate * parts',
        examples: ['0.1'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Message sent time',
        examples: ['2020-07-01T00:00:00-06:00'],
      }),
    ),
    currency: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUD'),
          Type.Literal('CAD'),
          Type.Literal('EUR'),
          Type.Literal('GBP'),
          Type.Literal('USD'),
        ],
        { description: 'Currency of the rate and cost', examples: ['USD'] },
      ),
    ),
    direction: Type.Optional(
      Type.String({
        description: 'Direction of message - inbound or outbound.',
        examples: ['outbound'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Id of message detail record',
        examples: ['99b637f3-07fd-45ac-b9ca-b87208c24650'],
      }),
    ),
    message_type: Type.Optional(
      Type.Union([Type.Literal('SMS'), Type.Literal('MMS')], {
        description: 'Type of message',
        examples: ['SMS'],
      }),
    ),
    parts: Type.Optional(
      Type.Number({
        description:
          'Number of parts this message has. Max number of character is 160. If message contains more characters then that it will be broken down in multiple parts',
        examples: [2],
      }),
    ),
    profile_name: Type.Optional(
      Type.String({
        description:
          'Configured profile name. New profiles can be created and configured on Telnyx portal',
        examples: ['configured-profile-name'],
      }),
    ),
    rate: Type.Optional(
      Type.String({ description: 'Rate applied to the message', examples: ['0.05'] }),
    ),
    record_type: Type.Optional(Type.String({ examples: ['mdr_report'] })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('GW_TIMEOUT'),
          Type.Literal('DELIVERED'),
          Type.Literal('DLR_UNCONFIRMED'),
          Type.Literal('DLR_TIMEOUT'),
          Type.Literal('RECEIVED'),
          Type.Literal('GW_REJECT'),
          Type.Literal('FAILED'),
        ],
        { description: 'Message status', examples: ['DELIVERED'] },
      ),
    ),
  },
  { ref: 'MdrDetailResponse' },
)

export type MdrDetailResponse = Static<typeof MdrDetailResponseSchema>

export const MdrGetDetailReportByIdResponseSchema = Type.Object(
  { data: Type.Optional(MdrDetailReportResponseSchema) },
  { ref: 'MdrGetDetailReportByIdResponse' },
)

export type MdrGetDetailReportByIdResponse = Static<typeof MdrGetDetailReportByIdResponseSchema>

export const MdrGetDetailReportResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(MdrDetailReportResponseSchema)),
    meta: Type.Optional(PaginationMetaSchema),
  },
  { ref: 'MdrGetDetailReportResponse' },
)

export type MdrGetDetailReportResponse = Static<typeof MdrGetDetailReportResponseSchema>

export const MdrGetDetailResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(MdrDetailResponseSchema)),
    meta: Type.Optional(PaginationMetaSchema),
  },
  { ref: 'MdrGetDetailResponse' },
)

export type MdrGetDetailResponse = Static<typeof MdrGetDetailResponseSchema>

export const MdrGetSyncUsageReportResponseSchema = Type.Object(
  { data: Type.Optional(MdrUsageReportResponseSchema) },
  { ref: 'MdrGetSyncUsageReportResponse' },
)

export type MdrGetSyncUsageReportResponse = Static<typeof MdrGetSyncUsageReportResponseSchema>

export const MdrGetUsageReportsByIdResponseSchema = Type.Object(
  { data: Type.Optional(MdrUsageReportResponseSchema) },
  { ref: 'MdrGetUsageReportsByIdResponse' },
)

export type MdrGetUsageReportsByIdResponse = Static<typeof MdrGetUsageReportsByIdResponseSchema>

export const MdrGetUsageReportsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(MdrUsageReportResponseSchema)),
    meta: Type.Optional(PaginationMetaSchema),
  },
  { ref: 'MdrGetUsageReportsResponse' },
)

export type MdrGetUsageReportsResponse = Static<typeof MdrGetUsageReportsResponseSchema>

export const MessageBodySchema = Type.Object(
  {
    message_body: Type.Optional(
      Type.String({
        description: 'Text of the message. This is available only for last 7 days',
        examples: ['This is message text'],
      }),
    ),
    record_type: Type.Optional(
      Type.String({ examples: ['message_body'], default: 'message_body' }),
    ),
  },
  { ref: 'MessageBody' },
)

export type MessageBody = Static<typeof MessageBodySchema>

export const MdrMessageBodyResponseSchema = Type.Object(
  { data: Type.Optional(MessageBodySchema) },
  { ref: 'MdrMessageBodyResponse' },
)

export type MdrMessageBodyResponse = Static<typeof MdrMessageBodyResponseSchema>

export const MdrPostDetailReportRequestSchema = Type.Object(
  {
    connections: Type.Optional(Type.Array(Type.Integer())),
    directions: Type.Optional(
      Type.Array(Type.Union([Type.Literal('INBOUND'), Type.Literal('OUTBOUND')])),
    ),
    end_date: Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
    filters: Type.Optional(Type.Array(FilterSchema)),
    include_message_body: Type.Optional(Type.Boolean({ examples: [true] })),
    profiles: Type.Optional(Type.String({ examples: ['My profile'] })),
    record_types: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('INCOMPLETE'), Type.Literal('COMPLETED'), Type.Literal('ERRORS')]),
      ),
    ),
    report_name: Type.Optional(Type.String()),
    start_date: Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
  },
  { ref: 'MdrPostDetailReportRequest' },
)

export type MdrPostDetailReportRequest = Static<typeof MdrPostDetailReportRequestSchema>

export const MdrPostDetailReportResponseSchema = Type.Object(
  { data: Type.Optional(MdrDetailReportResponseSchema) },
  { ref: 'MdrPostDetailReportResponse' },
)

export type MdrPostDetailReportResponse = Static<typeof MdrPostDetailReportResponseSchema>

export const MdrPostUsageReportRequestSchema = Type.Object(
  {
    aggregation_type: Type.Union([
      Type.Literal('NO_AGGREGATION'),
      Type.Literal('PROFILE'),
      Type.Literal('TAGS'),
    ]),
    end_date: Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
    profiles: Type.Optional(Type.String({ examples: ['My profile'] })),
    start_date: Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
  },
  { ref: 'MdrPostUsageReportRequest' },
)

export type MdrPostUsageReportRequest = Static<typeof MdrPostUsageReportRequestSchema>

export const MdrPostUsageReportsResponseSchema = Type.Object(
  { data: Type.Optional(MdrUsageReportResponseSchema) },
  { ref: 'MdrPostUsageReportsResponse' },
)

export type MdrPostUsageReportsResponse = Static<typeof MdrPostUsageReportsResponseSchema>

export const MediaFeaturesSchema = Type.Object(
  {
    accept_any_rtp_packets_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, Telnyx will accept RTP packets from any customer-side IP address and port, not just those to which Telnyx is sending RTP.',
        default: false,
      }),
    ),
    media_handling_mode: Type.Optional(
      Type.Union([Type.Literal('default'), Type.Literal('proxy')], {
        description:
          'Controls how media is handled for the phone number. default: media routed through Telnyx with transcode support. proxy: media routed through Telnyx with no transcode support.',
        default: 'default',
      }),
    ),
    rtp_auto_adjust_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When RTP Auto-Adjust is enabled, the destination RTP address port will be automatically changed to match the source of the incoming RTP packets.',
        default: true,
      }),
    ),
    t38_fax_gateway_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Controls whether Telnyx will accept a T.38 re-INVITE for this phone number. Note that Telnyx will not send a T.38 re-INVITE; this option only controls whether one will be accepted.',
        default: false,
      }),
    ),
  },
  {
    ref: 'MediaFeatures',
    description: 'The media features settings for a phone number.',
    examples: [
      {
        accept_any_rtp_packets_enabled: true,
        media_handling_mode: 'default',
        rtp_auto_adjust_enabled: true,
        t38_fax_gateway_enabled: true,
      },
    ],
  },
)

export type MediaFeatures = Static<typeof MediaFeaturesSchema>

export const MediaRequestBodySchema = Type.Object(
  {
    media_content_type: Type.String({ description: 'The content-type of the uplaoded media.' }),
    upload_file: Type.String({ description: 'The media to store with WhatsApp.' }),
    whatsapp_user_id: Type.String({ description: "The user's WhatsApp ID." }),
  },
  { ref: 'MediaRequestBody', description: '' },
)

export type MediaRequestBody = Static<typeof MediaRequestBodySchema>

export const MediaResourceSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date of when the media resource was created',
        examples: ['2019-01-23T18:10:02.574Z'],
      }),
    ),
    expires_at: Type.Optional(
      Type.String({
        description:
          'ISO 8601 formatted date of when the media resource will expire and be deleted.',
        examples: ['2020-01-23T18:10:02.574Z'],
      }),
    ),
    media_name: Type.Optional(
      Type.String({ description: 'Uniquely identifies a media resource.' }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date of when the media resource was last updated',
        examples: ['2019-01-23T18:10:02.574Z'],
      }),
    ),
  },
  {
    ref: 'MediaResource',
    examples: [
      {
        created_at: '2019-01-23T18:10:02.574Z',
        expires_at: '2020-01-23T18:10:02.574Z',
        media_name: 'f5586561-8ff0-4291-a0ac-84fe544797bd',
        updated_at: '2019-01-23T18:10:02.574Z',
      },
    ],
  },
)

export type MediaResource = Static<typeof MediaResourceSchema>

export const MessageSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    record_type: Type.Optional(
      Type.Literal('whatsapp_message_id', {
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Message',
    description: '',
    examples: [{ id: 'gBEGkYiEB1VXAglK1ZEqA1YKPrU', record_type: 'whatsapp_message_id' }],
  },
)

export type Message = Static<typeof MessageSchema>

export const MessagingFeatureSetSchema = Type.Union([
  Type.Object(
    {
      domestic_two_way: Type.Boolean({
        description: 'Send messages to and receive messages from numbers in the same country.',
      }),
      international_inbound: Type.Boolean({
        description: 'Receive messages from numbers in other countries.',
      }),
      international_outbound: Type.Boolean({
        description: 'Send messages to numbers in other countries.',
      }),
    },
    {
      ref: 'MessagingFeatureSet',
      description:
        'The set of features available for a specific messaging use case (SMS or MMS). Features\ncan vary depending on the characteristics the phone number, as well as its current\nproduct configuration.\n',
      examples: [
        { domestic_two_way: true, international_inbound: false, international_outbound: true },
      ],
    },
  ),
  Type.Null(),
])

export type MessagingFeatureSet = Static<typeof MessagingFeatureSetSchema>

export const MessagingHostedNumberOrderSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Resource unique identifier.', readOnly: true }),
    ),
    messaging_profile_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Automatically associate the number with this messaging profile ID when the order is complete.',
        }),
        Type.Null(),
      ]),
    ),
    phone_numbers: Type.Optional(Type.Array(HostedNumberSchema)),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['messaging_hosted_number_order'],
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('failed'), Type.Literal('pending'), Type.Literal('successful')]),
    ),
  },
  {
    ref: 'MessagingHostedNumberOrder',
    examples: [
      {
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
    ],
  },
)

export type MessagingHostedNumberOrder = Static<typeof MessagingHostedNumberOrderSchema>

export const MessagingProfileSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Specifies whether the messaging profile is enabled or not.' }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'A user friendly name for the messaging profile.' }),
    ),
    number_pool_settings: Type.Optional(NumberPoolSettingsSchema),
    record_type: Type.Optional(
      Type.Literal('messaging_profile', {
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
    url_shortener_settings: Type.Optional(UrlShortenerSettingsSchema),
    v1_secret: Type.Optional(
      Type.String({ description: 'Secret used to authenticate with v1 endpoints.' }),
    ),
    webhook_api_version: Type.Optional(
      Type.Union([Type.Literal('1'), Type.Literal('2'), Type.Literal('2010-04-01')], {
        description:
          'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
      }),
    ),
    webhook_failover_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
        }),
        Type.Null(),
      ]),
    ),
    webhook_url: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The URL where webhooks related to this messaging profile will be sent.',
        }),
        Type.Null(),
      ]),
    ),
    whitelisted_destinations: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({ pattern: '^[A-Z]{2}$', description: 'ISO 3166-1 alpha-2 country code.' }),
          {
            description:
              'Destinations to which the messaging profile is allowed to send. If set to `null`, all destinations will be allowed. Setting a value of `["*"]` has the equivalent effect. The elements in the list must be valid ISO 3166-1 alpha-2 country codes.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'MessagingProfile',
    examples: [
      {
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
    ],
  },
)

export type MessagingProfile = Static<typeof MessagingProfileSchema>

export const MessagingProfileMessageTypeMetricsSchema = Type.Object(
  {
    delivered: Type.Optional(
      Type.Number({
        description: 'The number of outbound messages successfully delivered.',
        readOnly: true,
      }),
    ),
    label: Type.Optional(Type.String({ description: 'The metric type.', readOnly: true })),
    outbound_error_ratio: Type.Optional(
      Type.Number({
        description: 'The ratio of outbound messages sent that resulted in errors.',
        readOnly: true,
      }),
    ),
    received: Type.Optional(
      Type.Number({ description: 'The number of inbound messages received.', readOnly: true }),
    ),
    sent: Type.Optional(
      Type.Number({ description: 'The number of outbound messages sent.', readOnly: true }),
    ),
  },
  {
    ref: 'MessagingProfileMessageTypeMetrics',
    examples: [{ delivered: 990, errors: 0.01, label: 'longcode', received: 750, sent: 1000 }],
  },
)

export type MessagingProfileMessageTypeMetrics = Static<
  typeof MessagingProfileMessageTypeMetricsSchema
>

export const MessagingProfileDetailedMetricSchema = Type.Object(
  {
    metrics: Type.Optional(Type.Array(MessagingProfileMessageTypeMetricsSchema)),
    timestamp: Type.Optional(
      Type.String({
        description: 'The timestamp of the aggregated data.',
        examples: ['2019-01-23T18:10:02.574Z'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'MessagingProfileDetailedMetric' },
)

export type MessagingProfileDetailedMetric = Static<typeof MessagingProfileDetailedMetricSchema>

export const MessagingProfileHighLevelMetricsSchema = Type.Object(
  {
    inbound: Type.Optional(
      Type.Object({
        received: Type.Optional(
          Type.Number({ description: 'The number of inbound messages received.', readOnly: true }),
        ),
      }),
    ),
    messaging_profile_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        readOnly: true,
      }),
    ),
    outbound: Type.Optional(
      Type.Object({
        delivered: Type.Optional(
          Type.Number({
            description: 'The number of outbound messages successfully delivered.',
            readOnly: true,
          }),
        ),
        error_ratio: Type.Optional(
          Type.Number({
            description: 'The ratio of messages sent that resulted in errors.',
            readOnly: true,
          }),
        ),
        sent: Type.Optional(
          Type.Number({ description: 'The number of outbound messages sent.', readOnly: true }),
        ),
      }),
    ),
    phone_numbers: Type.Optional(
      Type.Number({
        description: 'The number of phone numbers associated with the messaging profile.',
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('messaging_profile_metrics', {
        description: 'Identifies the type of the resource.',
        examples: ['messaging_profile_metrics'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'MessagingProfileHighLevelMetrics',
    examples: [
      {
        inbound: { received: 850 },
        messaging_profile_id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        outbound: { delivered: 990, errors: 0.01, sent: 1000 },
        phone_numbers: 250,
        record_type: 'messaging_profile_metrics',
      },
    ],
  },
)

export type MessagingProfileHighLevelMetrics = Static<typeof MessagingProfileHighLevelMetricsSchema>

export const MessagingProfileDetailedMetricsSchema = Type.Object(
  {
    detailed: Type.Optional(Type.Array(MessagingProfileDetailedMetricSchema)),
    overview: Type.Optional(MessagingProfileHighLevelMetricsSchema),
  },
  {
    ref: 'MessagingProfileDetailedMetrics',
    examples: [
      {
        detailed: [
          {
            metrics: [
              { delivered: 990, errors: 0.01, label: 'longcode', received: 750, sent: 1000 },
            ],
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
    ],
  },
)

export type MessagingProfileDetailedMetrics = Static<typeof MessagingProfileDetailedMetricsSchema>

export const MessagingUrlDomainSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    record_type: Type.Optional(Type.String()),
    url_domain: Type.Optional(Type.String()),
    use_case: Type.Optional(Type.String()),
  },
  {
    ref: 'MessagingUrlDomain',
    examples: [
      {
        id: '464bd54e-a328-4b11-a131-28e6793cb6f2',
        record_type: 'messaging_url_domain',
        url_domain: 'http://example.com',
        use_case: 'test',
      },
    ],
  },
)

export type MessagingUrlDomain = Static<typeof MessagingUrlDomainSchema>

export const MetadataSchema = Type.Object(
  {
    page_number: Type.Optional(
      Type.Number({
        description: 'Current Page based on pagination settings (included when defaults are used.)',
        examples: [3],
      }),
    ),
    page_size: Type.Optional(
      Type.Number({
        description:
          'Number of results to return per page based on pagination settings (included when defaults are used.)',
        examples: [1],
      }),
    ),
    total_pages: Type.Optional(
      Type.Number({
        description: 'Total number of pages based on pagination settings',
        examples: [13],
      }),
    ),
    total_results: Type.Optional(
      Type.Number({ description: 'Total number of results', examples: [13] }),
    ),
  },
  { ref: 'Metadata' },
)

export type Metadata = Static<typeof MetadataSchema>

export const MobileOperatorNetworkSchema = Type.Object(
  {
    country_code: Type.Optional(
      Type.String({
        description: 'The mobile operator two-character (ISO 3166-1 alpha-2) origin country code.',
        examples: ['US'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      }),
    ),
    mcc: Type.Optional(
      Type.String({
        description:
          "MCC stands for Mobile Country Code. It's a three decimal digit that identifies a country.<br/><br/>\nThis code is commonly seen joined with a Mobile Network Code (MNC) in a tuple that allows identifying a carrier known as PLMN (Public Land Mobile Network) code.",
        examples: ['310'],
      }),
    ),
    mnc: Type.Optional(
      Type.String({
        description:
          "MNC stands for Mobile Network Code. It's a two to three decimal digits that identify a network.<br/><br/>\n This code is commonly seen joined with a Mobile Country Code (MCC) in a tuple that allows identifying a carrier known as PLMN (Public Land Mobile Network) code.",
        examples: ['410'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The operator network name.',
        examples: ['AT&T Mobility (USACG)'],
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['mobile_operator_network'],
        readOnly: true,
      }),
    ),
    tadig: Type.Optional(
      Type.String({
        description:
          'TADIG stands for Transferred Account Data Interchange Group. The TADIG code is a unique identifier for network operators in GSM mobile networks.',
        examples: ['USACG'],
      }),
    ),
  },
  { ref: 'MobileOperatorNetwork' },
)

export type MobileOperatorNetwork = Static<typeof MobileOperatorNetworkSchema>

export const MobileOperatorNetworkPreferencesRequestSchema = Type.Object(
  {
    mobile_operator_network_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The mobile operator network resource identification UUID.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      }),
    ),
    priority: Type.Optional(
      Type.Integer({
        description:
          'It determines what is the priority of a specific operator network that should be assumed by a SIM card when connecting to a network. The highest priority is 0, the second highest is 1 and so on.',
        examples: [0],
      }),
    ),
  },
  { ref: 'MobileOperatorNetworkPreferencesRequest', description: '' },
)

export type MobileOperatorNetworkPreferencesRequest = Static<
  typeof MobileOperatorNetworkPreferencesRequestSchema
>

export const MobileOperatorNetworksPreferencesRequestSchema = Type.Array(
  MobileOperatorNetworkPreferencesRequestSchema,
  {
    ref: 'MobileOperatorNetworksPreferencesRequest',
    description:
      'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
  },
)

export type MobileOperatorNetworksPreferencesRequest = Static<
  typeof MobileOperatorNetworksPreferencesRequestSchema
>

export const MoneySchema = Type.Object(
  {
    amount: Type.Optional(Type.String({ examples: ['0.06'] })),
    currency: Type.Optional(
      Type.Union([
        Type.Literal('AUD'),
        Type.Literal('CAD'),
        Type.Literal('EUR'),
        Type.Literal('GBP'),
        Type.Literal('USD'),
      ]),
    ),
  },
  { ref: 'Money' },
)

export type Money = Static<typeof MoneySchema>

export const NewBillingGroupSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'A name for the billing group' })) },
  { ref: 'NewBillingGroup', examples: [{ name: 'string' }] },
)

export type NewBillingGroup = Static<typeof NewBillingGroupSchema>

export const NewLedgerBillingGroupReportSchema = Type.Object(
  {
    month: Type.Optional(
      Type.Integer({ description: 'Month of the ledger billing group report', examples: [10] }),
    ),
    year: Type.Optional(
      Type.Integer({ description: 'Year of the ledger billing group report', examples: [2019] }),
    ),
  },
  { ref: 'NewLedgerBillingGroupReport', examples: [{ month: 10, year: 2019 }] },
)

export type NewLedgerBillingGroupReport = Static<typeof NewLedgerBillingGroupReportSchema>

export const NotificationChannelSchema = Type.Object(
  {
    channel_destination: Type.Optional(
      Type.String({
        description: 'The destination associated with the channel type.',
        examples: ['+13125550000'],
      }),
    ),
    channel_type_id: Type.Optional(
      Type.Union(
        [
          Type.Literal('sms'),
          Type.Literal('voice'),
          Type.Literal('email'),
          Type.Literal('webhook'),
        ],
        { description: 'A Channel Type ID' },
      ),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2019-10-15T10:07:15.527Z'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'A UUID.',
        examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'],
        readOnly: true,
      }),
    ),
    notification_profile_id: Type.Optional(
      Type.String({
        description: 'A UUID reference to the associated Notification Profile.',
        examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2019-10-15T10:07:15.527Z'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'NotificationChannel', description: 'A Notification Channel' },
)

export type NotificationChannel = Static<typeof NotificationChannelSchema>

export const NotificationEventSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2019-10-15T10:07:15.527Z'],
      }),
    ),
    enabled: Type.Optional(Type.Boolean({ examples: [true] })),
    id: Type.Optional(
      Type.String({
        description: 'A UUID.',
        examples: ['d5c395cd-9864-4609-b5e2-3f9fd4ce201a'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'A human readable name.', examples: ['Emergency Number Dialed'] }),
    ),
    notification_category: Type.Optional(Type.String({ examples: ['Calls'] })),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2019-10-15T10:07:15.527Z'],
      }),
    ),
  },
  { ref: 'NotificationEvent', description: 'An object representing the available notifications.' },
)

export type NotificationEvent = Static<typeof NotificationEventSchema>

export const NotificationEventConditionSchema = Type.Object(
  {
    allow_multiple_channels: Type.Optional(
      Type.Boolean({
        description:
          'Dictates whether a notification channel id needs to be provided when creating a notficiation setting.',
        examples: [false],
      }),
    ),
    associated_record_type: Type.Optional(
      Type.Union([Type.Literal('account'), Type.Literal('phone_number')], {
        examples: ['phone_number'],
      }),
    ),
    asynchronous: Type.Optional(
      Type.Boolean({
        description: 'Dictates whether a notification setting will take effect immediately.',
        examples: [true],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2019-10-15T10:07:15.527Z'],
      }),
    ),
    description: Type.Optional(
      Type.String({ examples: ['When emergency number dialed from phone number X'] }),
    ),
    enabled: Type.Optional(Type.Boolean({ examples: [true] })),
    id: Type.Optional(
      Type.String({
        description: 'A UUID.',
        examples: ['70c7c5cb-dce2-4124-accb-870d39dbe852'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(Type.String({ examples: ['from phone number'] })),
    notification_event_id: Type.Optional(
      Type.String({ examples: ['d5c395cd-9864-4609-b5e2-3f9fd4ce201a'] }),
    ),
    parameters: Type.Optional(
      Type.Array(
        Type.Object({
          data_type: Type.Optional(Type.String({ examples: ['string'] })),
          name: Type.Optional(Type.String({ examples: ['phone_number'] })),
          optional: Type.Optional(Type.Boolean({ examples: [false] })),
        }),
      ),
    ),
    supported_channels: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Dictates the supported notification channel types that can be emitted.',
        examples: [['webhook', 'sms', 'email', 'voice']],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2019-10-15T10:07:15.527Z'],
      }),
    ),
  },
  { ref: 'NotificationEventCondition' },
)

export type NotificationEventCondition = Static<typeof NotificationEventConditionSchema>

export const NotificationProfileSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2019-10-15T10:07:15.527Z'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'A UUID.',
        examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(Type.String({ description: 'A human readable name.' })),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2019-10-15T10:07:15.527Z'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'NotificationProfile', description: 'A Collection of Notification Channels' },
)

export type NotificationProfile = Static<typeof NotificationProfileSchema>

export const NotificationSettingSchema = Type.Object(
  {
    associated_record_type: Type.Optional(
      Type.String({ examples: ['phone_number'], readOnly: true }),
    ),
    associated_record_type_value: Type.Optional(
      Type.String({ examples: ['+13125550000'], readOnly: true }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2019-10-15T10:07:15.527Z'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'A UUID.',
        examples: ['8eb5b5f9-5893-423c-9f15-b487713d44d4'],
        readOnly: true,
      }),
    ),
    notification_channel_id: Type.Optional(
      Type.String({
        description: 'A UUID reference to the associated Notification Channel.',
        examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'],
      }),
    ),
    notification_event_condition_id: Type.Optional(
      Type.String({
        description: 'A UUID reference to the associated Notification Event Condition.',
        examples: ['70c7c5cb-dce2-4124-accb-870d39dbe852'],
      }),
    ),
    notification_profile_id: Type.Optional(
      Type.String({
        description: 'A UUID reference to the associated Notification Profile.',
        examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'],
      }),
    ),
    parameters: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(Type.String({ examples: ['phone_number'] })),
          value: Type.Optional(Type.String({ examples: ['+13125550000'] })),
        }),
      ),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('enabled'),
          Type.Literal('enable-received'),
          Type.Literal('enable-pending'),
          Type.Literal('enable-submtited'),
          Type.Literal('delete-received'),
          Type.Literal('delete-pending'),
          Type.Literal('delete-submitted'),
          Type.Literal('deleted'),
        ],
        {
          description: 'Most preferences apply immediately; however, other may needs to propagate.',
          examples: ['enable-received'],
          readOnly: true,
        },
      ),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2019-10-15T10:07:15.527Z'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'NotificationSetting' },
)

export type NotificationSetting = Static<typeof NotificationSettingSchema>

export const NumberBlockOrderSchema = Type.Object(
  {
    connection_id: Type.Optional(
      Type.String({
        description:
          'Identifies the connection associated to all numbers in the phone number block.',
        examples: ['346789098765567'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'An ISO 8901 datetime string denoting when the number order was created.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
    customer_reference: Type.Optional(
      Type.String({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
        readOnly: true,
      }),
    ),
    messaging_profile_id: Type.Optional(
      Type.String({
        description:
          'Identifies the messaging profile associated to all numbers in the phone number block.',
        examples: ['abc85f64-5717-4562-b3fc-2c9600'],
      }),
    ),
    phone_numbers_count: Type.Optional(
      Type.Integer({
        description: 'The count of phone numbers in the number order.',
        examples: [1],
        readOnly: true,
      }),
    ),
    range: Type.Optional(
      Type.Integer({
        description: 'The phone number range included in the block.',
        examples: [10],
      }),
    ),
    record_type: Type.Optional(Type.String({ examples: ['number_block_order'], readOnly: true })),
    requirements_met: Type.Optional(
      Type.Boolean({
        description: 'True if all requirements are met for every phone number, false otherwise.',
        examples: [true],
        readOnly: true,
      }),
    ),
    starting_number: Type.Optional(
      Type.String({ description: 'Starting phone number block', examples: ['+19705555000'] }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('pending'), Type.Literal('success'), Type.Literal('failure')], {
        description: 'The status of the order.',
        examples: ['success'],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'An ISO 8901 datetime string for when the number order was updated.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'NumberBlockOrder',
    examples: [
      {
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
    ],
  },
)

export type NumberBlockOrder = Static<typeof NumberBlockOrderSchema>

export const NumberHealthMetricsSchema = Type.Object(
  {
    inbound_outbound_ratio: Type.Number({
      description: 'The ratio of messages received to the number of messages sent.',
    }),
    message_count: Type.Integer({
      description: 'The number of messages analyzed for the health metrics.',
    }),
    spam_ratio: Type.Number({
      description: 'The ratio of messages blocked for spam to the number of messages attempted.',
    }),
    success_ratio: Type.Number({
      description:
        'The ratio of messages sucessfully delivered to the number of messages attempted.',
    }),
  },
  {
    ref: 'NumberHealthMetrics',
    description:
      "High level health metrics about the number and it's messaging sending patterns.\n",
    examples: [{ inbound_outbound_ratio: 1, message_count: 10, spam_ratio: 10, success_ratio: 2 }],
  },
)

export type NumberHealthMetrics = Static<typeof NumberHealthMetricsSchema>

export const PortabilitySchema = Type.Object(
  {
    altspid: Type.Optional(
      Type.String({
        description:
          'Alternative SPID (Service Provider ID). Often used when a carrier is using a number from another carrier',
        examples: ['073H'],
      }),
    ),
    altspid_carrier_name: Type.Optional(
      Type.String({ description: 'Alternative service provider name', examples: ['Telnyx/4'] }),
    ),
    altspid_carrier_type: Type.Optional(
      Type.String({ description: 'Alternative service provider type', examples: ['3'] }),
    ),
    city: Type.Optional(
      Type.String({
        description:
          'City name extracted from the locality in the Local Exchange Routing Guide (LERG) database',
        examples: ['WAUKEGAN'],
      }),
    ),
    line_type: Type.Optional(Type.String({ description: 'Type of number', examples: ['voip'] })),
    lrn: Type.Optional(
      Type.String({
        description: 'Local Routing Number, if assigned to the requested phone number',
        examples: ['2245701999'],
      }),
    ),
    ocn: Type.Optional(
      Type.String({
        description:
          'Operating Company Name (OCN) as per the Local Exchange Routing Guide (LERG) database',
        examples: ['073H'],
      }),
    ),
    ported_date: Type.Optional(
      Type.String({
        description: 'ISO-formatted date when the requested phone number has been ported',
        examples: ['2017-10-20'],
      }),
    ),
    ported_status: Type.Optional(
      Type.Union([Type.Literal('Y'), Type.Literal('N'), Type.Literal('')], {
        description: 'Indicates whether or not the requested phone number has been ported',
        examples: ['Y'],
      }),
    ),
    spid: Type.Optional(
      Type.String({ description: 'SPID (Service Provider ID)', examples: ['073H'] }),
    ),
    spid_carrier_name: Type.Optional(
      Type.String({ description: 'Service provider name', examples: ['Telnyx/4'] }),
    ),
    spid_carrier_type: Type.Optional(
      Type.String({ description: 'Service provider type', examples: ['3'] }),
    ),
    state: Type.Optional(Type.String({ examples: ['Illinois'] })),
  },
  { ref: 'Portability' },
)

export type Portability = Static<typeof PortabilitySchema>

export const NumberLookupRecordSchema = Type.Object(
  {
    caller_name: Type.Optional(CallerNameSchema),
    carrier: Type.Optional(CarrierSchema),
    country_code: Type.Optional(
      Type.String({
        description: 'Region code that matches the specific country calling code',
        examples: ['US'],
      }),
    ),
    fraud: Type.Optional(Type.String({ description: 'Unused', examples: [null] })),
    national_format: Type.Optional(
      Type.String({
        description:
          'Hyphen-separated national number, preceded by the national destination code (NDC), with a 0 prefix, if an NDC is found',
        examples: ['(0312) 945-7420'],
      }),
    ),
    phone_number: Type.Optional(
      Type.String({ description: 'E164-formatted phone number', examples: ['+13129457420'] }),
    ),
    portability: Type.Optional(PortabilitySchema),
    record_type: Type.Optional(
      Type.String({ description: 'Identifies the type of record', examples: ['number_lookup'] }),
    ),
  },
  { ref: 'NumberLookupRecord' },
)

export type NumberLookupRecord = Static<typeof NumberLookupRecordSchema>

export const NumberOrderSchema = Type.Object(
  {
    billing_group_id: Type.Optional(
      Type.String({
        description: 'Identifies the messaging profile associated with the phone number.',
        examples: ['abc85f64-5717-4562-b3fc-2c9600'],
      }),
    ),
    connection_id: Type.Optional(
      Type.String({
        description: 'Identifies the connection associated with this phone number.',
        examples: ['346789098765567'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'An ISO 8901 datetime string denoting when the number order was created.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
    customer_reference: Type.Optional(
      Type.String({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
        readOnly: true,
      }),
    ),
    messaging_profile_id: Type.Optional(
      Type.String({
        description: 'Identifies the messaging profile associated with the phone number.',
        examples: ['abc85f64-5717-4562-b3fc-2c9600'],
      }),
    ),
    phone_numbers_count: Type.Optional(
      Type.Integer({
        description: 'The count of phone numbers in the number order.',
        examples: [1],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(Type.String({ examples: ['number_order'], readOnly: true })),
    requirements_met: Type.Optional(
      Type.Boolean({
        description: 'True if all requirements are met for every phone number, false otherwise.',
        examples: [true],
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('pending'), Type.Literal('success'), Type.Literal('failure')], {
        description: 'The status of the order.',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'An ISO 8901 datetime string for when the number order was updated.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'NumberOrder' },
)

export type NumberOrder = Static<typeof NumberOrderSchema>

export const NumberOrderBlockEventSchema = Type.Object(
  { data: Type.Optional(NumberBlockOrderSchema) },
  { ref: 'NumberOrderBlockEvent' },
)

export type NumberOrderBlockEvent = Static<typeof NumberOrderBlockEventSchema>

export const NumberOrderDocumentSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description:
          'An ISO 8901 datetime string denoting when the number order document was uploaded.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
    customer_reference: Type.Optional(
      Type.String({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      }),
    ),
    file_id: Type.Optional(
      Type.String({
        description: 'The id of the file to associate as a number order document.',
        examples: ['1e3c5822-0362-4702-8e46-5a129f0d3976'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['387d1e31-a218-4375-8151-103f2d5e2d2c'],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(
      Type.String({ examples: ['number_order_document'], readOnly: true }),
    ),
    requirement_type: Type.Optional(
      Type.Union(
        [Type.Literal('address_proof'), Type.Literal('identification'), Type.Literal('reg_form')],
        { readOnly: true },
      ),
    ),
    requirements_id: Type.Optional(
      Type.String({
        description: 'Unique id for a requirement.',
        examples: ['36aaf27d-986b-493c-bd1b-de16af2e4292'],
      }),
    ),
  },
  {
    ref: 'NumberOrderDocument',
    examples: [
      {
        created_at: '2018-01-01T00:00:00.000000Z',
        customer_reference: 'MY REF 001',
        file_id: '1e3c5822-0362-4702-8e46-5a129f0d3976',
        id: '387d1e31-a218-4375-8151-103f2d5e2d2c',
        record_type: 'number_order_document',
        requirement_type: 'address_proof',
        requirements_id: '36aaf27d-986b-493c-bd1b-de16af2e4292',
      },
    ],
  },
)

export type NumberOrderDocument = Static<typeof NumberOrderDocumentSchema>

export const NumberOrderPhoneNumberSchema = Type.Object(
  {
    country_code: Type.Optional(Type.String({ examples: ['US'] })),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['dc8e4d67-33a0-4cbb-af74-7b58f05bd494'],
        readOnly: true,
      }),
    ),
    order_request_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['dc8e4d67-33a0-4cbb-af74-7b58f05bd495'] }),
    ),
    phone_number: Type.Optional(Type.String({ examples: ['+19705555098'] })),
    phone_number_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('local'),
          Type.Literal('toll-free'),
          Type.Literal('mobile'),
          Type.Literal('national'),
          Type.Literal('shared-cost'),
        ],
        { examples: ['local'] },
      ),
    ),
    record_type: Type.Optional(
      Type.String({ examples: ['number_order_phone_number'], readOnly: true }),
    ),
    regulatory_requirements: Type.Optional(Type.Array(PhoneNumberRegulatoryRequirementSchema)),
    requirements_met: Type.Optional(
      Type.Boolean({
        description: 'True if all requirements are met for a phone number, false otherwise.',
        examples: [true],
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('pending'), Type.Literal('success'), Type.Literal('failure')], {
        description: 'The status of the phone number in the order.',
        readOnly: true,
      }),
    ),
    sub_number_order_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['dc8e4d67-33a0-4cbb-af74-7b58f05bd496'] }),
    ),
  },
  { ref: 'NumberOrderPhoneNumber' },
)

export type NumberOrderPhoneNumber = Static<typeof NumberOrderPhoneNumberSchema>

export const NumberOrderWithPhoneNumbersSchema = Type.Intersect(
  [NumberOrderSchema, Type.Object({ phone_numbers: Type.Optional(Type.Array(PhoneNumberSchema)) })],
  { ref: 'NumberOrderWithPhoneNumbers' },
)

export type NumberOrderWithPhoneNumbers = Static<typeof NumberOrderWithPhoneNumbersSchema>

export const NumberOrderedSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.String({
        description: 'The type of event being delivered.',
        examples: ['number_order.complete'],
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Identifies the type of resource.' }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
      }),
    ),
    payload: Type.Optional(NumberOrderSchema),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  { ref: 'NumberOrdered' },
)

export type NumberOrdered = Static<typeof NumberOrderedSchema>

export const NumberOrderedEventSchema = Type.Object(
  { data: Type.Optional(NumberOrderedSchema) },
  { ref: 'NumberOrderedEvent' },
)

export type NumberOrderedEvent = Static<typeof NumberOrderedEventSchema>

export const NumberReservationSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description:
          'An ISO 8901 datetime string denoting when the numbers reservation was created.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
    customer_reference: Type.Optional(
      Type.String({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
        readOnly: true,
      }),
    ),
    phone_numbers: Type.Optional(Type.Array(ReservedPhoneNumberSchema)),
    record_type: Type.Optional(Type.String({ examples: ['number_reservation'], readOnly: true })),
    status: Type.Optional(
      Type.Union([Type.Literal('pending'), Type.Literal('success'), Type.Literal('failure')], {
        description: 'The status of the entire reservation.',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'An ISO 8901 datetime string for when the number reservation was updated.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'NumberReservation',
    examples: [
      {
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
    ],
  },
)

export type NumberReservation = Static<typeof NumberReservationSchema>

export const OutboundMessagePayloadSchema = Type.Object(
  {
    completed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the message was finalized.',
      }),
    ),
    cost: Type.Optional(
      Type.Union([
        Type.Object({
          amount: Type.Optional(
            Type.String({ description: 'The amount deducted from your account.' }),
          ),
          currency: Type.Optional(
            Type.String({ description: 'The ISO 4217 currency identifier.' }),
          ),
        }),
        Type.Null(),
      ]),
    ),
    direction: Type.Optional(
      Type.Literal('outbound', {
        description:
          'The direction of the message. Inbound messages are sent to you whereas outbound messages are sent from you.',
        examples: ['outbound'],
      }),
    ),
    encoding: Type.Optional(
      Type.String({ description: 'Encoding scheme used for the message body.' }),
    ),
    errors: Type.Optional(
      Type.Array(ErrorSchema, {
        description:
          'These errors may point at addressees when referring to unsuccessful/unconfirmed delivery statuses.',
      }),
    ),
    from: Type.Optional(
      Type.Object({
        carrier: Type.Optional(Type.String({ description: 'The carrier of the receiver.' })),
        line_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('Wireline'),
              Type.Literal('Wireless'),
              Type.Literal('VoWiFi'),
              Type.Literal('VoIP'),
              Type.Literal('Pre-Paid Wireless'),
              Type.Literal(''),
            ],
            { description: 'The line-type of the receiver.' },
          ),
        ),
        phone_number: Type.Optional(
          Type.String({
            description:
              'Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short code).',
          }),
        ),
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Identifies the type of resource.' }),
    ),
    media: Type.Optional(
      Type.Array(
        Type.Object({
          content_type: Type.Optional(
            Type.Union([
              Type.String({ description: 'The MIME type of the requested media.' }),
              Type.Null(),
            ]),
          ),
          sha256: Type.Optional(
            Type.Union([
              Type.String({ description: 'The SHA256 hash of the requested media.' }),
              Type.Null(),
            ]),
          ),
          size: Type.Optional(
            Type.Union([
              Type.Integer({ description: 'The size of the requested media.' }),
              Type.Null(),
            ]),
          ),
          url: Type.Optional(
            Type.String({ description: 'The url of the media requested to be sent.' }),
          ),
        }),
      ),
    ),
    messaging_profile_id: Type.Optional(
      Type.String({ description: 'Unique identifier for a messaging profile.' }),
    ),
    organization_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The id of the organization the messaging profile belongs to.',
      }),
    ),
    parts: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10,
        description: "Number of parts into which the message's body must be split.",
      }),
    ),
    received_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the message request was received.',
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('message', {
        description: 'Identifies the type of the resource.',
        examples: ['message'],
      }),
    ),
    sent_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the message was sent.',
      }),
    ),
    subject: Type.Optional(
      Type.Union([Type.String({ description: 'Subject of multimedia message' }), Type.Null()]),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'Tags associated with the resource.' }),
    ),
    text: Type.Optional(
      Type.String({
        description: 'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
      }),
    ),
    to: Type.Optional(
      Type.Array(
        Type.Object({
          carrier: Type.Optional(Type.String({ description: 'The carrier of the receiver.' })),
          line_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('Wireline'),
                Type.Literal('Wireless'),
                Type.Literal('VoWiFi'),
                Type.Literal('VoIP'),
                Type.Literal('Pre-Paid Wireless'),
                Type.Literal(''),
              ],
              { description: 'The line-type of the receiver.' },
            ),
          ),
          phone_number: Type.Optional(
            Type.String({
              description: 'Receiving address (+E.164 formatted phone number or short code).',
            }),
          ),
          status: Type.Optional(
            Type.Union(
              [
                Type.Literal('queued'),
                Type.Literal('sending'),
                Type.Literal('sent'),
                Type.Literal('expired'),
                Type.Literal('sending_failed'),
                Type.Literal('delivery_unconfirmed'),
                Type.Literal('delivered'),
                Type.Literal('delivery_failed'),
              ],
              { description: 'The delivery status of the message.' },
            ),
          ),
        }),
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('SMS'), Type.Literal('MMS')], {
        description: 'The type of message.',
      }),
    ),
    valid_until: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "Message must be out of the queue by this time or else it will be discarded and marked as 'sending_failed'. Once the message moves out of the queue, this field will be nulled",
        }),
        Type.Null(),
      ]),
    ),
    webhook_failover_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
        }),
        Type.Null(),
      ]),
    ),
    webhook_url: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The URL where webhooks related to this message will be sent.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'OutboundMessagePayload',
    examples: [
      {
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
    ],
  },
)

export type OutboundMessagePayload = Static<typeof OutboundMessagePayloadSchema>

export const OutboundMessageSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Union([Type.Literal('message.sent'), Type.Literal('message.finalized')], {
        description: 'The type of event being delivered.',
        examples: ['message.sent'],
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Identifies the type of resource.' }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
      }),
    ),
    payload: Type.Optional(OutboundMessagePayloadSchema),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'OutboundMessage',
    examples: [
      {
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
    ],
  },
)

export type OutboundMessage = Static<typeof OutboundMessageSchema>

export const OutboundMessageEventSchema = Type.Object(
  {
    data: Type.Optional(OutboundMessageSchema),
    meta: Type.Optional(
      Type.Object({
        attempt: Type.Optional(
          Type.Integer({
            description: 'Number of attempts to deliver the webhook event.',
            examples: [1],
          }),
        ),
        delivered_to: Type.Optional(
          Type.String({
            description: 'The webhook URL the event was delivered to.',
            examples: ['https://www.example.com/hooks'],
          }),
        ),
      }),
    ),
  },
  { ref: 'OutboundMessageEvent' },
)

export type OutboundMessageEvent = Static<typeof OutboundMessageEventSchema>

export const OutboundVoiceProfileSchema = Type.Object(
  {
    billing_group_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
          examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    call_recording: Type.Optional(OutboundCallRecordingSchema),
    concurrent_call_limit: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Must be no more than your global concurrent call limit. Null means no limit.',
          examples: [10],
        }),
        Type.Null(),
      ]),
    ),
    connections_count: Type.Optional(
      Type.Integer({
        description: 'Amount of connections associated with this outbound voice profile.',
        examples: [12],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    daily_spend_limit: Type.Optional(
      Type.String({
        description:
          'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
        examples: ['100.00'],
      }),
    ),
    daily_spend_limit_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
        examples: [true],
        default: false,
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
        examples: [true],
        default: true,
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Identifies the resource.', examples: ['1293384261075731499'] }),
    ),
    max_destination_rate: Type.Optional(
      Type.Number({
        description:
          'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
      }),
    ),
    name: Type.String({
      minLength: 3,
      description: 'A user-supplied name to help with organization.',
      examples: ['office'],
    }),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['outbound_voice_profile'],
      }),
    ),
    service_plan: Type.Optional(ServicePlanSchema),
    tags: Type.Optional(Type.Array(Type.String(), { examples: [['office-profile']] })),
    traffic_type: Type.Optional(TrafficTypeSchema),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    usage_payment_method: Type.Optional(UsagePaymentMethodSchema),
    whitelisted_destinations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
        examples: [['US', 'BR', 'AU']],
        default: ['US', 'CA'],
      }),
    ),
  },
  {
    ref: 'OutboundVoiceProfile',
    examples: [
      {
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
    ],
  },
)

export type OutboundVoiceProfile = Static<typeof OutboundVoiceProfileSchema>

export const PaginationMetaSimpleSchema = Type.Object(
  {
    page_number: Type.Optional(Type.Integer({ examples: [2] })),
    page_size: Type.Optional(Type.Integer({ examples: [25] })),
    total_pages: Type.Optional(Type.Integer({ examples: [3] })),
    total_results: Type.Optional(Type.Integer({ examples: [55] })),
  },
  { ref: 'PaginationMetaSimple' },
)

export type PaginationMetaSimple = Static<typeof PaginationMetaSimpleSchema>

export const ParticipantSchema = Type.Object(
  {
    call_control_id: Type.String({
      description: 'Call Control ID associated with the partiipant of the conference',
      examples: [
        'v2:v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ',
      ],
    }),
    call_leg_id: Type.String({
      description: 'Uniquely identifies the call leg associated with the participant',
      examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
    }),
    conference: Type.Object(
      {
        id: Type.Optional(
          Type.String({
            description: 'Uniquely identifies the conference',
            examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
          }),
        ),
        name: Type.Optional(
          Type.String({ description: 'Name of the conference', examples: ['All hands meeting'] }),
        ),
      },
      { description: 'Info about the conference that the participant is in' },
    ),
    created_at: Type.String({
      description: 'ISO 8601 formatted date of when the participant was created',
      examples: ['2019-01-23T18:10:02.574Z'],
    }),
    end_conference_on_exit: Type.Boolean({
      description:
        'Whether the conference will end and all remaining participants be hung up after the participant leaves the conference.',
      examples: [true],
    }),
    id: Type.String({
      description: 'Uniquely identifies the participant',
      examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
    }),
    muted: Type.Boolean({ description: 'Whether the participant is muted.', examples: [true] }),
    on_hold: Type.Boolean({
      description: 'Whether the participant is put on_hold.',
      examples: [true],
    }),
    record_type: Type.Literal('participant', { examples: ['participant'] }),
    soft_end_conference_on_exit: Type.Boolean({
      description: 'Whether the conference will end after the participant leaves the conference.',
      examples: [true],
    }),
    status: Type.Union([Type.Literal('joining'), Type.Literal('joined'), Type.Literal('left')], {
      description:
        'The status of the participant with respect to the lifecycle within the conference',
      examples: ['joining'],
    }),
    updated_at: Type.String({
      description: 'ISO 8601 formatted date of when the participant was last updated',
      examples: ['2019-01-23T18:10:02.574Z'],
    }),
    whisper_call_control_ids: Type.Array(Type.String(), {
      description: 'Array of unique call_control_ids the participant can whisper to..',
      examples: [
        [
          'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
          'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
        ],
      ],
    }),
  },
  {
    ref: 'Participant',
    examples: [
      {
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
    ],
  },
)

export type Participant = Static<typeof ParticipantSchema>

export const PauseRecordingRequestSchema = Type.Object(
  {
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
  },
  { ref: 'PauseRecordingRequest' },
)

export type PauseRecordingRequest = Static<typeof PauseRecordingRequestSchema>

export const PhoneNumberBlocksJobFailedOperationSchema = Type.Object(
  {
    errors: Type.Optional(Type.Array(ErrorSchema)),
    id: Type.Optional(Type.String({ description: "The phone number's ID" })),
    phone_number: Type.Optional(Type.String({ description: 'The phone number in e164 format.' })),
  },
  { ref: 'PhoneNumberBlocksJobFailedOperation' },
)

export type PhoneNumberBlocksJobFailedOperation = Static<
  typeof PhoneNumberBlocksJobFailedOperationSchema
>

export const PhoneNumberBlocksJobSuccessfulOperationSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: "The phone number's ID" })),
    phone_number: Type.Optional(Type.String({ description: 'The phone number in e164 format.' })),
  },
  { ref: 'PhoneNumberBlocksJobSuccessfulOperation' },
)

export type PhoneNumberBlocksJobSuccessfulOperation = Static<
  typeof PhoneNumberBlocksJobSuccessfulOperationSchema
>

export const PhoneNumberBlocksJobSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    etc: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'ISO 8601 formatted date indicating when the estimated time of completion of the background job.',
        readOnly: true,
      }),
    ),
    failed_operations: Type.Optional(
      Type.Array(PhoneNumberBlocksJobFailedOperationSchema, { readOnly: true }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the resource.',
        examples: ['42587e44-3a3e-46de-9255-0c9a7a1d1ec7'],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['phone_number_block_job'],
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('in_progress'),
          Type.Literal('completed'),
          Type.Literal('failed'),
        ],
        {
          description: 'Indicates the completion status of the background operation.',
          examples: ['pending'],
          readOnly: true,
          default: 'pending',
        },
      ),
    ),
    successful_operations: Type.Optional(
      Type.Array(PhoneNumberBlocksJobSuccessfulOperationSchema, { readOnly: true }),
    ),
    type: Type.Optional(
      Type.Literal('delete_phone_number_block', {
        description: 'Identifies the type of the background job.',
        examples: ['delete_phone_number_block'],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PhoneNumberBlocksJob',
    examples: [
      {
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
    ],
  },
)

export type PhoneNumberBlocksJob = Static<typeof PhoneNumberBlocksJobSchema>

export const PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema = Type.Object(
  { phone_number_block_id: Type.String() },
  {
    ref: 'PhoneNumberBlocksJobDeletePhoneNumberBlockRequest',
    examples: [{ phone_number_block_id: 'f3946371-7199-4261-9c3d-81a0d7935146' }],
  },
)

export type PhoneNumberBlocksJobDeletePhoneNumberBlockRequest = Static<
  typeof PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema
>

export const PhoneNumberDeletedDetailedSchema = Type.Object(
  {
    billing_group_id: Type.Optional(
      Type.String({
        description: 'Identifies the billing group associated with the phone number.',
      }),
    ),
    call_forwarding_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if call forwarding will be enabled for this number if forwards_to and forwarding_type are filled in. Defaults to true for backwards compatibility with APIV1 use of numbers endpoints.',
        readOnly: true,
        default: true,
      }),
    ),
    call_recording_enabled: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether call recording is enabled for this number.',
        readOnly: true,
      }),
    ),
    caller_id_name_enabled: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether caller ID is enabled for this number.',
        readOnly: true,
      }),
    ),
    cnam_listing_enabled: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether a CNAM listing is enabled for this number.',
        readOnly: true,
      }),
    ),
    connection_id: Type.Optional(
      Type.String({ description: 'Identifies the connection associated with the phone number.' }),
    ),
    connection_name: Type.Optional(
      Type.String({
        description:
          'The user-assigned name of the connection to be associated with this phone number.',
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description:
          'ISO 8601 formatted date indicating when the time it took to activate after the purchase.',
        readOnly: true,
      }),
    ),
    customer_reference: Type.Optional(
      Type.String({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      }),
    ),
    emergency_address_id: Type.Optional(
      Type.String({
        description: 'Identifies the emergency address associated with the phone number.',
        readOnly: true,
      }),
    ),
    emergency_enabled: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether emergency services are enabled for this number.',
        readOnly: true,
      }),
    ),
    external_pin: Type.Optional(
      Type.String({
        description:
          'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, Telnyx will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
      }),
    ),
    id: Type.Optional(IntIdSchema),
    messaging_profile_id: Type.Optional(
      Type.String({
        description: 'Identifies the messaging profile associated with the phone number.',
      }),
    ),
    messaging_profile_name: Type.Optional(
      Type.String({
        description: 'The name of the messaging profile associated with the phone number.',
        examples: ['regional-customers'],
      }),
    ),
    number_level_routing: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
        default: 'enabled',
      }),
    ),
    phone_number: Type.Optional(
      Type.String({
        description: 'The +E.164-formatted phone number associated with this record.',
        readOnly: true,
      }),
    ),
    phone_number_type: Type.Optional(
      Type.Union([Type.Literal('longcode'), Type.Literal('tollfree')], {
        description: "The phone number's type.",
        readOnly: true,
      }),
    ),
    purchased_at: Type.Optional(
      Type.String({
        description:
          'ISO 8601 formatted date indicating the time the request was made to purchase the number.',
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['phone_number'],
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('purchase-pending'),
          Type.Literal('purchase-failed'),
          Type.Literal('port-pending'),
          Type.Literal('port-failed'),
          Type.Literal('active'),
          Type.Literal('deleted'),
          Type.Literal('emergency-only'),
          Type.Literal('ported-out'),
          Type.Literal('port-out-pending'),
        ],
        { description: "The phone number's current status.", readOnly: true },
      ),
    ),
    t38_fax_gateway_enabled: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether T38 Fax Gateway for inbound calls to this number.',
        readOnly: true,
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of user-assigned tags to help manage the phone number.',
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PhoneNumberDeletedDetailed',
    examples: [
      {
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
    ],
  },
)

export type PhoneNumberDeletedDetailed = Static<typeof PhoneNumberDeletedDetailedSchema>

export const PhoneNumberDetailedSchema = Type.Object(
  {
    billing_group_id: Type.Optional(
      Type.String({
        description: 'Identifies the billing group associated with the phone number.',
      }),
    ),
    call_forwarding_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if call forwarding will be enabled for this number if forwards_to and forwarding_type are filled in. Defaults to true for backwards compatibility with APIV1 use of numbers endpoints.',
        readOnly: true,
        default: true,
      }),
    ),
    call_recording_enabled: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether call recording is enabled for this number.',
        readOnly: true,
      }),
    ),
    caller_id_name_enabled: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether caller ID is enabled for this number.',
        readOnly: true,
      }),
    ),
    cnam_listing_enabled: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether a CNAM listing is enabled for this number.',
        readOnly: true,
      }),
    ),
    connection_id: Type.Optional(
      Type.String({ description: 'Identifies the connection associated with the phone number.' }),
    ),
    connection_name: Type.Optional(
      Type.String({
        description:
          'The user-assigned name of the connection to be associated with this phone number.',
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    customer_reference: Type.Optional(
      Type.String({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      }),
    ),
    emergency_address_id: Type.Optional(
      Type.String({
        description: 'Identifies the emergency address associated with the phone number.',
        readOnly: true,
      }),
    ),
    emergency_enabled: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether emergency services are enabled for this number.',
        readOnly: true,
      }),
    ),
    external_pin: Type.Optional(
      Type.String({
        description:
          'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, Telnyx will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
      }),
    ),
    id: Type.Optional(IntIdSchema),
    messaging_profile_id: Type.Optional(
      Type.String({
        description: 'Identifies the messaging profile associated with the phone number.',
      }),
    ),
    messaging_profile_name: Type.Optional(
      Type.String({
        description: 'The name of the messaging profile associated with the phone number.',
        examples: ['regional-customers'],
      }),
    ),
    number_level_routing: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
        default: 'enabled',
      }),
    ),
    phone_number: Type.Optional(
      Type.String({
        description: 'The +E.164-formatted phone number associated with this record.',
        readOnly: true,
      }),
    ),
    phone_number_type: Type.Optional(
      Type.Union([Type.Literal('longcode'), Type.Literal('tollfree')], {
        description: "The phone number's type.",
        readOnly: true,
      }),
    ),
    purchased_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was purchased.',
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['phone_number'],
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('purchase-pending'),
          Type.Literal('purchase-failed'),
          Type.Literal('port-pending'),
          Type.Literal('port-failed'),
          Type.Literal('active'),
          Type.Literal('deleted'),
          Type.Literal('emergency-only'),
          Type.Literal('ported-out'),
          Type.Literal('port-out-pending'),
        ],
        { description: "The phone number's current status.", readOnly: true },
      ),
    ),
    t38_fax_gateway_enabled: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether T38 Fax Gateway for inbound calls to this number.',
        readOnly: true,
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of user-assigned tags to help manage the phone number.',
      }),
    ),
  },
  {
    ref: 'PhoneNumberDetailed',
    examples: [
      {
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
    ],
  },
)

export type PhoneNumberDetailed = Static<typeof PhoneNumberDetailedSchema>

export const PhoneNumberEnableEmergencyRequestSchema = Type.Object(
  {
    emergency_address_id: Type.String({
      description: 'Identifies the address to be used with emergency services.',
    }),
    emergency_enabled: Type.Boolean({
      description: 'Indicates whether to enable emergency services on this number.',
    }),
  },
  {
    ref: 'PhoneNumberEnableEmergencyRequest',
    examples: [{ emergency_address_id: '53829456729313', emergency_enabled: true }],
  },
)

export type PhoneNumberEnableEmergencyRequest = Static<
  typeof PhoneNumberEnableEmergencyRequestSchema
>

export const PhoneNumberWithMessagingSettingsSchema = Type.Object(
  {
    country_code: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{2}$',
        description: 'ISO 3166-1 alpha-2 country code.',
        examples: ['US'],
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    eligible_messaging_products: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The messaging products that this number can be registered to use',
        readOnly: true,
      }),
    ),
    features: Type.Optional(
      Type.Object(
        {
          mms: Type.Optional(MessagingFeatureSetSchema),
          sms: Type.Optional(MessagingFeatureSetSchema),
        },
        { readOnly: true },
      ),
    ),
    health: Type.Optional(NumberHealthMetricsSchema),
    id: Type.Optional(
      Type.String({ description: 'Identifies the type of resource.', readOnly: true }),
    ),
    messaging_product: Type.Optional(
      Type.String({
        description: 'The messaging product that the number is registered to use',
        examples: ['P2P'],
      }),
    ),
    messaging_profile_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Unique identifier for a messaging profile.' }),
        Type.Null(),
      ]),
    ),
    phone_number: Type.Optional(
      Type.String({ description: '+E.164 formatted phone number.', readOnly: true }),
    ),
    record_type: Type.Optional(
      Type.Union([Type.Literal('messaging_phone_number'), Type.Literal('messaging_settings')], {
        description: 'Identifies the type of the resource.',
        examples: ['messaging_settings'],
        readOnly: true,
      }),
    ),
    traffic_type: Type.Optional(
      Type.String({
        description:
          'The messaging traffic or use case for which the number is currently configured.',
        examples: ['P2P'],
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('long-code'),
          Type.Literal('toll-free'),
          Type.Literal('short-code'),
          Type.Literal('longcode'),
          Type.Literal('tollfree'),
          Type.Literal('shortcode'),
        ],
        { description: 'The type of the phone number', readOnly: true },
      ),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PhoneNumberWithMessagingSettings',
    examples: [
      {
        country_code: 'US',
        created_at: '2019-01-23T18:10:02.574Z',
        eligible_messaging_products: ['A2P'],
        features: {
          mms: null,
          sms: {
            domestic_two_way: true,
            international_inbound: true,
            international_outbound: true,
          },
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
    ],
  },
)

export type PhoneNumberWithMessagingSettings = Static<typeof PhoneNumberWithMessagingSettingsSchema>

export const PhoneNumberWithVoiceSettingsSchema = Type.Object(
  {
    call_forwarding: Type.Optional(CallForwardingSchema),
    call_recording: Type.Optional(CallRecordingSchema),
    cnam_listing: Type.Optional(CnamListingSchema),
    connection_id: Type.Optional(
      Type.String({
        description: 'Identifies the connection associated with this phone number.',
        examples: ['1d0e6cb8-8668-462e-94c6-49ae0f0ed48b'],
      }),
    ),
    customer_reference: Type.Optional(
      Type.String({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      }),
    ),
    emergency: Type.Optional(EmergencySettingsSchema),
    id: Type.Optional(
      Type.String({
        description: 'Identifies the type of resource.',
        examples: ['1293384261075731499'],
        readOnly: true,
      }),
    ),
    media_features: Type.Optional(MediaFeaturesSchema),
    phone_number: Type.Optional(
      Type.String({
        description: 'The phone number in +E164 format.',
        examples: ['+13035551234'],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['voice_settings'],
        readOnly: true,
      }),
    ),
    tech_prefix_enabled: Type.Optional(
      Type.Boolean({
        description: 'Controls whether a tech prefix is enabled for this phone number.',
        examples: [false],
        default: false,
      }),
    ),
    translated_number: Type.Optional(
      Type.String({
        description:
          'This field allows you to rewrite the destination number of an inbound call before the call is routed to you. The value of this field may be any alphanumeric value, and the value will replace the number originally dialed.',
        examples: ['+13035559999'],
        default: '',
      }),
    ),
    usage_payment_method: Type.Optional(
      Type.Union([Type.Literal('pay-per-minute'), Type.Literal('channel')], {
        description:
          'Controls whether a number is billed per minute or uses your concurrent channels.',
        examples: ['pay-per-minute'],
        default: 'pay-per-minute',
      }),
    ),
  },
  {
    ref: 'PhoneNumberWithVoiceSettings',
    examples: [
      {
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
    ],
  },
)

export type PhoneNumberWithVoiceSettings = Static<typeof PhoneNumberWithVoiceSettingsSchema>

export const PhoneNumbersBulkUpdateErrorSchema = Type.Object(
  {
    errors: Type.Optional(Type.Array(ErrorSchema)),
    phone_number: Type.Optional(Type.String({ description: 'The phone number in e164 format.' })),
  },
  { ref: 'PhoneNumbersBulkUpdateError' },
)

export type PhoneNumbersBulkUpdateError = Static<typeof PhoneNumbersBulkUpdateErrorSchema>

export const PhoneNumbersJobFailedOperationSchema = Type.Object(
  {
    errors: Type.Optional(Type.Array(ErrorSchema)),
    id: Type.Optional(Type.String({ description: "The phone number's ID" })),
    phone_number: Type.Optional(Type.String({ description: 'The phone number in e164 format.' })),
  },
  { ref: 'PhoneNumbersJobFailedOperation' },
)

export type PhoneNumbersJobFailedOperation = Static<typeof PhoneNumbersJobFailedOperationSchema>

export const PhoneNumbersJobPendingOperationSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: "The phone number's ID" })),
    phone_number: Type.Optional(Type.String({ description: 'The phone number in e164 format.' })),
  },
  { ref: 'PhoneNumbersJobPendingOperation' },
)

export type PhoneNumbersJobPendingOperation = Static<typeof PhoneNumbersJobPendingOperationSchema>

export const PhoneNumbersJobSuccessfulOperationSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: "The phone number's ID" })),
    phone_number: Type.Optional(Type.String({ description: 'The phone number in e164 format.' })),
  },
  { ref: 'PhoneNumbersJobSuccessfulOperation' },
)

export type PhoneNumbersJobSuccessfulOperation = Static<
  typeof PhoneNumbersJobSuccessfulOperationSchema
>

export const PhoneNumbersJobSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    etc: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'ISO 8601 formatted date indicating when the estimated time of completion of the background job.',
        readOnly: true,
      }),
    ),
    failed_operations: Type.Optional(
      Type.Array(PhoneNumbersJobFailedOperationSchema, { readOnly: true }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the resource.',
        examples: ['42587e44-3a3e-46de-9255-0c9a7a1d1ec7'],
        readOnly: true,
      }),
    ),
    pending_operations: Type.Optional(
      Type.Array(PhoneNumbersJobPendingOperationSchema, { readOnly: true }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['phone_numbers_job'],
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('in_progress'),
          Type.Literal('completed'),
          Type.Literal('failed'),
          Type.Literal('expired'),
        ],
        {
          description: 'Indicates the completion status of the background update.',
          examples: ['pending'],
          readOnly: true,
          default: 'pending',
        },
      ),
    ),
    successful_operations: Type.Optional(
      Type.Array(PhoneNumbersJobSuccessfulOperationSchema, { readOnly: true }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('update_emergency_settings'),
          Type.Literal('delete_phone_numbers'),
          Type.Literal('update_phone_numbers'),
        ],
        {
          description: 'Identifies the type of the background job.',
          examples: ['update_emergency_settings'],
          readOnly: true,
        },
      ),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PhoneNumbersJob',
    examples: [
      {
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
    ],
  },
)

export type PhoneNumbersJob = Static<typeof PhoneNumbersJobSchema>

export const PhoneNumbersJobDeletePhoneNumbersRequestSchema = Type.Object(
  {
    phone_numbers: Type.Array(
      Type.String({ description: 'The phone numbers or IDs to be updated.' }),
    ),
  },
  {
    ref: 'PhoneNumbersJobDeletePhoneNumbersRequest',
    examples: [{ phone_numbers: ['+19705555098', '+19715555098', '32873127836'] }],
  },
)

export type PhoneNumbersJobDeletePhoneNumbersRequest = Static<
  typeof PhoneNumbersJobDeletePhoneNumbersRequestSchema
>

export const PhoneNumbersJobUpdateEmergencySettingsRequestSchema = Type.Object(
  {
    emergency_address_id: Type.String({
      description: 'Identifies the address to be used with emergency services.',
    }),
    emergency_enabled: Type.Boolean({
      description: 'Indicates whether to enable emergency services on this number.',
    }),
    phone_numbers: Type.Array(
      Type.String({ description: 'The phone numbers or IDs to be updated.' }),
    ),
  },
  {
    ref: 'PhoneNumbersJobUpdateEmergencySettingsRequest',
    examples: [
      {
        emergency_address_id: '53829456729313',
        emergency_enabled: true,
        phone_numbers: ['+19705555098', '+19715555098', '32873127836'],
      },
    ],
  },
)

export type PhoneNumbersJobUpdateEmergencySettingsRequest = Static<
  typeof PhoneNumbersJobUpdateEmergencySettingsRequestSchema
>

export const PhoneNumbersJobUpdatePhoneNumbersRequestSchema = Type.Object(
  {
    billing_group_id: Type.Optional(
      Type.String({
        description: 'Identifies the billing group associated with the phone number.',
      }),
    ),
    connection_id: Type.Optional(
      Type.String({ description: 'Identifies the connection associated with the phone number.' }),
    ),
    customer_reference: Type.Optional(
      Type.String({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      }),
    ),
    external_pin: Type.Optional(
      Type.String({
        description:
          'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, we will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
      }),
    ),
    phone_numbers: Type.Array(Type.String(), {
      description: 'Array of phone number ids and/or phone numbers in E164 format to update',
    }),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of user-assigned tags to help organize phone numbers.',
      }),
    ),
  },
  {
    ref: 'PhoneNumbersJobUpdatePhoneNumbersRequest',
    examples: [
      {
        billing_group_id: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd494',
        connection_id: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd494',
        customer_reference: 'customer-reference',
        external_pin: '123456',
        phone_numbers: ['1583466971586889004', '+13127367254'],
        tags: ['tag'],
      },
    ],
  },
)

export type PhoneNumbersJobUpdatePhoneNumbersRequest = Static<
  typeof PhoneNumbersJobUpdatePhoneNumbersRequestSchema
>

export const PlayAudioUrlRequestSchema = Type.Object(
  {
    audio_url: Type.Optional(
      Type.String({
        description:
          'The URL of a file to be played back on the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
        examples: ['http://example.com/message.wav'],
      }),
    ),
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
    loop: Type.Optional(Type.Intersect([LoopcountSchema], { default: 1 })),
    media_name: Type.Optional(
      Type.String({
        description:
          'The media_name of a file to be played back on the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        examples: ['my_media_uploaded_to_media_storage_api'],
      }),
    ),
    overlay: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, audio will be mixed on top of any other audio that is actively being played back. Note that `overlay: true` will only work if there is another audio file already being played on the call.',
        examples: [true],
        default: false,
      }),
    ),
    stop: Type.Optional(
      Type.String({
        description:
          'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
        examples: ['current'],
        default: 'all',
      }),
    ),
    target_legs: Type.Optional(
      Type.String({
        description:
          'Specifies the leg or legs on which audio will be played. If supplied, the value must be either `self`, `opposite` or `both`.',
        examples: ['self'],
        default: 'self',
      }),
    ),
  },
  {
    ref: 'PlayAudioUrlRequest',
    examples: [
      {
        audio_url: 'http://www.example.com/sounds/greeting.wav',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        loop: 'infinity',
        overlay: true,
        stop: 'current',
        target_legs: 'self',
      },
    ],
  },
)

export type PlayAudioUrlRequest = Static<typeof PlayAudioUrlRequestSchema>

export const PlaybackStopRequestSchema = Type.Object(
  {
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
    stop: Type.Optional(
      Type.String({
        description:
          'Use `current` to stop only the current audio or `all` to stop all audios in the queue.',
        examples: ['current'],
        default: 'all',
      }),
    ),
  },
  {
    ref: 'PlaybackStopRequest',
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        stop: 'all',
      },
    ],
  },
)

export type PlaybackStopRequest = Static<typeof PlaybackStopRequestSchema>

export const PortabilityCheckDetailsSchema = Type.Object(
  {
    fast_portable: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether this phone number is FastPort eligible',
        examples: [true],
        readOnly: true,
      }),
    ),
    not_portable_reason: Type.Optional(
      Type.String({
        description:
          'If this phone number is not portable, explains why. Empty string if the number is portable.',
        examples: ['No coverage'],
        readOnly: true,
      }),
    ),
    phone_number: Type.Optional(
      Type.String({
        description: 'The +E.164 formatted phone number this result is about',
        examples: ['+13125550123'],
        readOnly: true,
      }),
    ),
    portable: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether this phone number is portable',
        examples: [true],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['portability_check_result'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'PortabilityCheckDetails' },
)

export type PortabilityCheckDetails = Static<typeof PortabilityCheckDetailsSchema>

export const PortabilityStatusSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('confirmed'), Type.Literal('provisional')],
  {
    ref: 'PortabilityStatus',
    description:
      'Specifies whether Telnyx is able to confirm portability this number in the United States & Canada. International phone numbers are provisional by default.',
    examples: ['confirmed'],
  },
)

export type PortabilityStatus = Static<typeof PortabilityStatusSchema>

export const PortingOrderEndUserAdminSchema = Type.Object(
  {
    account_number: Type.Optional(
      Type.String({
        description: "The authorized person's account number with the current service provider",
        examples: ['123abc'],
      }),
    ),
    auth_person_name: Type.Optional(
      Type.String({
        description: 'Name of person authorizing the porting order',
        examples: ['Porter McPortersen II'],
      }),
    ),
    billing_phone_number: Type.Optional(
      Type.String({
        description: 'Billing phone number associated with these phone numbers',
        examples: [13035551234],
      }),
    ),
    business_identifier: Type.Optional(
      Type.String({
        description:
          'European business identification number. Applicable only in the European Union',
        examples: ['abc123'],
      }),
    ),
    entity_name: Type.Optional(
      Type.String({
        description: 'Person Name or Company name requesting the port',
        examples: ['Porter McPortersen'],
      }),
    ),
    pin_passcode: Type.Optional(
      Type.String({
        description:
          'PIN/passcode possibly required by the old service provider for extra verification',
        examples: [1234],
      }),
    ),
    tax_identifier: Type.Optional(
      Type.String({
        description: 'European tax identification number. Applicable only in the European Union',
        examples: ['1234abcd'],
      }),
    ),
  },
  { ref: 'PortingOrderEndUserAdmin' },
)

export type PortingOrderEndUserAdmin = Static<typeof PortingOrderEndUserAdminSchema>

export const PortingOrderEndUserLocationSchema = Type.Object(
  {
    administrative_area: Type.Optional(
      Type.String({
        description: 'State, province, or similar of billing address',
        examples: ['IL'],
      }),
    ),
    country_code: Type.Optional(
      Type.String({
        description: 'ISO3166-1 alpha-2 country code of billing address',
        examples: ['US'],
      }),
    ),
    extended_address: Type.Optional(
      Type.String({ description: 'Second line of billing address', examples: ['Suite 504'] }),
    ),
    locality: Type.Optional(
      Type.String({
        description: 'City or municipality of billing address',
        examples: ['Chicago'],
      }),
    ),
    postal_code: Type.Optional(
      Type.String({ description: 'Postal Code of billing address', examples: [60654] }),
    ),
    street_address: Type.Optional(
      Type.String({
        description: 'First line of billing address',
        examples: ['311 W. Superior St'],
      }),
    ),
  },
  { ref: 'PortingOrderEndUserLocation' },
)

export type PortingOrderEndUserLocation = Static<typeof PortingOrderEndUserLocationSchema>

export const PortingEndUserSchema = Type.Object(
  {
    admin: Type.Optional(PortingOrderEndUserAdminSchema),
    location: Type.Optional(PortingOrderEndUserLocationSchema),
  },
  { ref: 'PortingEndUser' },
)

export type PortingEndUser = Static<typeof PortingEndUserSchema>

export const PortingOrderActivationSettingsSchema = Type.Object(
  {
    activation_status: Type.Optional(ActivationStatusSchema),
    fast_port_eligible: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether this porting order is eligible for FastPort',
        examples: [true],
        readOnly: true,
      }),
    ),
    foc_datetime_actual: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted Date/Time of the FOC date',
        examples: ['2021-03-19T10:07:15.527Z'],
      }),
    ),
    foc_datetime_requested: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted Date/Time requested for the FOC date',
        examples: ['2021-03-19T10:07:15.527Z'],
      }),
    ),
  },
  { ref: 'PortingOrderActivationSettings' },
)

export type PortingOrderActivationSettings = Static<typeof PortingOrderActivationSettingsSchema>

export const RemainingNumbersActionSchema = Type.Union(
  [Type.Literal('keep'), Type.Literal('disconnect')],
  {
    ref: 'RemainingNumbersAction',
    description:
      "Remaining numbers can be either kept with their current service provider or disconnected. 'new_billing_telephone_number' is required when 'remaining_numbers_action' is 'keep'.",
    examples: ['disconnect'],
  },
)

export type RemainingNumbersAction = Static<typeof RemainingNumbersActionSchema>

export const PortingOrderTypeSchema = Type.Union([Type.Literal('full'), Type.Literal('partial')], {
  ref: 'PortingOrderType',
  description:
    "A port can be either 'full' or 'partial'. When type is 'full' the other attributes should be omitted.",
  examples: ['full'],
})

export type PortingOrderType = Static<typeof PortingOrderTypeSchema>

export const PortingOrderMiscSchema = Type.Object(
  {
    new_billing_phone_number: Type.Optional(
      Type.String({
        description:
          'New billing phone number for the remaining numbers. Used in case the current billing phone number is being ported to Telnyx. This will be set on your account with your current service provider and should be one of the numbers remaining on that account.',
      }),
    ),
    remaining_numbers_action: Type.Optional(RemainingNumbersActionSchema),
    type: Type.Optional(PortingOrderTypeSchema),
  },
  { ref: 'PortingOrderMisc' },
)

export type PortingOrderMisc = Static<typeof PortingOrderMiscSchema>

export const PortingOrderPhoneNumberConfigurationSchema = Type.Object(
  {
    connection_id: Type.Optional(
      Type.String({
        description: 'identifies the connection to set on the numbers when ported',
        examples: ['f1486bae-f067-460c-ad43-73a92848f902'],
      }),
    ),
    emergency_address_id: Type.Optional(
      Type.String({
        description: 'identifies the emergency address to set on the numbers when ported',
        examples: ['f1486bae-f067-460c-ad43-73a92848f902'],
      }),
    ),
    messaging_profile_id: Type.Optional(
      Type.String({
        description: 'identifies the messaging profile to set on the numbers when ported',
        examples: ['f1486bae-f067-460c-ad43-73a92848f901'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ description: 'Tag to set on the numbers when ported' }), {
        examples: [['abc', '123']],
      }),
    ),
  },
  { ref: 'PortingOrderPhoneNumberConfiguration' },
)

export type PortingOrderPhoneNumberConfiguration = Static<
  typeof PortingOrderPhoneNumberConfigurationSchema
>

export const PortingOrderRequirementSchema = Type.Object(
  {
    field_type: Type.Optional(
      Type.Literal('document', {
        description: 'Type of value expected on field_value field',
        examples: ['document'],
      }),
    ),
    field_value: Type.Optional(
      Type.String({
        description: 'identifies the document that satisfies this requirement',
        examples: ['9787fb5f-cbe5-4de4-b765-3303774ee9fe'],
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['porting_requirement'],
      }),
    ),
    requirement_type_id: Type.Optional(
      Type.String({
        description: 'Identifies the requirement type that meets this requirement',
        examples: ['59b0762a-b274-4f76-ac32-4d5cf0272e66'],
      }),
    ),
  },
  { ref: 'PortingOrderRequirement' },
)

export type PortingOrderRequirement = Static<typeof PortingOrderRequirementSchema>

export const PortingOrdersExceptionTypeSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCOUNT_NUMBER_MISMATCH'),
          Type.Literal('AUTH_PERSON_MISMATCH'),
          Type.Literal('BTN_ATN_MISMATCH'),
          Type.Literal('ENTITY_NAME_MISMATCH'),
          Type.Literal('FOC_EXPIRED'),
          Type.Literal('FOC_REJECTED'),
          Type.Literal('LOCATION_MISMATCH'),
          Type.Literal('LSR_PENDING'),
          Type.Literal('MAIN_BTN_PORTING'),
          Type.Literal('OSP_IRRESPONSIVE'),
          Type.Literal('OTHER'),
          Type.Literal('PASSCODE_PIN_INVALID'),
          Type.Literal('PHONE_NUMBER_HAS_SPECIAL_FEATURE'),
          Type.Literal('PHONE_NUMBER_MISMATCH'),
          Type.Literal('PHONE_NUMBER_NOT_PORTABLE'),
          Type.Literal('PORT_TYPE_INCORRECT'),
          Type.Literal('PORTING_ORDER_SPLIT_REQUIRED'),
          Type.Literal('PORTING_ORDER_SPLIT_REQUIRED'),
          Type.Literal('POSTAL_CODE_MISMATCH'),
          Type.Literal('RATE_CENTER_NOT_PORTABLE'),
          Type.Literal('SV_CONFLICT'),
          Type.Literal('SV_UNKNOWN_FAILURE'),
        ],
        { description: 'Identifier of an exception type', examples: ['ENTITY_NAME_MISMATCH'] },
      ),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Description of an exception type',
        examples: ['Entity name does not match that on the CSR'],
      }),
    ),
  },
  { ref: 'PortingOrdersExceptionType' },
)

export type PortingOrdersExceptionType = Static<typeof PortingOrdersExceptionTypeSchema>

export const PortingOrderStatusSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(PortingOrdersExceptionTypeSchema, {
        description: "A list of 0 or more details about this porting order's status",
      }),
    ),
    value: Type.Optional(
      Type.Union(
        [
          Type.Literal('draft'),
          Type.Literal('in-process'),
          Type.Literal('submitted'),
          Type.Literal('exception'),
          Type.Literal('foc-date-confirmed'),
          Type.Literal('ported'),
          Type.Literal('canceled'),
          Type.Literal('cancel-pending'),
        ],
        { description: 'The current status of the porting order', examples: ['ported'] },
      ),
    ),
  },
  { ref: 'PortingOrderStatus', description: 'Porting order status' },
)

export type PortingOrderStatus = Static<typeof PortingOrderStatusSchema>

export const PortingOrderUserFeedbackSchema = Type.Object(
  {
    user_comment: Type.Optional(
      Type.String({
        description: 'A comment related to the customer rating.',
        examples: ['I loved my experience porting numbers with Telnyx'],
      }),
    ),
    user_rating: Type.Optional(
      Type.Integer({
        description:
          'Once an order is ported, cancellation is requested or the request is canceled, the user may rate their experience',
        examples: [5],
      }),
    ),
  },
  { ref: 'PortingOrderUserFeedback' },
)

export type PortingOrderUserFeedback = Static<typeof PortingOrderUserFeedbackSchema>

export const PortingOrderSchema = Type.Object(
  {
    activation_settings: Type.Optional(PortingOrderActivationSettingsSchema),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2021-03-19T10:07:15.527Z'],
        readOnly: true,
      }),
    ),
    end_user: Type.Optional(PortingEndUserSchema),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Uniquely identifies this porting order',
        examples: ['f1486bae-f067-460c-ad43-73a92848f902'],
        readOnly: true,
      }),
    ),
    misc: Type.Optional(PortingOrderMiscSchema),
    old_service_provider_ocn: Type.Optional(
      Type.String({
        description: 'Identifies the old service provider',
        examples: ['Unreal Communications'],
        readOnly: true,
      }),
    ),
    phone_number_configuration: Type.Optional(PortingOrderPhoneNumberConfigurationSchema),
    porting_phone_numbers_count: Type.Optional(
      Type.Integer({
        description: 'Count of phone numbers associated with this porting order',
        examples: [1],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['porting_order'],
        readOnly: true,
      }),
    ),
    requirements: Type.Optional(
      Type.Array(PortingOrderRequirementSchema, {
        description: 'List of documentation requirements for porting numbers.',
      }),
    ),
    status: Type.Optional(PortingOrderStatusSchema),
    support_key: Type.Optional(
      Type.String({
        description:
          'A key to reference this porting order when contacting Telnyx customer support',
        examples: ['123abc'],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2021-03-19T10:07:15.527Z'],
        readOnly: true,
      }),
    ),
    user_feedback: Type.Optional(PortingOrderUserFeedbackSchema),
    user_reference: Type.Optional(
      Type.String({
        description: 'A customer-specified reference number for customer bookkeeping purposes',
        examples: ['Acct 123abc'],
      }),
    ),
    webhook_url: Type.Optional(
      Type.String({ format: 'uri', examples: ['https://example.com/porting_webhooks'] }),
    ),
  },
  { ref: 'PortingOrder' },
)

export type PortingOrder = Static<typeof PortingOrderSchema>

export const PortingOrdersActivationJobSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2021-03-19T10:07:15.527Z'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Uniquely identifies this activation job',
        examples: ['f1486bae-f067-460c-ad43-73a92848f902'],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['porting_activation_job'],
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('created'),
          Type.Literal('in-process'),
          Type.Literal('completed'),
          Type.Literal('failed'),
        ],
        { description: 'Specifies the status of this activation job' },
      ),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2021-03-19T10:07:15.527Z'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'PortingOrdersActivationJob' },
)

export type PortingOrdersActivationJob = Static<typeof PortingOrdersActivationJobSchema>

export const PortingOrdersCommentSchema = Type.Object(
  {
    body: Type.Optional(
      Type.String({ description: 'Body of comment', examples: ['Great experience so far'] }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2021-03-19T10:07:15.527Z'],
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['f1486bae-f067-460c-ad43-73a92848f902'] }),
    ),
    porting_order_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['f1486bae-f067-460c-ad43-73a92848f902'] }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['porting_comment'],
      }),
    ),
    user_type: Type.Optional(
      Type.Union([Type.Literal('admin'), Type.Literal('user'), Type.Literal('system')], {
        description:
          'Indicates whether this comment was created by a Telnyx Admin, user, or system',
        examples: ['user'],
      }),
    ),
  },
  { ref: 'PortingOrdersComment' },
)

export type PortingOrdersComment = Static<typeof PortingOrdersCommentSchema>

export const PortoutCommentSchema = Type.Object(
  {
    body: Type.String({ description: 'Comment body', examples: ['This is a comment'] }),
    created_at: Type.String({
      description: 'Comment creation timestamp in ISO 8601 format',
      examples: ['2018-02-02T22:25:27.521Z'],
    }),
    id: Type.String({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
    portout_id: Type.Optional(
      Type.String({
        description: 'Identifies the associated port request',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['portout'],
        readOnly: true,
      }),
    ),
    user_id: Type.String({
      description:
        'Identifies the user who created the comment. Will be null if created by Telnyx Admin',
      examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
    }),
  },
  {
    ref: 'PortoutComment',
    examples: [
      {
        body: 'This is a comment',
        created_at: '2018-02-02T22:25:27.521Z',
        id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        portout_id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
        record_type: 'portout',
        user_id: '0ccc7b54-4df3-4bca-a65a-3da1ecc777f0',
      },
    ],
  },
)

export type PortoutComment = Static<typeof PortoutCommentSchema>

export const PortoutDetailsSchema = Type.Object(
  {
    carrier_name: Type.Optional(
      Type.String({ description: 'Carrier the number will be ported out to', examples: ['test'] }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date of when the portout was created',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    foc_date: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted Date/Time of the FOC date',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    id: Type.Optional(Type.String({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] })),
    phone_numbers: Type.Optional(
      Type.Array(Type.String({ description: 'E164 formatted phone number' }), {
        description: 'Phone numbers associated with this portout',
        examples: [['+35312345678']],
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['portout'],
        readOnly: true,
      }),
    ),
    requested_foc_date: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted Date/Time of the user requested FOC date',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    spid: Type.Optional(
      Type.String({
        description: 'New service provider spid',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('authorized'),
          Type.Literal('ported'),
          Type.Literal('rejected'),
          Type.Literal('rejected-pending'),
          Type.Literal('canceled'),
        ],
        { description: 'Status of portout request', examples: ['rejected'] },
      ),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date of when the portout was last updated',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
  },
  {
    ref: 'PortoutDetails',
    examples: [
      {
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
    ],
  },
)

export type PortoutDetails = Static<typeof PortoutDetailsSchema>

export const PrivateWirelessGatewayStatusSchema = Type.Object(
  {
    error_code: Type.Optional(
      Type.String({
        description:
          'This attribute is an <a href="https://developers.telnyx.com/docs/api/v2/overview#errors">error code</a> related to the failure reason.',
        examples: [null],
        readOnly: true,
      }),
    ),
    error_description: Type.Optional(
      Type.String({
        description:
          'This attribute provides a human-readable explanation of why a failure happened.',
        examples: [null],
        readOnly: true,
      }),
    ),
    value: Type.Optional(
      Type.Union(
        [
          Type.Literal('provisioning'),
          Type.Literal('provisioned'),
          Type.Literal('failed'),
          Type.Literal('decommissioning'),
        ],
        {
          description:
            'The current status or failure details of the Private Wireless Gateway. <ul>\n <li><code>provisioning</code> - the Private Wireless Gateway is being provisioned.</li>\n <li><code>provisioned</code> - the Private Wireless Gateway was provisioned and able to receive connections.</li>\n <li><code>failed</code> - the provisioning had failed for a reason and it requires an intervention.</li>\n <li><code>decommissioning</code> - the Private Wireless Gateway is being removed from the network.</li>\n </ul>\n Transitioning between the provisioning and provisioned states may take some time.',
          examples: ['provisioned'],
          readOnly: true,
          default: 'provisioning',
        },
      ),
    ),
  },
  {
    ref: 'PrivateWirelessGatewayStatus',
    description: 'The current status or failure details of the Private Wireless Gateway.',
  },
)

export type PrivateWirelessGatewayStatus = Static<typeof PrivateWirelessGatewayStatusSchema>

export const PrivateWirelessGatewaySchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      }),
    ),
    ip_range: Type.Optional(
      Type.String({
        description:
          'IP block used to assign IPs to the SIM cards in the Private Wireless Gateway.',
        examples: ['100.64.1.0/24'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The private wireless gateway name.',
        examples: ['My private wireless gateway'],
      }),
    ),
    network_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The identification of the related network resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      }),
    ),
    record_type: Type.Optional(
      Type.String({ examples: ['private_wireless_gateway'], readOnly: true }),
    ),
    region_code: Type.Optional(
      Type.String({
        description: 'The geographical region where the Private Wireless Gateway is deployed to.',
        examples: ['ashburn-va'],
        default: 'ashburn-va',
      }),
    ),
    status: Type.Optional(PrivateWirelessGatewayStatusSchema),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'PrivateWirelessGateway' },
)

export type PrivateWirelessGateway = Static<typeof PrivateWirelessGatewaySchema>

export const PrivateWirelessGatewayRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The private wireless gateway name.',
        examples: ['My private wireless gateway'],
      }),
    ),
    network_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The identification of the related network resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      }),
    ),
  },
  {
    ref: 'PrivateWirelessGatewayRequest',
    examples: [
      { name: 'My private wireless gateway', network_id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' },
    ],
  },
)

export type PrivateWirelessGatewayRequest = Static<typeof PrivateWirelessGatewayRequestSchema>

export const QueueSchema = Type.Object(
  {
    average_wait_time_secs: Type.Integer({
      description:
        'The average time that the calls currently in the queue have spent waiting, given in seconds.',
      examples: [175],
    }),
    created_at: Type.String({
      description: 'ISO 8601 formatted date of when the queue was created',
      examples: ['2019-01-23T18:10:02.574Z'],
    }),
    current_size: Type.Integer({
      description: 'The number of calls currently in the queue',
      examples: [20],
    }),
    id: Type.String({
      description: 'Uniquely identifies the queue',
      examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
    }),
    max_size: Type.Integer({
      description: 'The maximum number of calls allowed in the queue',
      examples: [50],
    }),
    name: Type.String({ description: 'Name of the queue', examples: ['support'] }),
    record_type: Type.Literal('queue', { examples: ['queue'] }),
    updated_at: Type.String({
      description: 'ISO 8601 formatted date of when the queue was last updated',
      examples: ['2019-01-23T18:10:02.574Z'],
    }),
  },
  {
    ref: 'Queue',
    examples: [
      {
        average_wait_time_secs: 175,
        created_at: '2019-01-23T18:10:02.574Z',
        current_size: 20,
        id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        max_size: 50,
        name: 'support',
        record_type: 'queue',
        updated_at: '2019-01-23T18:10:02.574Z',
      },
    ],
  },
)

export type Queue = Static<typeof QueueSchema>

export const QueueCallSchema = Type.Object(
  {
    call_control_id: Type.String({
      description: 'Unique identifier and token for controlling the call.',
      examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
    }),
    call_leg_id: Type.String({
      description: 'ID that is unique to the call and can be used to correlate webhook events',
      examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
    }),
    call_session_id: Type.String({
      description:
        'ID that is unique to the call session and can be used to correlate webhook events',
      examples: ['428c31b6-7af4-4bcb-b68e-5013ef9657c1'],
    }),
    connection_id: Type.String({
      description: 'Telnyx connection ID used in the call.',
      examples: ['7267xxxxxxxxxxxxxx'],
    }),
    enqueued_at: Type.String({
      description: 'ISO 8601 formatted date of when the call was put in the queue',
      examples: ['2019-01-23T18:10:02.574Z'],
    }),
    from: Type.String({
      description: 'Number or SIP URI placing the call.',
      examples: ['+35319605860'],
    }),
    queue_id: Type.String({
      description: 'Unique identifier of the queue the call is in.',
      examples: ['ae1626cc-6f42-11ea-becd-02420a0f8b69'],
    }),
    queue_position: Type.Integer({
      description: 'Current position of the call in the queue',
      examples: [3],
    }),
    record_type: Type.Literal('queue_call', { examples: ['queue_call'] }),
    to: Type.String({
      description: 'Destination number or SIP URI of the call.',
      examples: ['+13129457420'],
    }),
    wait_time_secs: Type.Integer({
      description: 'The time the call has been waiting in the queue, given in seconds',
      examples: [272],
    }),
    is_alive: Type.Unknown(),
  },
  {
    ref: 'QueueCall',
    examples: [
      {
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
    ],
  },
)

export type QueueCall = Static<typeof QueueCallSchema>

export const ReadCommentSchema = Type.Intersect(
  [
    CommentSchema,
    Type.Object({
      read_at: Type.Optional(
        Type.String({
          description: 'An ISO 8901 datetime string for when the comment was read.',
          examples: ['2018-01-01T00:00:00.000000Z'],
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'ReadComment' },
)

export type ReadComment = Static<typeof ReadCommentSchema>

export const RecordingSchema = Type.Object(
  {
    call_leg_id: Type.Optional(
      Type.String({
        description: 'If a call recording, uniquely identifies the recorded call leg',
        examples: ['11111111-5717-4562-b3fc-2c963f66afa6'],
      }),
    ),
    call_session_id: Type.Optional(
      Type.String({
        description: 'If a call recording, uniquely identifies the recorded call session',
        examples: ['22222222-5717-4562-b3fc-2c963f66afa6'],
      }),
    ),
    channels: Type.Union([Type.Literal('single'), Type.Literal('dual')], {
      description:
        'When `dual`, final audio file has the first leg on channel A, and the rest on channel B.',
      examples: ['single'],
    }),
    conference_id: Type.Optional(
      Type.String({
        description: 'If a conference recording, uniquely identifies the recorded conference',
        examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
      }),
    ),
    created_at: Type.String({
      description: 'ISO 8601 formatted date of when the recording was created',
      examples: ['2019-01-23T18:10:02.574Z'],
    }),
    download_urls: Type.Object(
      {
        mp3: Type.Optional(
          Type.String({ description: 'Link to download the recording in mp3 format' }),
        ),
        wav: Type.Optional(
          Type.String({ description: 'Link to download the recording in wav format' }),
        ),
      },
      { description: 'The links to download the recording files' },
    ),
    duration_millis: Type.Integer({
      description: 'The duration of the recording in milliseconds',
      examples: [60000],
    }),
    id: Type.String({
      description: 'Uniquely identifies the recording',
      examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
    }),
    record_type: Type.Literal('recording', { examples: ['recording'] }),
    recording_ended_at: Type.String({
      description: 'ISO 8601 formatted date of when the recording ended',
      examples: ['2019-01-23T18:10:02.574Z'],
    }),
    recording_started_at: Type.String({
      description: 'ISO 8601 formatted date of when the recording started',
      examples: ['2019-01-23T18:10:02.574Z'],
    }),
    source: Type.Union([Type.Literal('conference'), Type.Literal('call')], {
      description: 'The kind of event that led to this recording being created',
      examples: ['conference'],
    }),
    status: Type.Literal('completed', {
      description:
        'The status of the recording. Only resources for `completed` recordings are currently supported',
      examples: ['completed'],
    }),
    updated_at: Type.String({
      description: 'ISO 8601 formatted date of when the recording was last updated',
      examples: ['2019-01-23T18:10:02.574Z'],
    }),
  },
  {
    ref: 'Recording',
    examples: [
      {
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
    ],
  },
)

export type Recording = Static<typeof RecordingSchema>

export const ReferRequestSchema = Type.Object(
  {
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
    custom_headers: Type.Optional(
      Type.Array(CustomSipHeaderSchema, {
        description: 'Custom headers to be added to the SIP INVITE.',
        examples: [
          [
            { name: 'head_1', value: 'val_1' },
            { name: 'head_2', value: 'val_2' },
          ],
        ],
      }),
    ),
    sip_address: Type.String({
      description: 'The SIP URI to which the call will be referred to.',
      examples: ['sip:username@sip.non-telnyx-address.com'],
    }),
    sip_auth_password: Type.Optional(
      Type.String({ description: 'SIP Authentication password used for SIP challenges.' }),
    ),
    sip_auth_username: Type.Optional(
      Type.String({ description: 'SIP Authentication username used for SIP challenges.' }),
    ),
  },
  { ref: 'ReferRequest', examples: [{ sip_address: 'sip:username@sip.non-telnyx-address.com' }] },
)

export type ReferRequest = Static<typeof ReferRequestSchema>

export const RefreshRoomClientTokenRequestSchema = Type.Object(
  {
    refresh_token: Type.String({
      examples: [
        'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
      ],
    }),
    token_ttl_secs: Type.Optional(
      Type.Integer({
        minimum: 10,
        maximum: 3600,
        description:
          "The time to live in seconds of the Client Token, after that time the Client Token is invalid and can't be used to join a Room.",
        examples: [600],
        default: 600,
      }),
    ),
  },
  { ref: 'RefreshRoomClientTokenRequest' },
)

export type RefreshRoomClientTokenRequest = Static<typeof RefreshRoomClientTokenRequestSchema>

export const RejectRequestSchema = Type.Object(
  {
    cause: Type.Union([Type.Literal('CALL_REJECTED'), Type.Literal('USER_BUSY')], {
      description: 'Cause for call rejection.',
      examples: ['USER_BUSY'],
    }),
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
  },
  {
    ref: 'RejectRequest',
    examples: [
      {
        cause: 'USER_BUSY',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  },
)

export type RejectRequest = Static<typeof RejectRequestSchema>

export const ReplacedLinkClickSchema = Type.Object(
  {
    message_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The message ID associated with the clicked link.',
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['link_clicked'],
      }),
    ),
    time_clicked: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the message request was received.',
      }),
    ),
    to: Type.Optional(
      Type.String({
        description:
          'Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short code).',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The original link that was sent in the message.',
        examples: ['link_clicked'],
      }),
    ),
  },
  {
    ref: 'ReplacedLinkClick',
    examples: [
      {
        message_id: '7ee4241c-f127-47e5-9c34-3aac291f8058',
        record_type: 'link_clicked',
        time_clicked: '2019-04-01T14:45:45.450Z',
        to: '18445550001',
        url: 'https://telnyx.com',
      },
    ],
  },
)

export type ReplacedLinkClick = Static<typeof ReplacedLinkClickSchema>

export const ReplacedLinkClickEventSchema = Type.Object(
  { data: Type.Optional(ReplacedLinkClickSchema) },
  { ref: 'ReplacedLinkClickEvent' },
)

export type ReplacedLinkClickEvent = Static<typeof ReplacedLinkClickEventSchema>

export const ResumeRecordingRequestSchema = Type.Object(
  {
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
  },
  { ref: 'ResumeRecordingRequest' },
)

export type ResumeRecordingRequest = Static<typeof ResumeRecordingRequestSchema>

export const RetrieveVerificationResponseSchema = Type.Object(
  { data: VerificationSchema },
  { ref: 'RetrieveVerificationResponse' },
)

export type RetrieveVerificationResponse = Static<typeof RetrieveVerificationResponseSchema>

export const RoomParticipantSchema = Type.Object(
  {
    context: Type.Optional(
      Type.String({
        description: 'Context provided to the given participant through the client SDK',
        examples: ['Alice'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the room participant.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    joined_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 timestamp when the participant joined the session.',
        examples: ['2021-03-26T17:51:59.588408Z'],
      }),
    ),
    left_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 timestamp when the participant left the session.',
        examples: ['2021-03-26T17:51:59.588408Z'],
      }),
    ),
    record_type: Type.Optional(Type.String({ examples: ['room_participant'], readOnly: true })),
    session_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identify the room session that participant is part of.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777b0'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 timestamp when the participant was updated.',
        examples: ['2021-03-26T17:51:59.588408Z'],
      }),
    ),
  },
  {
    ref: 'RoomParticipant',
    examples: [
      {
        context: 'Alice',
        id: '7b61621f-62e0-4aad-ab11-9fd19e272e73',
        joined_at: '2021-04-16T09:46:20.954863Z',
        left_at: '2021-04-16T10:24:55.962200Z',
        record_type: 'room_participant',
        session_id: '7b61621f-5fe4-4aad-ab11-9fd19e272e73',
        updated_at: '2021-04-16T10:24:55.962200Z',
      },
    ],
  },
)

export type RoomParticipant = Static<typeof RoomParticipantSchema>

export const RoomSessionSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description: 'Shows if the room session is active or not.',
        examples: [false],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 timestamp when the room session was created.',
        examples: ['2021-03-26T17:51:59.588408Z'],
      }),
    ),
    ended_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 timestamp when the room session has ended.',
        examples: ['2021-03-26T17:51:59.588408Z'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the room session.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    participants: Type.Optional(Type.Array(RoomParticipantSchema)),
    record_type: Type.Optional(Type.String({ examples: ['room_session'], readOnly: true })),
    room_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identify the room hosting that room session.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777b0'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 timestamp when the room session was updated.',
        examples: ['2021-03-26T17:51:59.588408Z'],
      }),
    ),
  },
  {
    ref: 'RoomSession',
    examples: [
      {
        active: false,
        created_at: '2021-04-16T09:46:20.954863Z',
        ended_at: '2021-04-16T10:24:55.962200Z',
        id: '7b61621f-62e0-4aad-ab11-9fd19e272e73',
        participants: [],
        record_type: 'room_session',
        room_id: '7b61621f-5fe4-4aad-ab11-9fd19e272e73',
        updated_at: '2021-04-16T10:24:55.962200Z',
      },
    ],
  },
)

export type RoomSession = Static<typeof RoomSessionSchema>

export const RoomSchema = Type.Object(
  {
    active_session_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The identifier of the active room session if any.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 timestamp when the room was created.',
        examples: ['2021-03-26T17:51:59.588408Z'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the room.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    max_participants: Type.Optional(
      Type.Integer({ description: 'Maximum participants allowed in the room.', examples: [50] }),
    ),
    record_type: Type.Optional(Type.String({ examples: ['room'], readOnly: true })),
    sessions: Type.Optional(Type.Array(RoomSessionSchema)),
    unique_name: Type.Optional(
      Type.String({
        description: 'The unique (within the Telnyx account scope) name of the room.',
        examples: ['My room'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 timestamp when the room was updated.',
        examples: ['2021-03-26T17:51:59.588408Z'],
      }),
    ),
  },
  {
    ref: 'Room',
    examples: [
      {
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
    ],
  },
)

export type Room = Static<typeof RoomSchema>

export const SIMCardSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
    iccid: Type.Optional(
      Type.String({
        description:
          "The ICCID is the identifier of the specific SIM card/chip. Each SIM is internationally identified by its integrated circuit card identifier (ICCID). ICCIDs are stored in the SIM card's memory and are also engraved or printed on the SIM card body during a process called personalization.\n",
        examples: ['89310410106543789301'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      }),
    ),
    imsi: Type.Optional(
      Type.String({
        description:
          'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
        examples: [81932214823362980],
        readOnly: true,
      }),
    ),
    ipv4: Type.Optional(
      Type.String({
        description:
          "The SIM's address in the currently connected network. This IPv4 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
        examples: ['192.168.0.0'],
        readOnly: true,
      }),
    ),
    ipv6: Type.Optional(
      Type.String({
        description:
          "The SIM's address in the currently connected network. This IPv6 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
        examples: ['2001:cdba:0000:0000:0000:0000:3257:9652'],
        readOnly: true,
      }),
    ),
    msisdn: Type.Optional(
      Type.String({
        description:
          "Mobile Station International Subscriber Directory Number (MSISDN) is a number used to identify a mobile phone number internationally. <br/>\nMSISDN is defined by the E.164 numbering plan. It includes a country code and a National Destination Code which identifies the subscriber's operator.\n",
        examples: ['+13109976224'],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(Type.String({ examples: ['sim_card'], readOnly: true })),
    sim_card_group_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('registering'),
          Type.Literal('enabling'),
          Type.Literal('enabled'),
          Type.Literal('disabling'),
          Type.Literal('disabled'),
          Type.Literal('data_limit_exceeded'),
        ],
        {
          description:
            'The current status of the SIM card. It will be one of the following: <br/>\n<ul>\n <li><code>registering</code> - the card is being registered</li>\n <li><code>enabling</code> - the card is being enabled</li>\n <li><code>enabled</code> - the card is enabled and ready for use</li>\n <li><code>disabling</code> - the card is being disabled</li>\n <li><code>disabled</code> - the card has been disabled and cannot be used</li>\n <li><code>data_limit_exceeded</code> - the card has exceeded its data consumption limit</li>\n</ul>\nTransitioning between the enabled and disabled states may take a period of time.\n',
          examples: ['enabled'],
          readOnly: true,
        },
      ),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Searchable tags associated with the SIM card',
        examples: [['personal', 'customers', 'active-customers']],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'SIMCard' },
)

export type SIMCard = Static<typeof SIMCardSchema>

export const SIMCardGroupSchema = Type.Object(
  {
    consumed_data: Type.Optional(ConsumedDataSchema),
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
    data_limit: Type.Optional(
      Type.Integer({
        description: 'Upper limit on the amount of data the SIM cards, within the group, can use.',
        examples: [2048],
      }),
    ),
    default: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the SIM card group is the users default group.<br/>The default group is created for the user and can not be removed.',
        examples: [true],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'A user friendly name for the SIM card group.',
        examples: ['My Test Group'],
      }),
    ),
    private_wireless_gateway_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The identification of the related Private Wireless Gateway resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['sim_card_group'],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'SIMCardGroup' },
)

export type SIMCardGroup = Static<typeof SIMCardGroupSchema>

export const SIMCardGroupActionSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(
      Type.String({ examples: ['sim_card_group_action'], readOnly: true }),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          private_wireless_gateway_id: Type.Optional(
            Type.String({
              format: 'uuid',
              description: 'The identification of the related Private Wireless Gateway resource.',
              examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
            }),
          ),
        },
        { description: 'A JSON object representation of the action params.' },
      ),
    ),
    sim_card_group_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The SIM card group identification.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('in-progress'), Type.Literal('completed'), Type.Literal('failed')], {
        examples: ['in-progress'],
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('set_private_wireless_gateway'),
          Type.Literal('remove_private_wireless_gateway'),
        ],
        {
          description: 'Represents the type of the operation requested.',
          examples: ['set_private_wireless_gateway'],
        },
      ),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'SIMCardGroupAction',
    description:
      'This object represents a SIM card group action request. It allows tracking the current status of an operation that impacts the SIM card group and SIM card in it.',
  },
)

export type SIMCardGroupAction = Static<typeof SIMCardGroupActionSchema>

export const SIMCardGroupCreateSchema = Type.Object(
  {
    data_limit: Type.Optional(
      Type.Integer({
        description: 'Upper limit on the amount of data the SIM cards, within the group, can use.',
        examples: [2048],
      }),
    ),
    name: Type.String({
      description: 'A user friendly name for the SIM card group.',
      examples: ['My Test Group'],
    }),
  },
  { ref: 'SIMCardGroupCreate' },
)

export type SIMCardGroupCreate = Static<typeof SIMCardGroupCreateSchema>

export const SIMCardGroupPatchSchema = Type.Object(
  {
    data_limit: Type.Optional(
      Type.Integer({
        description: 'Upper limit on the amount of data the SIM cards, within the group, can use.',
        examples: [2048],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'A user friendly name for the SIM card group.',
        examples: ['My Test Group'],
      }),
    ),
  },
  { ref: 'SIMCardGroupPatch' },
)

export type SIMCardGroupPatch = Static<typeof SIMCardGroupPatchSchema>

export const SIMCardNetworkPreferenceSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
    mobile_operator_networks_preferences: Type.Optional(
      MobileOperatorNetworksPreferencesResponseSchema,
    ),
    record_type: Type.Optional(
      Type.String({ examples: ['sim_card_network_preferences'], readOnly: true }),
    ),
    sim_card_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['6b14e151-8493-4fa1-8664-1cc4e6d14158'] }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'SIMCardNetworkPreference' },
)

export type SIMCardNetworkPreference = Static<typeof SIMCardNetworkPreferenceSchema>

export const SIMCardNetworkPreferenceWithOTAUpdatesSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
    mobile_operator_networks_preferences: Type.Optional(
      MobileOperatorNetworksPreferencesResponseSchema,
    ),
    ota_updates: Type.Optional(Type.Array(CompleteOTAUpdateSchema)),
    record_type: Type.Optional(
      Type.String({ examples: ['sim_card_network_preferences'], readOnly: true }),
    ),
    sim_card_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['6b14e151-8493-4fa1-8664-1cc4e6d14158'] }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'SIMCardNetworkPreferenceWithOTAUpdates' },
)

export type SIMCardNetworkPreferenceWithOTAUpdates = Static<
  typeof SIMCardNetworkPreferenceWithOTAUpdatesSchema
>

export const SIMCardOrderSchema = Type.Object(
  {
    cost: Type.Optional(
      Type.Object(
        {
          amount: Type.Optional(
            Type.String({
              description: 'A string representing the cost amount.',
              examples: ['2.32'],
            }),
          ),
          currency: Type.Optional(
            Type.String({ description: 'Filter by ISO 4217 currency string.', examples: ['USD'] }),
          ),
        },
        {
          description: 'An object representing the total cost of the order.',
          examples: [{ amount: '2.52', currency: 'USD' }],
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was last created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      }),
    ),
    order_address: Type.Optional(
      Type.Object(
        {
          administrative_area: Type.Optional(
            Type.String({
              description: 'State or province where the address is located.',
              examples: ['IL'],
            }),
          ),
          country_code: Type.Optional(
            Type.String({
              description:
                'The mobile operator two-character (ISO 3166-1 alpha-2) origin country code.',
              examples: ['US'],
            }),
          ),
          extended_address: Type.Optional(
            Type.String({
              description: 'Supplemental field for address information.',
              examples: ['Suite 504'],
            }),
          ),
          id: Type.Optional(
            Type.String({
              description: 'Uniquely identifies the address for the order.',
              examples: ['1293384261075731499'],
            }),
          ),
          locality: Type.Optional(
            Type.String({
              description: 'The name of the city where the address is located.',
              examples: ['Chicago'],
            }),
          ),
          postal_code: Type.Optional(
            Type.String({ description: 'Postal code for the address.', examples: ['60654'] }),
          ),
          street_address: Type.Optional(
            Type.String({
              description: 'The name of the street where the address is located.',
              examples: ['311 W Superior St'],
            }),
          ),
        },
        {
          description:
            'An object representing the address information from when the order was submitted.',
          examples: [
            {
              administrative_area: 'IL',
              country_code: 'US',
              extended_address: 'Suite 504',
              id: '1293384261075731499',
              locality: 'Chicago',
              postal_code: '60654',
              street_address: '311 W Superior St',
            },
          ],
          readOnly: true,
        },
      ),
    ),
    quantity: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'The amount of SIM cards requested in the SIM card order.',
        examples: [21],
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['sim_card_order'],
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('processing'),
          Type.Literal('ready_to_ship'),
          Type.Literal('shipped'),
          Type.Literal('delivered'),
        ],
        {
          description:
            'The current status of the SIM Card order.<ul> <li><code>pending</code> - the order is waiting to be processed.</li> <li><code>processing</code> - the order is currently being processed.</li> <li><code>ready_to_ship</code> - the order is ready to be shipped to the specified <b>address</b>.</li> <li><code>shipped</code> - the order was shipped and is on its way to be delivered to the specified <b>address</b>.</li> <li><code>delivered</code> - the order was delivered to the specified <b>address</b>.</li> </ul>',
          examples: ['pending'],
        },
      ),
    ),
    tracking_url: Type.Optional(
      Type.String({
        description: 'The URL used to get tracking information about the order.',
        examples: ['http://www.example.com/'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was last updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'SIMCardOrder' },
)

export type SIMCardOrder = Static<typeof SIMCardOrderSchema>

export const SIMCardOrderPreviewSchema = Type.Object(
  {
    quantity: Type.Optional(
      Type.Integer({
        description: 'The amount of SIM cards requested in the SIM card order.',
        examples: [21],
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['sim_card_order_preview'],
        readOnly: true,
      }),
    ),
    shipping_cost: Type.Optional(
      Type.Object({
        amount: Type.Optional(
          Type.String({
            description: 'A string representing the cost amount.',
            examples: ['2.32'],
          }),
        ),
        currency: Type.Optional(
          Type.String({ description: 'ISO 4217 currency string.', examples: ['USD'] }),
        ),
      }),
    ),
    sim_cards_cost: Type.Optional(
      Type.Object({
        amount: Type.Optional(
          Type.String({
            description: 'A string representing the cost amount.',
            examples: ['2.32'],
          }),
        ),
        currency: Type.Optional(
          Type.String({ description: 'ISO 4217 currency string.', examples: ['USD'] }),
        ),
      }),
    ),
    total_cost: Type.Optional(
      Type.Object({
        amount: Type.Optional(
          Type.String({
            description: 'A string representing the cost amount.',
            examples: ['2.32'],
          }),
        ),
        currency: Type.Optional(
          Type.String({ description: 'ISO 4217 currency string.', examples: ['USD'] }),
        ),
      }),
    ),
  },
  { ref: 'SIMCardOrderPreview' },
)

export type SIMCardOrderPreview = Static<typeof SIMCardOrderPreviewSchema>

export const SIMCardPublicIPStatusSchema = Type.Object(
  {
    error_code: Type.Optional(
      Type.String({
        description:
          'This attribute is an <a href="https://developers.telnyx.com/docs/api/v2/overview#errors">error code</a> related to the failure reason.',
        examples: [null],
        readOnly: true,
      }),
    ),
    error_description: Type.Optional(
      Type.String({
        description:
          'This attribute provides a human-readable explanation of why a failure happened.',
        examples: [null],
        readOnly: true,
      }),
    ),
    value: Type.Optional(
      Type.Union(
        [
          Type.Literal('provisioning'),
          Type.Literal('provisioned'),
          Type.Literal('failed'),
          Type.Literal('decommissioning'),
        ],
        {
          description:
            "The current status or failure details of the SIM card's public IP. <ul>\n <li><code>provisioning</code> - the IP is being provisioned.</li>\n <li><code>provisioned</code> - the IP was provisioned and the SIM is reachable on the public internet.</li>\n <li><code>failed</code> - the provisioning had failed for a reason and it requires an intervention.</li>\n <li><code>decommissioning</code> - the public IP is being removed from the SIM card.</li>\n </ul>\n Transitioning between the provisioning and provisioned states may take some time.",
          examples: ['provisioned'],
          readOnly: true,
          default: 'provisioning',
        },
      ),
    ),
  },
  {
    ref: 'SIMCardPublicIPStatus',
    description: "The current status or failure details of the SIM card's public IP.",
  },
)

export type SIMCardPublicIPStatus = Static<typeof SIMCardPublicIPStatusSchema>

export const SIMCardPublicIPSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
    ip: Type.Optional(
      Type.String({
        description:
          'The provisioned IP address. This attribute will only be available when underlying resource status is in a "provisioned" status.',
        examples: ['192.168.0.0'],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(Type.String({ examples: ['sim_card_public_ip'], readOnly: true })),
    sim_card_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['6b14e151-8493-4fa1-8664-1cc4e6d14158'] }),
    ),
    status: Type.Optional(SIMCardPublicIPStatusSchema),
    type: Type.Optional(
      Type.Literal('ipv4', { examples: ['ipv4'], readOnly: true, default: 'ipv4' }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'SIMCardPublicIP' },
)

export type SIMCardPublicIP = Static<typeof SIMCardPublicIPSchema>

export const SIMCardRegistrationSchema = Type.Object(
  {
    registration_codes: Type.Array(Type.String(), {
      examples: [['0000000001', '0000000002', '0000000003']],
    }),
    sim_card_group_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled'), Type.Literal('standby')], {
        description: 'Status on which the SIM card will be set after being successful registered.',
        examples: ['standby'],
        default: 'enabled',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Searchable tags associated with the SIM card',
        examples: [['personal', 'customers', 'active-customers']],
      }),
    ),
  },
  { ref: 'SIMCardRegistration' },
)

export type SIMCardRegistration = Static<typeof SIMCardRegistrationSchema>

export const SIMCardRegistrationCodeValidationSchema = Type.Object(
  {
    invalid_detail: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The validation message',
          examples: ['This code has already been used.'],
        }),
        Type.Null(),
      ]),
    ),
    record_type: Type.Optional(
      Type.String({ examples: ['sim_card_registration_code_validation'] }),
    ),
    registration_code: Type.Optional(
      Type.String({
        description: 'The 10-digit SIM card registration code',
        examples: [123456789],
      }),
    ),
    valid: Type.Optional(
      Type.Boolean({
        description: 'The attribute that denotes whether the code is valid or not',
        examples: [false],
      }),
    ),
  },
  { ref: 'SIMCardRegistrationCodeValidation' },
)

export type SIMCardRegistrationCodeValidation = Static<
  typeof SIMCardRegistrationCodeValidationSchema
>

export const SIMCardRegistrationCodeValidationsSchema = Type.Object(
  { data: Type.Optional(Type.Array(SIMCardRegistrationCodeValidationSchema)) },
  { ref: 'SIMCardRegistrationCodeValidations' },
)

export type SIMCardRegistrationCodeValidations = Static<
  typeof SIMCardRegistrationCodeValidationsSchema
>

export const SendDTMFRequestSchema = Type.Object(
  {
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
    digits: Type.String({
      description:
        'DTMF digits to send. Valid digits are 0-9, A-D, *, and #. Pauses can be added using w (0.5s) and W (1s).',
      examples: ['1www2WABCDw9'],
    }),
    duration_millis: Type.Optional(
      Type.Integer({
        description:
          'Specifies for how many milliseconds each digit will be played in the audio stream. Ranges from 100 to 500ms',
        examples: [500],
        default: 250,
      }),
    ),
  },
  {
    ref: 'SendDTMFRequest',
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        digits: '1www2WABCDw9',
        duration_millis: 500,
      },
    ],
  },
)

export type SendDTMFRequest = Static<typeof SendDTMFRequestSchema>

export const SendFaxMultipartRequestSchema = Type.Object(
  {
    connection_id: Type.String({
      description: 'The connection ID to send the fax with.',
      examples: ['234423'],
    }),
    contents: Type.String({
      description: 'The file you want to upload. The maximum allowed size is 20 MB.',
    }),
    from: Type.String({
      description: 'The phone number, in E.164 format, the fax will be sent from.',
      examples: ['+13125790015'],
    }),
    quality: Type.Optional(
      Type.String({
        description: 'The quality of the fax. Can be normal, high, very_high.',
        examples: ['high'],
        default: 'high',
      }),
    ),
    store_media: Type.Optional(
      Type.Boolean({ description: 'Should fax media be stored on temporary URL.', default: false }),
    ),
    to: Type.String({
      description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI.',
      examples: ['+13127367276'],
    }),
  },
  { ref: 'SendFaxMultipartRequest' },
)

export type SendFaxMultipartRequest = Static<typeof SendFaxMultipartRequestSchema>

export const SendFaxRequestSchema = Type.Object(
  {
    connection_id: Type.String({
      description: 'The connection ID to send the fax with.',
      examples: ['234423'],
    }),
    from: Type.String({
      description: 'The phone number, in E.164 format, the fax will be sent from.',
      examples: ['+13125790015'],
    }),
    media_name: Type.Optional(
      Type.String({
        description:
          "The media_name of a file to be used for the fax's media. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. media_url and media_name can't be submitted together.",
        examples: ['my_media_uploaded_to_media_storage_api'],
      }),
    ),
    media_url: Type.Optional(
      Type.String({
        description:
          "The URL to the PDF used for the fax's media. media_url and media_name can't be submitted together.",
        examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
      }),
    ),
    quality: Type.Optional(
      Type.String({
        description: 'The quality of the fax. Can be normal, high, very_high.',
        examples: ['high'],
        default: 'high',
      }),
    ),
    store_media: Type.Optional(
      Type.Boolean({
        description:
          "Should fax media be stored on temporary URL. It does not support media_name, they can't be submitted together.",
        default: false,
      }),
    ),
    to: Type.String({
      description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI.',
      examples: ['+13127367276'],
    }),
  },
  { ref: 'SendFaxRequest' },
)

export type SendFaxRequest = Static<typeof SendFaxRequestSchema>

export const ShortCodeSchema = Type.Object(
  {
    country_code: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{2}$',
        description: 'ISO 3166-1 alpha-2 country code.',
        examples: ['US'],
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        readOnly: true,
      }),
    ),
    messaging_profile_id: Type.Union([
      Type.String({ description: 'Unique identifier for a messaging profile.' }),
      Type.Null(),
    ]),
    record_type: Type.Optional(
      Type.Literal('short_code', {
        description: 'Identifies the type of the resource.',
        examples: ['short_code'],
        readOnly: true,
      }),
    ),
    short_code: Type.Optional(
      Type.String({
        description: 'Short digit sequence used to address messages.',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ShortCode',
    examples: [
      {
        country_code: 'US',
        created_at: '2019-01-23T18:10:02.574Z',
        id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        messaging_profile_id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        record_type: 'short_code',
        short_code: '12345',
        updated_at: '2019-01-23T18:10:02.574Z',
      },
    ],
  },
)

export type ShortCode = Static<typeof ShortCodeSchema>

export const SimCardOrderCreateSchema = Type.Object(
  {
    address_id: Type.String({
      description: 'Uniquely identifies the address for the order.',
      examples: ['1293384261075731499'],
    }),
    quantity: Type.Integer({
      minimum: 1,
      description: 'The amount of SIM cards to order.',
      examples: [23],
    }),
  },
  { ref: 'SimCardOrderCreate' },
)

export type SimCardOrderCreate = Static<typeof SimCardOrderCreateSchema>

export const SimpleSIMCardSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
    iccid: Type.Optional(
      Type.String({
        description:
          "The ICCID is the identifier of the specific SIM card/chip. Each SIM is internationally identified by its integrated circuit card identifier (ICCID). ICCIDs are stored in the SIM card's memory and are also engraved or printed on the SIM card body during a process called personalization.\n",
        examples: ['89310410106543789301'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      }),
    ),
    imsi: Type.Optional(
      Type.String({
        description:
          'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
        examples: [81932214823362980],
        readOnly: true,
      }),
    ),
    msisdn: Type.Optional(
      Type.String({
        description:
          "Mobile Station International Subscriber Directory Number (MSISDN) is a number used to identify a mobile phone number internationally. <br/>\nMSISDN is defined by the E.164 numbering plan. It includes a country code and a National Destination Code which identifies the subscriber's operator.\n",
        examples: ['+13109976224'],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(Type.String({ examples: ['sim_card'], readOnly: true })),
    sim_card_group_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('registering'),
          Type.Literal('enabling'),
          Type.Literal('enabled'),
          Type.Literal('disabling'),
          Type.Literal('disabled'),
          Type.Literal('data_limit_exceeded'),
        ],
        {
          description:
            'The current status of the SIM card. It will be one of the following: <br/>\n<ul>\n <li><code>registering</code> - the card is being registered</li>\n <li><code>enabling</code> - the card is being enabled</li>\n <li><code>enabled</code> - the card is enabled and ready for use</li>\n <li><code>disabling</code> - the card is being disabled</li>\n <li><code>disabled</code> - the card has been disabled and cannot be used</li>\n <li><code>data_limit_exceeded</code> - the card has exceeded its data consumption limit</li>\n</ul>\nTransitioning between the enabled and disabled states may take a period of time.\n',
          examples: ['enabled'],
          readOnly: true,
        },
      ),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Searchable tags associated with the SIM card',
        examples: [['personal', 'customers', 'active-customers']],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'SimpleSIMCard' },
)

export type SimpleSIMCard = Static<typeof SimpleSIMCardSchema>

export const SimplifiedOTAUpdateSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(Type.String({ examples: ['ota_update'], readOnly: true })),
    sim_card_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The identification UUID of the related SIM card resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('in-progress'), Type.Literal('completed'), Type.Literal('failed')], {
        examples: ['in-progress'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('sim_card_network_preferences', {
        description:
          'Represents the type of the operation requested. This will relate directly to the source of the request.',
        examples: ['sim_card_network_preferences'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'SimplifiedOTAUpdate',
    description:
      'This object represents an Over the Air (OTA) update request. It allows tracking the current status of a operation that apply settings in a particular SIM card. <br/><br/>',
  },
)

export type SimplifiedOTAUpdate = Static<typeof SimplifiedOTAUpdateSchema>

export const SpeakRequestSchema = Type.Object(
  {
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
    language: Type.Union(
      [
        Type.Literal('arb'),
        Type.Literal('cmn-CN'),
        Type.Literal('cy-GB'),
        Type.Literal('da-DK'),
        Type.Literal('de-DE'),
        Type.Literal('en-AU'),
        Type.Literal('en-GB'),
        Type.Literal('en-GB-WLS'),
        Type.Literal('en-IN'),
        Type.Literal('en-US'),
        Type.Literal('es-ES'),
        Type.Literal('es-MX'),
        Type.Literal('es-US'),
        Type.Literal('fr-CA'),
        Type.Literal('fr-FR'),
        Type.Literal('hi-IN'),
        Type.Literal('is-IS'),
        Type.Literal('it-IT'),
        Type.Literal('ja-JP'),
        Type.Literal('ko-KR'),
        Type.Literal('nb-NO'),
        Type.Literal('nl-NL'),
        Type.Literal('pl-PL'),
        Type.Literal('pt-BR'),
        Type.Literal('pt-PT'),
        Type.Literal('ro-RO'),
        Type.Literal('ru-RU'),
        Type.Literal('sv-SE'),
        Type.Literal('tr-TR'),
      ],
      { description: 'The language you want spoken.', examples: ['en-US'] },
    ),
    payload: Type.String({
      description:
        'The text or SSML to be converted into speech. There is a 5,000 character limit.',
      examples: ['Say this on the call'],
    }),
    payload_type: Type.Optional(
      Type.Union([Type.Literal('text'), Type.Literal('ssml')], {
        description:
          'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
        examples: ['ssml'],
        default: 'text',
      }),
    ),
    service_level: Type.Optional(
      Type.Union([Type.Literal('basic'), Type.Literal('premium')], {
        description:
          'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
        examples: ['premium'],
        default: 'premium',
      }),
    ),
    stop: Type.Optional(
      Type.String({
        description:
          'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
        examples: ['current'],
      }),
    ),
    voice: Type.Union([Type.Literal('male'), Type.Literal('female')], {
      description: 'The gender of the voice used to speak back the text.',
      examples: ['female'],
    }),
  },
  {
    ref: 'SpeakRequest',
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        language: 'arb',
        payload: 'Say this on the call',
        payload_type: 'text',
        service_level: 'basic',
        stop: 'current',
        voice: 'female',
      },
    ],
  },
)

export type SpeakRequest = Static<typeof SpeakRequestSchema>

export const StartForkingRequestSchema = Type.Object(
  {
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
    rx: Type.Optional(
      Type.String({
        description:
          "The network target, <udp:ip_address:port>, where the call's incoming RTP media packets should be forwarded.",
        examples: ['192.0.2.1:9000'],
      }),
    ),
    stream_type: Type.Optional(
      Type.Union([Type.Literal('raw'), Type.Literal('decrypted')], {
        description:
          'Optionally specify a media type to stream. If `decrpyted` selected, Telnyx will decrypt incoming SIP media before forking to the target. `rx` and `tx` are required fields if `decrypted` selected.',
        examples: ['decrypted'],
        default: 'raw',
      }),
    ),
    target: Type.Optional(
      Type.String({
        description:
          "The network target, <udp:ip_address:port>, where the call's RTP media packets should be forwarded. Both incoming and outgoing media packets will be delivered to the specified target, and information about the stream will be included in the encapsulation protocol header, including the direction (0 = inbound; 1 = outbound), leg (0 = A-leg; 1 = B-leg), and call_leg_id.",
        examples: ['udp:192.0.2.1:9000'],
      }),
    ),
    tx: Type.Optional(
      Type.String({
        description:
          "The network target, <udp:ip_address:port>, where the call's outgoing RTP media packets should be forwarded.",
        examples: ['192.0.2.1:9001'],
      }),
    ),
  },
  {
    ref: 'StartForkingRequest',
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        rx: '192.0.2.1:9000',
        target: 'udp:192.0.2.1:9000',
        tx: '192.0.2.1:9001',
      },
    ],
  },
)

export type StartForkingRequest = Static<typeof StartForkingRequestSchema>

export const StartRecordingRequestSchema = Type.Object(
  {
    channels: Type.Union([Type.Literal('single'), Type.Literal('dual')], {
      description:
        'When `dual`, final audio file will be stereo recorded with the first leg on channel A, and the rest on channel B.',
      examples: ['single'],
    }),
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
    format: Type.Union([Type.Literal('wav'), Type.Literal('mp3')], {
      description:
        'The audio file format used when storing the call recording. Can be either `mp3` or `wav`.',
      examples: ['mp3'],
    }),
    max_length: Type.Optional(
      Type.Integer({
        description:
          'Defines the maximum length for the recording in seconds. Minimum value is 0. Maximum value is 14400. Default is 0 (infinite)',
        examples: [100],
        default: 0,
      }),
    ),
    play_beep: Type.Optional(
      Type.Boolean({
        description: 'If enabled, a beep sound will be played at the start of a recording.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'StartRecordingRequest',
    examples: [
      {
        channels: 'single',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        format: 'wav',
        max_length: 0,
        play_beep: true,
      },
    ],
  },
)

export type StartRecordingRequest = Static<typeof StartRecordingRequestSchema>

export const StopForkingRequestSchema = Type.Object(
  {
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
  },
  {
    ref: 'StopForkingRequest',
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  },
)

export type StopForkingRequest = Static<typeof StopForkingRequestSchema>

export const StopGatherRequestSchema = Type.Object(
  {
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
  },
  {
    ref: 'StopGatherRequest',
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  },
)

export type StopGatherRequest = Static<typeof StopGatherRequestSchema>

export const StopRecordingRequestSchema = Type.Object(
  {
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
  },
  {
    ref: 'StopRecordingRequest',
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  },
)

export type StopRecordingRequest = Static<typeof StopRecordingRequestSchema>

export const SubNumberOrderSchema = Type.Object(
  {
    country_code: Type.Optional(Type.String({ examples: ['US'], readOnly: true })),
    created_at: Type.Optional(
      Type.String({
        description: 'An ISO 8901 datetime string denoting when the number order was created.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
        readOnly: true,
      }),
    ),
    order_request_id: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['12ade33a-21c0-473b-b055-b3c836e1c293'],
        readOnly: true,
      }),
    ),
    phone_number_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('local'),
          Type.Literal('toll-free'),
          Type.Literal('mobile'),
          Type.Literal('national'),
          Type.Literal('shared-cost'),
        ],
        { examples: ['local'] },
      ),
    ),
    phone_numbers_count: Type.Optional(
      Type.Integer({
        description: 'The count of phone numbers in the number order.',
        examples: [1],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(Type.String({ examples: ['sub_number_order'], readOnly: true })),
    regulatory_requirements: Type.Optional(Type.Array(SubNumberOrderRegulatoryRequirementSchema)),
    requirements_met: Type.Optional(
      Type.Boolean({
        description: 'True if all requirements are met for every phone number, false otherwise.',
        examples: [true],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'An ISO 8901 datetime string for when the number order was updated.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
    user_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['d70873cd-7c98-401a-81b6-b1ae08246995'] }),
    ),
  },
  { ref: 'SubNumberOrder' },
)

export type SubNumberOrder = Static<typeof SubNumberOrderSchema>

export const TelephonyCredentialSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description: 'ISO-8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    expired: Type.Optional(Type.Boolean({ description: 'Defaults to false' })),
    expires_at: Type.Optional(
      Type.String({
        description: 'ISO-8601 formatted date indicating when the resource will expire.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Identifies the resource.',
        examples: ['c215ade3-0d39-418e-94be-c5f780760199'],
      }),
    ),
    name: Type.Optional(Type.String()),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['credential'],
      }),
    ),
    resource_id: Type.Optional(
      Type.String({
        description: 'Identifies the resource this credential is associated with.',
        examples: ['connection:1234567890'],
      }),
    ),
    sip_password: Type.Optional(
      Type.String({
        description: 'The randomly generated SIP password for the credential.',
        examples: ['a92dbcfb60184a8cb330b0acb2f7617b'],
      }),
    ),
    sip_username: Type.Optional(
      Type.String({
        description: 'The randomly generated SIP username for the credential.',
        examples: ['gencrednCvHU5IYpSBPPsXI2iQsDX'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO-8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
  },
  {
    ref: 'TelephonyCredential',
    examples: [
      {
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
    ],
  },
)

export type TelephonyCredential = Static<typeof TelephonyCredentialSchema>

export const TelephonyCredentialCreateRequestSchema = Type.Object(
  {
    connection_id: Type.String({
      description: 'Identifies the Credential Connection this credential is associated with.',
      examples: ['1234567890'],
    }),
    expires_at: Type.Optional(
      Type.String({
        description: 'ISO-8601 formatted date indicating when the credential will expire.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    name: Type.Optional(Type.String()),
    tag: Type.Optional(
      Type.String({
        description:
          'Tags a credential to filter for bulk operations. A single tag can hold at maximum 1000 credentials.',
        examples: ['some_tag'],
      }),
    ),
  },
  {
    ref: 'TelephonyCredentialCreateRequest',
    examples: [{ connection_id: '1234567890', name: 'My-new-credential' }],
  },
)

export type TelephonyCredentialCreateRequest = Static<typeof TelephonyCredentialCreateRequestSchema>

export const TelephonyCredentialUpdateRequestSchema = Type.Object(
  {
    connection_id: Type.Optional(
      Type.String({
        description: 'Identifies the Credential Connection this credential is associated with.',
        examples: ['987654321'],
      }),
    ),
    expires_at: Type.Optional(
      Type.String({
        description: 'ISO-8601 formatted date indicating when the credential will expire.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    name: Type.Optional(Type.String()),
    tag: Type.Optional(
      Type.String({
        description:
          'Tags a credential to filter for bulk operations. A single tag can hold at maximum 1000 credentials.',
        examples: ['some_tag'],
      }),
    ),
  },
  {
    ref: 'TelephonyCredentialUpdateRequest',
    examples: [{ connection_id: '987654321', name: 'My-new-updated-credential' }],
  },
)

export type TelephonyCredentialUpdateRequest = Static<typeof TelephonyCredentialUpdateRequestSchema>

export const UpdatedAtSchema = Type.String({
  ref: 'UpdatedAt',
  description: 'ISO 8601 formatted date indicating when the resource was updated.',
  examples: ['2020-02-03T22:25:27.521Z'],
})

export type UpdatedAt = Static<typeof UpdatedAtSchema>

export const TexmlApplicationSchema = Type.Object(
  {
    active: Type.Optional(ConnectionActiveSchema),
    anchorsite_override: Type.Optional(AnchorsiteOverrideSchema),
    created_at: Type.Optional(CreatedAtSchema),
    dtmf_type: Type.Optional(DtmfTypeSchema),
    first_command_timeout: Type.Optional(FirstCommandTimeoutSchema),
    first_command_timeout_secs: Type.Optional(FirstCommandTimeoutSecsSchema),
    friendly_name: Type.Optional(ApplicationNameSchema),
    id: Type.Optional(IntIdSchema),
    inbound: Type.Optional(
      Type.Object({
        channel_limit: Type.Optional(
          Type.Integer({
            description:
              'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
            examples: [10],
          }),
        ),
        sip_subdomain: Type.Optional(
          Type.String({
            description:
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            examples: ['example'],
          }),
        ),
        sip_subdomain_receive_settings: Type.Optional(
          Type.Union([Type.Literal('only_my_connections'), Type.Literal('from_anyone')], {
            description:
              'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
            examples: ['only_my_connections'],
            default: 'from_anyone',
          }),
        ),
      }),
    ),
    outbound: Type.Optional(
      Type.Object({
        channel_limit: Type.Optional(
          Type.Integer({
            description:
              'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
            examples: [10],
          }),
        ),
        outbound_voice_profile_id: Type.Optional(OutboundVoiceProfileIdSchema),
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['texml_application'],
      }),
    ),
    status_callback: Type.Optional(
      Type.String({
        description:
          'URL for Telnyx to send requests to containing information about call progress events.',
        examples: ['https://example.com'],
      }),
    ),
    status_callback_method: Type.Optional(
      Type.Union([Type.Literal('get'), Type.Literal('post')], {
        description:
          'HTTP request method Telnyx should use when requesting the status_callback URL.',
        examples: ['get'],
        default: 'post',
      }),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
    voice_fallback_url: Type.Optional(
      Type.String({
        description:
          'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
        examples: ['https://fallback.example.com'],
      }),
    ),
    voice_method: Type.Optional(
      Type.Union([Type.Literal('get'), Type.Literal('post')], {
        description:
          "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
        examples: ['get'],
        default: 'post',
      }),
    ),
    voice_url: Type.Optional(
      Type.String({
        description: 'URL to which Telnyx will deliver your XML Translator webhooks.',
        examples: ['https://example.com'],
      }),
    ),
  },
  {
    ref: 'TexmlApplication',
    examples: [
      {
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
    ],
  },
)

export type TexmlApplication = Static<typeof TexmlApplicationSchema>

export const TranscriptionSchema = Type.Object(
  {
    event_type: Type.Optional(
      Type.Literal('call.transcription', {
        description: 'The type of event being delivered.',
        examples: ['call.transcription'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      }),
    ),
    payload: Type.Optional(
      Type.Object({
        call_control_id: Type.Optional(
          Type.String({
            description: 'Unique identifier and token for controlling the call.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          }),
        ),
        call_leg_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          }),
        ),
        call_session_id: Type.Optional(
          Type.String({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          }),
        ),
        client_state: Type.Optional(
          Type.String({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          }),
        ),
        connection_id: Type.Optional(
          Type.String({
            description: 'Telnyx connection ID used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          }),
        ),
        transcription_data: Type.Optional(
          Type.Object({
            confidence: Type.Optional(
              Type.Number({
                description: 'Speech recognition confidence level.',
                examples: [0.977219],
              }),
            ),
            transcript: Type.Optional(
              Type.String({
                description: 'Recognized text.',
                examples: ['hello this is a test speech'],
              }),
            ),
          }),
        ),
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('event', {
        description: 'Identifies the type of the resource.',
        examples: ['event'],
      }),
    ),
  },
  {
    ref: 'Transcription',
    examples: [
      {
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
    ],
  },
)

export type Transcription = Static<typeof TranscriptionSchema>

export const TranscriptionEventSchema = Type.Object(
  { data: Type.Optional(TranscriptionSchema) },
  { ref: 'TranscriptionEvent' },
)

export type TranscriptionEvent = Static<typeof TranscriptionEventSchema>

export const TranscriptionStartRequestSchema = Type.Object(
  {
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
    language: Type.Optional(
      Type.Union(
        [
          Type.Literal('de'),
          Type.Literal('en'),
          Type.Literal('es'),
          Type.Literal('fr'),
          Type.Literal('it'),
          Type.Literal('pl'),
        ],
        { description: 'Language to use for speech recognition', examples: ['en'], default: 'en' },
      ),
    ),
  },
  {
    ref: 'TranscriptionStartRequest',
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        language: 'en',
      },
    ],
  },
)

export type TranscriptionStartRequest = Static<typeof TranscriptionStartRequestSchema>

export const TranscriptionStopRequestSchema = Type.Object(
  {
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
  },
  {
    ref: 'TranscriptionStopRequest',
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  },
)

export type TranscriptionStopRequest = Static<typeof TranscriptionStopRequestSchema>

export const TransferCallRequestSchema = Type.Object(
  {
    answering_machine_detection: Type.Optional(
      Type.Union(
        [
          Type.Literal('detect'),
          Type.Literal('detect_beep'),
          Type.Literal('detect_words'),
          Type.Literal('greeting_end'),
          Type.Literal('disabled'),
        ],
        {
          description:
            "Enables Answering Machine Detection. When a call is answered, Telnyx runs real-time detection to determine if it was picked up by a human or a machine and sends an `call.machine.detection.ended` webhook with the analysis result. If 'greeting_end' or 'detect_words' is used and a 'machine' is detected, you will receive another 'call.machine.greeting.ended' webhook when the answering machine greeting ends with a beep or silence. If `detect_beep` is used, you will only receive 'call.machine.greeting.ended' if a beep is detected.",
          default: 'disabled',
        },
      ),
    ),
    answering_machine_detection_config: Type.Optional(
      Type.Object(
        {
          after_greeting_silence_millis: Type.Optional(
            Type.Integer({
              description:
                'Silence duration threshold after a greeting message or voice for it be considered human.',
              examples: [1000],
              default: 800,
            }),
          ),
          between_words_silence_millis: Type.Optional(
            Type.Integer({
              description: 'Maximum threshold for silence between words.',
              examples: [100],
              default: 50,
            }),
          ),
          greeting_duration_millis: Type.Optional(
            Type.Integer({
              description:
                'Maximum threshold of a human greeting. If greeting longer than this value, considered machine.',
              examples: [1500],
              default: 3500,
            }),
          ),
          greeting_silence_duration_millis: Type.Optional(
            Type.Integer({
              description:
                'If machine already detected, maximum threshold for silence between words. If exceeded, the greeting is considered ended.',
              examples: [2000],
              default: 1500,
            }),
          ),
          greeting_total_analysis_time_millis: Type.Optional(
            Type.Integer({
              description:
                'If machine already detected, maximum timeout threshold to determine the end of the machine greeting.',
              examples: [7500],
              default: 5000,
            }),
          ),
          initial_silence_millis: Type.Optional(
            Type.Integer({
              description:
                'If initial silence duration is greater than this value, consider it a machine.',
              examples: [1800],
              default: 3500,
            }),
          ),
          maximum_number_of_words: Type.Optional(
            Type.Integer({
              description:
                'If number of detected words is greater than this value, consder it a machine.',
              examples: [3],
              default: 5,
            }),
          ),
          maximum_word_length_millis: Type.Optional(
            Type.Integer({
              description:
                'If a single word lasts longer than this threshold, consider it a machine.',
              examples: [2000],
              default: 3500,
            }),
          ),
          silence_threshold: Type.Optional(
            Type.Integer({
              description: 'Minimum noise threshold for any analysis.',
              examples: [512],
              default: 256,
            }),
          ),
          total_analysis_time_millis: Type.Optional(
            Type.Integer({
              description: 'Maximum timeout threshold for overall detection.',
              examples: [5000],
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
    audio_url: Type.Optional(
      Type.String({
        description:
          'The URL of a file to be played back when the transfer destination answers before bridging the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
        examples: ['http://example.com/message.wav'],
      }),
    ),
    client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
    custom_headers: Type.Optional(
      Type.Array(CustomSipHeaderSchema, {
        description: 'Custom headers to be added to the SIP INVITE.',
        examples: [
          [
            { name: 'head_1', value: 'val_1' },
            { name: 'head_2', value: 'val_2' },
          ],
        ],
      }),
    ),
    from: Type.Optional(
      Type.String({
        description:
          'The `from` number to be used as the caller id presented to the destination (`to` number). The number should be in +E164 format. This attribute will default to the `from` number of the original call if omitted.',
        examples: ['+18005550101'],
      }),
    ),
    from_display_name: Type.Optional(
      Type.String({
        description:
          'The `from_display_name` string to be used as the caller id name (SIP From Display Name) presented to the destination (`to` number). The string should have a maximum of 128 characters, containing only letters, numbers, spaces, and -_~!.+ special characters. If ommited, the display name will be the same as the number in the `from` field.',
        examples: ['Company Name'],
      }),
    ),
    media_name: Type.Optional(
      Type.String({
        description:
          'The media_name of a file to be played back when the transfer destination answers before bridging the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        examples: ['my_media_uploaded_to_media_storage_api'],
      }),
    ),
    sip_auth_password: Type.Optional(
      Type.String({
        description: 'SIP Authentication password used for SIP challenges.',
        examples: ['password'],
      }),
    ),
    sip_auth_username: Type.Optional(
      Type.String({
        description: 'SIP Authentication username used for SIP challenges.',
        examples: ['username'],
      }),
    ),
    target_leg_client_state: Type.Optional(
      Type.String({
        description:
          'Use this field to add state to every subsequent webhook for the new leg. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      }),
    ),
    time_limit_secs: Type.Optional(
      Type.Integer({
        description:
          'Sets the maximum duration of a Call Control Leg in seconds. If the time limit is reached, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `time_limit` will be sent. For example, by setting a time limit of 120 seconds, a Call Leg will be automatically terminated two minutes after being answered. The default time limit is 14400 seconds or 4 hours and this is also the maximum allowed call length.',
        examples: [600],
        default: 14400,
      }),
    ),
    timeout_secs: Type.Optional(
      Type.Integer({
        description:
          'The number of seconds that Telnyx will wait for the call to be answered by the destination to which it is being transferred. If the timeout is reached before an answer is received, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `timeout` will be sent. Minimum value is 5 seconds. Maximum value is 120 seconds.',
        examples: [60],
        default: 30,
      }),
    ),
    to: Type.String({
      description: 'The DID or SIP URI to dial out and bridge to the given call.',
      examples: ['+18005550100 or sip:username@sip.telnyx.com'],
    }),
    webhook_url: Type.Optional(
      Type.String({
        description:
          'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
        examples: ['https://www.example.com/server-b/'],
      }),
    ),
    webhook_url_method: Type.Optional(
      Type.Union([Type.Literal('POST'), Type.Literal('GET')], {
        description: 'HTTP request type used for `webhook_url`.',
        examples: ['GET'],
        default: 'POST',
      }),
    ),
  },
  {
    ref: 'TransferCallRequest',
    examples: [
      {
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
    ],
  },
)

export type TransferCallRequest = Static<typeof TransferCallRequestSchema>

export const UnprocessableEntityErrorSchema = Type.Object(
  {
    code: Type.String(),
    detail: Type.Optional(Type.String()),
    meta: Type.Optional(Type.Object({})),
    source: Type.Optional(
      Type.Object({
        parameter: Type.Optional(
          Type.String({ description: 'Indicates which query parameter caused the error.' }),
        ),
        pointer: Type.Optional(
          Type.String({ description: 'JSON pointer (RFC6901) to the offending entity.' }),
        ),
      }),
    ),
    title: Type.String(),
  },
  { ref: 'UnprocessableEntityError' },
)

export type UnprocessableEntityError = Static<typeof UnprocessableEntityErrorSchema>

export const UpdateAuthenticationProviderRequestSchema = Type.Object(
  {
    active: Type.Optional(ActiveSchema),
    name: Type.Optional(Name2Schema),
    settings: Type.Optional(SettingsSchema),
    settings_url: Type.Optional(SettingsUrlSchema),
    short_name: Type.Optional(ShortNameSchema),
  },
  {
    ref: 'UpdateAuthenticationProviderRequest',
    examples: [
      {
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
    ],
  },
)

export type UpdateAuthenticationProviderRequest = Static<
  typeof UpdateAuthenticationProviderRequestSchema
>

export const UpdateBillingGroupSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'A name for the billing group' })) },
  { ref: 'UpdateBillingGroup', examples: [{ name: 'string' }] },
)

export type UpdateBillingGroup = Static<typeof UpdateBillingGroupSchema>

export const UpdateCallControlApplicationRequestSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'Specifies whether the connection can be used.', default: true }),
    ),
    anchorsite_override: Type.Optional(
      Type.Union(
        [
          Type.Literal('"Latency"'),
          Type.Literal('"Chicago, IL"'),
          Type.Literal('"Ashburn, VA"'),
          Type.Literal('"San Jose, CA"'),
        ],
        {
          description:
            "<code>Latency</code> directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
          examples: ['"Amsterdam, Netherlands"'],
          default: '"Latency"',
        },
      ),
    ),
    application_name: Type.String({
      description: 'A user-assigned name to help manage the application.',
      examples: ['call-router'],
    }),
    dtmf_type: Type.Optional(
      Type.Union([Type.Literal('RFC 2833'), Type.Literal('Inband'), Type.Literal('SIP INFO')], {
        description:
          'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
        examples: ['Inband'],
        default: 'RFC 2833',
      }),
    ),
    first_command_timeout: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
        examples: [true],
        default: false,
      }),
    ),
    first_command_timeout_secs: Type.Optional(
      Type.Integer({
        description: 'Specifies how many seconds to wait before timing out a dial command.',
        examples: [10],
        default: 30,
      }),
    ),
    inbound: Type.Optional(CallControlApplicationInboundSchema),
    outbound: Type.Optional(CallControlApplicationOutboundSchema),
    webhook_api_version: Type.Optional(
      Type.Union([Type.Literal('1'), Type.Literal('2')], {
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
        default: '1',
      }),
    ),
    webhook_event_failover_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          examples: ['https://failover.example.com'],
          default: '',
        }),
        Type.Null(),
      ]),
    ),
    webhook_event_url: Type.String({
      description:
        "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
      examples: ['https://example.com'],
    }),
    webhook_timeout_secs: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 30,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          examples: [25],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UpdateCallControlApplicationRequest',
    examples: [
      {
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
    ],
  },
)

export type UpdateCallControlApplicationRequest = Static<
  typeof UpdateCallControlApplicationRequestSchema
>

export const UpdateConferenceRequestSchema = Type.Object(
  {
    call_control_id: Type.String({
      description: 'Unique identifier and token for controlling the call',
      examples: [
        'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
      ],
    }),
    command_id: Type.Optional(
      Type.String({
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      }),
    ),
    supervisor_role: Type.Union(
      [
        Type.Literal('barge'),
        Type.Literal('monitor'),
        Type.Literal('none'),
        Type.Literal('whisper'),
      ],
      {
        description:
          'Sets the participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
        examples: ['whisper'],
      },
    ),
    whisper_call_control_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Array of unique call_control_ids the supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
        examples: [
          [
            'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
            'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
          ],
        ],
      }),
    ),
  },
  {
    ref: 'UpdateConferenceRequest',
    examples: [
      {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        supervisor_role: 'whisper',
        whisper_call_control_ids: [
          'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
          'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
        ],
      },
    ],
  },
)

export type UpdateConferenceRequest = Static<typeof UpdateConferenceRequestSchema>

export const UpdateCredentialConnectionRequestSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean({ description: 'Defaults to true' })),
    anchorsite_override: Type.Optional(AnchorsiteOverrideSchema),
    connection_name: Type.Optional(Type.String()),
    default_on_hold_comfort_noise_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        default: false,
      }),
    ),
    dtmf_type: Type.Optional(DtmfTypeSchema),
    encode_contact_header_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        default: false,
      }),
    ),
    encrypted_media: Type.Optional(EncryptedMediaSchema),
    inbound: Type.Optional(CredentialInboundSchema),
    onnet_t38_passthrough_enabled: Type.Optional(
      Type.Boolean({
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        default: false,
      }),
    ),
    outbound: Type.Optional(CredentialOutboundSchema),
    password: Type.Optional(
      Type.String({
        description:
          'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
        examples: ['my123secure456password789'],
      }),
    ),
    rtcp_settings: Type.Optional(ConnectionRtcpSettingsSchema),
    sip_uri_calling_preference: Type.Optional(
      Type.Union(
        [Type.Literal('disabled'), Type.Literal('unrestricted'), Type.Literal('internal')],
        {
          description:
            'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
          default: 'disabled',
        },
      ),
    ),
    user_name: Type.Optional(
      Type.String({
        description:
          'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
        examples: ['myusername123'],
      }),
    ),
    webhook_api_version: Type.Optional(
      Type.Union([Type.Literal('1'), Type.Literal('2')], {
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
        default: '1',
      }),
    ),
    webhook_event_failover_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          examples: ['https://failover.example.com'],
          default: '',
        }),
        Type.Null(),
      ]),
    ),
    webhook_event_url: Type.Optional(
      Type.String({
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        examples: ['https://example.com'],
      }),
    ),
    webhook_timeout_secs: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 30,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          examples: [25],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UpdateCredentialConnectionRequest',
    examples: [
      {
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
    ],
  },
)

export type UpdateCredentialConnectionRequest = Static<
  typeof UpdateCredentialConnectionRequestSchema
>

export const UpdateFaxApplicationRequestSchema = Type.Object(
  {
    active: Type.Optional(ConnectionActiveSchema),
    anchorsite_override: Type.Optional(AnchorsiteOverrideSchema),
    application_name: ApplicationNameSchema,
    inbound: Type.Optional(
      Type.Object({
        channel_limit: Type.Optional(
          Type.Integer({
            description:
              'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
            examples: [10],
          }),
        ),
        sip_subdomain: Type.Optional(
          Type.String({
            description:
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            examples: ['example'],
          }),
        ),
        sip_subdomain_receive_settings: Type.Optional(
          Type.Union([Type.Literal('only_my_connections'), Type.Literal('from_anyone')], {
            description:
              'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
            examples: ['only_my_connections'],
            default: 'from_anyone',
          }),
        ),
      }),
    ),
    outbound: Type.Optional(
      Type.Object({
        channel_limit: Type.Optional(
          Type.Integer({
            description:
              'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
            examples: [10],
          }),
        ),
        outbound_voice_profile_id: Type.Optional(OutboundVoiceProfileIdSchema),
      }),
    ),
    webhook_event_failover_url: Type.Optional(WebhookEventFailoverUrlSchema),
    webhook_event_url: WebhookEventUrlSchema,
    webhook_timeout_secs: Type.Optional(WebhookTimeoutSecsSchema),
  },
  {
    ref: 'UpdateFaxApplicationRequest',
    examples: [
      {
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
    ],
  },
)

export type UpdateFaxApplicationRequest = Static<typeof UpdateFaxApplicationRequestSchema>

export const UpdateFqdnConnectionRequestSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean({ description: 'Defaults to true' })),
    anchorsite_override: Type.Optional(AnchorsiteOverrideSchema),
    connection_name: Type.Optional(Type.String()),
    default_on_hold_comfort_noise_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        default: true,
      }),
    ),
    dtmf_type: Type.Optional(DtmfTypeSchema),
    encode_contact_header_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        default: false,
      }),
    ),
    encrypted_media: Type.Optional(EncryptedMediaSchema),
    inbound: Type.Optional(InboundFqdnSchema),
    onnet_t38_passthrough_enabled: Type.Optional(
      Type.Boolean({
        description:
          "Enable on-net T38 if you prefer that the sender and receiver negotiate T38 directly when both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call according to each leg's settings.",
        default: false,
      }),
    ),
    rtcp_settings: Type.Optional(ConnectionRtcpSettingsSchema),
    transport_protocol: Type.Optional(FqdnConnectionTransportProtocolSchema),
    webhook_api_version: Type.Optional(
      Type.Union([Type.Literal('1'), Type.Literal('2')], {
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
        default: '1',
      }),
    ),
    webhook_event_failover_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          examples: ['https://failover.example.com'],
          default: '',
        }),
        Type.Null(),
      ]),
    ),
    webhook_event_url: Type.Optional(
      Type.String({
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        examples: ['https://example.com'],
      }),
    ),
    webhook_timeout_secs: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 30,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          examples: [25],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UpdateFqdnConnectionRequest',
    examples: [
      {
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
    ],
  },
)

export type UpdateFqdnConnectionRequest = Static<typeof UpdateFqdnConnectionRequestSchema>

export const UpdateFqdnRequestSchema = Type.Object(
  {
    connection_id: Type.Optional(
      Type.String({
        description: 'ID of the FQDN connection to which this IP should be attached.',
      }),
    ),
    dns_record_type: Type.Optional(
      Type.String({
        description:
          "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
        examples: ['a'],
      }),
    ),
    fqdn: Type.Optional(
      Type.String({ description: 'FQDN represented by this resource.', examples: ['example.com'] }),
    ),
    port: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Port to use when connecting to this FQDN.',
          examples: [5060],
          default: 5060,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UpdateFqdnRequest',
    examples: [
      {
        connection_id: '1516447646313612565',
        dns_record_type: 'a',
        fqdn: 'example.com',
        port: 8080,
      },
    ],
  },
)

export type UpdateFqdnRequest = Static<typeof UpdateFqdnRequestSchema>

export const UpdateIpConnectionRequestSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean({ description: 'Defaults to true' })),
    anchorsite_override: Type.Optional(AnchorsiteOverrideSchema),
    connection_name: Type.Optional(Type.String()),
    default_on_hold_comfort_noise_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        default: true,
      }),
    ),
    dtmf_type: Type.Optional(DtmfTypeSchema),
    encode_contact_header_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        default: false,
      }),
    ),
    encrypted_media: Type.Optional(EncryptedMediaSchema),
    inbound: Type.Optional(InboundIpSchema),
    onnet_t38_passthrough_enabled: Type.Optional(
      Type.Boolean({
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        default: false,
      }),
    ),
    outbound: Type.Optional(OutboundIpSchema),
    rtcp_settings: Type.Optional(ConnectionRtcpSettingsSchema),
    transport_protocol: Type.Optional(
      Type.Union([Type.Literal('UDP'), Type.Literal('TCP'), Type.Literal('TLS')], {
        description:
          'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
        default: 'UDP',
      }),
    ),
    webhook_api_version: Type.Optional(
      Type.Union([Type.Literal('1'), Type.Literal('2')], {
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
        default: '1',
      }),
    ),
    webhook_event_failover_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          examples: ['https://failover.example.com'],
          default: '',
        }),
        Type.Null(),
      ]),
    ),
    webhook_event_url: Type.Optional(
      Type.String({
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        examples: ['https://example.com'],
      }),
    ),
    webhook_timeout_secs: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 30,
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          examples: [25],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UpdateIpConnectionRequest',
    examples: [
      {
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
    ],
  },
)

export type UpdateIpConnectionRequest = Static<typeof UpdateIpConnectionRequestSchema>

export const UpdateIpRequestSchema = Type.Object(
  {
    connection_id: Type.Optional(
      Type.String({ description: 'ID of the IP Connection to which this IP should be attached.' }),
    ),
    ip_address: Type.String({
      description: 'IP adddress represented by this resource.',
      examples: ['192.168.0.0'],
    }),
    port: Type.Optional(
      Type.Integer({
        description: 'Port to use when connecting to this IP.',
        examples: [5060],
        default: 5060,
      }),
    ),
  },
  {
    ref: 'UpdateIpRequest',
    examples: [
      {
        connection_id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        ip_address: '192.168.0.0',
        port: 5060,
      },
    ],
  },
)

export type UpdateIpRequest = Static<typeof UpdateIpRequestSchema>

export const UpdateMediaMultipartRequestSchema = Type.Object(
  {
    media: Type.Optional(
      Type.String({
        description: 'The file you want to upload. The maximum allowed size is 20 MB.',
      }),
    ),
    ttl_secs: Type.Optional(
      Type.Integer({
        description:
          'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
        examples: [86400],
      }),
    ),
  },
  { ref: 'UpdateMediaMultipartRequest', examples: [{ media: 'string($binary)', ttl_secs: 86400 }] },
)

export type UpdateMediaMultipartRequest = Static<typeof UpdateMediaMultipartRequestSchema>

export const UpdateMediaRequestSchema = Type.Object(
  {
    media_url: Type.Optional(
      Type.String({
        description:
          'The URL where the media to be stored in Telnyx network is currently hosted. The maximum allowed size is 20 MB.',
        examples: ['http://www.example.com/audio.mp3'],
      }),
    ),
    ttl_secs: Type.Optional(
      Type.Integer({
        description:
          'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
        examples: [86400],
      }),
    ),
  },
  {
    ref: 'UpdateMediaRequest',
    examples: [{ media_url: 'http://www.example.com/audio.mp3', ttl_secs: 86400 }],
  },
)

export type UpdateMediaRequest = Static<typeof UpdateMediaRequestSchema>

export const UpdateMessagingProfileRequestSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Specifies whether the messaging profile is enabled or not.' }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the type of resource.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'A user friendly name for the messaging profile.' }),
    ),
    number_pool_settings: Type.Optional(NumberPoolSettingsSchema),
    record_type: Type.Optional(
      Type.Literal('messaging_profile', {
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      }),
    ),
    url_shortener_settings: Type.Optional(UrlShortenerSettingsSchema),
    v1_secret: Type.Optional(
      Type.String({ description: 'Secret used to authenticate with v1 endpoints.' }),
    ),
    webhook_api_version: Type.Optional(
      Type.Union([Type.Literal('1'), Type.Literal('2'), Type.Literal('2010-04-01')], {
        description:
          'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
      }),
    ),
    webhook_failover_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
        }),
        Type.Null(),
      ]),
    ),
    webhook_url: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The URL where webhooks related to this messaging profile will be sent.',
        }),
        Type.Null(),
      ]),
    ),
    whitelisted_destinations: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({ pattern: '^[A-Z]{2}$', description: 'ISO 3166-1 alpha-2 country code.' }),
          {
            description:
              'Destinations to which the messaging profile is allowed to send. If set to `null`, all destinations will be allowed. Setting a value of `["*"]` has the equivalent effect. The elements in the list must be valid ISO 3166-1 alpha-2 country codes.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UpdateMessagingProfileRequest',
    examples: [
      {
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
    ],
  },
)

export type UpdateMessagingProfileRequest = Static<typeof UpdateMessagingProfileRequestSchema>

export const UpdateNumberOrderDocumentRequestSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description:
          'An ISO 8901 datetime string denoting when the number order document was uploaded.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
    customer_reference: Type.Optional(
      Type.String({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      }),
    ),
    file_id: Type.Optional(
      Type.String({
        description: 'The id of the file to associate as a number order document.',
        examples: ['1e3c5822-0362-4702-8e46-5a129f0d3976'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['387d1e31-a218-4375-8151-103f2d5e2d2c'],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(
      Type.String({ examples: ['number_order_document'], readOnly: true }),
    ),
    requirement_type: Type.Optional(
      Type.Union(
        [Type.Literal('address_proof'), Type.Literal('identification'), Type.Literal('reg_form')],
        { readOnly: true },
      ),
    ),
    requirements_id: Type.Optional(
      Type.String({
        description: 'Unique id for a requirement.',
        examples: ['36aaf27d-986b-493c-bd1b-de16af2e4292'],
      }),
    ),
  },
  {
    ref: 'UpdateNumberOrderDocumentRequest',
    examples: [
      {
        created_at: '2018-01-01T00:00:00.000000Z',
        customer_reference: 'MY REF 001',
        file_id: '1e3c5822-0362-4702-8e46-5a129f0d3976',
        id: '387d1e31-a218-4375-8151-103f2d5e2d2c',
        record_type: 'number_order_document',
        requirement_type: 'address_proof',
        requirements_id: '36aaf27d-986b-493c-bd1b-de16af2e4292',
      },
    ],
  },
)

export type UpdateNumberOrderDocumentRequest = Static<typeof UpdateNumberOrderDocumentRequestSchema>

export const UpdateRegulatoryRequirementSchema = Type.Object(
  {
    field_value: Type.Optional(
      Type.String({
        description:
          'The value of the requirement, this could be an id to a resource or a string value.',
        examples: ['45f45a04-b4be-4592-95b1-9306b9db2b21'],
      }),
    ),
    requirement_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique id for a requirement.',
        examples: ['8ffb3622-7c6b-4ccc-b65f-7a3dc0099576'],
      }),
    ),
  },
  { ref: 'UpdateRegulatoryRequirement' },
)

export type UpdateRegulatoryRequirement = Static<typeof UpdateRegulatoryRequirementSchema>

export const UpdateNumberOrderPhoneNumberRequestSchema = Type.Object(
  { regulatory_requirements: Type.Optional(Type.Array(UpdateRegulatoryRequirementSchema)) },
  { ref: 'UpdateNumberOrderPhoneNumberRequest' },
)

export type UpdateNumberOrderPhoneNumberRequest = Static<
  typeof UpdateNumberOrderPhoneNumberRequestSchema
>

export const UpdateNumberOrderRequestSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description: 'An ISO 8901 datetime string denoting when the number order was created.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
    customer_reference: Type.Optional(
      Type.String({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
        readOnly: true,
      }),
    ),
    phone_numbers: Type.Optional(Type.Array(PhoneNumberSchema, { writeOnly: true })),
    phone_numbers_count: Type.Optional(
      Type.Integer({
        description: 'The count of phone numbers in the number order.',
        examples: [1],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(Type.String({ examples: ['number_order'], readOnly: true })),
    requirements_met: Type.Optional(
      Type.Boolean({
        description: 'True if all requirements are met for every phone number, false otherwise.',
        examples: [true],
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('pending'), Type.Literal('success'), Type.Literal('failure')], {
        description: 'The status of the order.',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'An ISO 8901 datetime string for when the number order was updated.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'UpdateNumberOrderRequest',
    examples: [
      {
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
    ],
  },
)

export type UpdateNumberOrderRequest = Static<typeof UpdateNumberOrderRequestSchema>

export const UpdateOutboundVoiceProfileRequestSchema = Type.Object(
  {
    billing_group_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
          examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    call_recording: Type.Optional(OutboundCallRecordingSchema),
    concurrent_call_limit: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Must be no more than your global concurrent call limit. Null means no limit.',
          examples: [10],
        }),
        Type.Null(),
      ]),
    ),
    daily_spend_limit: Type.Optional(
      Type.String({
        description:
          'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
        examples: ['100.00'],
      }),
    ),
    daily_spend_limit_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
        examples: [true],
        default: false,
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
        examples: [true],
        default: true,
      }),
    ),
    max_destination_rate: Type.Optional(
      Type.Number({
        description:
          'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
      }),
    ),
    name: Type.String({
      minLength: 3,
      description: 'A user-supplied name to help with organization.',
      examples: ['office'],
    }),
    service_plan: Type.Optional(ServicePlanSchema),
    tags: Type.Optional(Type.Array(Type.String(), { examples: [['office-profile']] })),
    traffic_type: Type.Optional(TrafficTypeSchema),
    usage_payment_method: Type.Optional(UsagePaymentMethodSchema),
    whitelisted_destinations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
        examples: [['US', 'BR', 'AU']],
        default: ['US', 'CA'],
      }),
    ),
  },
  {
    ref: 'UpdateOutboundVoiceProfileRequest',
    examples: [
      {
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
    ],
  },
)

export type UpdateOutboundVoiceProfileRequest = Static<
  typeof UpdateOutboundVoiceProfileRequestSchema
>

export const UpdatePhoneNumberMessagingSettingsRequestSchema = Type.Object(
  {
    messaging_product: Type.Optional(
      Type.String({
        description: 'The requested messaging product the number should be on',
        examples: ['P2P'],
      }),
    ),
    messaging_profile_id: Type.Optional(
      Type.String({ description: 'Unique identifier for a messaging profile.' }),
    ),
  },
  {
    ref: 'UpdatePhoneNumberMessagingSettingsRequest',
    examples: [
      { messaging_product: 'P2P', messaging_profile_id: 'dd50eba1-a0c0-4563-9925-b25e842a7cb6' },
    ],
  },
)

export type UpdatePhoneNumberMessagingSettingsRequest = Static<
  typeof UpdatePhoneNumberMessagingSettingsRequestSchema
>

export const UpdatePhoneNumberRequestSchema = Type.Object(
  {
    billing_group_id: Type.Optional(
      Type.String({
        description: 'Identifies the billing group associated with the phone number.',
      }),
    ),
    connection_id: Type.Optional(
      Type.String({ description: 'Identifies the connection associated with the phone number.' }),
    ),
    customer_reference: Type.Optional(
      Type.String({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      }),
    ),
    external_pin: Type.Optional(
      Type.String({
        description:
          'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, we will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Identifies the type of resource.', readOnly: true }),
    ),
    number_level_routing: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
        default: 'enabled',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of user-assigned tags to help organize phone numbers.',
      }),
    ),
  },
  {
    ref: 'UpdatePhoneNumberRequest',
    examples: [
      {
        address_id: 'dc8f39ac-953d-4520-b93b-786ae87db0da',
        billing_group_id: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd494',
        connection_id: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd494',
        customer_reference: 'customer-reference',
        external_pin: '1234',
        id: 'dc8e4d67-33a0-4cbb-af74-7b58f05bd494',
        number_level_routing: 'disabled',
        tags: ['tag'],
      },
    ],
  },
)

export type UpdatePhoneNumberRequest = Static<typeof UpdatePhoneNumberRequestSchema>

export const UpdatePhoneNumberVoiceSettingsRequestSchema = Type.Object(
  {
    call_forwarding: Type.Optional(CallForwardingSchema),
    call_recording: Type.Optional(CallRecordingSchema),
    cnam_listing: Type.Optional(CnamListingSchema),
    media_features: Type.Optional(MediaFeaturesSchema),
    tech_prefix_enabled: Type.Optional(
      Type.Boolean({
        description: 'Controls whether a tech prefix is enabled for this phone number.',
        default: false,
      }),
    ),
    translated_number: Type.Optional(
      Type.String({
        description:
          'This field allows you to rewrite the destination number of an inbound call before the call is routed to you. The value of this field may be any alphanumeric value, and the value will replace the number originally dialed.',
      }),
    ),
    usage_payment_method: Type.Optional(
      Type.Union([Type.Literal('pay-per-minute'), Type.Literal('channel')], {
        description:
          'Controls whether a number is billed per minute or uses your concurrent channels.',
        default: 'pay-per-minute',
      }),
    ),
  },
  {
    ref: 'UpdatePhoneNumberVoiceSettingsRequest',
    examples: [
      {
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
    ],
  },
)

export type UpdatePhoneNumberVoiceSettingsRequest = Static<
  typeof UpdatePhoneNumberVoiceSettingsRequestSchema
>

export const UpdatePortingOrderRequirementSchema = Type.Object(
  {
    field_value: Type.String({
      description: 'identifies the document that satisfies this requirement',
      examples: ['9787fb5f-cbe5-4de4-b765-3303774ee9fe'],
    }),
    requirement_type_id: Type.String({
      description: 'Identifies the requirement type that meets this requirement',
      examples: ['59b0762a-b274-4f76-ac32-4d5cf0272e66'],
    }),
  },
  { ref: 'UpdatePortingOrderRequirement' },
)

export type UpdatePortingOrderRequirement = Static<typeof UpdatePortingOrderRequirementSchema>

export const UpdatePortingOrderSchema = Type.Object(
  {
    activation_settings: Type.Optional(
      Type.Object({
        foc_datetime_requested: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'ISO 8601 formatted Date/Time requested for the FOC date',
            examples: ['2021-03-19T10:07:15.527Z'],
          }),
        ),
      }),
    ),
    customer_reference: Type.Optional(Type.String()),
    end_user: Type.Optional(PortingEndUserSchema),
    misc: Type.Optional(PortingOrderMiscSchema),
    phone_number_configuration: Type.Optional(PortingOrderPhoneNumberConfigurationSchema),
    requirements: Type.Optional(
      Type.Array(UpdatePortingOrderRequirementSchema, {
        description: 'List of requirements for porting numbers.',
      }),
    ),
    user_feedback: Type.Optional(PortingOrderUserFeedbackSchema),
    webhook_url: Type.Optional(Type.String({ format: 'uri' })),
  },
  { ref: 'UpdatePortingOrder' },
)

export type UpdatePortingOrder = Static<typeof UpdatePortingOrderSchema>

export const UpdateShortCodeRequestSchema = Type.Object(
  {
    messaging_profile_id: Type.String({
      description: 'Unique identifier for a messaging profile.',
    }),
  },
  {
    ref: 'UpdateShortCodeRequest',
    examples: [{ messaging_profile_id: 'abc85f64-5717-4562-b3fc-2c9600000000' }],
  },
)

export type UpdateShortCodeRequest = Static<typeof UpdateShortCodeRequestSchema>

export const UpdateSubNumberOrderRequestSchema = Type.Object(
  { regulatory_requirements: Type.Optional(Type.Array(UpdateRegulatoryRequirementSchema)) },
  { ref: 'UpdateSubNumberOrderRequest' },
)

export type UpdateSubNumberOrderRequest = Static<typeof UpdateSubNumberOrderRequestSchema>

export const UpdateTexmlApplicationRequestSchema = Type.Object(
  {
    active: Type.Optional(ConnectionActiveSchema),
    anchorsite_override: Type.Optional(AnchorsiteOverrideSchema),
    dtmf_type: Type.Optional(DtmfTypeSchema),
    first_command_timeout: Type.Optional(FirstCommandTimeoutSchema),
    first_command_timeout_secs: Type.Optional(FirstCommandTimeoutSecsSchema),
    friendly_name: ApplicationNameSchema,
    inbound: Type.Optional(
      Type.Object({
        channel_limit: Type.Optional(
          Type.Integer({
            description:
              'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
            examples: [10],
          }),
        ),
        sip_subdomain: Type.Optional(
          Type.String({
            description:
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            examples: ['example'],
          }),
        ),
        sip_subdomain_receive_settings: Type.Optional(
          Type.Union([Type.Literal('only_my_connections'), Type.Literal('from_anyone')], {
            description:
              'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
            examples: ['only_my_connections'],
            default: 'from_anyone',
          }),
        ),
      }),
    ),
    outbound: Type.Optional(
      Type.Object({
        channel_limit: Type.Optional(
          Type.Integer({
            description:
              'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
            examples: [10],
          }),
        ),
        outbound_voice_profile_id: Type.Optional(OutboundVoiceProfileIdSchema),
      }),
    ),
    status_callback: Type.Optional(
      Type.String({
        description:
          'URL for Telnyx to send requests to containing information about call progress events.',
        examples: ['https://example.com'],
      }),
    ),
    status_callback_method: Type.Optional(
      Type.Union([Type.Literal('get'), Type.Literal('post')], {
        description:
          'HTTP request method Telnyx should use when requesting the status_callback URL.',
        examples: ['get'],
        default: 'post',
      }),
    ),
    voice_fallback_url: Type.Optional(
      Type.String({
        description:
          'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
        examples: ['https://fallback.example.com'],
      }),
    ),
    voice_method: Type.Optional(
      Type.Union([Type.Literal('get'), Type.Literal('post')], {
        description:
          "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
        examples: ['get'],
        default: 'post',
      }),
    ),
    voice_url: Type.String({
      description: 'URL to which Telnyx will deliver your XML Translator webhooks.',
      examples: ['https://example.com'],
    }),
  },
  {
    ref: 'UpdateTexmlApplicationRequest',
    examples: [
      {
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
    ],
  },
)

export type UpdateTexmlApplicationRequest = Static<typeof UpdateTexmlApplicationRequestSchema>

export const UpdateUserRequestSchema = Type.Object(
  {
    webhook_url: Type.String({
      description: 'The desired URL to set for your WhatsApp webhook endpoint.',
      examples: ['https://mywebhook.com/example/endpoint'],
    }),
  },
  { ref: 'UpdateUserRequest' },
)

export type UpdateUserRequest = Static<typeof UpdateUserRequestSchema>

export const UpdateVerifyProfileCallRequestSchema = Type.Object(
  {
    default_call_timeout_secs: Type.Optional(
      Type.Integer({
        description: 'Must be less than default_verification_timeout_secs',
        examples: [30],
        default: 45,
      }),
    ),
    default_verification_timeout_secs: Type.Optional(
      Type.Integer({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      }),
    ),
    speech_template: Type.Optional(
      Type.String({
        description:
          'Optionally sets a speech text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
        examples: ['Hello, this is the Acme Inc verification code you requested: {code}.'],
      }),
    ),
  },
  { ref: 'UpdateVerifyProfileCallRequest' },
)

export type UpdateVerifyProfileCallRequest = Static<typeof UpdateVerifyProfileCallRequestSchema>

export const UpdateVerifyProfileFlashcallRequestSchema = Type.Object(
  {
    default_verification_timeout_secs: Type.Optional(
      Type.Integer({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      }),
    ),
  },
  { ref: 'UpdateVerifyProfileFlashcallRequest' },
)

export type UpdateVerifyProfileFlashcallRequest = Static<
  typeof UpdateVerifyProfileFlashcallRequestSchema
>

export const UpdateVerifyProfilePSD2RequestSchema = Type.Object(
  {
    default_verification_timeout_secs: Type.Optional(
      Type.Integer({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      }),
    ),
  },
  { ref: 'UpdateVerifyProfilePSD2Request' },
)

export type UpdateVerifyProfilePSD2Request = Static<typeof UpdateVerifyProfilePSD2RequestSchema>

export const UpdateVerifyProfileSMSRequestSchema = Type.Object(
  {
    default_verification_timeout_secs: Type.Optional(
      Type.Integer({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      }),
    ),
    messaging_enabled: Type.Optional(
      Type.Boolean({
        description: 'Enables SMS text messaging for the Verify profile.',
        examples: [true],
      }),
    ),
    messaging_template: Type.Optional(
      Type.String({
        description:
          'Optionally sets a messaging text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
        examples: ['Hello, this is the Acme Inc verification code you requested: {code}.'],
      }),
    ),
    rcs_enabled: Type.Optional(
      Type.Boolean({
        description: 'Enables RCS messaging for the Verify profile.',
        examples: [true],
      }),
    ),
    vsms_enabled: Type.Optional(
      Type.Boolean({ description: 'Enables VSMS for the Verify profile.', examples: [true] }),
    ),
  },
  { ref: 'UpdateVerifyProfileSMSRequest' },
)

export type UpdateVerifyProfileSMSRequest = Static<typeof UpdateVerifyProfileSMSRequestSchema>

export const UpdateVerifyProfileWhatsappRequestSchema = Type.Object(
  {
    app_name: Type.Optional(
      Type.String({
        description:
          'The name that identifies the application requesting 2fa in the verification message.',
        examples: ['Example Secure App'],
      }),
    ),
    default_verification_timeout_secs: Type.Optional(
      Type.Integer({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      }),
    ),
  },
  { ref: 'UpdateVerifyProfileWhatsappRequest' },
)

export type UpdateVerifyProfileWhatsappRequest = Static<
  typeof UpdateVerifyProfileWhatsappRequestSchema
>

export const UploadFileMessagingHostedNumberOrderRequestSchema = Type.Object(
  {
    bill: Type.Optional(
      Type.String({
        description:
          "Must be the last month's bill with proof of ownership of all of the numbers in the order in PDF format.",
      }),
    ),
    loa: Type.Optional(
      Type.String({
        description: 'Must be a signed LOA for the numbers in the order in PDF format.',
      }),
    ),
  },
  {
    ref: 'UploadFileMessagingHostedNumberOrderRequest',
    examples: [{ bill: 'bill example', loa: 'example loa' }],
  },
)

export type UploadFileMessagingHostedNumberOrderRequest = Static<
  typeof UploadFileMessagingHostedNumberOrderRequestSchema
>

export const UploadMediaSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    record_type: Type.Optional(
      Type.Literal('whatsapp_media_id', {
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'UploadMedia',
    description: '',
    examples: [{ id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68', record_type: 'whatsapp_media_id' }],
  },
)

export type UploadMedia = Static<typeof UploadMediaSchema>

export const UploadMediaMultipartRequestSchema = Type.Object(
  {
    media: Type.String({
      description: 'The file you want to upload. The maximum allowed size is 20 MB.',
    }),
    media_name: Type.Optional(
      Type.String({ description: 'The unique identifier of a file.', examples: ['my_file'] }),
    ),
    ttl_secs: Type.Optional(
      Type.Integer({
        description:
          'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
        examples: [86400],
      }),
    ),
  },
  {
    ref: 'UploadMediaMultipartRequest',
    examples: [{ media: 'string($binary)', media_name: 'my-file', ttl_secs: 86400 }],
  },
)

export type UploadMediaMultipartRequest = Static<typeof UploadMediaMultipartRequestSchema>

export const UploadMediaRequestSchema = Type.Object(
  {
    media_name: Type.Optional(
      Type.String({ description: 'The unique identifier of a file.', examples: ['my_file'] }),
    ),
    media_url: Type.String({
      description:
        'The URL where the media to be stored in Telnyx network is currently hosted. The maximum allowed size is 20 MB.',
      examples: ['http://www.example.com/audio.mp3'],
    }),
    ttl_secs: Type.Optional(
      Type.Integer({
        description:
          'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
        examples: [86400],
      }),
    ),
  },
  {
    ref: 'UploadMediaRequest',
    examples: [
      { media_name: 'my-file', media_url: 'http://www.example.com/audio.mp3', ttl_secs: 86400 },
    ],
  },
)

export type UploadMediaRequest = Static<typeof UploadMediaRequestSchema>

export const UserBalanceSchema = Type.Object(
  {
    available_credit: Type.Optional(
      Type.String({
        description: 'Available amount to spend (balance + credit limit)',
        examples: ['400.00'],
      }),
    ),
    balance: Type.Optional(
      Type.String({ description: "The account's current balance.", examples: ['300.00'] }),
    ),
    credit_limit: Type.Optional(
      Type.String({ description: "The account's credit limit.", examples: ['100.00'] }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'The ISO 4217 currency identifier.', examples: ['USD'] }),
    ),
    record_type: Type.Optional(
      Type.Literal('balance', {
        description: 'Identifies the type of the resource.',
        examples: ['balance'],
      }),
    ),
  },
  {
    ref: 'UserBalance',
    examples: [
      {
        available_credit: '400.00',
        balance: '300.00',
        credit_limit: '100.00',
        currency: 'USD',
        record_type: 'balance',
      },
    ],
  },
)

export type UserBalance = Static<typeof UserBalanceSchema>

export const ValidateAddressSchema = Type.Object(
  {
    administrative_area: Type.Optional(AdministrativeAreaSchema),
    country_code: Type.Optional(CountryCodeSchema),
    extended_address: Type.Optional(ExtendedAddressSchema),
    locality: Type.Optional(LocalitySchema),
    postal_code: Type.Optional(PostalCodeSchema),
    street_address: Type.Optional(StreetAddressSchema),
  },
  { ref: 'ValidateAddress' },
)

export type ValidateAddress = Static<typeof ValidateAddressSchema>

export const ValidateAddressRequestSchema = Type.Object(
  {
    administrative_area: Type.Optional(AdministrativeAreaSchema),
    country_code: CountryCodeSchema,
    extended_address: Type.Optional(ExtendedAddressSchema),
    locality: Type.Optional(LocalitySchema),
    postal_code: PostalCodeSchema,
    street_address: StreetAddressSchema,
  },
  { ref: 'ValidateAddressRequest' },
)

export type ValidateAddressRequest = Static<typeof ValidateAddressRequestSchema>

export const ValidateAddressResultSchema = Type.Object(
  {
    errors: Type.Optional(Type.Array(ErrorSchema)),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['address_validation'],
      }),
    ),
    result: Type.Union([Type.Literal('valid'), Type.Literal('invalid')], {
      description: 'Indicates whether an address is valid or invalid.',
      examples: ['valid'],
    }),
    suggested: ValidateAddressSchema,
  },
  { ref: 'ValidateAddressResult' },
)

export type ValidateAddressResult = Static<typeof ValidateAddressResultSchema>

export const VerifyProfileResponseDataWrapperSchema = Type.Object(
  { data: Type.Optional(VerifyProfileResponseSchema) },
  { ref: 'VerifyProfileResponseDataWrapper' },
)

export type VerifyProfileResponseDataWrapper = Static<typeof VerifyProfileResponseDataWrapperSchema>

export const VerifyVerificationCodeRequestSchema = Type.Object(
  {
    code: Type.String({
      description: 'This is the code the user submits for verification.',
      examples: ['17686'],
    }),
  },
  { ref: 'VerifyVerificationCodeRequest' },
)

export type VerifyVerificationCodeRequest = Static<typeof VerifyVerificationCodeRequestSchema>

export const VerifyVerificationCodeResponseSchema = Type.Object(
  {
    data: Type.Object({
      phone_number: Type.String({
        description: '+E164 formatted phone number.',
        examples: ['+13035551234'],
      }),
      response_code: Type.Union([Type.Literal('accepted'), Type.Literal('rejected')], {
        description: 'Identifies if the verification code has been accepted or rejected.',
        examples: ['accepted'],
      }),
    }),
  },
  { ref: 'VerifyVerificationCodeResponse' },
)

export type VerifyVerificationCodeResponse = Static<typeof VerifyVerificationCodeResponseSchema>

export const WdrReportSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
    end_time: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating the end time.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(
      Type.String({ examples: ['detail_records_report'], readOnly: true }),
    ),
    report_url: Type.Optional(
      Type.String({
        description: 'The URL where the report content, when generated, will be published to.',
        examples: ['http://example.com'],
      }),
    ),
    start_time: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating the start time.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('complete'),
          Type.Literal('failed'),
          Type.Literal('deleted'),
        ],
        {
          description: 'Indicates the status of the report, which is updated asynchronously.',
          examples: ['pending'],
        },
      ),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'WdrReport' },
)

export type WdrReport = Static<typeof WdrReportSchema>

export const WdrReportRequestSchema = Type.Object(
  {
    end_time: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating the end time.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
    start_time: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating the start time.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    ),
  },
  {
    ref: 'WdrReportRequest',
    examples: [{ end_time: '2018-02-02T22:25:27.521Z', start_time: '2018-02-02T22:25:27.521Z' }],
  },
)

export type WdrReportRequest = Static<typeof WdrReportRequestSchema>

export const WebhookApiVersionSchema = Type.Optional(
  Type.Union([Type.Literal('1'), Type.Literal('2')], {
    ref: 'WebhookApiVersion',
    description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
    examples: ['1'],
    default: '1',
  }),
)

export type WebhookApiVersion = Static<typeof WebhookApiVersionSchema>

export const WhatsAppDetailRecordReportSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-05-01T00:00:00-06:00'] }),
    ),
    download_link: Type.Optional(
      Type.String({ examples: ['https://portal-cdrs-usage.s3.amazonaws.com'] }),
    ),
    end_date: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-05-01T00:00:00-06:00'] }),
    ),
    id: Type.Optional(Type.String({ examples: ['ab76c3b6-80cd-11eb-9439-0242ac130002'] })),
    record_type: Type.Optional(Type.String({ examples: ['whatsapp_detail_record_report'] })),
    start_date: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-05-01T00:00:00-06:00'] }),
    ),
    status: Type.Optional(
      Type.Union([
        Type.Literal('PENDING'),
        Type.Literal('COMPLETE'),
        Type.Literal('FAILED'),
        Type.Literal('EXPIRED'),
      ]),
    ),
  },
  { ref: 'WhatsAppDetailRecordReport' },
)

export type WhatsAppDetailRecordReport = Static<typeof WhatsAppDetailRecordReportSchema>

export const WhatsAppDetailReportResponseSchema = Type.Object(
  { data: Type.Optional(WhatsAppDetailRecordReportSchema) },
  { ref: 'WhatsAppDetailReportResponse' },
)

export type WhatsAppDetailReportResponse = Static<typeof WhatsAppDetailReportResponseSchema>

export const WhatsAppGetAllDetailReportResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(WhatsAppDetailRecordReportSchema)),
    meta: Type.Optional(PaginationMetaSchema),
  },
  { ref: 'WhatsAppGetAllDetailReportResponse' },
)

export type WhatsAppGetAllDetailReportResponse = Static<
  typeof WhatsAppGetAllDetailReportResponseSchema
>

export const WhatsAppReportsReqSchema = Type.Object(
  {
    end_date: Type.String({ format: 'date-time', examples: ['2021-05-01T00:00:00-06:00'] }),
    start_date: Type.String({ format: 'date-time', examples: ['2021-05-01T00:00:00-06:00'] }),
  },
  { ref: 'WhatsAppReportsReq' },
)

export type WhatsAppReportsReq = Static<typeof WhatsAppReportsReqSchema>

export const WhatsAppUsageAggregationSchema = Type.Object(
  {
    cost: Type.Optional(MoneySchema),
    count: Type.Optional(Type.String({ examples: ['3'] })),
    direction: Type.Optional(Type.String({ examples: ['inbound'] })),
    message_type: Type.Optional(Type.String({ examples: ['template'] })),
    recipient_country_code: Type.Optional(Type.String({ examples: ['1'] })),
    record_type: Type.Optional(Type.String({ examples: ['whatsapp_usage_aggregation'] })),
    status: Type.Optional(Type.String({ examples: ['delivered'] })),
    telnyx_fee: Type.Optional(MoneySchema),
    whatsapp_fee: Type.Optional(MoneySchema),
  },
  { ref: 'WhatsAppUsageAggregation' },
)

export type WhatsAppUsageAggregation = Static<typeof WhatsAppUsageAggregationSchema>

export const WhatsAppUsageAggregationsResponseContainerSchema = Type.Object(
  { data: Type.Optional(Type.Array(WhatsAppUsageAggregationSchema)) },
  { ref: 'WhatsAppUsageAggregationsResponseContainer' },
)

export type WhatsAppUsageAggregationsResponseContainer = Static<
  typeof WhatsAppUsageAggregationsResponseContainerSchema
>

export const WhatsAppUserSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The WhatsApp User ID, usually a phone number.',
        examples: ['15125551212'],
      }),
    ),
    record_type: Type.Optional(
      Type.Literal('whatsapp_user', {
        description: 'Identifies the type of the resource.',
        readOnly: true,
      }),
    ),
    webhook_url: Type.Optional(
      Type.String({
        description: 'The URL that WhatsApp webhooks are sent to.',
        examples: ['https://mywebhook.com/example/endpoint'],
      }),
    ),
  },
  {
    ref: 'WhatsAppUser',
    description: 'The WhatsApp user object',
    examples: [
      {
        id: '15125551212',
        record_type: 'whatsapp_user',
        webhook_url: 'https://mywebhook.com/example/endpoint',
      },
    ],
  },
)

export type WhatsAppUser = Static<typeof WhatsAppUserSchema>

export const WirelessConnectivityLogSchema = Type.Object(
  {
    apn: Type.Optional(
      Type.String({
        description:
          'The Access Point Name (APN) identifies the packet data network that a mobile data user wants to communicate with.',
        examples: ['data00.telnyx'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'Uniquely identifies the session.',
        examples: [137509451],
        readOnly: true,
      }),
    ),
    imei: Type.Optional(
      Type.String({
        description:
          'The International Mobile Equipment Identity (or IMEI) is a number, usually unique, that identifies the device currently being used connect to the network.',
        examples: ['490154203237518'],
        readOnly: true,
      }),
    ),
    imsi: Type.Optional(
      Type.String({
        description:
          'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
        examples: [81932214823362980],
        readOnly: true,
      }),
    ),
    ipv4: Type.Optional(
      Type.String({
        description:
          "The SIM's address in the currently connected network. This IPv4 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
        examples: ['192.168.0.0'],
        readOnly: true,
      }),
    ),
    ipv6: Type.Optional(
      Type.String({
        description:
          "The SIM's address in the currently connected network. This IPv6 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
        examples: ['2001:cdba:0000:0000:0000:0000:3257:9652'],
        readOnly: true,
      }),
    ),
    log_type: Type.Optional(
      Type.Union([Type.Literal('registration'), Type.Literal('data')], {
        description:
          "The type of the session, 'registration' being the initial authentication session and 'data' the actual data transfer sessions.",
        examples: ['registration'],
        readOnly: true,
      }),
    ),
    mobile_country_code: Type.Optional(
      Type.String({
        description:
          "It's a three decimal digit that identifies a country.<br/><br/>\nThis code is commonly seen joined with a Mobile Network Code (MNC) in a tuple that allows identifying a carrier known as PLMN (Public Land Mobile Network) code.",
        examples: ['310'],
        readOnly: true,
      }),
    ),
    mobile_network_code: Type.Optional(
      Type.String({
        description:
          "It's a two to three decimal digits that identify a network.<br/><br/>\n This code is commonly seen joined with a Mobile Country Code (MCC) in a tuple that allows identifying a carrier known as PLMN (Public Land Mobile Network) code.",
        examples: ['410'],
        readOnly: true,
      }),
    ),
    radio_access_technology: Type.Optional(
      Type.String({
        description: 'The radio technology the SIM card used during the session.',
        examples: ['LTE'],
        readOnly: true,
      }),
    ),
    record_type: Type.Optional(
      Type.String({ examples: ['wireless_connectivity_log'], readOnly: true }),
    ),
    sim_card_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The identification UUID of the related SIM card resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      }),
    ),
    start_time: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the session started.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.String({
        description: 'The state of the SIM card after when the session happened.',
        examples: ['provisioned'],
        readOnly: true,
      }),
    ),
    stop_time: Type.Optional(
      Type.String({
        description: 'ISO 8601 formatted date-time indicating when the session ended.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'WirelessConnectivityLog',
    description:
      'This object represents a wireless connectivity session log that happened through a SIM card. It aids in finding out potential problems when the SIM is not able to attach properly.',
  },
)

export type WirelessConnectivityLog = Static<typeof WirelessConnectivityLogSchema>

export const Error2Schema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    detail: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
  },
  { ref: 'error' },
)

export type Error2 = Static<typeof Error2Schema>

export const HttpHeadersSchema = Type.Array(
  Type.String({ examples: ['Header-Name: header value'] }),
  { ref: 'http_headers', description: 'List of headers, limited to 10kB.' },
)

export type HttpHeaders = Static<typeof HttpHeadersSchema>

export const HttpSchema = Type.Object(
  {
    request: Type.Optional(
      Type.Object(
        {
          headers: Type.Optional(HttpHeadersSchema),
          url: Type.Optional(Type.String({ examples: ['https://example.com/webhooks'] })),
        },
        { description: 'Request details.' },
      ),
    ),
    response: Type.Optional(
      Type.Union([
        Type.Object(
          {
            body: Type.Optional(
              Type.String({ description: 'Raw response body, limited to 10kB.' }),
            ),
            headers: Type.Optional(HttpHeadersSchema),
            status: Type.Optional(Type.Integer({ examples: [200] })),
          },
          { description: 'Response details, optional.' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'http', description: 'HTTP request and response information.' },
)

export type Http = Static<typeof HttpSchema>

export const AttemptSchema = Type.Object(
  {
    errors: Type.Optional(Type.Array(Error2Schema, { description: 'Webhook delivery errors.' })),
    finished_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 timestamp indicating when the attempt has finished.',
      }),
    ),
    http: Type.Optional(HttpSchema),
    started_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 timestamp indicating when the attempt was initiated.',
      }),
    ),
    status: Type.Optional(Type.Union([Type.Literal('delivered'), Type.Literal('failed')])),
  },
  {
    ref: 'attempt',
    description: 'Webhook delivery attempt details.',
    examples: [
      [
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
    ],
  },
)

export type Attempt = Static<typeof AttemptSchema>

export const WebhookDeliverySchema = Type.Object(
  {
    attempts: Type.Optional(
      Type.Array(AttemptSchema, {
        description: 'Detailed delivery attempts, ordered by most recent.',
        examples: [
          [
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
        ],
      }),
    ),
    finished_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'ISO 8601 timestamp indicating when the last webhook response has been received.',
        examples: ['2020-08-10T14:00:05.595Z'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Uniquely identifies the webhook_delivery record.',
        examples: ['f5586561-8ff0-4291-a0ac-84fe544797bd'],
      }),
    ),
    record_type: Type.Optional(
      Type.String({
        description: 'Identifies the type of the resource.',
        examples: ['webhook_delivery'],
      }),
    ),
    started_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 timestamp indicating when the first request attempt was initiated.',
        examples: ['2020-08-10T14:00:00.000Z'],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('delivered'), Type.Literal('failed')], {
        description:
          "Delivery status: 'delivered' when successfuly delivered or 'failed' if all attempts have failed.",
      }),
    ),
    user_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Uniquely identifies the user that owns the webhook_delivery record.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
    ),
    webhook: Type.Optional(
      Type.Object(
        {
          event_type: Type.Optional(
            Type.Literal('webhook.command', {
              description: 'The type of event being delivered.',
              examples: ['webhook.command'],
            }),
          ),
          id: Type.Optional(
            Type.String({
              format: 'uuid',
              description: 'Identifies the type of resource.',
              examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
            }),
          ),
          occurred_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'ISO 8601 datetime of when the event occurred.',
              examples: ['2018-02-02T22:25:27.521992Z'],
            }),
          ),
          payload: Type.Optional(Type.Object({})),
          record_type: Type.Optional(
            Type.Literal('event', {
              description: 'Identifies the type of the resource.',
              examples: ['event'],
            }),
          ),
        },
        {
          description: 'Original webhook JSON data. Payload fields vary according to event type.',
          examples: [
            {
              event_type: 'call_initiated',
              id: 'C9C0797E-901D-4349-A33C-C2C8F31A92C2',
              occurred_at: '2020-08-10T13:02:01.000Z',
              payload: { useful: 'information' },
              record_type: 'event',
            },
          ],
        },
      ),
    ),
  },
  { ref: 'webhook_delivery', description: 'Record of all attempts to deliver a webhook.' },
)

export type WebhookDelivery = Static<typeof WebhookDeliverySchema>

export const AssociatedRecordTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('account'), Type.Literal('phone_number')], {
      examples: ['phone_number'],
    }),
  ),
)
export const BillingGroupIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const CallControlIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ChannelTypeIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [Type.Literal('webhook'), Type.Literal('sms'), Type.Literal('email'), Type.Literal('voice')],
      { examples: ['webhook'] },
    ),
  ),
)
export const DocReqsActionFilterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('ordering'), Type.Literal('porting')], { examples: ['porting'] }),
  ),
)
export const DocReqsCountryFilterParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['US'] })),
)
export const DocReqsPhoneNumberTypeFilterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('local'), Type.Literal('national'), Type.Literal('toll-free')], {
      examples: ['local'],
    }),
  ),
)
export const DocReqsRequirementIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const DocReqsRequirementTypeIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const DocReqsRequirementTypeNameFilterParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['utility bill'] })),
)
export const DocReqsRequirementTypesSortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('created_at'), Type.Literal('name'), Type.Literal('updated_at')], {
      examples: ['country_code'],
    }),
  ),
)
export const DocReqsRequirementsSortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('action'),
        Type.Literal('country_code'),
        Type.Literal('locality'),
        Type.Literal('phone_number_type'),
      ],
      { examples: ['country_code'] },
    ),
  ),
)
export const DocServiceDocumentIdFilterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
  ),
)
export const FilterAddressBookParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'null' }))),
)
export const FilterAddressByAdministrativeAreaParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['IL'] })),
)
export const FilterAddressByCountryCodeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['US'] })),
)
export const FilterAddressByExtendedAddressParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['Suite 504'] })),
)
export const FilterAddressByIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['1293384261075731499'] })),
)
export const FilterAddressByLocalityParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['Chicago'] })),
)
export const FilterAddressByPostalCodeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['60654'] })),
)
export const FilterAddressByStreetAddressParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['311 W Superior St'] })),
)
export const FilterApplicationNameParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'null' }))),
)
export const FilterBasicStatusLifecycleParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('in-progress'), Type.Literal('completed'), Type.Literal('failed')], {
      examples: ['in-progress'],
    }),
  ),
)
export const FilterByActivationStatusParamsSchema = resolver(
  toStandardSchemaV1(ActivationStatusSchema),
)
export const FilterByPhoneNumberParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterByPortabilityStatusParamsSchema = resolver(
  toStandardSchemaV1(PortabilityStatusSchema),
)
export const FilterByPortingOrderIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const FilterByPortingOrderStatusParamsSchema = resolver(
  toStandardSchemaV1(PortingOrderStatusSchema),
)
export const FilterCallEventStatusParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('delivered'), Type.Literal('failed')], { examples: ['delivered'] }),
  ),
)
export const FilterCallEventTimestampEqualToParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['2019-03-29T11:10:00Z'] })),
)
export const FilterCallEventTimestampGreaterThanParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['2019-03-29T11:10:00Z'] })),
)
export const FilterCallEventTimestampGreaterThanOrEqualToParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['2019-03-29T11:10:00Z'] })),
)
export const FilterCallEventTimestampLessThanParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['2019-03-29T11:10:00Z'] })),
)
export const FilterCallEventTimestampLessThanOrEqualToParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['2019-03-29T11:10:00Z'] })),
)
export const FilterCallEventTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('command'), Type.Literal('webhook')], { examples: ['webhook'] }),
  ),
)
export const FilterCallLegIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const FilterCallSessionIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const FilterConferenceNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterConnectionNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterCostByAmountParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['2.53'] })),
)
export const FilterCostByCurrencyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['USD'] })),
)
export const FilterCreatedAtParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['2018-02-02T22:25:27.521Z'] })),
)
export const FilterCustomerReferenceContainsParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const FilterCustomerReferenceEqualsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterEmailContainsParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'null' }))),
)
export const FilterEmailEqParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'null' }))),
)
export const FilterInnerOutboundVoiceProfileIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['1293384261075731499'] })),
)
export const FilterNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterOutboundVoiceProfileIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['1293384261075731499'] })),
)
export const FilterQuantityParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const FilterQuantityLessThanParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const FilterResourceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterSIMCardGroupIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9'] }),
  ),
)
export const FilterSipUsernameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterStatusParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterStreetAddressParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'null' }))),
)
export const FilterUpdatedAtParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['2018-02-02T22:25:27.521Z'] })),
)
export const FilterUsedAsEmergencyParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'null' }))),
)
export const FqdnIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['1517907029795014409'] })),
)
export const IdParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const IncludeOTAUpdatesParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const IncludeSIMCardGroupParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const IntIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['1293384261075731499'] })),
)
export const IpIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
  ),
)
export const LedgerBillingGroupReportIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const LinkedRecordTypeFilterParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['porting_order'] })),
)
export const LinkedResourceIdFilterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
  ),
)
export const MediaNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MessagingProfileIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const MessagingProfileMetricParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const MessagingProfileMetricTimeFrameParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('1h'),
          Type.Literal('3h'),
          Type.Literal('24h'),
          Type.Literal('3d'),
          Type.Literal('7d'),
          Type.Literal('30d'),
        ],
        { default: '24h' },
      ),
    ),
  ),
)
export const NameFilterParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['office-profile'] })),
)
export const NotificationChannelIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })),
)
export const NotificationEventConditionIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })),
)
export const NotificationProfileIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })),
)
export const NumberLookupTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('carrier'), Type.Literal('caller-name')])),
)
export const OptionalTagParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PageNumberParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 1,
          () => 'must be >= 1',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PageSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 250,
          () => 'must be <= 250',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PathCommentIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PathPhoneNumberParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PathPortingOrderIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const PathPortingOrdersActivationJobIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const PhoneNumberParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['+18665552368'] })),
)
export const QueryIncludePhoneNumbersParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'true',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const RequiredTagParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ResourceIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
  ),
)
export const SIMCardIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
  ),
)
export const ShortCodeIdParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const SortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('created_at'), Type.Literal('email')], {
        examples: ['email'],
        default: 'created_at',
      }),
    ),
  ),
)
export const SortAddressParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('created_at'),
          Type.Literal('first_name'),
          Type.Literal('last_name'),
          Type.Literal('business_name'),
          Type.Literal('street_address'),
        ],
        { examples: ['street_address'], default: 'created_at' },
      ),
    ),
  ),
)
export const SortAuthenticationProviderParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('name'),
          Type.Literal('-name'),
          Type.Literal('short_name'),
          Type.Literal('-short_name'),
          Type.Literal('active'),
          Type.Literal('-active'),
          Type.Literal('created_at'),
          Type.Literal('-created_at'),
          Type.Literal('updated_at'),
          Type.Literal('-updated_at'),
        ],
        { examples: ['name'], default: '-created_at' },
      ),
    ),
  ),
)
export const SortConnectionParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [Type.Literal('created_at'), Type.Literal('connection_name'), Type.Literal('active')],
        { examples: ['connection_name'], default: 'created_at' },
      ),
    ),
  ),
)
export const SortOutboundVoiceProfileParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('enabled'),
          Type.Literal('-enabled'),
          Type.Literal('created_at'),
          Type.Literal('-created_at'),
          Type.Literal('name'),
          Type.Literal('-name'),
          Type.Literal('service_plan'),
          Type.Literal('-service_plan'),
          Type.Literal('traffic_type'),
          Type.Literal('-traffic_type'),
          Type.Literal('usage_payment_method'),
          Type.Literal('-usage_payment_method'),
        ],
        { examples: ['name'], default: '-created_at' },
      ),
    ),
  ),
)
export const StatusParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('enabled'),
        Type.Literal('enable-received'),
        Type.Literal('enable-pending'),
        Type.Literal('enable-submtited'),
        Type.Literal('delete-received'),
        Type.Literal('delete-pending'),
        Type.Literal('delete-submitted'),
        Type.Literal('deleted'),
      ],
      { examples: ['enable-received'] },
    ),
  ),
)
export const IdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['1293384261075731499'] })),
)

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }
export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const AddressResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(AddressSchema) }))),
    },
  },
  description: 'Successful response',
}
export const AuthenticationProviderResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(AuthenticationProviderSchema) })),
      ),
    },
  },
  description: 'Successful response',
}
export const BulkCredentialResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(
              Type.Object({
                credentials: Type.Optional(
                  Type.Integer({ description: 'Amount of credentials affected', examples: [0] }),
                ),
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Successful response for Bulk credential requests',
}
export const BulkSIMCardNetworkPreferenceResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(
              Type.Array(SIMCardNetworkPreferenceWithOTAUpdatesSchema, {
                description: 'Multi requested SIM cards network preferences.',
              }),
            ),
            errors: Type.Optional(Type.Array(ErrorSchema)),
          }),
        ),
      ),
    },
  },
  description: '',
}
export const BulkUploadDocServiceDocumentsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ data: Type.Optional(Type.Array(DocServiceDocumentSchema)) }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const CallControlApplicationResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(CallControlApplicationSchema) })),
      ),
    },
  },
  description: 'Successful response with details about a call control application.',
}
export const CallControlCommandResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(CallControlCommandResultSchema) })),
      ),
    },
  },
  description: 'Successful response upon making a call control command.',
}
export const CheckContactResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Array(CheckContactSchema)) })),
      ),
    },
  },
  description: 'Successful response with details about WhatsApp contact(s).',
}
export const CommentResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ data: Type.Optional(Type.Intersect([CommentSchema, Type.Object({})])) }),
        ),
      ),
    },
  },
  description: 'A Comment Response',
}
export const ConferenceCommandResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(ConferenceCommandResultSchema) })),
      ),
    },
  },
  description: 'Successful response upon making a conference command.',
}
export const ConferenceResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(ConferenceSchema) }))),
    },
  },
  description: 'Successful response with details about a conference.',
}
export const ConnectionResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(ConnectionSchema) }))),
    },
  },
  description: 'Successful response with details about a connection.',
}
export const CreateBillingGroupResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(BillingGroupSchema) })),
      ),
    },
  },
  description: 'Expected billing group response to a valid request',
}
export const CreateLedgerBillingGroupReportResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(LedgerBillingGroupReportSchema) })),
      ),
    },
  },
  description: 'Expected ledger billing group report response to a valid request',
}
export const CreatePrivateWirelessGatewayResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(PrivateWirelessGatewaySchema) })),
      ),
    },
  },
  description: 'Successful response',
}
export const CreateRoomClientTokenResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(
              Type.Object(
                {
                  refresh_token: Type.Optional(
                    Type.String({
                      examples: [
                        'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
                      ],
                    }),
                  ),
                  refresh_token_expires_at: Type.Optional(
                    Type.String({
                      description: 'ISO 8601 timestamp when the refresh token expires.',
                      examples: ['2021-03-26T17:51:59Z'],
                    }),
                  ),
                  token: Type.Optional(
                    Type.String({
                      examples: [
                        'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
                      ],
                    }),
                  ),
                  token_expires_at: Type.Optional(
                    Type.String({
                      description: 'ISO 8601 timestamp when the token expires.',
                      examples: ['2021-03-26T17:51:59Z'],
                    }),
                  ),
                },
                {
                  examples: [
                    {
                      refresh_token:
                        'eyJhbGciOiJFZDI1NTE5IiwidHlwIjoiSldUIn0.eyJhdWQiOiJ0ZWxueXhfYWNjZXNzX3Rva2VuIiwiZXhwIjoxNjE5MDkzNzA1LCJncmFudHMiOlt7ImFjdGlvbnMiOlsiam9pbiJdLCJyZXNvdXJjZXMiOlsidGVsbnl4OnZpZGVvOnJvb21zOjllMmEwY2JlLWNlNjYtNDExZS1hMWFjLTQ2OGYwYjEwM2M5YSJdLCJzdWJqZWN0cyI6WyJ0ZWxueXg6dXNlcnM6NzgyYjJjYmUtODQ2Ni00ZTNmLWE0ZDMtOTc4MWViNTc3ZTUwIl19XSwiZ3JhbnRzX3ZlcnNpb24iOiIxLjAuMCIsImlhdCI6MTYxOTA5MzY5NSwiaXNzIjoidGVsbnl4X2FjY2Vzc190b2tlbiIsImp0aSI6ImQ3OWJlMzhjLWFkNTQtNGQ5ZC1hODc4LWExNjVjNTk0MGQwNyIsIm5iZiI6MTYxOTA5MzY5NCwic3ViIjoibnVsbCIsInR5cCI6InJlZnJlc2gifQ.FHsp7KlVXn1E5tTUiKZzmQ4of39gi57AakeQeqI0oAa8hzjFMVb0RGj-mxWTvHVen4GpgsUW_epqqaxK16viCA',
                      refresh_token_expires_at: '2021-04-22T12:15:05Z',
                      token:
                        'eyJhbGciOiJFZDI1NTE5IiwidHlwIjoiSldUIn0.eyJhdWQiOiJ0ZWxueXhfYWNjZXNzX3Rva2VuIiwiZXhwIjoxNjE5MDk0Mjk1LCJncmFudHMiOlt7ImFjdGlvbnMiOlsiam9pbiJdLCJyZXNvdXJjZXMiOlsidGVsbnl4OnZpZGVvOnJvb21zOjllMmEwY2JlLWNlNjYtNDExZS1hMWFjLTQ2OGYwYjEwM2M5YSJdLCJzdWJqZWN0cyI6WyJ0ZWxueXg6dXNlcnM6NzgyYjJjYmUtODQ2Ni00ZTNmLWE0ZDMtOTc4MWViNTc3ZTUwIl19XSwiZ3JhbnRzX3ZlcnNpb24iOiIxLjAuMCIsImlhdCI6MTYxOTA5MzY5NSwiaXNzIjoidGVsbnl4X2FjY2Vzc190b2tlbiIsImp0aSI6IjllNjIyOTA2LTc1ZTctNDBiNi1iOTAwLTc1NGIxZjNlZDMyZiIsIm5iZiI6MTYxOTA5MzY5NCwic3ViIjoibnVsbCIsInR5cCI6ImFjY2VzcyJ9.1JGK9PyHkTtoP_iMu-8TzXH_fhmnsDtZZOAJLDzLW6DDtAb80wZ93l1VH5yNx5tFqwIFG0t48dRiBKWlW-nzDA',
                      token_expires_at: '2021-04-22T12:24:55Z',
                    },
                  ],
                },
              ),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Create room client token response.',
}
export const CreateRoomResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(RoomSchema) }))),
    },
  },
  description: 'Create room response.',
}
export const CreateSimCardGroupResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(SIMCardGroupSchema) })),
      ),
    },
  },
  description: 'Successful Response',
}
export const CreateSimCardOrderResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(SIMCardOrderSchema) })),
      ),
    },
  },
  description: 'Successful Response',
}
export const CreateWdrReportResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(WdrReportSchema) }))),
    },
  },
  description: 'Successful response',
}
export const CredentialConnectionResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(CredentialConnectionSchema) })),
      ),
    },
  },
  description: 'Successful response with details about a credential connection.',
}
export const CsvDownloadResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Array(CsvDownloadSchema)) })),
      ),
    },
  },
  description: 'Successful response with details about a CSV download.',
}
export const DELETESIMCardNetworkPreferenceResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ data: Type.Optional(SIMCardNetworkPreferenceWithOTAUpdatesSchema) }),
        ),
      ),
    },
  },
  description:
    "A successful network preferences deletion response. <br/><br/>\nThe delete won't be done right away - this is an asynchronous operation. The request will return the resource with an in-progress OTA update resource (in the ota_updates node) representing the delete operation. Similarly to the PUT API, the resource will only be deleted when the OTA updated is successfully completed.",
}
export const DecommissionedSIMCardPublicIPResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(SIMCardPublicIPSchema) })),
      ),
    },
  },
  description:
    'A successful and synchronous decommission of a public IP. This response happens when no further processing is required. Therefore, a new public IP can be requested right away.',
}
export const DeleteBillingGroupResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(BillingGroupSchema) })),
      ),
    },
  },
  description: 'Expected billing group response to a valid request',
}
export const DeletePhoneNumberResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(PhoneNumberDeletedDetailedSchema) })),
      ),
    },
  },
  description: 'Successful response with details about a phone number.',
}
export const DeletePrivateWirelessGatewayResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(PrivateWirelessGatewaySchema) })),
      ),
    },
  },
  description: 'Successful response',
}
export const DeleteSimCardGroupResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(SIMCardGroupSchema) })),
      ),
    },
  },
  description: 'Successful Response',
}
export const DeleteSimCardResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(SIMCardSchema) }))),
    },
  },
  description: 'Successful response',
}
export const DeleteWdrReportResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(WdrReportSchema) }))),
    },
  },
  description: 'Successful response',
}
export const DocReqsListRequirementTypesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(DocReqsRequirementTypeListSchema),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const DocReqsRequirementResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(DocReqsRequirementSchema) })),
      ),
    },
  },
  description: 'Successful response',
}
export const DocReqsRequirementTypeResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(DocReqsRequirementTypeSchema) })),
      ),
    },
  },
  description: 'Successful response',
}
export const DocServiceDocumentResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(DocServiceDocumentSchema) })),
      ),
    },
  },
  description: 'Successful response',
}
export const DownloadDocServiceDocumentResponseResponse = {
  content: { '*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
  description: 'Successful response',
}
export const DownloadLOATemplateResponse = {
  content: { 'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) } },
  description: 'Successful response',
}
export const FaxApplicationResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(FaxApplicationSchema) })),
      ),
    },
  },
  description: 'Successful response',
}
export const ForbiddenResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Forbidden',
}
export const FqdnConnectionResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(FqdnConnectionSchema) })),
      ),
    },
  },
  description: 'Successful response with details about an FQDN connection.',
}
export const FqdnResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(FqdnSchema) }))),
    },
  },
  description: 'Successful response with details about an FQDN connection.',
}
export const GenericErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorsSchema)) } },
  description: 'Unexpected error',
}
export const GetAllAddressResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(AddressSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllAuthenticationProviderResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(AuthenticationProviderSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllFaxApplicationsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(FaxApplicationSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllPrivateWirelessGatewaysResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(PrivateWirelessGatewaySchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllSimCardGroupsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(SIMCardGroupSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllSimCardOrdersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(SIMCardOrderSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllTelephonyCredentialResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(TelephonyCredentialSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with multiple credentials',
}
export const GetAllTexmlApplicationsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(TexmlApplicationSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const GetFaxResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(FaxSchema) }))),
    },
  },
  description: 'Get fax response',
}
export const GetPrivateWirelessGatewayResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(PrivateWirelessGatewaySchema) })),
      ),
    },
  },
  description: 'Successful response',
}
export const GetRoomParticipantResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(RoomParticipantSchema) })),
      ),
    },
  },
  description: 'Get room participant response.',
}
export const GetRoomResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(RoomSchema) }))),
    },
  },
  description: 'Get room response.',
}
export const GetRoomSessionResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(RoomSessionSchema) }))),
    },
  },
  description: 'Get room session response.',
}
export const GetSimCardGroupResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(SIMCardGroupSchema) })),
      ),
    },
  },
  description: 'Successful Response',
}
export const GetSimCardOrderResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(SIMCardOrderSchema) })),
      ),
    },
  },
  description: 'Successful Response',
}
export const GetSimCardResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(SIMCardSchema) }))),
    },
  },
  description: 'Successful response',
}
export const GetWdrReportResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(WdrReportSchema) }))),
    },
  },
  description: 'Successful response',
}
export const GetWdrReportsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Array(WdrReportSchema)) })),
      ),
    },
  },
  description: 'Successful response',
}
export const InventoryCoverageResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(InventoryCoverageSchema)),
            meta: Type.Optional(InventoryCoverageMetadataSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of inventory coverage levels',
}
export const IpConnectionResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(IpConnectionSchema) })),
      ),
    },
  },
  description: 'Successful response with details about an IP connection.',
}
export const IpResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(IpSchema) }))),
    },
  },
  description: 'Successful response with details about an IP.',
}
export const ListAvailablePhoneNumbersBlockResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(AvailablePhoneNumberBlockSchema)),
            meta: Type.Optional(AvailablePhoneNumbersMetadataSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of available phone numbers blocks.',
}
export const ListAvailablePhoneNumbersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(AvailablePhoneNumberSchema)),
            meta: Type.Optional(AvailablePhoneNumbersMetadataSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of available phone numbers.',
}
export const ListBillingGroupsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(BillingGroupSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'A paginated array of billing groups',
}
export const ListCallControlApplicationsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(CallControlApplicationSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of call control applications.',
}
export const ListCallEventsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(CallEventSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of call events.',
}
export const ListConferencesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(ConferenceSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of conferences.',
}
export const ListConnectionsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(ConnectionSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of connections.',
}
export const ListCredentialConnectionsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(CredentialConnectionSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of credential connections.',
}
export const ListCsvDownloadsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(CsvDownloadSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of CSV downloads.',
}
export const ListDocServiceDocumentLinksResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(DocServiceDocumentLinkSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const ListDocServiceDocumentsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(DocServiceDocumentSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const ListFaxesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(FaxSchema)),
            meta: Type.Optional(
              Type.Object(
                {},
                { examples: [{ page_number: 2, page_size: 1, total_pages: 3, total_results: 3 }] },
              ),
            ),
          }),
        ),
      ),
    },
  },
  description: 'List faxes response',
}
export const ListFqdnConnectionsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(FqdnConnectionSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of FQDN connections.',
}
export const ListFqdnsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(FqdnSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of FQDN connections.',
}
export const ListIpConnectionsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(IpConnectionSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of IP connections.',
}
export const ListIpsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Array(IpSchema)) })),
      ),
    },
  },
  description: 'Successful response with a list of IPs.',
}
export const ListManagedAccountsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(ManagedAccountSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of managed accounts.',
}
export const ListMediaResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(MediaResourceSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'A response with a list of media resources',
}
export const ListMessagingHostedNumberOrdersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(MessagingHostedNumberOrderSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of messaging hosted number orders.',
}
export const ListMessagingProfileMetricsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(MessagingProfileHighLevelMetricsSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of messaging profile metrics.',
}
export const ListMessagingProfilePhoneNumbersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(PhoneNumberWithMessagingSettingsSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of messaging profile phone numbers.',
}
export const ListMessagingProfileShortCodesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(ShortCodeSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of messaging profile short codes.',
}
export const ListMessagingProfilesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(MessagingProfileSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of messaging profiles.',
}
export const ListMessagingUrlDomainsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(MessagingUrlDomainSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with details about a messaging URL domain.',
}
export const ListNumberBlockOrdersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(NumberBlockOrderSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of number block orders.',
}
export const ListNumberOrderDocumentsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(NumberOrderDocumentSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of number order documents.',
}
export const ListNumberOrderPhoneNumbersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(NumberOrderPhoneNumberSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of number order phone numbers.',
}
export const ListNumberOrdersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(NumberOrderSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of number orders.',
}
export const ListNumberReservationsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(NumberReservationSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of number reservations.',
}
export const ListOutboundVoiceProfilesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(OutboundVoiceProfileSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const ListParticipantsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(ParticipantSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of conference participants.',
}
export const ListPhoneNumberBlocksJobsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(PhoneNumberBlocksJobSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of phone number blocks background jobs.',
}
export const ListPhoneNumbersResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(PhoneNumberSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const ListPhoneNumbersJobsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(PhoneNumbersJobSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of phone numbers background jobs.',
}
export const ListPhoneNumbersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(PhoneNumberDetailedSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of phone numbers.',
}
export const ListPhoneNumbersWithMessagingSettingsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(PhoneNumberWithMessagingSettingsSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of phone numbers with messaging settings.',
}
export const ListPhoneNumbersWithVoiceSettingsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(PhoneNumberWithVoiceSettingsSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of phone numbers with voice settings.',
}
export const ListPortingOrderResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(PortingOrderSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const ListPortingOrderWithoutPaginationResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Array(PortingOrderSchema)) })),
      ),
    },
  },
  description: 'Successful response',
}
export const ListPortingOrdersActivationJobsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(PortingOrdersActivationJobSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const ListPortingOrdersCommentsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(PortingOrdersCommentSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const ListPortingOrdersExceptionTypesResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ data: Type.Optional(Type.Array(PortingOrdersExceptionTypeSchema)) }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const ListPortoutCommentsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(PortoutCommentSchema)),
            meta: Type.Optional(MetadataSchema),
          }),
        ),
      ),
    },
  },
  description: 'Portout Comments',
}
export const ListPortoutResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(PortoutDetailsSchema)),
            meta: Type.Optional(MetadataSchema),
          }),
        ),
      ),
    },
  },
  description: 'Portout Response',
}
export const ListQueueCallsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(QueueCallSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of calls in a queue.',
}
export const ListRecordingsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(RecordingSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of recordings.',
}
export const ListRequirementsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(DocReqsRequirementListSchema),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const ListRoomParticipantsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(RoomParticipantSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'List room participants response.',
}
export const ListRoomSessionsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(RoomSessionSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'List room sessions response.',
}
export const ListRoomsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(RoomSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'List rooms response.',
}
export const ListShortCodesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(ShortCodeSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of short codes.',
}
export const ListSubNumberOrdersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(SubNumberOrderSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with a list of sub number orders.',
}
export const ListTagsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(
              Type.Array(
                Type.Object({
                  amount: Type.Optional(Type.Integer({ examples: [1] })),
                  tag: Type.Optional(Type.String({ examples: ['a_tag'] })),
                }),
              ),
            ),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response with multiple tags',
}
export const ListWebhookDeliveriesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(WebhookDeliverySchema)),
            meta: Type.Optional(PaginationMetaSimpleSchema),
          }),
        ),
      ),
    },
  },
  description: 'A paginated array of webhook_delivery attempts',
}
export const ManagedAccountResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(ManagedAccountSchema) })),
      ),
    },
  },
  description: 'Successful response with information about a single managed account.',
}
export const MediaDownloadResponseResponse = {
  content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
  description: 'A response describing a media resource',
}
export const MediaResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(MediaResourceSchema) })),
      ),
    },
  },
  description: 'A response describing a media resource',
}
export const MessageResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(OutboundMessagePayloadSchema) })),
      ),
    },
  },
  description: 'Successful response with details about a message.',
}
export const MessagingHostedNumberOrderResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(MessagingHostedNumberOrderSchema) })),
      ),
    },
  },
  description: 'Successful response with details about a messaging hosted number order.',
}
export const MessagingHostedNumberResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(HostedNumberSchema) })),
      ),
    },
  },
  description: 'Successful response with details about a messaging hosted number.',
}
export const MessagingProfileResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(MessagingProfileSchema) })),
      ),
    },
  },
  description: 'Successful response with details about a messaging profile.',
}
export const NotFoundResponseResponse = { description: 'Conference does not exist' }
export const NumberBlockOrderResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(NumberBlockOrderSchema) })),
      ),
    },
  },
  description: 'Successful response with details about a number block order.',
}
export const NumberLookupResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(NumberLookupRecordSchema) })),
      ),
    },
  },
  description: 'Successful response',
}
export const NumberOrderDocumentResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(NumberOrderDocumentSchema) })),
      ),
    },
  },
  description: 'Successful response with details about a number order document.',
}
export const NumberOrderPhoneNumberResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(NumberOrderPhoneNumberSchema) })),
      ),
    },
  },
  description: 'Successful response with details about a number order phone number.',
}
export const NumberOrderResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(NumberOrderWithPhoneNumbersSchema) })),
      ),
    },
  },
  description: 'Successful response with details about a number order.',
}
export const NumberReservationResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(NumberReservationSchema) })),
      ),
    },
  },
  description: 'Successful response with details about a number reservation.',
}
export const OTAUpdateResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(CompleteOTAUpdateSchema) })),
      ),
    },
  },
  description: 'Successful response',
}
export const OutboundVoiceProfileResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(OutboundVoiceProfileSchema) })),
      ),
    },
  },
  description: 'Successful response',
}
export const PUTSIMCardNetworkPreferenceResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ data: Type.Optional(SIMCardNetworkPreferenceWithOTAUpdatesSchema) }),
        ),
      ),
    },
  },
  description:
    "A successful network preferences definition response. <br/><br/>\nThe sent mobile_operator_networks_preferences parameter won't be applied to the main resource right away - this is an asynchronous operation. While interacting with this API, you will face the following scenarios:\n\n  * The first request for this API will return an empty mobile_operator_networks_preferences with an in-progress OTA update resource in the ota_updates node containing the exact sent parameters to indicate the operation progress. The value will be applied to the principal object when the OTA update finishes its processing, thus indicating the SIM card network preference current state. \n  * The subsequent requests will contain the current state, that is what's applied to the SIM card settings, and return the related OTA update in the ota_updates node.\n  \nThe returned OTA updated (present in the ota_updates node) will, by default, be the resource related to the operation, not all of them.",
}
export const PhoneNumberResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(PhoneNumberDetailedSchema) })),
      ),
    },
  },
  description: 'Successful response with details about a phone number.',
}
export const PhoneNumberWithMessagingSettingsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ data: Type.Optional(PhoneNumberWithMessagingSettingsSchema) }),
        ),
      ),
    },
  },
  description: 'Successful response with details about a phone number including voice settings.',
}
export const PhoneNumberWithVoiceSettingsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ data: Type.Optional(PhoneNumberWithVoiceSettingsSchema) }),
        ),
      ),
    },
  },
  description: 'Successful response with details about a phone number including voice settings.',
}
export const PortabilityCheckResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ data: Type.Optional(Type.Array(PortabilityCheckDetailsSchema)) }),
        ),
      ),
    },
  },
  description: 'PortabilityCheck Response',
}
export const PortoutCommentResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(PortoutCommentSchema) })),
      ),
    },
  },
  description: 'Portout Comment Response',
}
export const PortoutResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(PortoutDetailsSchema) })),
      ),
    },
  },
  description: 'Portout Response',
}
export const QueueCallResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(QueueCallSchema) }))),
    },
  },
  description: 'Successful response with details about a call in a queue.',
}
export const QueueResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(QueueSchema) }))),
    },
  },
  description: 'Successful response with details about a queue.',
}
export const ReadCommentResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Intersect([ReadCommentSchema, Type.Object({})])),
          }),
        ),
      ),
    },
  },
  description: 'A Comment Response',
}
export const ReceivedSIMCardPublicIPResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(SIMCardPublicIPSchema) })),
      ),
    },
  },
  description:
    "A successful response on an asynchronous operation. The content in this response represents the current status of the public IP. But, it'll change during the operation processing.",
}
export const RecordingResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(RecordingSchema) }))),
    },
  },
  description: 'Successful response with details about a recording.',
}
export const RefreshFaxResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { result: Type.Optional(Type.String({ examples: ['ok'] })) },
            { examples: [{ data: { result: 'ok' } }] },
          ),
        ),
      ),
    },
  },
  description: 'Refresh fax response',
}
export const RefreshRoomClientTokenResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(
              Type.Object(
                {
                  token: Type.Optional(
                    Type.String({
                      examples: [
                        'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
                      ],
                    }),
                  ),
                  token_expires_at: Type.Optional(
                    Type.String({
                      description: 'ISO 8601 timestamp when the token expires.',
                      examples: ['2021-03-26T17:51:59Z'],
                    }),
                  ),
                },
                {
                  examples: [
                    {
                      token:
                        'eyJhbGciOiJFZDI1NTE5IiwidHlwIjoiSldUIn0.eyJhdWQiOiJ0ZWxueXhfYWNjZXNzX3Rva2VuIiwiZXhwIjoxNjE5MDk0Mjk1LCJncmFudHMiOlt7ImFjdGlvbnMiOlsiam9pbiJdLCJyZXNvdXJjZXMiOlsidGVsbnl4OnZpZGVvOnJvb21zOjllMmEwY2JlLWNlNjYtNDExZS1hMWFjLTQ2OGYwYjEwM2M5YSJdLCJzdWJqZWN0cyI6WyJ0ZWxueXg6dXNlcnM6NzgyYjJjYmUtODQ2Ni00ZTNmLWE0ZDMtOTc4MWViNTc3ZTUwIl19XSwiZ3JhbnRzX3ZlcnNpb24iOiIxLjAuMCIsImlhdCI6MTYxOTA5MzY5NSwiaXNzIjoidGVsbnl4X2FjY2Vzc190b2tlbiIsImp0aSI6IjllNjIyOTA2LTc1ZTctNDBiNi1iOTAwLTc1NGIxZjNlZDMyZiIsIm5iZiI6MTYxOTA5MzY5NCwic3ViIjoibnVsbCIsInR5cCI6ImFjY2VzcyJ9.1JGK9PyHkTtoP_iMu-8TzXH_fhmnsDtZZOAJLDzLW6DDtAb80wZ93l1VH5yNx5tFqwIFG0t48dRiBKWlW-nzDA',
                      token_expires_at: '2021-04-22T12:24:55Z',
                    },
                  ],
                },
              ),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Refresh room client token response.',
}
export const RegisterSimCardsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(
              Type.Array(SimpleSIMCardSchema, {
                description: 'Successfully registered SIM cards.',
              }),
            ),
            errors: Type.Optional(Type.Array(ErrorSchema)),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const ResourceNotFoundResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Resource not found',
}
export const RetrieveBillingGroupResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(BillingGroupSchema) })),
      ),
    },
  },
  description: 'Expected billing group response to a valid request',
}
export const RetrieveCallStatusResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(CallSchema) }))),
    },
  },
  description: 'Successful response with details about a call status.',
}
export const RetrieveLedgerBillingGroupReportResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(LedgerBillingGroupReportSchema) })),
      ),
    },
  },
  description: 'Expected ledger billing group report response to a valid request',
}
export const RetrieveMessagingProfileMetricsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ data: Type.Optional(MessagingProfileDetailedMetricsSchema) }),
        ),
      ),
    },
  },
  description: "Successful response with details about a messaging profile's metrics.",
}
export const RetrievePortoutResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(PortoutDetailsSchema) })),
      ),
    },
  },
  description: 'Expected portout response to a valid request',
}
export const SIMCardGroupActionResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(SIMCardGroupActionSchema) })),
      ),
    },
  },
  description: 'Successful Response',
}
export const SIMCardNetworkPreferenceResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(SIMCardNetworkPreferenceSchema) })),
      ),
    },
  },
  description: 'A successful network preferences definition response.',
}
export const SIMCardNetworkPreferenceWithOTAUpdatesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ data: Type.Optional(SIMCardNetworkPreferenceWithOTAUpdatesSchema) }),
        ),
      ),
    },
  },
  description: 'A successful network preferences definition response.',
}
export const SIMCardOrdersPreviewResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(SIMCardOrderPreviewSchema) })),
      ),
    },
  },
  description: 'Successful response',
}
export const SIMCardPublicIPResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(SIMCardPublicIPSchema) })),
      ),
    },
  },
  description: 'Successful response',
}
export const SearchMobileOperatorNetworksResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(MobileOperatorNetworkSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const SearchOTAUpdateResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(SimplifiedOTAUpdateSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const SearchSimCardsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(SimpleSIMCardSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const SendFaxResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(FaxSchema) }))),
    },
  },
  description: 'Send fax response',
}
export const ShortCodeResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(ShortCodeSchema) }))),
    },
  },
  description: 'Successful response with details about a short code.',
}
export const ShowPhoneNumberResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(PhoneNumberSchema),
            meta: Type.Optional(
              Type.Object({
                porting_order_url: Type.Optional(
                  Type.String({
                    format: 'uri',
                    description: 'Link to list porting order',
                    examples: ['/porting_orders/a700d03c-4062-4091-8189-1b75216cf7a2'],
                  }),
                ),
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const ShowPortingOrderResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(PortingOrderSchema),
            meta: Type.Optional(
              Type.Object({
                phone_numbers_url: Type.Optional(
                  Type.String({
                    description: 'Link to list all phone numbers',
                    examples: [
                      '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
                    ],
                  }),
                ),
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const ShowPortingOrdersActivationJobResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(PortingOrdersActivationJobSchema) })),
      ),
    },
  },
  description: 'Successful response',
}
export const ShowPortingOrdersCommentResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(PortingOrdersCommentSchema) })),
      ),
    },
  },
  description: 'Successful response',
}
export const SimCardGroupActionCollectionResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(SIMCardGroupActionSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const SimpleSimCardResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(SimpleSIMCardSchema) })),
      ),
    },
  },
  description: 'Successful response',
}
export const SubNumberOrderResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(SubNumberOrderSchema) })),
      ),
    },
  },
  description: 'Successful response with details about a sub number order.',
}
export const TelephonyCredentialResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(TelephonyCredentialSchema) })),
      ),
    },
  },
  description: 'Successful response with details about a credential',
}
export const TexmlApplicationResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(TexmlApplicationSchema) })),
      ),
    },
  },
  description: 'Successful response',
}
export const UnauthorizedResponseResponse = {
  description: 'Unauthorized response. Happens when the current user is not a manager account.',
}
export const UnprocessableEntityResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorsSchema)) } },
  description: "Unprocessable entity. Check the 'detail' field in response for details.",
}
export const UnprocessableEntityResponseResponse = { description: 'Unprocessable entity' }
export const UnprocessableManagedAccountEntityResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ errors: Type.Optional(Type.Array(UnprocessableEntityErrorSchema)) }),
        ),
      ),
    },
  },
  description: "Unprocessable entity. Check the 'detail' field in response for details.",
}
export const UpdateBillingGroupResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(BillingGroupSchema) })),
      ),
    },
  },
  description: 'Expected billing group response to a valid request',
}
export const UpdatePortoutResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(PortoutDetailsSchema) })),
      ),
    },
  },
  description: 'Expected portout response to a valid request',
}
export const UpdateSimCardGroupResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(SIMCardGroupSchema) })),
      ),
    },
  },
  description: 'Successful Response',
}
export const UpdateSimCardResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(SIMCardSchema) }))),
    },
  },
  description: 'Successful response',
}
export const UploadMediaResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Array(UploadMediaSchema)) })),
      ),
    },
  },
  description: 'Successful response',
}
export const UploadedMediaResponseResponse = {
  content: { '*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
  description: 'Successful response',
}
export const UserBalanceResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(UserBalanceSchema) }))),
    },
  },
  description: 'Retrieve user balance details',
}
export const ValidateAddressResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(ValidateAddressResultSchema) })),
      ),
    },
  },
  description: 'Action response',
}
export const WhatsAppMessageResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(MessageSchema) }))),
    },
  },
  description: 'Successful response',
}
export const WhatsAppUserResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ data: Type.Optional(WhatsAppUserSchema) })),
      ),
    },
  },
  description: 'Successful response',
}
export const WirelessConnectivityLogCollectionResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(WirelessConnectivityLogSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'Successful response',
}
export const ListCommentsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            data: Type.Optional(Type.Array(CommentSchema)),
            meta: Type.Optional(PaginationMetaSchema),
          }),
        ),
      ),
    },
  },
  description: 'An array of Comment Responses',
}
