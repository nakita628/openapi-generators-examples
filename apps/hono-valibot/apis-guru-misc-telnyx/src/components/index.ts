import * as v from 'valibot'

export const ActivationStatusSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Activation status'),
  v.metadata({ examples: ['Active'] }),
)

export type ActivationStatus = v.InferOutput<typeof ActivationStatusSchema>

export const AddressBookSchema = v.pipe(
  v.optional(v.boolean(), true),
  v.description(
    'Indicates whether or not the address should be considered part of your list of addresses that appear for regular use.',
  ),
  v.metadata({ examples: [false] }),
)

export type AddressBook = v.InferOutput<typeof AddressBookSchema>

export const AdministrativeAreaSchema = v.pipe(
  v.string(),
  v.description(
    'The locality of the address. For US addresses, this corresponds to the state of the address.',
  ),
  v.metadata({ examples: ['IL'] }),
)

export type AdministrativeArea = v.InferOutput<typeof AdministrativeAreaSchema>

export const BoroughSchema = v.pipe(
  v.string(),
  v.description(
    'The borough of the address. This field is not used for addresses in the US but is used for some international addresses.',
  ),
  v.metadata({ examples: ['Guadalajara'] }),
)

export type Borough = v.InferOutput<typeof BoroughSchema>

export const BusinessNameSchema = v.pipe(
  v.string(),
  v.description(
    'The business name associated with the address. An address must have either a first last name or a business name.',
  ),
  v.metadata({ examples: ["Toy-O'Kon"] }),
)

export type BusinessName = v.InferOutput<typeof BusinessNameSchema>

export const CountryCodeSchema = v.pipe(
  v.string(),
  v.description('The two-character (ISO 3166-1 alpha-2) country code of the address.'),
  v.metadata({ examples: ['US'] }),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const CustomerReferenceSchema = v.pipe(
  v.string(),
  v.description('A customer reference string for customer look ups.'),
  v.metadata({ examples: ['MY REF 001'] }),
)

export type CustomerReference = v.InferOutput<typeof CustomerReferenceSchema>

export const ExtendedAddressSchema = v.pipe(
  v.string(),
  v.description(
    'Additional street address information about the address such as, but not limited to, unit number or apartment number.',
  ),
  v.metadata({ examples: ['#504'] }),
)

export type ExtendedAddress = v.InferOutput<typeof ExtendedAddressSchema>

export const FirstNameSchema = v.pipe(
  v.string(),
  v.description(
    'The first name associated with the address. An address must have either a first last name or a business name.',
  ),
  v.metadata({ examples: ['Alfred'] }),
)

export type FirstName = v.InferOutput<typeof FirstNameSchema>

export const LastNameSchema = v.pipe(
  v.string(),
  v.description(
    'The last name associated with the address. An address must have either a first last name or a business name.',
  ),
  v.metadata({ examples: ['Foster'] }),
)

export type LastName = v.InferOutput<typeof LastNameSchema>

export const LocalitySchema = v.pipe(
  v.string(),
  v.description(
    'The locality of the address. For US addresses, this corresponds to the city of the address.',
  ),
  v.metadata({ examples: ['Chicago'] }),
)

export type Locality = v.InferOutput<typeof LocalitySchema>

export const NeighborhoodSchema = v.pipe(
  v.string(),
  v.description(
    'The neighborhood of the address. This field is not used for addresses in the US but is used for some international addresses.',
  ),
  v.metadata({ examples: ['Ciudad de los deportes'] }),
)

export type Neighborhood = v.InferOutput<typeof NeighborhoodSchema>

export const PhoneNumber2Schema = v.pipe(
  v.string(),
  v.description('The phone number associated with the address.'),
  v.metadata({ examples: ['+12125559000'] }),
)

export type PhoneNumber2 = v.InferOutput<typeof PhoneNumber2Schema>

export const PostalCodeSchema = v.pipe(
  v.string(),
  v.description('The postal code of the address.'),
  v.metadata({ examples: ['60654'] }),
)

export type PostalCode = v.InferOutput<typeof PostalCodeSchema>

export const StreetAddressSchema = v.pipe(
  v.string(),
  v.description('The primary street address information about the address.'),
  v.metadata({ examples: ['311 W Superior Street'] }),
)

export type StreetAddress = v.InferOutput<typeof StreetAddressSchema>

export const ValidateAddress2Schema = v.pipe(
  v.optional(v.boolean(), true),
  v.description(
    'Indicates whether or not the address should be validated for emergency use upon creation or not. This should be left with the default value of `true` unless you have used the `/addresses/actions/validate` endpoint to validate the address separately prior to creation. If an address is not validated for emergency use upon creation and it is not valid, it will not be able to be used for emergency services.',
  ),
  v.metadata({ examples: [true] }),
)

export type ValidateAddress2 = v.InferOutput<typeof ValidateAddress2Schema>

export const AddressSchema = v.partial(
  v.object({
    address_book: AddressBookSchema,
    administrative_area: AdministrativeAreaSchema,
    borough: BoroughSchema,
    business_name: BusinessNameSchema,
    country_code: CountryCodeSchema,
    created_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date indicating when the resource was created.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
    ),
    customer_reference: CustomerReferenceSchema,
    extended_address: ExtendedAddressSchema,
    first_name: FirstNameSchema,
    id: v.pipe(
      v.string(),
      v.description('Uniquely identifies the address.'),
      v.metadata({ examples: ['1293384261075731499'] }),
    ),
    last_name: LastNameSchema,
    locality: LocalitySchema,
    neighborhood: NeighborhoodSchema,
    phone_number: PhoneNumber2Schema,
    postal_code: PostalCodeSchema,
    record_type: v.pipe(
      v.string(),
      v.description('Identifies the type of the resource.'),
      v.metadata({ examples: ['address'] }),
    ),
    street_address: StreetAddressSchema,
    updated_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date indicating when the resource was updated.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
    ),
    validate_address: ValidateAddress2Schema,
  }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AddressCreateSchema = v.object({
  address_book: v.optional(AddressBookSchema),
  administrative_area: v.optional(AdministrativeAreaSchema),
  borough: v.optional(BoroughSchema),
  business_name: BusinessNameSchema,
  country_code: CountryCodeSchema,
  customer_reference: v.optional(CustomerReferenceSchema),
  extended_address: v.optional(ExtendedAddressSchema),
  first_name: FirstNameSchema,
  last_name: LastNameSchema,
  locality: LocalitySchema,
  neighborhood: v.optional(NeighborhoodSchema),
  phone_number: v.optional(PhoneNumber2Schema),
  postal_code: v.optional(PostalCodeSchema),
  street_address: StreetAddressSchema,
  validate_address: v.optional(ValidateAddress2Schema),
})

export type AddressCreate = v.InferOutput<typeof AddressCreateSchema>

export const AnchorsiteOverrideSchema = v.pipe(
  v.optional(
    v.picklist([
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
    ]),
    'Latency',
  ),
  v.description(
    "`Latency` directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.",
  ),
  v.metadata({ examples: ['Amsterdam, Netherlands'] }),
)

export type AnchorsiteOverride = v.InferOutput<typeof AnchorsiteOverrideSchema>

export const AnswerRequestSchema = v.pipe(
  v.object({
    billing_group_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Use this field to set the Billing Group ID for the call. Must be a valid and existing Billing Group ID.',
        ),
        v.metadata({ examples: ['f5586561-8ff0-4291-a0ac-84fe544797bd'] }),
      ),
    ),
    client_state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
    webhook_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
        ),
        v.metadata({ examples: ['https://www.example.com/server-b/'] }),
      ),
    ),
    webhook_url_method: v.pipe(
      v.optional(v.picklist(['POST', 'GET']), 'POST'),
      v.description('HTTP request type used for `webhook_url`.'),
      v.metadata({ examples: ['GET'] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        webhook_url: 'https://www.example.com/server-b/',
        webhook_url_method: 'POST',
      },
    ],
  }),
)

export type AnswerRequest = v.InferOutput<typeof AnswerRequestSchema>

export const ApplicationNameSchema = v.pipe(
  v.string(),
  v.description('A user-assigned name to help manage the application.'),
  v.metadata({ examples: ['call-router'] }),
)

export type ApplicationName = v.InferOutput<typeof ApplicationNameSchema>

export const AudioSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The media object ID returned when the media is successfully uploaded to the media endpoint.',
        ),
        v.metadata({ examples: ['your-media-id'] }),
      ),
      link: v.pipe(
        v.string(),
        v.description(
          'The protocol and URL of the media to be sent. Use only with HTTP/HTTPS URLs. Either id or link must be provided, not both.',
        ),
        v.metadata({ examples: ['http://www.example.com/file'] }),
      ),
    }),
  ),
  v.description('The media object containing audio details.'),
  v.metadata({ examples: [{ id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' }] }),
)

export type Audio = v.InferOutput<typeof AudioSchema>

export const ActiveSchema = v.pipe(
  v.optional(v.boolean(), true),
  v.description('The active status of the authentication provider'),
  v.metadata({ examples: [true] }),
)

export type Active = v.InferOutput<typeof ActiveSchema>

export const Name2Schema = v.pipe(
  v.string(),
  v.description('The name associated with the authentication provider.'),
  v.metadata({ examples: ['Okta'] }),
)

export type Name2 = v.InferOutput<typeof Name2Schema>

export const OrganizationIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('The id from the Organization the authentication provider belongs to.'),
  v.metadata({ examples: ['24b4a4bb-c4df-46ad-bbcb-23fc741c5ad7'] }),
)

export type OrganizationId = v.InferOutput<typeof OrganizationIdSchema>

export const ShortNameSchema = v.pipe(
  v.string(),
  v.description(
    "The short name associated with the authentication provider. This must be unique and URL-friendly, as it's going to be part of the login URL.",
  ),
  v.metadata({ examples: ['myorg'] }),
)

export type ShortName = v.InferOutput<typeof ShortNameSchema>

export const AuthenticationProviderSchema = v.partial(
  v.object({
    active: ActiveSchema,
    created_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date indicating when the resource was created.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Uniquely identifies the authentication provider.'),
      v.metadata({ examples: ['35146afd-df93-4963-b1e9-1a085e2ae874'] }),
    ),
    name: Name2Schema,
    organization_id: OrganizationIdSchema,
    record_type: v.pipe(
      v.string(),
      v.description('Identifies the type of the resource.'),
      v.metadata({ examples: ['authentication_provider'] }),
    ),
    settings: v.pipe(
      v.object({
        assertion_consumer_service_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The Assertion Consumer Service URL for the service provider (Telnyx).'),
            v.metadata({ examples: ['https://api.telnyx.com/sso/saml/auth/myorg'] }),
          ),
        ),
        idp_cert_fingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description('The certificate fingerprint for the identity provider (IdP)'),
            v.metadata({
              examples: ['13:38:C7:BB:C9:FF:4A:70:38:3A:E3:D9:5C:CD:DB:2E:50:1E:80:A7'],
            }),
          ),
        ),
        idp_cert_fingerprint_algorithm: v.pipe(
          v.optional(v.picklist(['sha1', 'sha256', 'sha384', 'sha512']), 'sha1'),
          v.description(
            "The algorithm used to generate the identity provider's (IdP) certificate fingerprint",
          ),
          v.metadata({ examples: ['sha256'] }),
        ),
        idp_entity_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The Entity ID for the identity provider (IdP).'),
            v.metadata({ examples: ['https://myorg.myidp.com/saml/metadata'] }),
          ),
        ),
        idp_sso_target_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The SSO target url for the identity provider (IdP).'),
            v.metadata({ examples: ['https://myorg.myidp.com/trust/saml2/http-post/sso'] }),
          ),
        ),
        name_identifier_format: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name identifier format associated with the authentication provider. This must be the same for both the Identity Provider (IdP) and the service provider (Telnyx).',
            ),
            v.metadata({ examples: ['urn:oasis:names:tc:SAML:1.1:nameid-format'] }),
          ),
        ),
        service_provider_entity_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The Entity ID for the service provider (Telnyx).'),
            v.metadata({ examples: ['https://api.telnyx.com/sso/saml/metadata/myorg'] }),
          ),
        ),
      }),
      v.description('The settings associated with the authentication provider.'),
    ),
    short_name: ShortNameSchema,
    updated_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date indicating when the resource was updated.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
    ),
  }),
)

export type AuthenticationProvider = v.InferOutput<typeof AuthenticationProviderSchema>

export const SettingsSchema = v.pipe(
  v.object({
    idp_cert_fingerprint: v.pipe(
      v.string(),
      v.description('The certificate fingerprint for the identity provider (IdP)'),
      v.metadata({ examples: ['13:38:C7:BB:C9:FF:4A:70:38:3A:E3:D9:5C:CD:DB:2E:50:1E:80:A7'] }),
    ),
    idp_cert_fingerprint_algorithm: v.pipe(
      v.optional(v.picklist(['sha1', 'sha256', 'sha384', 'sha512']), 'sha1'),
      v.description(
        "The algorithm used to generate the identity provider's (IdP) certificate fingerprint",
      ),
      v.metadata({ examples: ['sha256'] }),
    ),
    idp_entity_id: v.pipe(
      v.string(),
      v.description('The Entity ID for the identity provider (IdP).'),
      v.metadata({ examples: ['https://myorg.myidp.com/saml/metadata'] }),
    ),
    idp_sso_target_url: v.pipe(
      v.string(),
      v.description('The SSO target url for the identity provider (IdP).'),
      v.metadata({ examples: ['https://myorg.myidp.com/trust/saml2/http-post/sso'] }),
    ),
  }),
  v.description('The settings associated with the authentication provider.'),
)

export type Settings = v.InferOutput<typeof SettingsSchema>

export const SettingsUrlSchema = v.pipe(
  v.string(),
  v.description(
    'The URL for the identity provider metadata file to populate the settings automatically. If the settings attribute is provided, that will be used instead.',
  ),
  v.metadata({ examples: ['https://myorg.myidp.com/saml/metadata'] }),
)

export type SettingsUrl = v.InferOutput<typeof SettingsUrlSchema>

export const AuthenticationProviderCreateSchema = v.object({
  active: v.optional(ActiveSchema),
  name: Name2Schema,
  settings: SettingsSchema,
  settings_url: v.optional(SettingsUrlSchema),
  short_name: ShortNameSchema,
})

export type AuthenticationProviderCreate = v.InferOutput<typeof AuthenticationProviderCreateSchema>

export const CostInformationSchema = v.pipe(
  v.partial(
    v.object({
      currency: v.pipe(
        v.string(),
        v.description('The ISO 4217 code for the currency.'),
        v.metadata({ examples: ['USD'] }),
      ),
      monthly_cost: v.pipe(v.string(), v.metadata({ examples: ['6.54'] })),
      upfront_cost: v.pipe(v.string(), v.metadata({ examples: ['3.21'] })),
    }),
  ),
  v.metadata({ examples: [{ currency: 'USD', monthly_cost: '6.54', upfront_cost: '3.21' }] }),
)

export type CostInformation = v.InferOutput<typeof CostInformationSchema>

export const FeatureSchema = v.pipe(
  v.partial(v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['sms'] })) })),
  v.metadata({ examples: [{ name: 'sms' }] }),
)

export type Feature = v.InferOutput<typeof FeatureSchema>

export const RegionInformationSchema = v.pipe(
  v.partial(
    v.object({
      region_name: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
      region_type: v.pipe(
        v.picklist(['country_code', 'rate_center', 'state', 'location']),
        v.metadata({ examples: ['country_code'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ region_name: 'US', region_type: 'country_code' }] }),
)

export type RegionInformation = v.InferOutput<typeof RegionInformationSchema>

export const AvailablePhoneNumberSchema = v.pipe(
  v.partial(
    v.object({
      best_effort: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether the phone number is an exact match based on the search criteria or not.',
        ),
        v.metadata({ examples: [false] }),
      ),
      cost_information: CostInformationSchema,
      features: v.array(FeatureSchema),
      phone_number: v.pipe(v.string(), v.metadata({ examples: ['+19705555098'] })),
      quickship: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether the phone number can receive calls immediately after purchase or not.',
        ),
        v.metadata({ examples: [true] }),
      ),
      record_type: v.pipe(
        v.literal('available_phone_number'),
        v.metadata({ examples: ['available_phone_number'] }),
      ),
      region_information: v.array(RegionInformationSchema),
      reservable: v.pipe(
        v.boolean(),
        v.description('Specifies whether the phone number can be reserved before purchase or not.'),
        v.metadata({ examples: [true] }),
      ),
      vanity_format: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type AvailablePhoneNumber = v.InferOutput<typeof AvailablePhoneNumberSchema>

export const AvailablePhoneNumberBlockSchema = v.pipe(
  v.partial(
    v.object({
      cost_information: CostInformationSchema,
      features: v.array(FeatureSchema),
      range: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
      record_type: v.pipe(
        v.literal('available_phone_number_block'),
        v.metadata({ examples: ['available_phone_number_block'] }),
      ),
      region_information: v.array(RegionInformationSchema),
      starting_number: v.pipe(v.string(), v.metadata({ examples: ['+19705555000'] })),
    }),
  ),
  v.metadata({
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
  }),
)

export type AvailablePhoneNumberBlock = v.InferOutput<typeof AvailablePhoneNumberBlockSchema>

export const AvailablePhoneNumbersMetadataSchema = v.pipe(
  v.partial(
    v.object({
      best_effort_results: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      total_results: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.metadata({ examples: [{ best_effort_results: 50, total_results: 100 }] }),
)

export type AvailablePhoneNumbersMetadata = v.InferOutput<
  typeof AvailablePhoneNumbersMetadataSchema
>

export const BillingGroupSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was created.'),
        v.metadata({ examples: ['2019-10-15T10:07:15.527Z'] }),
      ),
      deleted_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was removed.'),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['f5586561-8ff0-4291-a0ac-84fe544797bd'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('A user-specified name for the billing group'),
        v.metadata({ examples: ['My billing group name'] }),
      ),
      organization_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the organization that owns the resource.'),
        v.metadata({ examples: ['f1486bae-f067-460c-ad43-73a92848f902'] }),
      ),
      record_type: v.pipe(
        v.literal('billing_group'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['billing_group'] }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was updated.'),
        v.metadata({ examples: ['2019-10-15T10:07:15.527Z'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type BillingGroup = v.InferOutput<typeof BillingGroupSchema>

export const BridgeRequestSchema = v.pipe(
  v.object({
    call_control_id: v.pipe(
      v.string(),
      v.description('The Call Control ID of the call you want to bridge with.'),
      v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
    ),
    client_state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
    park_after_unbridge: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies behavior after the bridge ends (i.e. the opposite leg either hangs up or is transferred). If supplied with the value `self`, the current leg will be parked after unbridge. If not set, the default behavior is to hang up the leg.',
        ),
        v.metadata({ examples: ['self'] }),
      ),
    ),
    queue: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The name of the queue you want to bridge with, can't be used together with call_control_id parameter. Bridging with a queue means bridging with the first call in the queue. The call will always be removed from the queue regardless of whether bridging succeeds. Returns an error when the queue is empty.",
        ),
        v.metadata({ examples: ['support'] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        park_after_unbridge: 'self',
      },
    ],
  }),
)

export type BridgeRequest = v.InferOutput<typeof BridgeRequestSchema>

export const BulkCredentialRequestSchema = v.pipe(
  v.object({
    amount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Amount of credentials to be created. A single tag can hold at maximum 1000 credentials',
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    connection_id: v.pipe(
      v.string(),
      v.description('Identifies the connection this credential is associated with.'),
      v.metadata({ examples: ['1234567890'] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('A default name for all credentials.'),
        v.metadata({ examples: ['Default Credentials'] }),
      ),
    ),
    tag: v.pipe(
      v.string(),
      v.description(
        'Tags a credential for bulk operations. A single tag can hold at maximum 1000 credentials.',
      ),
      v.metadata({ examples: ['My Credentials'] }),
    ),
  }),
  v.metadata({
    examples: [
      { connection_id: '804252963366242252', name: 'Default Name', tag: 'My Credentials' },
    ],
  }),
)

export type BulkCredentialRequest = v.InferOutput<typeof BulkCredentialRequestSchema>

export const CallSchema = v.pipe(
  v.object({
    call_control_id: v.pipe(
      v.string(),
      v.description('Unique identifier and token for controlling the call.'),
      v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
    ),
    call_leg_id: v.pipe(
      v.string(),
      v.description('ID that is unique to the call and can be used to correlate webhook events'),
      v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
    ),
    call_session_id: v.pipe(
      v.string(),
      v.description(
        'ID that is unique to the call session and can be used to correlate webhook events',
      ),
      v.metadata({ examples: ['428c31b6-7af4-4bcb-b68e-5013ef9657c1'] }),
    ),
    is_alive: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the call is alive or not. For Dial command it will always be `false` (dialing is asynchronous).',
      ),
      v.metadata({ examples: [true] }),
    ),
    record_type: v.pipe(v.literal('call'), v.metadata({ examples: ['call'] })),
  }),
  v.metadata({
    examples: [
      {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '2dc6fc34-f9e0-11ea-b68e-02420a0f7768',
        call_session_id: '2dc1b3c8-f9e0-11ea-bc5a-02420a0f7768',
        is_alive: false,
        record_type: 'call',
      },
    ],
  }),
)

export type Call = v.InferOutput<typeof CallSchema>

export const CallAnsweredSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.answered'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.answered'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Call ID used to issue commands via Call Control API.'),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          from: v.pipe(
            v.string(),
            v.description('Number or SIP URI placing the call.'),
            v.metadata({ examples: ['+35319605860'] }),
          ),
          state: v.pipe(
            v.literal('answered'),
            v.description('State received from a command.'),
            v.metadata({ examples: ['answered'] }),
          ),
          to: v.pipe(
            v.string(),
            v.description('Destination number or SIP URI of the call.'),
            v.metadata({ examples: ['+13129457420'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CallAnswered = v.InferOutput<typeof CallAnsweredSchema>

export const CallAnsweredEventSchema = v.partial(v.object({ data: CallAnsweredSchema }))

export type CallAnsweredEvent = v.InferOutput<typeof CallAnsweredEventSchema>

export const CallBridgedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.bridged'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.bridged'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Call ID used to issue commands via Call Control API.'),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          from: v.pipe(
            v.string(),
            v.description('Number or SIP URI placing the call.'),
            v.metadata({ examples: ['+35319605860'] }),
          ),
          state: v.pipe(
            v.literal('bridged'),
            v.description('State received from a command.'),
            v.metadata({ examples: ['bridged'] }),
          ),
          to: v.pipe(
            v.string(),
            v.description('Destination number or SIP URI of the call.'),
            v.metadata({ examples: ['+13129457420'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CallBridged = v.InferOutput<typeof CallBridgedSchema>

export const CallBridgedEventSchema = v.partial(v.object({ data: CallBridgedSchema }))

export type CallBridgedEvent = v.InferOutput<typeof CallBridgedEventSchema>

export const CallControlApplicationInboundSchema = v.object({
  channel_limit: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
      ),
      v.metadata({ examples: [10] }),
    ),
  ),
  sip_subdomain: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
      ),
      v.metadata({ examples: ['example'] }),
    ),
  ),
  sip_subdomain_receive_settings: v.pipe(
    v.optional(v.picklist(['only_my_connections', 'from_anyone']), 'from_anyone'),
    v.description(
      'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
    ),
    v.metadata({ examples: ['only_my_connections'] }),
  ),
})

export type CallControlApplicationInbound = v.InferOutput<
  typeof CallControlApplicationInboundSchema
>

export const CallControlApplicationOutboundSchema = v.partial(
  v.object({
    channel_limit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
      ),
      v.metadata({ examples: [10] }),
    ),
    outbound_voice_profile_id: v.pipe(
      v.string(),
      v.description('Identifies the associated outbound voice profile.'),
      v.metadata({ examples: ['1293384261075731499'] }),
    ),
  }),
)

export type CallControlApplicationOutbound = v.InferOutput<
  typeof CallControlApplicationOutboundSchema
>

export const CallControlApplicationSchema = v.pipe(
  v.object({
    active: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Specifies whether the connection can be used.'),
    ),
    anchorsite_override: v.pipe(
      v.optional(
        v.picklist(['"Latency"', '"Chicago, IL"', '"Ashburn, VA"', '"San Jose, CA"']),
        '"Latency"',
      ),
      v.description(
        "`Latency` directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
      ),
      v.metadata({ examples: ['"Amsterdam, Netherlands"'] }),
    ),
    application_name: v.optional(
      v.pipe(
        v.string(),
        v.description('A user-assigned name to help manage the application.'),
        v.metadata({ examples: ['call-router'] }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date of when the resource was created'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
    ),
    dtmf_type: v.pipe(
      v.optional(v.picklist(['RFC 2833', 'Inband', 'SIP INFO']), 'RFC 2833'),
      v.description(
        'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
      ),
      v.metadata({ examples: ['Inband'] }),
    ),
    first_command_timeout: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
      ),
      v.metadata({ examples: [true] }),
    ),
    first_command_timeout_secs: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 30),
      v.description('Specifies how many seconds to wait before timing out a dial command.'),
      v.metadata({ examples: [10] }),
    ),
    id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] }))),
    inbound: v.optional(CallControlApplicationInboundSchema),
    outbound: v.optional(CallControlApplicationOutboundSchema),
    record_type: v.optional(v.literal('call_control_application'), 'call_control_application'),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date of when the resource was last updated'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
    ),
    webhook_api_version: v.pipe(
      v.optional(v.picklist(['1', '2']), '1'),
      v.description('Determines which webhook format will be used, Telnyx API v1 or v2.'),
      v.metadata({ examples: ['1'] }),
    ),
    webhook_event_failover_url: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
      v.description(
        'The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as `https`.',
      ),
      v.metadata({ examples: ['https://failover.example.com'] }),
    ),
    webhook_event_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'The URL where webhooks related to this connection will be sent. Must include a scheme, such as `https`.',
        ),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
    webhook_timeout_secs: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30))), null),
      v.metadata({ examples: [25] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type CallControlApplication = v.InferOutput<typeof CallControlApplicationSchema>

export const CallControlCommandResultSchema = v.pipe(
  v.partial(v.object({ result: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) })),
  v.metadata({ examples: [{ result: 'ok' }] }),
)

export type CallControlCommandResult = v.InferOutput<typeof CallControlCommandResultSchema>

export const CallDtmfReceivedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.dtmf.received'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.dtmf.received'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Call ID used to issue commands via Call Control API.'),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Identifies the type of resource.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          digit: v.pipe(
            v.string(),
            v.description('The received DTMF digit or symbol.'),
            v.metadata({ examples: ['#'] }),
          ),
          from: v.pipe(
            v.string(),
            v.description('Number or SIP URI placing the call.'),
            v.metadata({ examples: ['+35319605860'] }),
          ),
          to: v.pipe(
            v.string(),
            v.description('Destination number or SIP URI of the call.'),
            v.metadata({ examples: ['+13129457420'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CallDtmfReceived = v.InferOutput<typeof CallDtmfReceivedSchema>

export const CallDtmfReceivedEventSchema = v.partial(v.object({ data: CallDtmfReceivedSchema }))

export type CallDtmfReceivedEvent = v.InferOutput<typeof CallDtmfReceivedEventSchema>

export const CallEnqueuedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.enqueued'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.enqueued'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Call ID used to issue commands via Call Control API.'),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Telnyx connection ID used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          current_position: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Current position of the call in the queue.'),
            v.metadata({ examples: [7] }),
          ),
          queue: v.pipe(
            v.string(),
            v.description('The name of the queue'),
            v.metadata({ examples: ['support'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CallEnqueued = v.InferOutput<typeof CallEnqueuedSchema>

export const CallEnqueuedEventSchema = v.partial(v.object({ data: CallEnqueuedSchema }))

export type CallEnqueuedEvent = v.InferOutput<typeof CallEnqueuedEventSchema>

export const CallEventSchema = v.pipe(
  v.object({
    call_leg_id: v.pipe(
      v.string(),
      v.description('Uniquely identifies an individual call leg.'),
      v.metadata({ examples: ['308fe500-5213-11e9-ace7-02420a0f0668'] }),
    ),
    call_session_id: v.pipe(
      v.string(),
      v.description(
        'Uniquely identifies the call control session. A session may include multiple call leg events.',
      ),
      v.metadata({ examples: ['308fec30-5213-11e9-9d3f-02420a0f0668'] }),
    ),
    event_timestamp: v.pipe(
      v.string(),
      v.description('Event timestamp'),
      v.metadata({ examples: ['2019-03-29T11:10:19.127783Z'] }),
    ),
    metadata: v.pipe(
      v.object({}),
      v.description(
        'Event metadata, which includes raw event, and extra information based on event type',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Event name'),
      v.metadata({ examples: ['call.hangup'] }),
    ),
    record_type: v.pipe(v.literal('call_event'), v.metadata({ examples: ['call_event'] })),
    type: v.pipe(
      v.picklist(['command', 'webhook']),
      v.description('Event type'),
      v.metadata({ examples: ['webhook'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type CallEvent = v.InferOutput<typeof CallEventSchema>

export const CallForkStartedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.fork.started'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.fork.started'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CallForkStarted = v.InferOutput<typeof CallForkStartedSchema>

export const CallForkStartedEventSchema = v.partial(v.object({ data: CallForkStartedSchema }))

export type CallForkStartedEvent = v.InferOutput<typeof CallForkStartedEventSchema>

export const CallForkStoppedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.fork.stopped'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.fork.stopped'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CallForkStopped = v.InferOutput<typeof CallForkStoppedSchema>

export const CallForkStoppedEventSchema = v.partial(v.object({ data: CallForkStoppedSchema }))

export type CallForkStoppedEvent = v.InferOutput<typeof CallForkStoppedEventSchema>

export const CallForwardingSchema = v.pipe(
  v.object({
    call_forwarding_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Indicates if call forwarding will be enabled for this number if forwards_to and forwarding_type are filled in. Defaults to true for backwards compatibility with APIV1 use of numbers endpoints.',
      ),
      v.metadata({ examples: [true] }),
    ),
    forwarding_type: v.optional(
      v.pipe(
        v.picklist(['always', 'on_failure']),
        v.description(
          "Call forwarding type. 'forwards_to' must be set for this to have an effect.",
        ),
        v.metadata({ examples: ['always'] }),
      ),
    ),
    forwards_to: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The phone number to which inbound calls to this number are forwarded. Inbound calls will not be forwarded if this field is left blank. If set, must be a +E.164-formatted phone number.',
        ),
      ),
    ),
  }),
  v.description('The call forwarding settings for a phone number.'),
  v.metadata({
    examples: [
      { call_forwarding_enabled: true, forwarding_type: 'always', forwards_to: '+13035559123' },
    ],
  }),
)

export type CallForwarding = v.InferOutput<typeof CallForwardingSchema>

export const CallGatherEndedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.gather.ended'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.gather.ended'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Call ID used to issue commands via Call Control API.'),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          digits: v.pipe(
            v.string(),
            v.description('The received DTMF digit or symbol.'),
            v.metadata({ examples: ['5503'] }),
          ),
          from: v.pipe(
            v.string(),
            v.description('Number or SIP URI placing the call.'),
            v.metadata({ examples: ['+35319605860'] }),
          ),
          status: v.pipe(
            v.picklist(['valid', 'invalid', 'call_hangup', 'cancelled', 'cancelled_amd']),
            v.description('Reflects how command ended.'),
            v.metadata({ examples: ['valid'] }),
          ),
          to: v.pipe(
            v.string(),
            v.description('Destination number or SIP URI of the call.'),
            v.metadata({ examples: ['+13129457420'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CallGatherEnded = v.InferOutput<typeof CallGatherEndedSchema>

export const CallGatherEndedEventSchema = v.partial(v.object({ data: CallGatherEndedSchema }))

export type CallGatherEndedEvent = v.InferOutput<typeof CallGatherEndedEventSchema>

export const CallHangupSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.hangup'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.hangup'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Call ID used to issue commands via Call Control API.'),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          from: v.pipe(
            v.string(),
            v.description('Number or SIP URI placing the call.'),
            v.metadata({ examples: ['+35319605860'] }),
          ),
          hangup_cause: v.pipe(
            v.picklist([
              'call_rejected',
              'normal_clearing',
              'originator_cancel',
              'timeout',
              'time_limit',
              'user_busy',
              'not_found',
              'unspecified',
            ]),
            v.description(
              'The reason the call was ended (`call_rejected`, `normal_clearing`, `originator_cancel`, `timeout`, `time_limit`, `user_busy`, `not_found` or `unspecified`).',
            ),
            v.metadata({ examples: ['call_rejected'] }),
          ),
          hangup_source: v.pipe(
            v.picklist(['caller', 'callee', 'unknown']),
            v.description('The party who ended the call (`callee`, `caller`, `unknown`).'),
            v.metadata({ examples: ['caller'] }),
          ),
          sip_hangup_cause: v.pipe(
            v.string(),
            v.description(
              'The reason the call was ended (SIP response code). If the SIP response is unavailable (in inbound calls for example) this is set to `unspecified`.',
            ),
            v.metadata({ examples: ['603'] }),
          ),
          start_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 datetime of when the call started.'),
            v.metadata({ examples: ['2018-02-02T22:20:27.521992Z'] }),
          ),
          state: v.pipe(
            v.literal('hangup'),
            v.description('State received from a command.'),
            v.metadata({ examples: ['hangup'] }),
          ),
          to: v.pipe(
            v.string(),
            v.description('Destination number or SIP URI of the call.'),
            v.metadata({ examples: ['+13129457420'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CallHangup = v.InferOutput<typeof CallHangupSchema>

export const CallHangupEventSchema = v.partial(v.object({ data: CallHangupSchema }))

export type CallHangupEvent = v.InferOutput<typeof CallHangupEventSchema>

export const CallInitiatedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.initiated'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.initiated'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Call ID used to issue commands via Call Control API.'),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          direction: v.pipe(
            v.picklist(['incoming', 'outgoing']),
            v.description('Whether the call is `incoming` or `outgoing`.'),
            v.metadata({ examples: ['incoming'] }),
          ),
          from: v.pipe(
            v.string(),
            v.description('Number or SIP URI placing the call.'),
            v.metadata({ examples: ['+35319605860'] }),
          ),
          state: v.pipe(
            v.picklist(['parked', 'bridging']),
            v.description('State received from a command.'),
            v.metadata({ examples: ['parked'] }),
          ),
          to: v.pipe(
            v.string(),
            v.description('Destination number or SIP URI of the call.'),
            v.metadata({ examples: ['+13129457420'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CallInitiated = v.InferOutput<typeof CallInitiatedSchema>

export const CallInitiatedEventSchema = v.partial(v.object({ data: CallInitiatedSchema }))

export type CallInitiatedEvent = v.InferOutput<typeof CallInitiatedEventSchema>

export const CallLeftQueueSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.left.queue'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.left.queue'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Call ID used to issue commands via Call Control API.'),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Telnyx connection ID used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          queue: v.pipe(
            v.string(),
            v.description('The name of the queue'),
            v.metadata({ examples: ['support'] }),
          ),
          reason: v.pipe(
            v.picklist(['bridged', 'bridging-in-process', 'hangup', 'leave', 'timeout']),
            v.description('The reason for leaving the queue'),
            v.metadata({ examples: ['bridged'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CallLeftQueue = v.InferOutput<typeof CallLeftQueueSchema>

export const CallLeftQueueEventSchema = v.partial(v.object({ data: CallLeftQueueSchema }))

export type CallLeftQueueEvent = v.InferOutput<typeof CallLeftQueueEventSchema>

export const CallMachineDetectionEndedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.machine.detection.ended'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.machine.detection.ended'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Call ID used to issue commands via Call Control API.'),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          from: v.pipe(
            v.string(),
            v.description('Number or SIP URI placing the call.'),
            v.metadata({ examples: ['+35319605860'] }),
          ),
          result: v.pipe(
            v.picklist(['human', 'machine', 'not_sure']),
            v.description('Answering machine detection result.'),
            v.metadata({ examples: ['machine'] }),
          ),
          to: v.pipe(
            v.string(),
            v.description('Destination number or SIP URI of the call.'),
            v.metadata({ examples: ['+13129457420'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CallMachineDetectionEnded = v.InferOutput<typeof CallMachineDetectionEndedSchema>

export const CallMachineDetectionEndedEventSchema = v.partial(
  v.object({ data: CallMachineDetectionEndedSchema }),
)

export type CallMachineDetectionEndedEvent = v.InferOutput<
  typeof CallMachineDetectionEndedEventSchema
>

export const CallMachineGreetingEndedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.machine.greeting.ended'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.machine.greeting.ended'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Call ID used to issue commands via Call Control API.'),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          from: v.pipe(
            v.string(),
            v.description('Number or SIP URI placing the call.'),
            v.metadata({ examples: ['+35319605860'] }),
          ),
          result: v.pipe(
            v.picklist(['ended', 'not_sure']),
            v.description('Answering machine greeting ended result.'),
            v.metadata({ examples: ['ended'] }),
          ),
          to: v.pipe(
            v.string(),
            v.description('Destination number or SIP URI of the call.'),
            v.metadata({ examples: ['+13129457420'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CallMachineGreetingEnded = v.InferOutput<typeof CallMachineGreetingEndedSchema>

export const CallMachineGreetingEndedEventSchema = v.partial(
  v.object({ data: CallMachineGreetingEndedSchema }),
)

export type CallMachineGreetingEndedEvent = v.InferOutput<
  typeof CallMachineGreetingEndedEventSchema
>

export const CallPlaybackEndedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.playback.ended'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.playback.ended'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Call ID used to issue commands via Call Control API.'),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          media_name: v.pipe(
            v.string(),
            v.description(
              'The name of the audio media file being played back, if media_name has been used to start.',
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
          media_url: v.pipe(
            v.string(),
            v.description('The audio URL being played back, if audio_url has been used to start.'),
            v.metadata({ examples: ['http://example.com/audio.wav'] }),
          ),
          overlay: v.pipe(
            v.boolean(),
            v.description('Whether the audio is going to be played in overlay mode or not.'),
            v.metadata({ examples: [false] }),
          ),
          status: v.pipe(
            v.picklist(['valid', 'invalid', 'call_hangup']),
            v.description('Reflects how command ended.'),
            v.metadata({ examples: ['valid'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CallPlaybackEnded = v.InferOutput<typeof CallPlaybackEndedSchema>

export const CallPlaybackEndedEventSchema = v.partial(v.object({ data: CallPlaybackEndedSchema }))

export type CallPlaybackEndedEvent = v.InferOutput<typeof CallPlaybackEndedEventSchema>

export const CallPlaybackStartedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.playback.started'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.playback.started'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Call ID used to issue commands via Call Control API.'),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          media_name: v.pipe(
            v.string(),
            v.description(
              'The name of the audio media file being played back, if media_name has been used to start.',
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
          media_url: v.pipe(
            v.string(),
            v.description('The audio URL being played back, if audio_url has been used to start.'),
            v.metadata({ examples: ['http://example.com/audio.wav'] }),
          ),
          overlay: v.pipe(
            v.boolean(),
            v.description('Whether the audio is going to be played in overlay mode or not.'),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CallPlaybackStarted = v.InferOutput<typeof CallPlaybackStartedSchema>

export const CallPlaybackStartedEventSchema = v.partial(
  v.object({ data: CallPlaybackStartedSchema }),
)

export type CallPlaybackStartedEvent = v.InferOutput<typeof CallPlaybackStartedEventSchema>

export const CallRecordingSchema = v.pipe(
  v.object({
    inbound_call_recording_channels: v.pipe(
      v.optional(v.picklist(['single', 'dual']), 'single'),
      v.description(
        "When using 'dual' channels, final audio file will be stereo recorded with the first leg on channel A, and the rest on channel B.",
      ),
    ),
    inbound_call_recording_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('When enabled, any inbound call to this number will be recorded.'),
    ),
    inbound_call_recording_format: v.pipe(
      v.optional(v.picklist(['wav', 'mp3']), 'wav'),
      v.description('The audio file format for calls being recorded.'),
    ),
  }),
  v.description('The call recording settings for a phone number.'),
  v.metadata({
    examples: [
      {
        inbound_call_recording_channels: 'single',
        inbound_call_recording_enabled: true,
        inbound_call_recording_format: 'wav',
      },
    ],
  }),
)

export type CallRecording = v.InferOutput<typeof CallRecordingSchema>

export const CallRecordingSavedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.recording.saved'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.recording.saved'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          channels: v.pipe(
            v.picklist(['single', 'dual']),
            v.description('Whether recording was recorded in `single` or `dual` channel.'),
            v.metadata({ examples: ['single'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          public_recording_urls: v.pipe(
            v.partial(
              v.object({
                mp3: v.pipe(
                  v.nullable(v.string()),
                  v.description('Recording URL in requested `mp3` format.'),
                  v.metadata({ examples: ['http://example.com/recording.mp3'] }),
                ),
                wav: v.pipe(
                  v.nullable(v.string()),
                  v.description('Recording URL in requested `wav` format.'),
                  v.metadata({ examples: ['http://example.com/recording.wav'] }),
                ),
              }),
            ),
            v.description(
              'Recording URLs in requested format. The URL is valid for as long as the file exists. For security purposes, this feature is activated on a per request basis.  Please contact customer support with your Account ID to request activation.',
            ),
          ),
          recording_ended_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 datetime of when recording ended.'),
            v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
          ),
          recording_started_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 datetime of when recording started.'),
            v.metadata({ examples: ['2018-02-02T22:20:27.521992Z'] }),
          ),
          recording_urls: v.pipe(
            v.partial(
              v.object({
                mp3: v.pipe(
                  v.nullable(v.string()),
                  v.description('Recording URL in requested `mp3` format.'),
                  v.metadata({ examples: ['http://example.com/recording.mp3'] }),
                ),
                wav: v.pipe(
                  v.nullable(v.string()),
                  v.description('Recording URL in requested `wav` format.'),
                  v.metadata({ examples: ['http://example.com/recording.wav'] }),
                ),
              }),
            ),
            v.description(
              'Recording URLs in requested format. These URLs are valid for 10 minutes. After 10 minutes, you may retrieve recordings via API using Reports -> Call Recordings documentation, or via Mission Control under Reporting -> Recordings.',
            ),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CallRecordingSaved = v.InferOutput<typeof CallRecordingSavedSchema>

export const CallRecordingSavedEventSchema = v.partial(v.object({ data: CallRecordingSavedSchema }))

export type CallRecordingSavedEvent = v.InferOutput<typeof CallRecordingSavedEventSchema>

export const CallReferCompletedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.refer.completed'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.refer.completed'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Unique ID for controlling the call.'),
            v.metadata({ examples: ['v2:OycMASgvIjsGIAVEx8x3n9rYeKnUJx6a3V8VGhs5futnr17KZhujZA'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          from: v.pipe(
            v.string(),
            v.description('Number or SIP URI placing the call.'),
            v.metadata({ examples: ['+35319605860'] }),
          ),
          sip_notify_response: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('SIP NOTIFY event status for tracking the REFER attempt.'),
            v.metadata({ examples: [200] }),
          ),
          to: v.pipe(
            v.string(),
            v.description('Destination number or SIP URI of the call.'),
            v.metadata({ examples: ['+13129457420'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CallReferCompleted = v.InferOutput<typeof CallReferCompletedSchema>

export const CallReferCompletedEventSchema = v.partial(v.object({ data: CallReferCompletedSchema }))

export type CallReferCompletedEvent = v.InferOutput<typeof CallReferCompletedEventSchema>

export const CallReferFailedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.refer.failed'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.refer.failed'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Unique ID for controlling the call.'),
            v.metadata({ examples: ['v2:OycMASgvIjsGIAVEx8x3n9rYeKnUJx6a3V8VGhs5futnr17KZhujZA'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          from: v.pipe(
            v.string(),
            v.description('Number or SIP URI placing the call.'),
            v.metadata({ examples: ['+35319605860'] }),
          ),
          sip_notify_response: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('SIP NOTIFY event status for tracking the REFER attempt.'),
            v.metadata({ examples: [603] }),
          ),
          to: v.pipe(
            v.string(),
            v.description('Destination number or SIP URI of the call.'),
            v.metadata({ examples: ['+13129457420'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CallReferFailed = v.InferOutput<typeof CallReferFailedSchema>

export const CallReferFailedEventSchema = v.partial(v.object({ data: CallReferFailedSchema }))

export type CallReferFailedEvent = v.InferOutput<typeof CallReferFailedEventSchema>

export const CallReferStartedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.refer.started'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.refer.started'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Unique ID for controlling the call.'),
            v.metadata({ examples: ['v2:OycMASgvIjsGIAVEx8x3n9rYeKnUJx6a3V8VGhs5futnr17KZhujZA'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          from: v.pipe(
            v.string(),
            v.description('Number or SIP URI placing the call.'),
            v.metadata({ examples: ['+35319605860'] }),
          ),
          sip_notify_response: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('SIP NOTIFY event status for tracking the REFER attempt.'),
            v.metadata({ examples: [100] }),
          ),
          to: v.pipe(
            v.string(),
            v.description('Destination number or SIP URI of the call.'),
            v.metadata({ examples: ['+13129457420'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CallReferStarted = v.InferOutput<typeof CallReferStartedSchema>

export const CallReferStartedEventSchema = v.partial(v.object({ data: CallReferStartedSchema }))

export type CallReferStartedEvent = v.InferOutput<typeof CallReferStartedEventSchema>

export const CustomSipHeaderSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the header to add.'),
      v.metadata({ examples: ['head_1'] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('The value of the header.'),
      v.metadata({ examples: ['val_1'] }),
    ),
  }),
  v.metadata({ examples: [{ name: 'head_1', value: 'val_1' }] }),
)

export type CustomSipHeader = v.InferOutput<typeof CustomSipHeaderSchema>

export const CallRequestSchema = v.pipe(
  v.object({
    answering_machine_detection: v.pipe(
      v.optional(
        v.picklist(['detect', 'detect_beep', 'detect_words', 'greeting_end', 'disabled']),
        'disabled',
      ),
      v.description(
        "Enables Answering Machine Detection. When a call is answered, Telnyx runs real-time detection to determine if it was picked up by a human or a machine and sends an `call.machine.detection.ended` webhook with the analysis result. If 'greeting_end' or 'detect_words' is used and a 'machine' is detected, you will receive another 'call.machine.greeting.ended' webhook when the answering machine greeting ends with a beep or silence. If `detect_beep` is used, you will only receive 'call.machine.greeting.ended' if a beep is detected.",
      ),
    ),
    answering_machine_detection_config: v.optional(
      v.pipe(
        v.object({
          after_greeting_silence_millis: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              800,
            ),
            v.description(
              'Silence duration threshold after a greeting message or voice for it be considered human.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          between_words_silence_millis: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              50,
            ),
            v.description('Maximum threshold for silence between words.'),
            v.metadata({ examples: [100] }),
          ),
          greeting_duration_millis: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              3500,
            ),
            v.description(
              'Maximum threshold of a human greeting. If greeting longer than this value, considered machine.',
            ),
            v.metadata({ examples: [1500] }),
          ),
          greeting_silence_duration_millis: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              1500,
            ),
            v.description(
              'If machine already detected, maximum threshold for silence between words. If exceeded, the greeting is considered ended.',
            ),
            v.metadata({ examples: [2000] }),
          ),
          greeting_total_analysis_time_millis: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              5000,
            ),
            v.description(
              'If machine already detected, maximum timeout threshold to determine the end of the machine greeting.',
            ),
            v.metadata({ examples: [7500] }),
          ),
          initial_silence_millis: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              3500,
            ),
            v.description(
              'If initial silence duration is greater than this value, consider it a machine.',
            ),
            v.metadata({ examples: [1800] }),
          ),
          maximum_number_of_words: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              5,
            ),
            v.description(
              'If number of detected words is greater than this value, consder it a machine.',
            ),
            v.metadata({ examples: [3] }),
          ),
          maximum_word_length_millis: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              3500,
            ),
            v.description(
              'If a single word lasts longer than this threshold, consider it a machine.',
            ),
            v.metadata({ examples: [2000] }),
          ),
          silence_threshold: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              256,
            ),
            v.description('Minimum noise threshold for any analysis.'),
            v.metadata({ examples: [512] }),
          ),
          total_analysis_time_millis: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              3500,
            ),
            v.description('Maximum timeout threshold for overall detection.'),
            v.metadata({ examples: [5000] }),
          ),
        }),
        v.description(
          "Optional configuration parameters to modify 'answering_machine_detection' performance.",
        ),
      ),
    ),
    audio_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL of a file to be played back to the callee when the call is answered. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
        ),
        v.metadata({ examples: ['http://example.com/message.wav'] }),
      ),
    ),
    billing_group_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Use this field to set the Billing Group ID for the call. Must be a valid and existing Billing Group ID.',
        ),
        v.metadata({ examples: ['f5586561-8ff0-4291-a0ac-84fe544797bd'] }),
      ),
    ),
    client_state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
    connection_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the Call Control App (formerly ID of the connection) to be used when dialing the destination.',
      ),
    ),
    custom_headers: v.optional(
      v.pipe(
        v.array(CustomSipHeaderSchema),
        v.description('Custom headers to be added to the SIP INVITE.'),
        v.metadata({
          examples: [
            [
              { name: 'head_1', value: 'val_1' },
              { name: 'head_2', value: 'val_2' },
            ],
          ],
        }),
      ),
    ),
    from: v.pipe(
      v.string(),
      v.description(
        'The `from` number to be used as the caller id presented to the destination (`to` number). The number should be in +E164 format. This attribute will default to the `from` number of the original call if omitted.',
      ),
      v.metadata({ examples: ['+18005550101'] }),
    ),
    from_display_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `from_display_name` string to be used as the caller id name (SIP From Display Name) presented to the destination (`to` number). The string should have a maximum of 128 characters, containing only letters, numbers, spaces, and -_~!.+ special characters. If ommited, the display name will be the same as the number in the `from` field.',
        ),
        v.metadata({ examples: ['Company Name'] }),
      ),
    ),
    link_to: v.optional(
      v.pipe(
        v.string(),
        v.description("Use another call's control id for sharing the same call session id"),
        v.metadata({ examples: ['ilditnZK_eVysupV21KzmzN_sM29ygfauQojpm4BgFtfX5hXAcjotg=='] }),
      ),
    ),
    media_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The media_name of a file to be played back to the callee when the call is answered. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        ),
        v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
      ),
    ),
    sip_auth_password: v.optional(
      v.pipe(v.string(), v.description('SIP Authentication password used for SIP challenges.')),
    ),
    sip_auth_username: v.optional(
      v.pipe(v.string(), v.description('SIP Authentication username used for SIP challenges.')),
    ),
    time_limit_secs: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        14400,
      ),
      v.description(
        'Sets the maximum duration of a Call Control Leg in seconds. If the time limit is reached, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `time_limit` will be sent. For example, by setting a time limit of 120 seconds, a Call Leg will be automatically terminated two minutes after being answered. The default time limit is 14400 seconds or 4 hours and this is also the maximum allowed call length.',
      ),
      v.metadata({ examples: [600] }),
    ),
    timeout_secs: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        30,
      ),
      v.description(
        'The number of seconds that Telnyx will wait for the call to be answered by the destination to which it is being called. If the timeout is reached before an answer is received, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `timeout` will be sent. Minimum value is 5 seconds. Maximum value is 120 seconds.',
      ),
      v.metadata({ examples: [60] }),
    ),
    to: v.pipe(
      v.string(),
      v.description('The DID or SIP URI to dial out to.'),
      v.metadata({ examples: ['+18005550100 or sip:username@sip.telnyx.com'] }),
    ),
    webhook_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
        ),
        v.metadata({ examples: ['https://www.example.com/server-b/'] }),
      ),
    ),
    webhook_url_method: v.pipe(
      v.optional(v.picklist(['POST', 'GET']), 'POST'),
      v.description('HTTP request type used for `webhook_url`.'),
      v.metadata({ examples: ['GET'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type CallRequest = v.InferOutput<typeof CallRequestSchema>

export const CallSpeakEndedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.speak.ended'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.speak.ended'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Call ID used to issue commands via Call Control API.'),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          status: v.pipe(
            v.picklist(['completed', 'call_hangup']),
            v.description('Reflects how `speak` ended.'),
            v.metadata({ examples: ['completed'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CallSpeakEnded = v.InferOutput<typeof CallSpeakEndedSchema>

export const CallSpeakEndedEventSchema = v.partial(v.object({ data: CallSpeakEndedSchema }))

export type CallSpeakEndedEvent = v.InferOutput<typeof CallSpeakEndedEventSchema>

export const CallSpeakStartedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.speak.started'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.speak.started'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Call ID used to issue commands via Call Control API.'),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CallSpeakStarted = v.InferOutput<typeof CallSpeakStartedSchema>

export const CallSpeakStartedEventSchema = v.partial(v.object({ data: CallSpeakStartedSchema }))

export type CallSpeakStartedEvent = v.InferOutput<typeof CallSpeakStartedEventSchema>

export const CallerNameSchema = v.partial(
  v.object({
    caller_name: v.pipe(
      v.string(),
      v.description("The name of the requested phone number's owner as per the CNAM database"),
      v.metadata({ examples: ['TELNYX LLC'] }),
    ),
    error_code: v.pipe(
      v.string(),
      v.description(
        'A caller-name lookup specific error code, expressed as a stringified 5-digit integer',
      ),
      v.metadata({ examples: ['10001'] }),
    ),
  }),
)

export type CallerName = v.InferOutput<typeof CallerNameSchema>

export const CarrierSchema = v.partial(
  v.object({
    error_code: v.pipe(v.string(), v.description('Unused'), v.metadata({ examples: [null] })),
    mobile_country_code: v.pipe(
      v.string(),
      v.description(
        'Region code that matches the specific country calling code if the requested phone number type is mobile',
      ),
      v.metadata({ examples: ['US'] }),
    ),
    mobile_network_code: v.pipe(
      v.string(),
      v.description(
        'National destination code (NDC), with a 0 prefix, if an NDC is found and the requested phone number type is mobile',
      ),
      v.metadata({ examples: [866] }),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'SPID (Service Provider ID) name, if the requested phone number has been ported; otherwise, the name of carrier who owns the phone number block',
      ),
      v.metadata({ examples: ['Telnyx/4'] }),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'A phone number type that identifies the type of service associated with the requested phone number',
      ),
      v.metadata({ examples: ['voip'] }),
    ),
  }),
)

export type Carrier = v.InferOutput<typeof CarrierSchema>

export const CdrUsageReportResponseSchema = v.partial(
  v.object({
    aggregation_type: v.picklist(['NO_AGGREGATION', 'CONNECTION', 'TAG', 'BILLING_GROUP']),
    connections: v.pipe(
      v.partial(v.object({ empty: v.boolean() })),
      v.metadata({ examples: ['[1234567890L, 9876543210L]'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
    ),
    end_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifies the resource'),
    ),
    product_breakdown: v.picklist([
      'NO_BREAKDOWN',
      'DID_VS_TOLL_FREE',
      'COUNTRY',
      'DID_VS_TOLL_FREE_PER_COUNTRY',
    ]),
    record_type: v.pipe(v.string(), v.metadata({ examples: ['cdr_usage_report'] })),
    report_url: v.pipe(
      v.string(),
      v.metadata({ examples: ['http://portal.telnyx.com/downloads/report_name_8hvb45Gu.csv'] }),
    ),
    result: v.object({}),
    start_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
    ),
    status: v.picklist(['PENDING', 'COMPLETE', 'FAILED', 'EXPIRED']),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
    ),
  }),
)

export type CdrUsageReportResponse = v.InferOutput<typeof CdrUsageReportResponseSchema>

export const CdrGetSyncUsageReportResponseSchema = v.partial(
  v.object({ data: CdrUsageReportResponseSchema }),
)

export type CdrGetSyncUsageReportResponse = v.InferOutput<
  typeof CdrGetSyncUsageReportResponseSchema
>

export const CheckContactSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'WhatsApp user identifier that can be used in other API calls. Only returned if the status is valid.',
        ),
      ),
      input: v.pipe(
        v.string(),
        v.description('The value you sent in the contacts field of the JSON request.'),
      ),
      record_type: v.pipe(
        v.literal('whatsapp_contact'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(
        v.picklist(['processing', 'valid', 'invalid']),
        v.description('Status of the user.'),
      ),
    }),
  ),
  v.description(''),
  v.metadata({
    examples: [
      {
        id: '15125551234',
        input: '+1 (512) 555-1234',
        record_type: 'whatsapp_contact',
        status: 'valid',
      },
    ],
  }),
)

export type CheckContact = v.InferOutput<typeof CheckContactSchema>

export const CheckContactRequestBodySchema = v.pipe(
  v.object({
    blocking: v.pipe(
      v.optional(v.picklist(['no_wait', 'wait']), 'no_wait'),
      v.description(
        'Blocking determines whether the request should wait for the processing to complete (synchronous) or not (asynchronous).',
      ),
    ),
    contacts: v.pipe(
      v.array(v.string()),
      v.description(
        'Array of contact phone numbers. The numbers can be in any standard telephone number format.',
      ),
    ),
    whatsapp_user_id: v.pipe(v.string(), v.description("The sender's WhatsApp ID.")),
  }),
  v.metadata({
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
  }),
)

export type CheckContactRequestBody = v.InferOutput<typeof CheckContactRequestBodySchema>

export const CnamListingSchema = v.pipe(
  v.object({
    cnam_listing_details: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The CNAM listing details for this number. Must be alphanumeric characters or spaces with a maximum length of 15. Requires cnam_listing_enabled to also be set to true.',
        ),
      ),
    ),
    cnam_listing_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Enables CNAM listings for this number. Requires cnam_listing_details to also be set.',
      ),
    ),
  }),
  v.description('The CNAM listing settings for a phone number.'),
  v.metadata({ examples: [{ cnam_listing_details: 'example', cnam_listing_enabled: true }] }),
)

export type CnamListing = v.InferOutput<typeof CnamListingSchema>

export const CommentSchema = v.partial(
  v.object({
    body: v.pipe(v.string(), v.metadata({ examples: ['Hi there, ....'] })),
    comment_record_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['8ffb3622-7c6b-4ccc-b65f-7a3dc0099576'] }),
    ),
    comment_record_type: v.pipe(
      v.picklist(['number_order', 'sub_number_order', 'number_order_phone_number']),
      v.metadata({ examples: ['sub_number_order'] }),
    ),
    commenter: v.pipe(v.string(), v.metadata({ examples: ['user@company.com'], readOnly: true })),
    commenter_type: v.pipe(
      v.picklist(['admin', 'user']),
      v.metadata({ examples: ['user'], readOnly: true }),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('An ISO 8901 datetime string denoting when the comment was created.'),
      v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true }),
    ),
    read_at: v.pipe(
      v.string(),
      v.description('An ISO 8901 datetime string for when the comment was read.'),
      v.metadata({ examples: [null], readOnly: true }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('An ISO 8901 datetime string for when the comment was updated.'),
      v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
    ),
  }),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const MobileOperatorNetworkPreferencesResponseSchema = v.pipe(
  v.partial(
    v.object({
      mobile_operator_network_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The mobile operator network resource identification UUID.'),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
      mobile_operator_network_name: v.pipe(
        v.string(),
        v.description('The mobile operator network resource name.'),
        v.metadata({ examples: ['AT&T Mobility (USACG)'] }),
      ),
      priority: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'It determines what is the priority of a specific operator network that should be assumed by a SIM card when connecting to a network. The highest priority is 0, the second highest is 1 and so on.',
        ),
        v.metadata({ examples: [0] }),
      ),
    }),
  ),
  v.description(''),
)

export type MobileOperatorNetworkPreferencesResponse = v.InferOutput<
  typeof MobileOperatorNetworkPreferencesResponseSchema
>

export const MobileOperatorNetworksPreferencesResponseSchema = v.pipe(
  v.array(MobileOperatorNetworkPreferencesResponseSchema),
  v.description(
    'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
  ),
)

export type MobileOperatorNetworksPreferencesResponse = v.InferOutput<
  typeof MobileOperatorNetworksPreferencesResponseSchema
>

export const CompleteOTAUpdateSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date-time indicating when the resource was created.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the resource.'),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'], readOnly: true }),
      ),
      record_type: v.pipe(v.string(), v.metadata({ examples: ['ota_update'], readOnly: true })),
      settings: v.pipe(
        v.partial(
          v.object({
            mobile_operator_networks_preferences: MobileOperatorNetworksPreferencesResponseSchema,
          }),
        ),
        v.description(
          'A JSON object representation of the operation. The information present here will relate directly to the source of the OTA request.',
        ),
      ),
      sim_card_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The identification UUID of the related SIM card resource.'),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
      status: v.pipe(
        v.picklist(['in-progress', 'completed', 'failed']),
        v.metadata({ examples: ['in-progress'] }),
      ),
      type: v.pipe(
        v.literal('sim_card_network_preferences'),
        v.description(
          'Represents the type of the operation requested. This will relate directly to the source of the request.',
        ),
        v.metadata({ examples: ['sim_card_network_preferences'] }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date-time indicating when the resource was updated.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
      ),
    }),
  ),
  v.description(
    'This object represents an Over the Air (OTA) update request. It allows tracking the current status of a operation that apply settings in a particular SIM card. <br/><br/>',
  ),
  v.metadata({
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
  }),
)

export type CompleteOTAUpdate = v.InferOutput<typeof CompleteOTAUpdateSchema>

export const ConferenceSchema = v.pipe(
  v.object({
    connection_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Identifies the connection (Call Control App) associated with the conference',
        ),
        v.metadata({ examples: ['3fa85f64-9191-4567-b3fc-2c963f66afa6'] }),
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date of when the conference was created'),
      v.metadata({ examples: ['2019-01-23T18:10:02.574Z'] }),
    ),
    end_reason: v.optional(
      v.pipe(
        v.picklist(['all_left', 'ended_via_api', 'host_left', 'time_exceeded']),
        v.description('Reason why the conference ended'),
        v.metadata({ examples: ['all_left'] }),
      ),
    ),
    ended_by: v.optional(
      v.pipe(
        v.partial(
          v.object({
            call_control_id: v.pipe(
              v.string(),
              v.description('Call Control ID which ended the conference'),
              v.metadata({
                examples: [
                  'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
                ],
              }),
            ),
            call_session_id: v.pipe(
              v.string(),
              v.description('Call Session ID which ended the conference'),
              v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
            ),
          }),
        ),
        v.description(
          'IDs related to who ended the conference. It is expected for them to all be there or all be null',
        ),
      ),
    ),
    expires_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date of when the conference will expire'),
      v.metadata({ examples: ['2019-01-23T18:10:02.574Z'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('Uniquely identifies the conference'),
      v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the conference'),
      v.metadata({ examples: ['All hands meeting'] }),
    ),
    record_type: v.pipe(v.literal('conference'), v.metadata({ examples: ['conference'] })),
    region: v.optional(
      v.pipe(
        v.string(),
        v.description('Region where the conference is hosted'),
        v.metadata({ examples: ['sv1'] }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['init', 'in_progress', 'completed']),
        v.description('Status of the conference'),
        v.metadata({ examples: ['completed'] }),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date of when the conference was last updated'),
        v.metadata({ examples: ['2019-01-23T18:10:02.574Z'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type Conference = v.InferOutput<typeof ConferenceSchema>

export const ConferenceCallRequestSchema = v.pipe(
  v.object({
    call_control_id: v.pipe(
      v.string(),
      v.description('Unique identifier and token for controlling the call'),
      v.metadata({
        examples: [
          'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
        ],
      }),
    ),
    client_state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
    from: v.pipe(
      v.string(),
      v.description(
        'The `from` number to be used as the caller id presented to the destination (`to` number).',
      ),
      v.metadata({ examples: ['+18005550101'] }),
    ),
    hold: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether the participant should be put on hold immediately after joining the conference.',
      ),
      v.metadata({ examples: [true] }),
    ),
    hold_audio_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL of a file to be played to the participant when they are put on hold after joining the conference. If media_name is also supplied, this is currently ignored. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
        ),
        v.metadata({ examples: ['http://example.com/message.wav'] }),
      ),
    ),
    hold_media_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
        ),
        v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
      ),
    ),
    mute: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether the participant should be muted immediately after joining the conference.',
      ),
      v.metadata({ examples: [false] }),
    ),
    start_conference_on_enter: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether the conference should be started after the participant joins the conference.',
      ),
      v.metadata({ examples: [true] }),
    ),
    supervisor_role: v.optional(
      v.pipe(
        v.picklist(['barge', 'monitor', 'none', 'whisper']),
        v.description(
          'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
        ),
        v.metadata({ examples: ['whisper'] }),
      ),
    ),
    to: v.pipe(
      v.string(),
      v.description('The DID or SIP URI to dial out and bridge to the given call.'),
      v.metadata({ examples: ['+18005550100 or sip:username@sip.telnyx.com'] }),
    ),
    whisper_call_control_ids: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
        ),
        v.metadata({
          examples: [
            [
              'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
              'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
            ],
          ],
        }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type ConferenceCallRequest = v.InferOutput<typeof ConferenceCallRequestSchema>

export const ConferenceCommandResultSchema = v.pipe(
  v.object({ result: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) }),
  v.metadata({ examples: [{ result: 'ok' }] }),
)

export type ConferenceCommandResult = v.InferOutput<typeof ConferenceCommandResultSchema>

export const ConferenceCreatedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('conference.created'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['conference.created'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Call ID used to issue commands via Call Control API.'),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          conference_id: v.pipe(
            v.string(),
            v.description('Conference ID that the participant joined.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          occurred_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 datetime of when the event occurred.'),
            v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type ConferenceCreated = v.InferOutput<typeof ConferenceCreatedSchema>

export const ConferenceCreatedEventSchema = v.partial(v.object({ data: ConferenceCreatedSchema }))

export type ConferenceCreatedEvent = v.InferOutput<typeof ConferenceCreatedEventSchema>

export const ConferenceDetailRecordSchema = v.object({
  call_leg_id: v.optional(
    v.pipe(
      v.string(),
      v.description('Telnyx UUID that identifies the conference call leg'),
      v.metadata({ examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] }),
    ),
  ),
  call_sec: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Duration of the conference call in seconds'),
      v.metadata({ examples: [100] }),
    ),
  ),
  call_session_id: v.optional(
    v.pipe(
      v.string(),
      v.description('Telnyx UUID that identifies with conference call session'),
      v.metadata({ examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] }),
    ),
  ),
  connection_id: v.optional(
    v.pipe(
      v.string(),
      v.description('Connection id'),
      v.metadata({ examples: ['1583941447772537867'] }),
    ),
  ),
  ended_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Conference end time'),
      v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
  ),
  expires_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Conference expiry time'),
      v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('Conference id'),
      v.metadata({ examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] }),
    ),
  ),
  is_telnyx_billable: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Indicates whether Telnyx billing charges might be applicable'),
      v.metadata({ examples: [false] }),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('Conference name'),
      v.metadata({ examples: ['My Conference'] }),
    ),
  ),
  participant_call_sec: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Sum of the conference call duration for all participants in seconds'),
      v.metadata({ examples: [100] }),
    ),
  ),
  participant_count: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of participants that joined the conference call'),
      v.metadata({ examples: [5] }),
    ),
  ),
  record_type: v.pipe(
    v.optional(v.string(), 'conference_detail_record'),
    v.metadata({ examples: ['conference_detail_record'] }),
  ),
  region: v.optional(
    v.pipe(
      v.string(),
      v.description('Region where the conference is hosted'),
      v.metadata({ examples: ['ch1'] }),
    ),
  ),
  started_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Conference start time'),
      v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
  ),
  user_id: v.optional(
    v.pipe(
      v.string(),
      v.description('User id'),
      v.metadata({ examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] }),
    ),
  ),
})

export type ConferenceDetailRecord = v.InferOutput<typeof ConferenceDetailRecordSchema>

export const ConferenceEndedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('conference.ended'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['conference.ended'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Call ID used to issue commands via Call Control API.'),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          conference_id: v.pipe(
            v.string(),
            v.description('Conference ID that the participant joined.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          occurred_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 datetime of when the event occurred.'),
            v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
          ),
          reason: v.pipe(
            v.picklist(['all_left', 'host_left', 'time_exceeded']),
            v.description('Reason the conference ended.'),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type ConferenceEnded = v.InferOutput<typeof ConferenceEndedSchema>

export const ConferenceEndedEventSchema = v.partial(v.object({ data: ConferenceEndedSchema }))

export type ConferenceEndedEvent = v.InferOutput<typeof ConferenceEndedEventSchema>

export const ConferenceFloorChangedEventSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('conference.floor.changed'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['conference.floor.changed'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Call Control ID of the new speaker.'),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description('Call Leg ID of the new speaker.'),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description('Call Session ID of the new speaker.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          conference_id: v.pipe(
            v.string(),
            v.description('Conference ID that had a speaker change event.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Telnyx connection ID used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          occurred_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 datetime of when the event occurred.'),
            v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type ConferenceFloorChangedEvent = v.InferOutput<typeof ConferenceFloorChangedEventSchema>

export const ConferenceHoldRequestSchema = v.pipe(
  v.partial(
    v.object({
      audio_url: v.pipe(
        v.string(),
        v.description(
          'The URL of a file to be played to the participants when they are put on hold. media_name and audio_url cannot be used together in one request.',
        ),
        v.metadata({ examples: ['http://example.com/message.wav'] }),
      ),
      call_control_ids: v.pipe(
        v.array(v.string()),
        v.description(
          'List of unique identifiers and tokens for controlling the call. When empty all participants will be placed on hold.',
        ),
      ),
      media_name: v.pipe(
        v.string(),
        v.description(
          'The media_name of a file to be played to the participants when they are put on hold. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        ),
        v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        audio_url: 'http://example.com/message.wav',
        call_control_ids: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
      },
    ],
  }),
)

export type ConferenceHoldRequest = v.InferOutput<typeof ConferenceHoldRequestSchema>

export const ConferenceMuteRequestSchema = v.pipe(
  v.partial(
    v.object({
      call_control_ids: v.pipe(
        v.array(v.string()),
        v.description(
          'Array of unique identifiers and tokens for controlling the call. When empty all participants will be muted.',
        ),
      ),
    }),
  ),
  v.metadata({
    examples: [{ call_control_ids: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }],
  }),
)

export type ConferenceMuteRequest = v.InferOutput<typeof ConferenceMuteRequestSchema>

export const ConferenceParticipantDetailRecordSchema = v.object({
  billed_sec: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Duration of the conference call for billing purposes'),
      v.metadata({ examples: [120] }),
    ),
  ),
  call_leg_id: v.optional(
    v.pipe(
      v.string(),
      v.description('Telnyx UUID that identifies the conference call leg'),
      v.metadata({ examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] }),
    ),
  ),
  call_sec: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Duration of the conference call in seconds'),
      v.metadata({ examples: [100] }),
    ),
  ),
  call_session_id: v.optional(
    v.pipe(
      v.string(),
      v.description('Telnyx UUID that identifies with conference call session'),
      v.metadata({ examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] }),
    ),
  ),
  conference_id: v.optional(
    v.pipe(
      v.string(),
      v.description('Conference id'),
      v.metadata({ examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] }),
    ),
  ),
  cost: v.optional(
    v.pipe(
      v.string(),
      v.description('Currency amount for Telnyx billing cost'),
      v.metadata({ examples: ['0.004'] }),
    ),
  ),
  currency: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Telnyx account currency used to describe monetary values, including billing cost',
      ),
      v.metadata({ examples: ['USD'] }),
    ),
  ),
  destination_number: v.optional(
    v.pipe(
      v.string(),
      v.description('Number called by the participant to join the conference'),
      v.metadata({ examples: ['+18005550199'] }),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('Participant id'),
      v.metadata({ examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] }),
    ),
  ),
  is_telnyx_billable: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Indicates whether Telnyx billing charges might be applicable'),
      v.metadata({ examples: [true] }),
    ),
  ),
  joined_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Participant join time'),
      v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
  ),
  left_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Participant leave time'),
      v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
  ),
  originating_number: v.optional(
    v.pipe(
      v.string(),
      v.description('Participant origin number used in the conference call'),
      v.metadata({ examples: ['+18005550199'] }),
    ),
  ),
  rate: v.optional(
    v.pipe(
      v.string(),
      v.description('Currency amount per billing unit used to calculate the Telnyx billing cost'),
      v.metadata({ examples: ['0.002'] }),
    ),
  ),
  rate_measured_in: v.optional(
    v.pipe(
      v.string(),
      v.description('Billing unit used to calculate the Telnyx billing cost'),
      v.metadata({ examples: ['minutes'] }),
    ),
  ),
  record_type: v.pipe(
    v.optional(v.string(), 'conference_participant_detail_record'),
    v.metadata({ examples: ['conference_participant_detail_record'] }),
  ),
  user_id: v.optional(
    v.pipe(
      v.string(),
      v.description('User id'),
      v.metadata({ examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] }),
    ),
  ),
})

export type ConferenceParticipantDetailRecord = v.InferOutput<
  typeof ConferenceParticipantDetailRecordSchema
>

export const ConferenceParticipantJoinedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('conference.participant.joined'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['conference.participant.joined'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Call ID used to issue commands via Call Control API.'),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          conference_id: v.pipe(
            v.string(),
            v.description('Conference ID that the participant joined.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type ConferenceParticipantJoined = v.InferOutput<typeof ConferenceParticipantJoinedSchema>

export const ConferenceParticipantJoinedEventSchema = v.partial(
  v.object({ data: ConferenceParticipantJoinedSchema }),
)

export type ConferenceParticipantJoinedEvent = v.InferOutput<
  typeof ConferenceParticipantJoinedEventSchema
>

export const ConferenceParticipantLeftSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('conference.participant.left'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['conference.participant.left'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Call ID used to issue commands via Call Control API.'),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          conference_id: v.pipe(
            v.string(),
            v.description('Conference ID that the participant joined.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type ConferenceParticipantLeft = v.InferOutput<typeof ConferenceParticipantLeftSchema>

export const ConferenceParticipantLeftEventSchema = v.partial(
  v.object({ data: ConferenceParticipantLeftSchema }),
)

export type ConferenceParticipantLeftEvent = v.InferOutput<
  typeof ConferenceParticipantLeftEventSchema
>

export const ConferenceParticipantPlaybackEndedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('conference.participant.playback.ended'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['conference.participant.playback.ended'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description("Participant's call ID used to issue commands via Call Control API."),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          conference_id: v.pipe(
            v.string(),
            v.description('ID of the conference the text was spoken in.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          creator_call_session_id: v.pipe(
            v.string(),
            v.description('ID that is unique to the call session that started the conference.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          media_name: v.pipe(
            v.string(),
            v.description(
              'The name of the audio media file being played back, if media_name has been used to start.',
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
          media_url: v.pipe(
            v.string(),
            v.description('The audio URL being played back, if audio_url has been used to start.'),
            v.metadata({ examples: ['http://example.com/audio.wav'] }),
          ),
          occurred_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 datetime of when the event occurred.'),
            v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type ConferenceParticipantPlaybackEnded = v.InferOutput<
  typeof ConferenceParticipantPlaybackEndedSchema
>

export const ConferenceParticipantPlaybackEndedEventSchema = v.partial(
  v.object({ data: ConferenceParticipantPlaybackEndedSchema }),
)

export type ConferenceParticipantPlaybackEndedEvent = v.InferOutput<
  typeof ConferenceParticipantPlaybackEndedEventSchema
>

export const ConferenceParticipantPlaybackStartedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('conference.participant.playback.started'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['conference.participant.playback.started'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description("Participant's call ID used to issue commands via Call Control API."),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          conference_id: v.pipe(
            v.string(),
            v.description('ID of the conference the text was spoken in.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          creator_call_session_id: v.pipe(
            v.string(),
            v.description('ID that is unique to the call session that started the conference.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          media_name: v.pipe(
            v.string(),
            v.description(
              'The name of the audio media file being played back, if media_name has been used to start.',
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
          media_url: v.pipe(
            v.string(),
            v.description('The audio URL being played back, if audio_url has been used to start.'),
            v.metadata({ examples: ['http://example.com/audio.wav'] }),
          ),
          occurred_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 datetime of when the event occurred.'),
            v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type ConferenceParticipantPlaybackStarted = v.InferOutput<
  typeof ConferenceParticipantPlaybackStartedSchema
>

export const ConferenceParticipantPlaybackStartedEventSchema = v.partial(
  v.object({ data: ConferenceParticipantPlaybackStartedSchema }),
)

export type ConferenceParticipantPlaybackStartedEvent = v.InferOutput<
  typeof ConferenceParticipantPlaybackStartedEventSchema
>

export const ConferenceParticipantSpeakEndedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('conference.participant.speak.ended'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['conference.participant.speak.ended'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description("Participant's call ID used to issue commands via Call Control API."),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          conference_id: v.pipe(
            v.string(),
            v.description('ID of the conference the text was spoken in.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          creator_call_session_id: v.pipe(
            v.string(),
            v.description('ID that is unique to the call session that started the conference.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          occurred_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 datetime of when the event occurred.'),
            v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type ConferenceParticipantSpeakEnded = v.InferOutput<
  typeof ConferenceParticipantSpeakEndedSchema
>

export const ConferenceParticipantSpeakEndedEventSchema = v.partial(
  v.object({ data: ConferenceParticipantSpeakEndedSchema }),
)

export type ConferenceParticipantSpeakEndedEvent = v.InferOutput<
  typeof ConferenceParticipantSpeakEndedEventSchema
>

export const ConferenceParticipantSpeakStartedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('conference.participant.speak.started'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['conference.participant.speak.started'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description("Participant's call ID used to issue commands via Call Control API."),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description('State received from a command.'),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          conference_id: v.pipe(
            v.string(),
            v.description('ID of the conference the text was spoken in.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          creator_call_session_id: v.pipe(
            v.string(),
            v.description('ID that is unique to the call session that started the conference.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          occurred_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 datetime of when the event occurred.'),
            v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type ConferenceParticipantSpeakStarted = v.InferOutput<
  typeof ConferenceParticipantSpeakStartedSchema
>

export const ConferenceParticipantSpeakStartedEventSchema = v.partial(
  v.object({ data: ConferenceParticipantSpeakStartedSchema }),
)

export type ConferenceParticipantSpeakStartedEvent = v.InferOutput<
  typeof ConferenceParticipantSpeakStartedEventSchema
>

export const LoopcountSchema = v.union([v.string(), v.pipe(v.number(), v.integer())])

export type Loopcount = v.InferOutput<typeof LoopcountSchema>

export const ConferencePlayRequestSchema = v.pipe(
  v.object({
    audio_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL of a file to be played back in the conference. media_name and audio_url cannot be used together in one request.',
        ),
        v.metadata({ examples: ['http://example.com/message.wav'] }),
      ),
    ),
    call_control_ids: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'List of call control ids identifying participants the audio file should be played to. If not given, the audio file will be played to the entire conference.',
        ),
      ),
    ),
    loop: v.pipe(
      v.optional(LoopcountSchema, 1),
      v.description(
        'The number of times the audio file should be played. If supplied, the value must be an integer between 1 and 100, or the special string `infinity` for an endless loop.',
      ),
      v.metadata({ examples: ['infinity'] }),
    ),
    media_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The media_name of a file to be played back in the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        ),
        v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
      ),
    ),
  }),
  v.metadata({ examples: [{ audio_url: 'http://www.example.com/sounds/greeting.wav' }] }),
)

export type ConferencePlayRequest = v.InferOutput<typeof ConferencePlayRequestSchema>

export const ConferencePlaybackEndedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('conference.playback.ended'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['conference.playback.ended'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      payload: v.partial(
        v.object({
          conference_id: v.pipe(
            v.string(),
            v.description('ID of the conference the text was spoken in.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          creator_call_session_id: v.pipe(
            v.string(),
            v.description('ID that is unique to the call session that started the conference.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          media_name: v.pipe(
            v.string(),
            v.description(
              'The name of the audio media file being played back, if media_name has been used to start.',
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
          media_url: v.pipe(
            v.string(),
            v.description('The audio URL being played back, if audio_url has been used to start.'),
            v.metadata({ examples: ['http://example.com/audio.wav'] }),
          ),
          occurred_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 datetime of when the event occurred.'),
            v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type ConferencePlaybackEnded = v.InferOutput<typeof ConferencePlaybackEndedSchema>

export const ConferencePlaybackEndedEventSchema = v.partial(
  v.object({ data: ConferencePlaybackEndedSchema }),
)

export type ConferencePlaybackEndedEvent = v.InferOutput<typeof ConferencePlaybackEndedEventSchema>

export const ConferencePlaybackStartedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('conference.playback.started'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['conference.playback.started'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      payload: v.partial(
        v.object({
          conference_id: v.pipe(
            v.string(),
            v.description('ID of the conference the text was spoken in.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          creator_call_session_id: v.pipe(
            v.string(),
            v.description('ID that is unique to the call session that started the conference.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          media_name: v.pipe(
            v.string(),
            v.description(
              'The name of the audio media file being played back, if media_name has been used to start.',
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
          media_url: v.pipe(
            v.string(),
            v.description('The audio URL being played back, if audio_url has been used to start.'),
            v.metadata({ examples: ['http://example.com/audio.wav'] }),
          ),
          occurred_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 datetime of when the event occurred.'),
            v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type ConferencePlaybackStarted = v.InferOutput<typeof ConferencePlaybackStartedSchema>

export const ConferencePlaybackStartedEventSchema = v.partial(
  v.object({ data: ConferencePlaybackStartedSchema }),
)

export type ConferencePlaybackStartedEvent = v.InferOutput<
  typeof ConferencePlaybackStartedEventSchema
>

export const ConferenceRecordingSavedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('conference.recording.saved'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['conference.recording.saved'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description("Participant's call ID used to issue commands via Call Control API."),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          channels: v.pipe(
            v.picklist(['single', 'dual']),
            v.description('Whether recording was recorded in `single` or `dual` channel.'),
            v.metadata({ examples: ['single'] }),
          ),
          conference_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('ID of the conference that is being recorded.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          format: v.pipe(
            v.picklist(['wav', 'mp3']),
            v.description(
              'The audio file format used when storing the call recording. Can be either `mp3` or `wav`.',
            ),
            v.metadata({ examples: ['mp3'] }),
          ),
          public_recording_urls: v.pipe(
            v.partial(
              v.object({
                mp3: v.pipe(
                  v.nullable(v.string()),
                  v.description('Recording URL in requested `mp3` format.'),
                  v.metadata({ examples: ['http://example.com/recording.mp3'] }),
                ),
                wav: v.pipe(
                  v.nullable(v.string()),
                  v.description('Recording URL in requested `wav` format.'),
                  v.metadata({ examples: ['http://example.com/recording.wav'] }),
                ),
              }),
            ),
            v.description(
              'Recording URLs in requested format. The URL is valid for as long as the file exists. For security purposes, this feature is activated on a per request basis.  Please contact customer support with your Account ID to request activation.',
            ),
          ),
          recording_ended_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 datetime of when recording ended.'),
            v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
          ),
          recording_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('ID of the conference recording.'),
            v.metadata({ examples: ['4577f9a2-cf0e-44f3-ac57-9f95fb03fa47'] }),
          ),
          recording_started_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 datetime of when recording started.'),
            v.metadata({ examples: ['2018-02-02T22:20:27.521992Z'] }),
          ),
          recording_urls: v.pipe(
            v.partial(
              v.object({
                mp3: v.pipe(
                  v.nullable(v.string()),
                  v.description('Recording URL in requested `mp3` format.'),
                  v.metadata({ examples: ['http://example.com/recording.mp3'] }),
                ),
                wav: v.pipe(
                  v.nullable(v.string()),
                  v.description('Recording URL in requested `wav` format.'),
                  v.metadata({ examples: ['http://example.com/recording.wav'] }),
                ),
              }),
            ),
            v.description(
              'Recording URLs in requested format. These URLs are valid for 10 minutes. After 10 minutes, you may retrieve recordings via API using Reports -> Call Recordings documentation, or via Mission Control under Reporting -> Recordings.',
            ),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type ConferenceRecordingSaved = v.InferOutput<typeof ConferenceRecordingSavedSchema>

export const ConferenceRecordingSavedEventSchema = v.partial(
  v.object({ data: ConferenceRecordingSavedSchema }),
)

export type ConferenceRecordingSavedEvent = v.InferOutput<
  typeof ConferenceRecordingSavedEventSchema
>

export const ConferenceSpeakEndedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('conference.speak.ended'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['conference.speak.ended'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      payload: v.partial(
        v.object({
          conference_id: v.pipe(
            v.string(),
            v.description('ID of the conference the text was spoken in.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          creator_call_session_id: v.pipe(
            v.string(),
            v.description('ID that is unique to the call session that started the conference.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          occurred_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 datetime of when the event occurred.'),
            v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type ConferenceSpeakEnded = v.InferOutput<typeof ConferenceSpeakEndedSchema>

export const ConferenceSpeakEndedEventSchema = v.partial(
  v.object({ data: ConferenceSpeakEndedSchema }),
)

export type ConferenceSpeakEndedEvent = v.InferOutput<typeof ConferenceSpeakEndedEventSchema>

export const ConferenceSpeakRequestSchema = v.pipe(
  v.object({
    call_control_ids: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Call Control IDs of participants who will hear the spoken text. When empty all participants will hear the spoken text.',
        ),
      ),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
    language: v.pipe(
      v.picklist([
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
      ]),
      v.description('The language used to speak the text.'),
      v.metadata({ examples: ['en-US'] }),
    ),
    payload: v.pipe(
      v.string(),
      v.description(
        'The text or SSML to be converted into speech. There is a 5,000 character limit.',
      ),
      v.metadata({ examples: ['Say this to participants'] }),
    ),
    payload_type: v.pipe(
      v.optional(v.picklist(['text', 'ssml']), 'text'),
      v.description(
        'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
      ),
      v.metadata({ examples: ['ssml'] }),
    ),
    voice: v.pipe(
      v.picklist(['male', 'female']),
      v.description('The gender of the voice used to speak the text.'),
      v.metadata({ examples: ['female'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type ConferenceSpeakRequest = v.InferOutput<typeof ConferenceSpeakRequestSchema>

export const ConferenceSpeakStartedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('conference.speak.started'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['conference.speak.started'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      payload: v.partial(
        v.object({
          conference_id: v.pipe(
            v.string(),
            v.description('ID of the conference the text was spoken in.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Call Control App ID (formerly Telnyx connection ID) used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          creator_call_session_id: v.pipe(
            v.string(),
            v.description('ID that is unique to the call session that started the conference.'),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          occurred_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 datetime of when the event occurred.'),
            v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type ConferenceSpeakStarted = v.InferOutput<typeof ConferenceSpeakStartedSchema>

export const ConferenceSpeakStartedEventSchema = v.partial(
  v.object({ data: ConferenceSpeakStartedSchema }),
)

export type ConferenceSpeakStartedEvent = v.InferOutput<typeof ConferenceSpeakStartedEventSchema>

export const ConferenceStopRequestSchema = v.partial(
  v.object({
    call_control_ids: v.pipe(
      v.array(v.string()),
      v.description(
        'List of call control ids identifying participants the audio file should stop be played to. If not given, the audio will be stoped to the entire conference.',
      ),
    ),
  }),
)

export type ConferenceStopRequest = v.InferOutput<typeof ConferenceStopRequestSchema>

export const ConferenceUnholdRequestSchema = v.pipe(
  v.object({
    call_control_ids: v.pipe(
      v.array(v.string()),
      v.description(
        'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unheld.',
      ),
    ),
  }),
  v.metadata({
    examples: [{ call_control_ids: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }],
  }),
)

export type ConferenceUnholdRequest = v.InferOutput<typeof ConferenceUnholdRequestSchema>

export const ConferenceUnmuteRequestSchema = v.pipe(
  v.partial(
    v.object({
      call_control_ids: v.pipe(
        v.array(v.string()),
        v.description(
          'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unmuted. When empty all participants will be unmuted.',
        ),
      ),
    }),
  ),
  v.metadata({
    examples: [{ call_control_ids: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }],
  }),
)

export type ConferenceUnmuteRequest = v.InferOutput<typeof ConferenceUnmuteRequestSchema>

export const OutboundVoiceProfileIdSchema = v.pipe(
  v.string(),
  v.description('Identifies the associated outbound voice profile.'),
  v.metadata({ examples: ['1293384261075731499'] }),
)

export type OutboundVoiceProfileId = v.InferOutput<typeof OutboundVoiceProfileIdSchema>

export const ConnectionSchema = v.pipe(
  v.object({
    active: v.optional(
      v.pipe(v.boolean(), v.description('Defaults to true'), v.metadata({ examples: [true] })),
    ),
    anchorsite_override: v.optional(AnchorsiteOverrideSchema),
    connection_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['string'] }))),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date indicating when the resource was created.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the specific resource.'),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
    ),
    outbound_voice_profile_id: v.optional(OutboundVoiceProfileIdSchema),
    record_type: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['ip_connection'] }),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date indicating when the resource was updated.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
    ),
    webhook_api_version: v.pipe(
      v.optional(v.picklist(['1', '2']), '1'),
      v.description('Determines which webhook format will be used, Telnyx API v1 or v2.'),
      v.metadata({ examples: ['1'] }),
    ),
    webhook_event_failover_url: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
      v.description(
        'The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails.',
      ),
      v.metadata({ examples: ['https://failover.example.com'] }),
    ),
    webhook_event_url: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.url())), null),
      v.description('The URL where webhooks related to this connection will be sent.'),
      v.metadata({ examples: ['https://example.com'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type Connection = v.InferOutput<typeof ConnectionSchema>

export const ConnectionActiveSchema = v.pipe(
  v.optional(v.boolean(), true),
  v.description('Specifies whether the connection can be used.'),
  v.metadata({ examples: [false] }),
)

export type ConnectionActive = v.InferOutput<typeof ConnectionActiveSchema>

export const ConnectionNameSchema = v.pipe(
  v.string(),
  v.description('A user-assigned name to help manage the connection.'),
  v.metadata({ examples: ['office-connection'] }),
)

export type ConnectionName = v.InferOutput<typeof ConnectionNameSchema>

export const ConnectionRtcpSettingsSchema = v.pipe(
  v.object({
    capture_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'BETA - Enable the capture and storage of RTCP messages to create QoS reports on the Telnyx Mission Control Portal.',
      ),
      v.metadata({ examples: [true] }),
    ),
    port: v.pipe(
      v.optional(v.picklist(['rtcp-mux', 'rtp+1']), 'rtp+1'),
      v.description('RTCP port by default is rtp+1, it can also be set to rtcp-mux'),
    ),
    report_frequency_secs: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 5),
      v.description(
        'RTCP reports are sent to customers based on the frequency set. Frequency is in seconds and it can be set to values from 5 to 3000 seconds.',
      ),
      v.metadata({ examples: [10] }),
    ),
  }),
  v.metadata({
    examples: [{ capture_enabled: true, port: 'rtcp-mux', report_frequency_secs: 10 }],
  }),
)

export type ConnectionRtcpSettings = v.InferOutput<typeof ConnectionRtcpSettingsSchema>

export const ConsumedDataSchema = v.pipe(
  v.object({
    amount: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] }))),
    unit: v.pipe(v.optional(v.string(), 'B'), v.metadata({ examples: ['B'] })),
  }),
  v.description('Represents the amount of data consumed.'),
)

export type ConsumedData = v.InferOutput<typeof ConsumedDataSchema>

export const WhatsAppContactAddressSchema = v.pipe(
  v.object({
    city: v.pipe(v.string(), v.description('City name')),
    country: v.pipe(v.string(), v.description('Full country name')),
    country_code: v.pipe(v.string(), v.description('Two-letter country abbreviation')),
    state: v.pipe(v.string(), v.description('State abbreviation')),
    street: v.pipe(v.string(), v.description('Street number and name')),
    type: v.pipe(v.string(), v.description('Standard Values: HOME, WORK')),
    zip: v.pipe(v.string(), v.description('ZIP code')),
  }),
  v.metadata({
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
  }),
)

export type WhatsAppContactAddress = v.InferOutput<typeof WhatsAppContactAddressSchema>

export const EmailSchema = v.pipe(
  v.object({ email: v.string(), type: v.string() }),
  v.metadata({ examples: [{ email: "<Contact's Email>", type: "<Contact's Email Type>" }] }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const NameSchema = v.pipe(
  v.object({
    first_name: v.optional(v.pipe(v.string(), v.description('First name'))),
    formatted_name: v.pipe(v.string(), v.description('Full name as it normally appears')),
    last_name: v.optional(v.pipe(v.string(), v.description('Last name'))),
    prefix: v.optional(v.pipe(v.string(), v.description('Name preffix'))),
    suffix: v.optional(v.pipe(v.string(), v.description('Name suffix'))),
  }),
  v.description('Full contact name'),
  v.metadata({
    examples: [{ first_name: 'John', formatted_name: 'John Smith', last_name: 'Smith' }],
  }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const OrganizationSchema = v.pipe(
  v.object({
    company: v.pipe(v.string(), v.description("Name of the contact's company")),
    department: v.optional(v.pipe(v.string(), v.description("Name of the contact's department"))),
    title: v.optional(v.pipe(v.string(), v.description("Contact's business title"))),
  }),
  v.description('Contact organization information'),
  v.metadata({ examples: [{ company: 'WhatsApp', department: 'Design', title: 'Manager' }] }),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const PhoneSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('WhatsApp ID')),
      phone: v.string(),
      type: v.pipe(v.string(), v.description('Standard Values: CELL, MAIN, IPHONE, HOME, WORK')),
    }),
  ),
  v.metadata({ examples: [{ id: '16505551234', phone: '+1 (650) 555-1234', type: 'WORK' }] }),
)

export type Phone = v.InferOutput<typeof PhoneSchema>

export const UrlSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.string(), v.description('Standard Values: HOME, WORK')),
      url: v.pipe(v.string(), v.description('URL')),
    }),
  ),
  v.description('Standard Values: HOME, WORK'),
  v.metadata({ examples: [{ type: 'WORK', url: 'https://www.facebook.com' }] }),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const ContactSchema = v.pipe(
  v.partial(
    v.object({
      addresses: v.pipe(
        v.array(WhatsAppContactAddressSchema),
        v.description('Full contact address(es)'),
      ),
      birthday: v.pipe(v.string(), v.description('YYYY-MM-DD formatted string')),
      emails: v.pipe(v.array(EmailSchema), v.description('Contact email address(es)')),
      ims: v.pipe(v.array(v.string()), v.description('')),
      name: NameSchema,
      org: OrganizationSchema,
      phones: v.pipe(v.array(PhoneSchema), v.description('Contact phone number(s)')),
      urls: v.pipe(v.array(UrlSchema), v.description('Contact URL(s)')),
    }),
  ),
  v.metadata({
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
  }),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const CreateCallControlApplicationRequestSchema = v.pipe(
  v.object({
    active: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Specifies whether the connection can be used.'),
    ),
    anchorsite_override: v.pipe(
      v.optional(
        v.picklist(['"Latency"', '"Chicago, IL"', '"Ashburn, VA"', '"San Jose, CA"']),
        '"Latency"',
      ),
      v.description(
        "<code>Latency</code> directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
      ),
      v.metadata({ examples: ['"Amsterdam, Netherlands"'] }),
    ),
    application_name: v.pipe(
      v.string(),
      v.description('A user-assigned name to help manage the application.'),
      v.metadata({ examples: ['call-router'] }),
    ),
    dtmf_type: v.pipe(
      v.optional(v.picklist(['RFC 2833', 'Inband', 'SIP INFO']), 'RFC 2833'),
      v.description(
        'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
      ),
      v.metadata({ examples: ['Inband'] }),
    ),
    first_command_timeout: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
      ),
      v.metadata({ examples: [true] }),
    ),
    first_command_timeout_secs: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 30),
      v.description('Specifies how many seconds to wait before timing out a dial command.'),
      v.metadata({ examples: [10] }),
    ),
    inbound: v.optional(CallControlApplicationInboundSchema),
    outbound: v.optional(CallControlApplicationOutboundSchema),
    webhook_api_version: v.pipe(
      v.optional(v.picklist(['1', '2']), '1'),
      v.description('Determines which webhook format will be used, Telnyx API v1 or v2.'),
      v.metadata({ examples: ['1'] }),
    ),
    webhook_event_failover_url: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
      v.description(
        "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
      ),
      v.metadata({ examples: ['https://failover.example.com'] }),
    ),
    webhook_event_url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
      ),
      v.metadata({ examples: ['https://example.com'] }),
    ),
    webhook_timeout_secs: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30))), null),
      v.description('Specifies how many seconds to wait before timing out a webhook.'),
      v.metadata({ examples: [25] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreateCallControlApplicationRequest = v.InferOutput<
  typeof CreateCallControlApplicationRequestSchema
>

export const CreateConferenceRequestSchema = v.pipe(
  v.object({
    beep_enabled: v.pipe(
      v.optional(v.picklist(['always', 'never', 'on_enter', 'on_exit']), 'never'),
      v.description(
        'Whether a beep sound should be played when participants join and/or leave the conference.',
      ),
      v.metadata({ examples: ['on_exit'] }),
    ),
    call_control_id: v.pipe(
      v.string(),
      v.description('Unique identifier and token for controlling the call'),
      v.metadata({
        examples: [
          'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
        ],
      }),
    ),
    client_state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
    ),
    comfort_noise: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Toggle background comfort noise.'),
      v.metadata({ examples: [false] }),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
    duration_minutes: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Time length (minutes) after which the conference will end.'),
        v.metadata({ examples: [5] }),
      ),
    ),
    hold_audio_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL of a file to be played to participants joining the conference. The URL can point to either a WAV or MP3 file. hold_media_name and hold_audio_url cannot be used together in one request. Takes effect only when "start_conference_on_create" is set to "false".',
        ),
        v.metadata({ examples: ['http://example.com/message.wav'] }),
      ),
    ),
    hold_media_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The media_name of a file to be played to participants joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false".',
        ),
        v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the conference'),
      v.metadata({ examples: ['Business'] }),
    ),
    start_conference_on_create: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the conference should be started on creation. If the conference isn\'t started all participants that join are automatically put on hold. Defaults to "true".',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreateConferenceRequest = v.InferOutput<typeof CreateConferenceRequestSchema>

export const DtmfTypeSchema = v.pipe(
  v.optional(v.picklist(['RFC 2833', 'Inband', 'SIP INFO']), 'RFC 2833'),
  v.description(
    'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
  ),
  v.metadata({ examples: ['Inband'] }),
)

export type DtmfType = v.InferOutput<typeof DtmfTypeSchema>

export const EncryptedMediaSchema = v.pipe(
  v.nullable(v.picklist(['SRTP', 'ZRTP'])),
  v.description(
    'Enable use of SRTP or ZRTP for encryption. Valid values are those listed or null. Cannot be set to non-null if the transport_portocol is TLS.',
  ),
  v.metadata({ examples: ['SRTP'] }),
)

export type EncryptedMedia = v.InferOutput<typeof EncryptedMediaSchema>

export const CredentialInboundSchema = v.pipe(
  v.object({
    ani_number_format: v.pipe(
      v.optional(
        v.picklist(['+E.164', 'E.164', '+E.164-national', 'E.164-national']),
        'E.164-national',
      ),
      v.description(
        "This setting allows you to set the format with which the caller's number (ANI) is sent for inbound phone calls.",
      ),
    ),
    channel_limit: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
        ),
      ),
    ),
    codecs: v.pipe(
      v.optional(v.array(v.string()), ['G722', 'G711U', 'G711A', 'G729', 'OPUS', 'H.264']),
      v.description(
        'Defines the list of codecs that Telnyx will send for inbound calls to a specific number on your portal account, in priority order. This only works when the Connection the number is assigned to uses Media Handling mode: default. OPUS and H.264 codecs are available only when using TCP or TLS transport for SIP.',
      ),
    ),
    dnis_number_format: v.optional(
      v.picklist(['+e164', 'e164', 'national', 'sip_username']),
      'e164',
    ),
    generate_ringback_tone: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Generate ringback tone through 183 session progress message with early media.',
      ),
    ),
    isup_headers_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When set, inbound phone calls will receive ISUP parameters via SIP headers. (Only when available and only when using TCP or TLS transport.)',
      ),
    ),
    prack_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Enable PRACK messages as defined in RFC3262.'),
    ),
    privacy_zone_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'By default, Telnyx does not send caller-id information when the caller has chosen to hide this information. When this option is enabled, Telnyx will send the SIP header Privacy:id plus the caller-id information so that the receiver side can choose when to hide it.',
      ),
    ),
    sip_compact_headers_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Defaults to true.'),
    ),
    timeout_1xx_secs: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(120)), 3),
      v.description('Time(sec) before aborting if connection is not made.'),
    ),
    timeout_2xx_secs: v.pipe(
      v.optional(v.string(), '90'),
      v.description('Time(sec) before aborting if call is unanswered (min: 1, max: 600).'),
    ),
  }),
  v.metadata({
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
  }),
)

export type CredentialInbound = v.InferOutput<typeof CredentialInboundSchema>

export const CredentialOutboundSchema = v.pipe(
  v.object({
    ani_override: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Set a phone number as the ani_override value to override caller id number on outbound calls.',
      ),
    ),
    ani_override_type: v.pipe(
      v.optional(v.picklist(['always', 'normal', 'emergency']), 'always'),
      v.description(
        'Specifies when we apply your ani_override setting. Only applies when ani_override is not blank.',
      ),
    ),
    call_parking_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Forces all SIP calls originated on this connection to be "parked" instead of "bridged" to the destination specified on the URI. Parked calls will return ringback to the caller and will await for a Call Control command to define which action will be taken next.',
      ),
    ),
    channel_limit: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
        ),
      ),
    ),
    generate_ringback_tone: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Generate ringback tone through 183 session progress message with early media.',
      ),
    ),
    instant_ringback_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'When set, ringback will not wait for indication before sending ringback tone to calling party.',
      ),
    ),
    localization: v.pipe(
      v.optional(v.string(), 'US'),
      v.description(
        'A 2-character country code specifying the country whose national dialing rules should be used. For example, if set to `US` then any US number can be dialed without preprending +1 to the number. When left blank, Telnyx will try US and GB dialing rules, in that order, by default.',
      ),
      v.metadata({ examples: ['US'] }),
    ),
    outbound_voice_profile_id: v.optional(OutboundVoiceProfileIdSchema),
    t38_reinvite_source: v.pipe(
      v.optional(
        v.picklist([
          'telnyx',
          'customer',
          'disabled',
          'passthru',
          'caller-passthru',
          'callee-passthru',
        ]),
        'telnyx',
      ),
      v.description(
        'This setting only affects connections with Fax-type Outbound Voice Profiles. The setting dictates whether or not Telnyx sends a t.38 reinvite.<br/><br/> By default, Telnyx will send the re-invite. If set to `customer`, the caller is expected to send the t.38 reinvite.',
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type CredentialOutbound = v.InferOutput<typeof CredentialOutboundSchema>

export const CreateCredentialConnectionRequestSchema = v.pipe(
  v.object({
    active: v.optional(v.pipe(v.boolean(), v.description('Defaults to true'))),
    anchorsite_override: v.optional(AnchorsiteOverrideSchema),
    connection_name: v.string(),
    default_on_hold_comfort_noise_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
      ),
    ),
    dtmf_type: v.optional(DtmfTypeSchema),
    encode_contact_header_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
      ),
    ),
    encrypted_media: v.optional(EncryptedMediaSchema),
    inbound: v.optional(CredentialInboundSchema),
    onnet_t38_passthrough_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
      ),
    ),
    outbound: v.optional(CredentialOutboundSchema),
    password: v.pipe(
      v.string(),
      v.description(
        'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
      ),
      v.metadata({ examples: ['my123secure456password789'] }),
    ),
    rtcp_settings: v.optional(ConnectionRtcpSettingsSchema),
    sip_uri_calling_preference: v.pipe(
      v.optional(v.picklist(['disabled', 'unrestricted', 'internal']), 'disabled'),
      v.description(
        'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
      ),
    ),
    user_name: v.pipe(
      v.string(),
      v.description(
        'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
      ),
      v.metadata({ examples: ['myusername123'] }),
    ),
    webhook_api_version: v.pipe(
      v.optional(v.picklist(['1', '2']), '1'),
      v.description('Determines which webhook format will be used, Telnyx API v1 or v2.'),
      v.metadata({ examples: ['1'] }),
    ),
    webhook_event_failover_url: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
      v.description(
        "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
      ),
      v.metadata({ examples: ['https://failover.example.com'] }),
    ),
    webhook_event_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        ),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
    webhook_timeout_secs: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30))), null),
      v.description('Specifies how many seconds to wait before timing out a webhook.'),
      v.metadata({ examples: [25] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreateCredentialConnectionRequest = v.InferOutput<
  typeof CreateCredentialConnectionRequestSchema
>

export const DocServiceDocumentUploadURLSchema = v.object({
  url: v.pipe(
    v.string(),
    v.description(
      'If the file is already hosted publicly, you can provide a URL and have the documents service fetch it for you.',
    ),
    v.metadata({
      examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
    }),
  ),
})

export type DocServiceDocumentUploadURL = v.InferOutput<typeof DocServiceDocumentUploadURLSchema>

export const DocServiceDocumentUploadInlineSchema = v.object({
  file: v.pipe(
    v.string(),
    v.description('The Base64 encoded contents of the file you are uploading.'),
    v.metadata({ examples: ['[Base64 encoded content]'] }),
  ),
})

export type DocServiceDocumentUploadInline = v.InferOutput<
  typeof DocServiceDocumentUploadInlineSchema
>

export const CreateDocServiceDocumentRequestSchema = v.union([
  DocServiceDocumentUploadURLSchema,
  DocServiceDocumentUploadInlineSchema,
])

export type CreateDocServiceDocumentRequest = v.InferOutput<
  typeof CreateDocServiceDocumentRequestSchema
>

export const WebhookEventFailoverUrlSchema = v.pipe(
  v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
  v.description(
    "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
  ),
  v.metadata({ examples: ['https://failover.example.com'] }),
)

export type WebhookEventFailoverUrl = v.InferOutput<typeof WebhookEventFailoverUrlSchema>

export const WebhookEventUrlSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description(
    "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
  ),
  v.metadata({ examples: ['https://example.com'] }),
)

export type WebhookEventUrl = v.InferOutput<typeof WebhookEventUrlSchema>

export const WebhookTimeoutSecsSchema = v.pipe(
  v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30))), null),
  v.description('Specifies how many seconds to wait before timing out a webhook.'),
  v.metadata({ examples: [25] }),
)

export type WebhookTimeoutSecs = v.InferOutput<typeof WebhookTimeoutSecsSchema>

export const CreateFaxApplicationRequestSchema = v.pipe(
  v.object({
    active: v.optional(ConnectionActiveSchema),
    anchorsite_override: v.optional(AnchorsiteOverrideSchema),
    application_name: ApplicationNameSchema,
    inbound: v.optional(
      v.object({
        channel_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sip_subdomain: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            ),
            v.metadata({ examples: ['example'] }),
          ),
        ),
        sip_subdomain_receive_settings: v.pipe(
          v.optional(v.picklist(['only_my_connections', 'from_anyone']), 'from_anyone'),
          v.description(
            'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
          ),
          v.metadata({ examples: ['only_my_connections'] }),
        ),
      }),
    ),
    outbound: v.optional(
      v.partial(
        v.object({
          channel_limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
            ),
            v.metadata({ examples: [10] }),
          ),
          outbound_voice_profile_id: OutboundVoiceProfileIdSchema,
        }),
      ),
    ),
    webhook_event_failover_url: v.optional(WebhookEventFailoverUrlSchema),
    webhook_event_url: WebhookEventUrlSchema,
    webhook_timeout_secs: v.optional(WebhookTimeoutSecsSchema),
  }),
  v.metadata({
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
  }),
)

export type CreateFaxApplicationRequest = v.InferOutput<typeof CreateFaxApplicationRequestSchema>

export const InboundFqdnSchema = v.pipe(
  v.object({
    ani_number_format: v.pipe(
      v.optional(
        v.picklist(['+E.164', 'E.164', '+E.164-national', 'E.164-national']),
        'E.164-national',
      ),
      v.description(
        "This setting allows you to set the format with which the caller's number (ANI) is sent for inbound phone calls.",
      ),
    ),
    channel_limit: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer())), null),
      v.description(
        'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
      ),
    ),
    codecs: v.pipe(
      v.optional(v.array(v.string()), ['G722', 'G711U', 'G711A', 'G729', 'OPUS', 'H.264']),
      v.description(
        'Defines the list of codecs that Telnyx will send for inbound calls to a specific number on your portal account, in priority order. This only works when the Connection the number is assigned to uses Media Handling mode: default. OPUS and H.264 codecs are available only when using TCP or TLS transport for SIP.',
      ),
    ),
    default_routing_method: v.pipe(
      v.optional(v.nullable(v.picklist(['sequential', 'round-robin'])), null),
      v.description(
        'Default routing method to be used when a number is associated with the connection. Must be one of the routing method types or null, other values are not allowed.',
      ),
    ),
    dnis_number_format: v.optional(
      v.picklist(['+e164', 'e164', 'national', 'sip_username']),
      'e164',
    ),
    generate_ringback_tone: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Generate ringback tone through 183 session progress message with early media.',
      ),
    ),
    isup_headers_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When set, inbound phone calls will receive ISUP parameters via SIP headers. (Only when available and only when using TCP or TLS transport.)',
      ),
    ),
    prack_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Enable PRACK messages as defined in RFC3262.'),
    ),
    privacy_zone_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'By default, Telnyx does not send caller-id information when the caller has chosen to hide this information. When this option is enabled, Telnyx will send the SIP header Privacy:id plus the caller-id information so that the receiver side can choose when to hide it.',
      ),
    ),
    sip_compact_headers_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Defaults to true.'),
    ),
    sip_region: v.pipe(
      v.optional(v.picklist(['US', 'Europe', 'Australia']), 'US'),
      v.description(
        'Selects which `sip_region` to receive inbound calls from. If null, the default region (US) will be used.',
      ),
    ),
    sip_subdomain: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
      ),
    ),
    sip_subdomain_receive_settings: v.pipe(
      v.optional(v.picklist(['only_my_connections', 'from_anyone']), 'from_anyone'),
      v.description(
        'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
      ),
    ),
    timeout_1xx_secs: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(120)), 3),
      v.description('Time(sec) before aborting if connection is not made.'),
    ),
    timeout_2xx_secs: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 90),
      v.description('Time(sec) before aborting if call is unanswered (min: 1, max: 600).'),
    ),
  }),
  v.metadata({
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
  }),
)

export type InboundFqdn = v.InferOutput<typeof InboundFqdnSchema>

export const FqdnConnectionTransportProtocolSchema = v.pipe(
  v.optional(v.picklist(['UDP', 'TCP', 'TLS']), 'UDP'),
  v.description(
    'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
  ),
)

export type FqdnConnectionTransportProtocol = v.InferOutput<
  typeof FqdnConnectionTransportProtocolSchema
>

export const CreateFqdnConnectionRequestSchema = v.pipe(
  v.object({
    active: v.pipe(v.optional(v.boolean(), true), v.description('Defaults to true')),
    anchorsite_override: v.optional(AnchorsiteOverrideSchema),
    connection_name: v.string(),
    default_on_hold_comfort_noise_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
      ),
    ),
    dtmf_type: v.optional(DtmfTypeSchema),
    encode_contact_header_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
      ),
    ),
    encrypted_media: v.optional(EncryptedMediaSchema),
    inbound: v.optional(InboundFqdnSchema),
    onnet_t38_passthrough_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
      ),
    ),
    rtcp_settings: v.optional(ConnectionRtcpSettingsSchema),
    transport_protocol: v.optional(FqdnConnectionTransportProtocolSchema),
    webhook_api_version: v.pipe(
      v.optional(v.picklist(['1', '2']), '1'),
      v.description('Determines which webhook format will be used, Telnyx API v1 or v2.'),
      v.metadata({ examples: ['1'] }),
    ),
    webhook_event_failover_url: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
      v.description(
        "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
      ),
      v.metadata({ examples: ['https://failover.example.com'] }),
    ),
    webhook_event_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        ),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
    webhook_timeout_secs: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30))), null),
      v.description('Specifies how many seconds to wait before timing out a webhook.'),
      v.metadata({ examples: [25] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreateFqdnConnectionRequest = v.InferOutput<typeof CreateFqdnConnectionRequestSchema>

export const CreateFqdnRequestSchema = v.pipe(
  v.object({
    connection_id: v.pipe(
      v.string(),
      v.description('ID of the FQDN connection to which this IP should be attached.'),
    ),
    dns_record_type: v.pipe(
      v.string(),
      v.description(
        "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
      ),
      v.metadata({ examples: ['a'] }),
    ),
    fqdn: v.pipe(
      v.string(),
      v.description('FQDN represented by this resource.'),
      v.metadata({ examples: ['example.com'] }),
    ),
    port: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer())), 5060),
      v.description('Port to use when connecting to this FQDN.'),
      v.metadata({ examples: [5060] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        connection_id: '1516447646313612565',
        dns_record_type: 'a',
        fqdn: 'example.com',
        port: 8080,
      },
    ],
  }),
)

export type CreateFqdnRequest = v.InferOutput<typeof CreateFqdnRequestSchema>

export const CreateInboundIpRequestSchema = v.pipe(
  v.object({
    ani_number_format: v.pipe(
      v.optional(
        v.picklist(['+E.164', 'E.164', '+E.164-national', 'E.164-national']),
        'E.164-national',
      ),
      v.description(
        "This setting allows you to set the format with which the caller's number (ANI) is sent for inbound phone calls.",
      ),
    ),
    channel_limit: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
        ),
      ),
    ),
    codecs: v.pipe(
      v.optional(v.array(v.string()), ['G722', 'G711U', 'G711A', 'G729', 'OPUS', 'H.264']),
      v.description(
        'Defines the list of codecs that Telnyx will send for inbound calls to a specific number on your portal account, in priority order. This only works when the Connection the number is assigned to uses Media Handling mode: default. OPUS and H.264 codecs are available only when using TCP or TLS transport for SIP.',
      ),
    ),
    default_routing_method: v.optional(
      v.pipe(
        v.picklist(['sequential', 'round-robin']),
        v.description(
          'Default routing method to be used when a number is associated with the connection. Must be one of the routing method types or left blank, other values are not allowed.',
        ),
      ),
    ),
    dnis_number_format: v.optional(
      v.picklist(['+e164', 'e164', 'national', 'sip_username']),
      'e164',
    ),
    generate_ringback_tone: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Generate ringback tone through 183 session progress message with early media.',
      ),
    ),
    isup_headers_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When set, inbound phone calls will receive ISUP parameters via SIP headers. (Only when available and only when using TCP or TLS transport.)',
      ),
    ),
    prack_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Enable PRACK messages as defined in RFC3262.'),
    ),
    privacy_zone_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'By default, Telnyx does not send caller-id information when the caller has chosen to hide this information. When this option is enabled, Telnyx will send the SIP header Privacy:id plus the caller-id information so that the receiver side can choose when to hide it.',
      ),
    ),
    sip_compact_headers_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Defaults to true.'),
    ),
    sip_region: v.pipe(
      v.optional(v.picklist(['US', 'Europe', 'Australia']), 'US'),
      v.description(
        'Selects which `sip_region` to receive inbound calls from. If null, the default region (US) will be used.',
      ),
    ),
    sip_subdomain: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
        ),
      ),
    ),
    sip_subdomain_receive_settings: v.optional(
      v.pipe(
        v.picklist(['only_my_connections', 'from_anyone']),
        v.description(
          'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
        ),
      ),
    ),
    timeout_1xx_secs: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(120)), 3),
      v.description('Time(sec) before aborting if connection is not made.'),
    ),
    timeout_2xx_secs: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 90),
      v.description('Time(sec) before aborting if call is unanswered (min: 1, max: 600).'),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreateInboundIpRequest = v.InferOutput<typeof CreateInboundIpRequestSchema>

export const OutboundIpSchema = v.pipe(
  v.object({
    ani_override: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Set a phone number as the ani_override value to override caller id number on outbound calls.',
      ),
    ),
    ani_override_type: v.pipe(
      v.optional(v.picklist(['always', 'normal', 'emergency']), 'always'),
      v.description(
        'Specifies when we apply your ani_override setting. Only applies when ani_override is not blank.',
      ),
    ),
    call_parking_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Forces all SIP calls originated on this connection to be "parked" instead of "bridged" to the destination specified on the URI. Parked calls will return ringback to the caller and will await for a Call Control command to define which action will be taken next.',
      ),
    ),
    channel_limit: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
        ),
      ),
    ),
    generate_ringback_tone: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Generate ringback tone through 183 session progress message with early media.',
      ),
    ),
    instant_ringback_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'When set, ringback will not wait for indication before sending ringback tone to calling party.',
      ),
    ),
    ip_authentication_method: v.pipe(
      v.optional(v.picklist(['tech-prefixp-charge-info', 'token']), 'tech-prefixp-charge-info'),
      v.metadata({ examples: ['tech-prefixp-charge-info'] }),
    ),
    ip_authentication_token: v.optional(v.string()),
    localization: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A 2-character country code specifying the country whose national dialing rules should be used. For example, if set to `US` then any US number can be dialed without preprending +1 to the number. When left blank, Telnyx will try US and GB dialing rules, in that order, by default.',
        ),
      ),
    ),
    outbound_voice_profile_id: v.optional(OutboundVoiceProfileIdSchema),
    t38_reinvite_source: v.pipe(
      v.optional(
        v.picklist([
          'telnyx',
          'customer',
          'disabled',
          'passthru',
          'caller-passthru',
          'callee-passthru',
        ]),
        'telnyx',
      ),
      v.description(
        'This setting only affects connections with Fax-type Outbound Voice Profiles. The setting dictates whether or not Telnyx sends a t.38 reinvite.<br/><br/> By default, Telnyx will send the re-invite. If set to `customer`, the caller is expected to send the t.38 reinvite.',
      ),
    ),
    tech_prefix: v.pipe(
      v.optional(v.string(), ''),
      v.description('Numerical chars only, exactly 4 characters.'),
    ),
  }),
  v.metadata({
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
  }),
)

export type OutboundIp = v.InferOutput<typeof OutboundIpSchema>

export const CreateIpConnectionRequestSchema = v.pipe(
  v.object({
    active: v.optional(
      v.pipe(v.boolean(), v.description('Defaults to true'), v.metadata({ examples: [true] })),
    ),
    anchorsite_override: v.optional(AnchorsiteOverrideSchema),
    connection_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['string'] }))),
    default_on_hold_comfort_noise_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
      ),
      v.metadata({ examples: [true] }),
    ),
    dtmf_type: v.optional(DtmfTypeSchema),
    encode_contact_header_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
      ),
      v.metadata({ examples: [true] }),
    ),
    encrypted_media: v.optional(EncryptedMediaSchema),
    inbound: v.optional(CreateInboundIpRequestSchema),
    onnet_t38_passthrough_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
      ),
      v.metadata({ examples: [false] }),
    ),
    outbound: v.optional(OutboundIpSchema),
    rtcp_settings: v.optional(ConnectionRtcpSettingsSchema),
    transport_protocol: v.pipe(
      v.optional(v.picklist(['UDP', 'TCP', 'TLS']), 'UDP'),
      v.description(
        'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
      ),
      v.metadata({ examples: ['UDP'] }),
    ),
    webhook_api_version: v.pipe(
      v.optional(v.picklist(['1', '2']), '1'),
      v.description('Determines which webhook format will be used, Telnyx API v1 or v2.'),
      v.metadata({ examples: ['1'] }),
    ),
    webhook_event_failover_url: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
      v.description(
        "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
      ),
      v.metadata({ examples: ['https://failover.example.com'] }),
    ),
    webhook_event_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        ),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
    webhook_timeout_secs: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30))), null),
      v.description('Specifies how many seconds to wait before timing out a webhook.'),
      v.metadata({ examples: [25] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreateIpConnectionRequest = v.InferOutput<typeof CreateIpConnectionRequestSchema>

export const CreateIpRequestSchema = v.pipe(
  v.object({
    connection_id: v.optional(
      v.pipe(
        v.string(),
        v.description('ID of the IP Connection to which this IP should be attached.'),
      ),
    ),
    ip_address: v.pipe(
      v.string(),
      v.description('IP adddress represented by this resource.'),
      v.metadata({ examples: ['192.168.0.0'] }),
    ),
    port: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 5060),
      v.description('Port to use when connecting to this IP.'),
      v.metadata({ examples: [5060] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        connection_id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        ip_address: '192.168.0.0',
        port: 5060,
      },
    ],
  }),
)

export type CreateIpRequest = v.InferOutput<typeof CreateIpRequestSchema>

export const ToNumberSchema = v.pipe(
  v.string(),
  v.description('Receiving address (+E.164 formatted phone number or short code).'),
  v.metadata({ examples: ['+E.164'] }),
)

export type ToNumber = v.InferOutput<typeof ToNumberSchema>

export const CreateLongCodeMessageRequestSchema = v.pipe(
  v.object({
    auto_detect: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Automatically detect if an SMS message is unusually long and exceeds a recommended limit of message parts.',
      ),
    ),
    from: v.pipe(
      v.string(),
      v.description('Phone number, in +E.164 format, used to send the message.'),
    ),
    media_urls: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.url())),
        v.description(
          'A list of media URLs. The total media size must be less than 1 MB.\n\n**Required for MMS**',
        ),
      ),
    ),
    subject: v.optional(v.pipe(v.string(), v.description('Subject of multimedia message'))),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
        ),
      ),
    ),
    to: ToNumberSchema,
    type: v.optional(
      v.pipe(
        v.picklist(['SMS', 'MMS']),
        v.description('The protocol for sending the message, either SMS or MMS.'),
      ),
    ),
    use_profile_webhooks: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'If the profile this number is associated with has webhooks, use them for delivery notifications. If webhooks are also specified on the message itself, they will be attempted first, then those on the profile.',
      ),
    ),
    webhook_failover_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
        ),
      ),
    ),
    webhook_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL where webhooks related to this message will be sent.'),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreateLongCodeMessageRequest = v.InferOutput<typeof CreateLongCodeMessageRequestSchema>

export const CreateManagedAccountRequestSchema = v.pipe(
  v.object({
    business_name: v.pipe(
      v.string(),
      v.description(
        "The name of the business for which the new managed account is being created, that will be used as the managed accounts's organization's name.",
      ),
      v.metadata({ examples: ["Larry's Cat Food Inc"] }),
    ),
    email: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address for the managed account. If not provided, the email address will be generated based on the email address of the manager account.',
        ),
        v.metadata({ examples: ['new_managed_account@customer.org'] }),
      ),
    ),
    password: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Password for the managed account. If a password is not supplied, the account will not be able to be signed into directly. (A password reset may still be performed later to enable sign-in via password.)',
        ),
        v.metadata({ examples: ['3jVjLq!tMuWKyWx4NN*CvhnB'] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        business_name: "Larry's Cat Food Inc",
        email: 'larry_cat_food@customer.org',
        password: '3jVjLq!tMuWKyWx4NN*CvhnB',
      },
    ],
  }),
)

export type CreateManagedAccountRequest = v.InferOutput<typeof CreateManagedAccountRequestSchema>

export const CreateMessageRequestSchema = v.pipe(
  v.object({
    auto_detect: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Automatically detect if an SMS message is unusually long and exceeds a recommended limit of message parts.',
      ),
    ),
    from: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short code).\n\n**Required if sending with a phone number, short code, or alphanumeric sender ID.**\n',
        ),
      ),
    ),
    media_urls: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.url())),
        v.description(
          'A list of media URLs. The total media size must be less than 1 MB.\n\n**Required for MMS**',
        ),
      ),
    ),
    messaging_profile_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique identifier for a messaging profile.\n\n**Required if sending via number pool or with an alphanumeric sender ID.**\n',
        ),
      ),
    ),
    subject: v.optional(v.pipe(v.string(), v.description('Subject of multimedia message'))),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
        ),
      ),
    ),
    to: ToNumberSchema,
    type: v.optional(
      v.pipe(
        v.picklist(['SMS', 'MMS']),
        v.description('The protocol for sending the message, either SMS or MMS.'),
      ),
    ),
    use_profile_webhooks: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'If the profile this number is associated with has webhooks, use them for delivery notifications. If webhooks are also specified on the message itself, they will be attempted first, then those on the profile.',
      ),
    ),
    webhook_failover_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
        ),
      ),
    ),
    webhook_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL where webhooks related to this message will be sent.'),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreateMessageRequest = v.InferOutput<typeof CreateMessageRequestSchema>

export const CreateMessagingHostedNumberOrderRequestSchema = v.pipe(
  v.partial(
    v.object({
      messaging_profile_id: v.pipe(
        v.string(),
        v.description(
          'Automatically associate the number with this messaging profile ID when the order is complete.',
        ),
      ),
      phone_numbers: v.pipe(
        v.array(v.string()),
        v.description('Phone numbers to be used for hosted messaging.'),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        messaging_profile_id: 'dc8f39ac-953d-4520-b93b-786ae87db0da',
        phone_numbers: ['+18665550001', '+18665550002'],
      },
    ],
  }),
)

export type CreateMessagingHostedNumberOrderRequest = v.InferOutput<
  typeof CreateMessagingHostedNumberOrderRequestSchema
>

export const NumberPoolSettingsSchema = v.pipe(
  v.nullable(
    v.object({
      geomatch: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'If set to true, Number Pool will try to choose a sending number with the same area code as the destination\nnumber. If there are no such numbers available, a nunber with a different area code will be chosen. Currently\nonly NANP numbers are supported.\n',
        ),
      ),
      long_code_weight: v.pipe(
        v.number(),
        v.description(
          'Defines the probability weight for a Long Code number to be selected when sending a message.\nThe higher the weight the higher the probability. The sum of the weights for all number types\ndoes not necessarily need to add to 100.  Weight must be a non-negative number, and when equal\nto zero it will remove the number type from the pool.\n',
        ),
        v.metadata({ examples: [1] }),
      ),
      skip_unhealthy: v.pipe(
        v.boolean(),
        v.description(
          'If set to true all unhealthy numbers will be automatically excluded from the pool.\nHealth metrics per number are calculated on a regular basis, taking into account the deliverability\nrate and the amount of messages marked as spam by upstream carriers.\nNumbers with a deliverability rate below 25% or spam ratio over 75% will be considered unhealthy.\n',
        ),
        v.metadata({ examples: [true] }),
      ),
      sticky_sender: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'If set to true, Number Pool will try to choose the same sending number for all messages to a particular\nrecipient. If the sending number becomes unhealthy and `skip_unhealthy` is set to true, a new\nnumber will be chosen.\n',
        ),
      ),
      toll_free_weight: v.pipe(
        v.number(),
        v.description(
          'Defines the probability weight for a Toll Free number to be selected when sending a message.\nThe higher the weight the higher the probability. The sum of the weights for all number types\ndoes not necessarily need to add to 100. Weight must be a non-negative number, and when equal\nto zero it will remove the number type from the pool.\n',
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  v.description(
    'Number Pool allows you to send messages from a pool of numbers of different types, assigning\nweights to each type. The pool consists of all the long code and toll free numbers\nassigned to the messaging profile.\n\nTo disable this feature, set the object field to `null`.\n',
  ),
  v.metadata({
    examples: [
      {
        geomatch: false,
        long_code_weight: 1,
        skip_unhealthy: true,
        sticky_sender: false,
        toll_free_weight: 10,
      },
    ],
  }),
)

export type NumberPoolSettings = v.InferOutput<typeof NumberPoolSettingsSchema>

export const UrlShortenerSettingsSchema = v.pipe(
  v.nullable(
    v.object({
      domain: v.pipe(
        v.string(),
        v.description('One of the domains provided by the Telnyx URL shortener service.\n'),
        v.metadata({ examples: ['acct.fyi'] }),
      ),
      prefix: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional prefix that can be used to identify your brand, and will appear in the Telnyx generated URLs after the domain name.\n',
          ),
          v.metadata({ examples: [''] }),
        ),
      ),
      replace_blacklist_only: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Use the link replacement tool only for links that are specifically blacklisted by Telnyx.\n',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      send_webhooks: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Receive webhooks for when your replaced links are clicked. Webhooks are sent to the webhooks on the messaging profile.\n',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
    }),
  ),
  v.description(
    'The URL shortener feature allows automatic replacement of URLs that were generated using\na public URL shortener service. Some examples include bit.do, bit.ly, goo.gl, ht.ly,\nis.gd, ow.ly, rebrand.ly, t.co, tiny.cc, and tinyurl.com. Such URLs are replaced with\nwith links generated by Telnyx. The use of custom links can improve branding and message\ndeliverability.\n\nTo disable this feature, set the object field to `null`.\n',
  ),
  v.metadata({
    examples: [
      { domain: 'example.ex', prefix: '', replace_blacklist_only: true, send_webhooks: false },
    ],
  }),
)

export type UrlShortenerSettings = v.InferOutput<typeof UrlShortenerSettingsSchema>

export const CreateMessagingProfileRequestSchema = v.pipe(
  v.object({
    enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Specifies whether the messaging profile is enabled or not.'),
    ),
    name: v.pipe(v.string(), v.description('A user friendly name for the messaging profile.')),
    number_pool_settings: v.optional(NumberPoolSettingsSchema),
    url_shortener_settings: v.optional(UrlShortenerSettingsSchema),
    webhook_api_version: v.pipe(
      v.optional(v.picklist(['1', '2', '2010-04-01']), '2'),
      v.description(
        'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
      ),
    ),
    webhook_failover_url: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
      v.description(
        'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
      ),
    ),
    webhook_url: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
      v.description('The URL where webhooks related to this messaging profile will be sent.'),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreateMessagingProfileRequest = v.InferOutput<
  typeof CreateMessagingProfileRequestSchema
>

export const CreateMultiPartDocServiceDocumentRequestSchema = v.partial(
  v.object({ file: v.pipe(v.file(), v.description('The file you are uploading.')) }),
)

export type CreateMultiPartDocServiceDocumentRequest = v.InferOutput<
  typeof CreateMultiPartDocServiceDocumentRequestSchema
>

export const CreateNumberBlockOrderRequestSchema = v.pipe(
  v.object({
    connection_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the connection associated with this phone number.'),
        v.metadata({ examples: ['346789098765567'] }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.description('An ISO 8901 datetime string denoting when the number order was created.'),
        v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
      ),
    ),
    customer_reference: v.optional(
      v.pipe(
        v.string(),
        v.description('A customer reference string for customer look ups.'),
        v.metadata({ examples: ['MY REF 001'] }),
      ),
    ),
    errors: v.optional(
      v.pipe(
        v.string(),
        v.description('Errors the reservation could happen upon'),
        v.metadata({ examples: ['Number is already on hold'], readOnly: true }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true }),
      ),
    ),
    messaging_profile_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the messaging profile associated with the phone number.'),
        v.metadata({ examples: ['abc85f64-5717-4562-b3fc-2c9600'] }),
      ),
    ),
    phone_numbers_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The count of phone numbers in the number order.'),
        v.metadata({ examples: [10], readOnly: true }),
      ),
    ),
    range: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The phone number range included in the block.'),
      v.metadata({ examples: [10], writeOnly: true }),
    ),
    record_type: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['number_block_order'], readOnly: true })),
    ),
    requirements_met: v.optional(
      v.pipe(
        v.boolean(),
        v.description('True if all requirements are met for every phone number, false otherwise.'),
        v.metadata({ examples: [true], readOnly: true }),
      ),
    ),
    starting_number: v.pipe(
      v.string(),
      v.description('Starting phone number block'),
      v.metadata({ examples: ['+19705555000'], writeOnly: true }),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['pending', 'success', 'failure']),
        v.description('The status of the order.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.description('An ISO 8901 datetime string for when the number order was updated.'),
        v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
      ),
    ),
  }),
  v.metadata({ examples: [{ range: 10, starting_number: '+19705555000' }] }),
)

export type CreateNumberBlockOrderRequest = v.InferOutput<
  typeof CreateNumberBlockOrderRequestSchema
>

export const CreateNumberOrderDocumentRequestSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.description(
          'An ISO 8901 datetime string denoting when the number order document was uploaded.',
        ),
        v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
      ),
      customer_reference: v.pipe(
        v.string(),
        v.description('A customer reference string for customer look ups.'),
        v.metadata({ examples: ['MY REF 001'] }),
      ),
      file_id: v.pipe(
        v.string(),
        v.description('The id of the file to associate as a number order document.'),
        v.metadata({ examples: ['1e3c5822-0362-4702-8e46-5a129f0d3976'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['387d1e31-a218-4375-8151-103f2d5e2d2c'], readOnly: true }),
      ),
      record_type: v.pipe(
        v.string(),
        v.metadata({ examples: ['number_order_document'], readOnly: true }),
      ),
      requirement_type: v.pipe(
        v.picklist(['address_proof', 'identification', 'reg_form']),
        v.metadata({ readOnly: true }),
      ),
      requirements_id: v.pipe(
        v.string(),
        v.description('Unique id for a requirement.'),
        v.metadata({ examples: ['36aaf27d-986b-493c-bd1b-de16af2e4292'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CreateNumberOrderDocumentRequest = v.InferOutput<
  typeof CreateNumberOrderDocumentRequestSchema
>

export const SubNumberOrderRegulatoryRequirementSchema = v.partial(
  v.object({
    field_type: v.pipe(
      v.picklist(['textual', 'datetime', 'address', 'document']),
      v.metadata({ examples: ['address'], readOnly: true }),
    ),
    record_type: v.pipe(
      v.string(),
      v.metadata({ examples: ['phone_number_regulatory_requirement'], readOnly: true }),
    ),
    requirement_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique id for a requirement.'),
      v.metadata({ examples: ['8ffb3622-7c6b-4ccc-b65f-7a3dc0099576'] }),
    ),
  }),
)

export type SubNumberOrderRegulatoryRequirement = v.InferOutput<
  typeof SubNumberOrderRegulatoryRequirementSchema
>

export const PhoneNumberRegulatoryRequirementSchema = v.intersect([
  SubNumberOrderRegulatoryRequirementSchema,
  v.partial(
    v.object({
      field_value: v.pipe(
        v.string(),
        v.description(
          'The value of the requirement, this could be an id to a resource or a string value.',
        ),
        v.metadata({ examples: ['45f45a04-b4be-4592-95b1-9306b9db2b21'] }),
      ),
    }),
  ),
])

export type PhoneNumberRegulatoryRequirement = v.InferOutput<
  typeof PhoneNumberRegulatoryRequirementSchema
>

export const PhoneNumberSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['dc8e4d67-33a0-4cbb-af74-7b58f05bd494'], readOnly: true }),
      ),
      phone_number: v.pipe(v.string(), v.metadata({ examples: ['+19705555098'] })),
      record_type: v.pipe(
        v.string(),
        v.metadata({ examples: ['number_order_phone_number'], readOnly: true }),
      ),
      regulatory_group_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['dc8e4d67-33a0-4cbb-af74-7b58f05bd494'], readOnly: true }),
      ),
      regulatory_requirements: v.array(PhoneNumberRegulatoryRequirementSchema),
      requirements_met: v.pipe(
        v.boolean(),
        v.description('True if all requirements are met for a phone number, false otherwise.'),
        v.metadata({ examples: [true], readOnly: true }),
      ),
      status: v.pipe(
        v.picklist(['pending', 'success', 'failure']),
        v.description('The status of the phone number in the order.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const CreateNumberOrderRequestSchema = v.pipe(
  v.partial(
    v.object({
      billing_group_id: v.pipe(
        v.string(),
        v.description('Identifies the billing group associated with the phone number.'),
        v.metadata({ examples: ['abc85f64-5717-4562-b3fc-2c9600'] }),
      ),
      connection_id: v.pipe(
        v.string(),
        v.description('Identifies the connection associated with this phone number.'),
        v.metadata({ examples: ['346789098765567'] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('An ISO 8901 datetime string denoting when the number order was created.'),
        v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
      ),
      customer_reference: v.pipe(
        v.string(),
        v.description('A customer reference string for customer look ups.'),
        v.metadata({ examples: ['MY REF 001'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true }),
      ),
      messaging_profile_id: v.pipe(
        v.string(),
        v.description('Identifies the messaging profile associated with the phone number.'),
        v.metadata({ examples: ['abc85f64-5717-4562-b3fc-2c9600'] }),
      ),
      phone_numbers: v.pipe(v.array(PhoneNumberSchema), v.metadata({ writeOnly: true })),
      phone_numbers_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The count of phone numbers in the number order.'),
        v.metadata({ examples: [1], readOnly: true }),
      ),
      record_type: v.pipe(v.string(), v.metadata({ examples: ['number_order'], readOnly: true })),
      requirements_met: v.pipe(
        v.boolean(),
        v.description('True if all requirements are met for every phone number, false otherwise.'),
        v.metadata({ examples: [true], readOnly: true }),
      ),
      status: v.pipe(
        v.picklist(['pending', 'success', 'failure']),
        v.description('The status of the order.'),
        v.metadata({ examples: ['success'], readOnly: true }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('An ISO 8901 datetime string for when the number order was updated.'),
        v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CreateNumberOrderRequest = v.InferOutput<typeof CreateNumberOrderRequestSchema>

export const CreateNumberPoolMessageRequestSchema = v.pipe(
  v.object({
    auto_detect: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Automatically detect if an SMS message is unusually long and exceeds a recommended limit of message parts.',
      ),
    ),
    media_urls: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.url())),
        v.description(
          'A list of media URLs. The total media size must be less than 1 MB.\n\n**Required for MMS**',
        ),
      ),
    ),
    messaging_profile_id: v.pipe(
      v.string(),
      v.description('Unique identifier for a messaging profile.'),
    ),
    subject: v.optional(v.pipe(v.string(), v.description('Subject of multimedia message'))),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
        ),
      ),
    ),
    to: ToNumberSchema,
    type: v.optional(
      v.pipe(
        v.picklist(['SMS', 'MMS']),
        v.description('The protocol for sending the message, either SMS or MMS.'),
      ),
    ),
    use_profile_webhooks: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'If the profile this number is associated with has webhooks, use them for delivery notifications. If webhooks are also specified on the message itself, they will be attempted first, then those on the profile.',
      ),
    ),
    webhook_failover_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
        ),
      ),
    ),
    webhook_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL where webhooks related to this message will be sent.'),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreateNumberPoolMessageRequest = v.InferOutput<
  typeof CreateNumberPoolMessageRequestSchema
>

export const ReservedPhoneNumberSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.description(
          'An ISO 8901 datetime string denoting when the individual number reservation was created.',
        ),
        v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
      ),
      expired_at: v.pipe(
        v.string(),
        v.description(
          'An ISO 8901 datetime string for when the individual number reservation is going to expire',
        ),
        v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true }),
      ),
      phone_number: v.pipe(v.string(), v.metadata({ examples: ['+19705555098'] })),
      record_type: v.pipe(
        v.string(),
        v.metadata({ examples: ['reserved_phone_number'], readOnly: true }),
      ),
      status: v.pipe(
        v.picklist(['pending', 'success', 'failure']),
        v.description("The status of the phone number's reservation."),
        v.metadata({ examples: ['success'], readOnly: true }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description(
          'An ISO 8901 datetime string for when the the individual number reservation was updated.',
        ),
        v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type ReservedPhoneNumber = v.InferOutput<typeof ReservedPhoneNumberSchema>

export const CreateNumberReservationRequestSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.description(
          'An ISO 8901 datetime string denoting when the numbers reservation was created.',
        ),
        v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
      ),
      customer_reference: v.pipe(
        v.string(),
        v.description('A customer reference string for customer look ups.'),
        v.metadata({ examples: ['MY REF 001'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true }),
      ),
      phone_numbers: v.array(ReservedPhoneNumberSchema),
      record_type: v.pipe(
        v.string(),
        v.metadata({ examples: ['number_reservation'], readOnly: true }),
      ),
      status: v.pipe(
        v.picklist(['pending', 'success', 'failure']),
        v.description('The status of the entire reservation.'),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('An ISO 8901 datetime string for when the number reservation was updated.'),
        v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CreateNumberReservationRequest = v.InferOutput<
  typeof CreateNumberReservationRequestSchema
>

export const OutboundCallRecordingSchema = v.pipe(
  v.object({
    call_recording_caller_phone_numbers: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "When call_recording_type is 'by_caller_phone_number', only outbound calls using one of these numbers will be recorded. Numbers must be specified in E164 format.",
        ),
        v.metadata({ examples: [['+19705555098']] }),
      ),
    ),
    call_recording_channels: v.pipe(
      v.optional(v.picklist(['single', 'dual']), 'single'),
      v.description(
        "When using 'dual' channels, the final audio file will be a stereo recording with the first leg on channel A, and the rest on channel B.",
      ),
      v.metadata({ examples: ['dual'] }),
    ),
    call_recording_format: v.pipe(
      v.optional(v.picklist(['wav', 'mp3']), 'wav'),
      v.description('The audio file format for calls being recorded.'),
      v.metadata({ examples: ['mp3'] }),
    ),
    call_recording_type: v.optional(
      v.pipe(
        v.picklist(['all', 'none', 'by_caller_phone_number']),
        v.description('Specifies which calls are recorded.'),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        call_recording_caller_phone_numbers: ['+19705555098'],
        call_recording_channels: 'dual',
        call_recording_format: 'mp3',
        call_recording_type: 'by_caller_phone_number',
      },
    ],
  }),
)

export type OutboundCallRecording = v.InferOutput<typeof OutboundCallRecordingSchema>

export const ServicePlanSchema = v.pipe(
  v.optional(v.picklist(['us', 'international', 'global']), 'global'),
  v.description(
    'Indicates the coverage of the termination regions. International and Global are the same but International may only be used for high volume/short duration Outbound Voice Profiles.',
  ),
  v.metadata({ examples: ['global'] }),
)

export type ServicePlan = v.InferOutput<typeof ServicePlanSchema>

export const TrafficTypeSchema = v.pipe(
  v.optional(v.picklist(['conversational', 'short_duration']), 'conversational'),
  v.description('Specifies the type of traffic allowed in this profile.'),
  v.metadata({ examples: ['conversational'] }),
)

export type TrafficType = v.InferOutput<typeof TrafficTypeSchema>

export const UsagePaymentMethodSchema = v.pipe(
  v.optional(v.picklist(['tariff', 'rate-deck']), 'rate-deck'),
  v.description('Setting for how costs for outbound profile are calculated.'),
  v.metadata({ examples: ['tariff'] }),
)

export type UsagePaymentMethod = v.InferOutput<typeof UsagePaymentMethodSchema>

export const CreateOutboundVoiceProfileRequestSchema = v.pipe(
  v.object({
    billing_group_id: v.pipe(
      v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        null,
      ),
      v.description(
        'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
      ),
      v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
    ),
    call_recording: v.optional(OutboundCallRecordingSchema),
    concurrent_call_limit: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Must be no more than your global concurrent call limit. Null means no limit.',
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    daily_spend_limit: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
        ),
        v.metadata({ examples: ['100.00'] }),
      ),
    ),
    daily_spend_limit_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
      ),
      v.metadata({ examples: [true] }),
    ),
    enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
      ),
      v.metadata({ examples: [true] }),
    ),
    max_destination_rate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
        ),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3)),
      v.description('A user-supplied name to help with organization.'),
      v.metadata({ examples: ['office'] }),
    ),
    service_plan: v.optional(ServicePlanSchema),
    tags: v.optional(v.pipe(v.array(v.string()), v.metadata({ examples: [['office-profile']] }))),
    traffic_type: v.optional(TrafficTypeSchema),
    usage_payment_method: v.optional(UsagePaymentMethodSchema),
    whitelisted_destinations: v.pipe(
      v.optional(v.array(v.string()), ['US', 'CA']),
      v.description(
        'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
      ),
      v.metadata({ examples: [['US', 'BR', 'AU']] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreateOutboundVoiceProfileRequest = v.InferOutput<
  typeof CreateOutboundVoiceProfileRequestSchema
>

export const CreatePortingOrderSchema = v.object({
  phone_numbers: v.pipe(
    v.array(v.string()),
    v.description('The list of +E.164 formatted phone numbers'),
    v.metadata({ examples: [['+13035550000', '+13035550001', '+13035550002']] }),
  ),
})

export type CreatePortingOrder = v.InferOutput<typeof CreatePortingOrderSchema>

export const CreatePortingOrderCommentSchema = v.partial(
  v.object({
    body: v.pipe(
      v.string(),
      v.metadata({ examples: ['Please, let me know when the port completes'] }),
    ),
  }),
)

export type CreatePortingOrderComment = v.InferOutput<typeof CreatePortingOrderCommentSchema>

export const CreateRoomClientTokenRequestSchema = v.object({
  refresh_token_ttl_secs: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400)), 3600),
    v.description(
      "The time to live in seconds of the Refresh Token, after that time the Refresh Token is invalid and can't be used to refresh Client Token.",
    ),
    v.metadata({ examples: [3600] }),
  ),
  token_ttl_secs: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(3600)), 600),
    v.description(
      "The time to live in seconds of the Client Token, after that time the Client Token is invalid and can't be used to join a Room.",
    ),
    v.metadata({ examples: [600] }),
  ),
})

export type CreateRoomClientTokenRequest = v.InferOutput<typeof CreateRoomClientTokenRequestSchema>

export const CreateRoomRequestSchema = v.object({
  max_participants: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(50)), 10),
    v.description(
      'The maximum amount of participants allowed in a room. If new participants try to join after that limit is reached, their request will be rejected.',
    ),
    v.metadata({ examples: [10] }),
  ),
  unique_name: v.optional(
    v.pipe(
      v.string(),
      v.description('The unique (within the Telnyx account scope) name of the room.'),
      v.metadata({ examples: ['My room'] }),
    ),
  ),
})

export type CreateRoomRequest = v.InferOutput<typeof CreateRoomRequestSchema>

export const CreateShortCodeMessageRequestSchema = v.pipe(
  v.object({
    auto_detect: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Automatically detect if an SMS message is unusually long and exceeds a recommended limit of message parts.',
      ),
    ),
    from: v.pipe(
      v.string(),
      v.description('Phone number, in +E.164 format, used to send the message.'),
    ),
    media_urls: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.url())),
        v.description(
          'A list of media URLs. The total media size must be less than 1 MB.\n\n**Required for MMS**',
        ),
      ),
    ),
    subject: v.optional(v.pipe(v.string(), v.description('Subject of multimedia message'))),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
        ),
      ),
    ),
    to: ToNumberSchema,
    type: v.optional(
      v.pipe(
        v.picklist(['SMS', 'MMS']),
        v.description('The protocol for sending the message, either SMS or MMS.'),
      ),
    ),
    use_profile_webhooks: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'If the profile this number is associated with has webhooks, use them for delivery notifications. If webhooks are also specified on the message itself, they will be attempted first, then those on the profile.',
      ),
    ),
    webhook_failover_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
        ),
      ),
    ),
    webhook_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL where webhooks related to this message will be sent.'),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreateShortCodeMessageRequest = v.InferOutput<
  typeof CreateShortCodeMessageRequestSchema
>

export const FirstCommandTimeoutSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description(
    'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
  ),
  v.metadata({ examples: [true] }),
)

export type FirstCommandTimeout = v.InferOutput<typeof FirstCommandTimeoutSchema>

export const FirstCommandTimeoutSecsSchema = v.pipe(
  v.optional(v.pipe(v.number(), v.integer()), 30),
  v.description('Specifies how many seconds to wait before timing out a dial command.'),
  v.metadata({ examples: [10] }),
)

export type FirstCommandTimeoutSecs = v.InferOutput<typeof FirstCommandTimeoutSecsSchema>

export const CreateTexmlApplicationRequestSchema = v.pipe(
  v.object({
    active: v.optional(ConnectionActiveSchema),
    anchorsite_override: v.optional(AnchorsiteOverrideSchema),
    dtmf_type: v.optional(DtmfTypeSchema),
    first_command_timeout: v.optional(FirstCommandTimeoutSchema),
    first_command_timeout_secs: v.optional(FirstCommandTimeoutSecsSchema),
    friendly_name: ApplicationNameSchema,
    inbound: v.optional(
      v.object({
        channel_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sip_subdomain: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            ),
            v.metadata({ examples: ['example'] }),
          ),
        ),
        sip_subdomain_receive_settings: v.pipe(
          v.optional(v.picklist(['only_my_connections', 'from_anyone']), 'from_anyone'),
          v.description(
            'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
          ),
          v.metadata({ examples: ['only_my_connections'] }),
        ),
      }),
    ),
    outbound: v.optional(
      v.partial(
        v.object({
          channel_limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
            ),
            v.metadata({ examples: [10] }),
          ),
          outbound_voice_profile_id: OutboundVoiceProfileIdSchema,
        }),
      ),
    ),
    status_callback: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'URL for Telnyx to send requests to containing information about call progress events.',
        ),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
    status_callback_method: v.pipe(
      v.optional(v.picklist(['get', 'post']), 'post'),
      v.description(
        'HTTP request method Telnyx should use when requesting the status_callback URL.',
      ),
      v.metadata({ examples: ['get'] }),
    ),
    voice_fallback_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
        ),
        v.metadata({ examples: ['https://fallback.example.com'] }),
      ),
    ),
    voice_method: v.pipe(
      v.optional(v.picklist(['get', 'post']), 'post'),
      v.description(
        "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
      ),
      v.metadata({ examples: ['get'] }),
    ),
    voice_url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('URL to which Telnyx will deliver your XML Translator webhooks.'),
      v.metadata({ examples: ['https://example.com'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreateTexmlApplicationRequest = v.InferOutput<
  typeof CreateTexmlApplicationRequestSchema
>

export const CreateVerificationRequestCallSchema = v.pipe(
  v.object({
    call_timeout_secs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Must be less than the profile's default_verification_timeout_secs or timeout_secs, whichever is lesser.",
        ),
        v.metadata({ examples: [30] }),
      ),
    ),
    phone_number: v.pipe(
      v.string(),
      v.description('+E164 formatted phone number.'),
      v.metadata({ examples: ['+13035551234'] }),
    ),
    timeout_secs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of seconds the verification code is valid for.'),
        v.metadata({ examples: [300] }),
      ),
    ),
    verify_profile_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The identifier of the associated Verify profile.'),
      v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
    ),
  }),
  v.description('The request body when creating a verification.'),
)

export type CreateVerificationRequestCall = v.InferOutput<
  typeof CreateVerificationRequestCallSchema
>

export const CreateVerificationRequestFlashcallSchema = v.pipe(
  v.object({
    phone_number: v.pipe(
      v.string(),
      v.description('+E164 formatted phone number.'),
      v.metadata({ examples: ['+13035551234'] }),
    ),
    timeout_secs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of seconds the verification code is valid for.'),
        v.metadata({ examples: [300] }),
      ),
    ),
    verify_profile_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The identifier of the associated Verify profile.'),
      v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
    ),
  }),
  v.description('The request body when creating a verification.'),
)

export type CreateVerificationRequestFlashcall = v.InferOutput<
  typeof CreateVerificationRequestFlashcallSchema
>

export const CurrenciesSchema = v.pipe(
  v.picklist(['USD', 'EUR', 'GBP', 'AUD', 'CAD']),
  v.description('The supported currencies.'),
  v.metadata({ examples: ['USD'] }),
)

export type Currencies = v.InferOutput<typeof CurrenciesSchema>

export const CreateVerificationRequestPSD2Schema = v.pipe(
  v.object({
    amount: v.pipe(v.string(), v.metadata({ examples: ['99.99'] })),
    currency: CurrenciesSchema,
    payee: v.pipe(v.string(), v.metadata({ examples: ['Acme Corp Inc. LTD'] })),
    phone_number: v.pipe(
      v.string(),
      v.description('+E164 formatted phone number.'),
      v.metadata({ examples: ['+13035551234'] }),
    ),
    timeout_secs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of seconds the verification code is valid for.'),
        v.metadata({ examples: [300] }),
      ),
    ),
    verify_profile_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The identifier of the associated Verify profile.'),
      v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
    ),
  }),
  v.description('The request body when creating a verification.'),
)

export type CreateVerificationRequestPSD2 = v.InferOutput<
  typeof CreateVerificationRequestPSD2Schema
>

export const CreateVerificationRequestSMSSchema = v.pipe(
  v.object({
    phone_number: v.pipe(
      v.string(),
      v.description('+E164 formatted phone number.'),
      v.metadata({ examples: ['+13035551234'] }),
    ),
    timeout_secs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of seconds the verification code is valid for.'),
        v.metadata({ examples: [300] }),
      ),
    ),
    verify_profile_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The identifier of the associated Verify profile.'),
      v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
    ),
  }),
  v.description('The request body when creating a verification.'),
)

export type CreateVerificationRequestSMS = v.InferOutput<typeof CreateVerificationRequestSMSSchema>

export const CreateVerificationRequestWhatsappSchema = v.pipe(
  v.object({
    phone_number: v.pipe(
      v.string(),
      v.description('+E164 formatted phone number.'),
      v.metadata({ examples: ['+13035551234'] }),
    ),
    timeout_secs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of seconds the verification code is valid for.'),
        v.metadata({ examples: [300] }),
      ),
    ),
    verify_profile_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The identifier of the associated Verify profile.'),
      v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
    ),
  }),
  v.description('The request body when creating a verification.'),
)

export type CreateVerificationRequestWhatsapp = v.InferOutput<
  typeof CreateVerificationRequestWhatsappSchema
>

export const VerificationRecordTypeSchema = v.pipe(
  v.literal('verification'),
  v.description('The possible verification record types.'),
  v.metadata({ examples: ['verification'] }),
)

export type VerificationRecordType = v.InferOutput<typeof VerificationRecordTypeSchema>

export const VerificationStatusSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The possible statuses of the verification request.'),
  v.metadata({ examples: ['accepted'] }),
)

export type VerificationStatus = v.InferOutput<typeof VerificationStatusSchema>

export const VerificationTypeSchema = v.pipe(
  v.picklist([
    'sms_verification',
    'psd2_verification',
    'whatsapp_verification',
    'call_verification',
    'flashcall_verification',
  ]),
  v.description('The possible types of verification.'),
  v.metadata({ examples: ['sms_verification'] }),
)

export type VerificationType = v.InferOutput<typeof VerificationTypeSchema>

export const VerificationSchema = v.partial(
  v.object({
    call_timeout_secs: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'This is the number of seconds before the call ends, if the verification makes a call. Note: this will override the `default_call_timeout_secs` on the Verify profile.',
      ),
      v.metadata({ examples: [299] }),
    ),
    created_at: v.pipe(v.string(), v.metadata({ examples: ['2020-09-14T17:03:32.965812'] })),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
    ),
    phone_number: v.pipe(
      v.string(),
      v.description('+E164 formatted phone number.'),
      v.metadata({ examples: ['+13035551234'] }),
    ),
    record_type: VerificationRecordTypeSchema,
    status: VerificationStatusSchema,
    timeout_secs: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'This is the number of seconds before the code of the request is expired. Once this request has expired, the code will no longer verify the user. Note: this will override the `default_verification_timeout_secs` on the Verify profile.',
      ),
      v.metadata({ examples: [300] }),
    ),
    updated_at: v.pipe(v.string(), v.metadata({ examples: ['2020-09-14T17:03:32.965812'] })),
    verification_type: VerificationTypeSchema,
    verify_profile_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The identifier of the associated Verify profile.'),
      v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
    ),
  }),
)

export type Verification = v.InferOutput<typeof VerificationSchema>

export const CreateVerificationResponseSchema = v.object({ data: VerificationSchema })

export type CreateVerificationResponse = v.InferOutput<typeof CreateVerificationResponseSchema>

export const CreateVerifyProfileCallRequestSchema = v.pipe(
  v.looseObject({
    default_call_timeout_secs: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 45),
      v.description('Must be less than default_verification_timeout_secs'),
      v.metadata({ examples: [30] }),
    ),
    default_verification_timeout_secs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        ),
        v.metadata({ examples: [300] }),
      ),
    ),
    speech_template: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optionally sets a speech text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
        ),
        v.metadata({
          examples: ['Hello, this is the Acme Inc verification code you requested: {code}.'],
        }),
      ),
    ),
  }),
  v.check((input) => ['name'].every((key) => key in input)),
)

export type CreateVerifyProfileCallRequest = v.InferOutput<
  typeof CreateVerifyProfileCallRequestSchema
>

export const CreateVerifyProfileFlashcallRequestSchema = v.pipe(
  v.looseObject({
    default_verification_timeout_secs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        ),
        v.metadata({ examples: [300] }),
      ),
    ),
  }),
  v.check((input) => ['name'].every((key) => key in input)),
)

export type CreateVerifyProfileFlashcallRequest = v.InferOutput<
  typeof CreateVerifyProfileFlashcallRequestSchema
>

export const CreateVerifyProfilePSD2RequestSchema = v.partial(
  v.object({
    default_verification_timeout_secs: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      ),
      v.metadata({ examples: [300] }),
    ),
  }),
)

export type CreateVerifyProfilePSD2Request = v.InferOutput<
  typeof CreateVerifyProfilePSD2RequestSchema
>

export const CreateVerifyProfileSMSRequestSchema = v.partial(
  v.object({
    default_verification_timeout_secs: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      ),
      v.metadata({ examples: [300] }),
    ),
    messaging_enabled: v.pipe(
      v.boolean(),
      v.description('Enables SMS text messaging for the Verify profile.'),
      v.metadata({ examples: [true] }),
    ),
    messaging_template: v.pipe(
      v.string(),
      v.description(
        'Optionally sets a messaging text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
      ),
      v.metadata({
        examples: ['Hello, this is the Acme Inc verification code you requested: {code}.'],
      }),
    ),
    rcs_enabled: v.pipe(
      v.boolean(),
      v.description('Enables RCS messaging for the Verify profile.'),
      v.metadata({ examples: [true] }),
    ),
    vsms_enabled: v.pipe(
      v.boolean(),
      v.description('Enables VSMS for the Verify profile.'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type CreateVerifyProfileSMSRequest = v.InferOutput<
  typeof CreateVerifyProfileSMSRequestSchema
>

export const CreateVerifyProfileWhatsappRequestSchema = v.partial(
  v.object({
    app_name: v.pipe(
      v.string(),
      v.description(
        'The name that identifies the application requesting 2fa in the verification message.',
      ),
      v.metadata({ examples: ['Example Secure App'] }),
    ),
    default_verification_timeout_secs: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      ),
      v.metadata({ examples: [300] }),
    ),
  }),
)

export type CreateVerifyProfileWhatsappRequest = v.InferOutput<
  typeof CreateVerifyProfileWhatsappRequestSchema
>

export const DocumentSchema = v.pipe(
  v.partial(
    v.object({
      caption: v.pipe(
        v.string(),
        v.description('Describes the specified media.'),
        v.metadata({ examples: ['My cool media!'] }),
      ),
      filename: v.pipe(
        v.string(),
        v.description('Describes the filename for the specific document.'),
        v.metadata({ examples: ['example.pdf'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The media object ID returned when the media is successfully uploaded to the media endpoint.',
        ),
        v.metadata({ examples: ['f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68'] }),
      ),
      link: v.pipe(
        v.string(),
        v.description(
          'The protocol and URL of the media to be sent. Use only with HTTP/HTTPS URLs. Either id or link must be provided, not both.',
        ),
        v.metadata({ examples: ['http://www.example.com/file'] }),
      ),
    }),
  ),
  v.description('The media object containing a document reference'),
  v.metadata({
    examples: [
      {
        caption: 'Very important document',
        filename: 'example.pdf',
        id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68',
      },
    ],
  }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const LanguageSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description(
        'The code of the language or locale to use — Accepts both language and language_locale formats (e.g., en and en_US).',
      ),
    ),
    policy: v.pipe(
      v.picklist(['fallback', 'deterministic']),
      v.description('The language policy the message should follow'),
    ),
  }),
  v.metadata({ examples: [{ code: 'en', policy: 'deterministic' }] }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const CurrencySchema = v.pipe(
  v.object({
    amount_1000: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    currency_code: v.string(),
    fallback_value: v.optional(v.string()),
  }),
  v.description(''),
  v.metadata({ examples: [{ amount_1000: 100990, currency_code: 'USD' }] }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const DateTimeComponentSchema = v.pipe(
  v.partial(
    v.object({
      day_of_month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The day of month'),
      ),
      day_of_week: v.pipe(
        v.union([
          v.literal(1),
          v.literal(2),
          v.literal(3),
          v.literal(4),
          v.literal(5),
          v.literal(6),
          v.literal(7),
        ]),
        v.description(
          'Both strings and numbers are accepted. If different from the value derived from the date (if specified), use the derived value.',
        ),
      ),
      hour: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The hour'),
      ),
      minute: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The minute'),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The month'),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The year'),
      ),
    }),
  ),
  v.description('Date/time by component'),
  v.metadata({
    examples: [{ day_of_month: 25, day_of_week: 5, hour: 15, minute: 33, month: 2, year: 1977 }],
  }),
)

export type DateTimeComponent = v.InferOutput<typeof DateTimeComponentSchema>

export const DateTimeUnixEpochSchema = v.pipe(
  v.partial(
    v.object({
      timestamp: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Epoch timestamp in seconds'),
      ),
    }),
  ),
  v.description('Date/time by Unix epoch'),
  v.metadata({ examples: [{ timestamp: 123456789 }] }),
)

export type DateTimeUnixEpoch = v.InferOutput<typeof DateTimeUnixEpochSchema>

export const DateTimeObjectSchema = v.pipe(
  v.partial(v.object({ component: DateTimeComponentSchema, unix_epoch: DateTimeUnixEpochSchema })),
  v.description(
    'The Whatsapp Business API Client will attempt to format the date/time based on a specified localization.',
  ),
  v.metadata({
    examples: [
      {
        component: { day_of_month: 25, day_of_week: 5, hour: 15, minute: 33, month: 2, year: 1977 },
      },
    ],
  }),
)

export type DateTimeObject = v.InferOutput<typeof DateTimeObjectSchema>

export const LocalizableParamSchema = v.pipe(
  v.object({
    currency: v.optional(CurrencySchema),
    date_time: v.optional(DateTimeObjectSchema),
    default: v.pipe(v.string(), v.description('Default text if localization fails')),
  }),
  v.metadata({ examples: [{ default: '<param value>' }] }),
)

export type LocalizableParam = v.InferOutput<typeof LocalizableParamSchema>

export const HsmSchema = v.pipe(
  v.object({
    element_name: v.pipe(
      v.string(),
      v.description('The element name that indicates which template to use within the namespace'),
    ),
    language: LanguageSchema,
    localizable_params: v.pipe(
      v.array(LocalizableParamSchema),
      v.description('This field is an array of values to apply to variables in the template'),
    ),
    namespace: v.pipe(v.string(), v.description('The namespace that will be used')),
  }),
  v.description(
    'The containing element for the message content — Indicates that the message is highly structured. Parameters contained within provide the structure.',
  ),
  v.metadata({
    examples: [
      {
        element_name: 'hello_world',
        language: { code: 'en', policy: 'deterministic' },
        localizable_params: [{ default: '1234' }],
        namespace: 'business_a_namespace',
      },
    ],
  }),
)

export type Hsm = v.InferOutput<typeof HsmSchema>

export const ImageSchema = v.pipe(
  v.partial(
    v.object({
      caption: v.pipe(
        v.string(),
        v.description('Describes the specified media.'),
        v.metadata({ examples: ['My cool media!'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The media object ID returned when the media is successfully uploaded to the media endpoint.',
        ),
        v.metadata({ examples: ['f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68'] }),
      ),
      link: v.pipe(
        v.string(),
        v.description(
          'The protocol and URL of the media to be sent. Use only with HTTP/HTTPS URLs. Either id or link must be provided, not both.',
        ),
        v.metadata({ examples: ['http://www.example.com/file'] }),
      ),
    }),
  ),
  v.description('The media object containing an image'),
  v.metadata({
    examples: [{ caption: 'My cool media!', id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' }],
  }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const LocationSchema = v.pipe(
  v.object({
    address: v.pipe(
      v.string(),
      v.description('Address of the location. Only displayed if name is present.'),
    ),
    latitude: v.pipe(v.string(), v.description('Latitude of the location')),
    longitude: v.pipe(v.string(), v.description('Longitude of the location')),
    name: v.pipe(v.string(), v.description('Name of the location')),
  }),
  v.metadata({
    examples: [
      {
        address: "<Location's Address>",
        latitude: '<Latitude>',
        longitude: '<Longitude>',
        name: '<Location Name>',
      },
    ],
  }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const VideoSchema = v.pipe(
  v.partial(
    v.object({
      caption: v.pipe(
        v.string(),
        v.description('Describes the specified media.'),
        v.metadata({ examples: ['My cool media!'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The media object ID returned when the media is successfully uploaded to the media endpoint.',
        ),
        v.metadata({ examples: ['f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68'] }),
      ),
      link: v.pipe(
        v.string(),
        v.description(
          'The protocol and URL of the media to be sent. Use only with HTTP/HTTPS URLs. Either id or link must be provided, not both.',
        ),
        v.metadata({ examples: ['http://www.example.com/file'] }),
      ),
    }),
  ),
  v.description('The media object containing a video'),
  v.metadata({
    examples: [{ caption: 'My cool media!', id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' }],
  }),
)

export type Video = v.InferOutput<typeof VideoSchema>

export const TemplateParametersSchema = v.array(
  v.pipe(
    v.object({
      currency: v.optional(CurrencySchema),
      date_time: v.optional(DateTimeObjectSchema),
      document: v.optional(DocumentSchema),
      image: v.optional(ImageSchema),
      text: v.optional(v.string()),
      type: v.pipe(
        v.picklist(['text', 'currency', 'date_time', 'image', 'document', 'video']),
        v.description('Describes the parameter type.'),
      ),
      video: v.optional(VideoSchema),
    }),
    v.description('Array containing the content of the message.'),
  ),
)

export type TemplateParameters = v.InferOutput<typeof TemplateParametersSchema>

export const TemplateComponentsSchema = v.array(
  v.pipe(
    v.object({
      parameters: v.optional(TemplateParametersSchema),
      type: v.pipe(
        v.picklist(['header', 'body', 'footer']),
        v.description('Describes the component type.'),
      ),
    }),
    v.description(''),
  ),
)

export type TemplateComponents = v.InferOutput<typeof TemplateComponentsSchema>

export const TemplateSchema = v.object({
  components: v.optional(TemplateComponentsSchema),
  language: LanguageSchema,
  name: v.pipe(v.string(), v.description('Name of the template.')),
  namespace: v.pipe(
    v.string(),
    v.description(
      'Namespace of the template. This must be the namespace associated with the WhatsApp business account that owns the phone number associated with the current WhatsApp Business API client or the message fails to send.',
    ),
  ),
})

export type Template = v.InferOutput<typeof TemplateSchema>

export const TextSchema = v.pipe(
  v.object({ body: v.string() }),
  v.metadata({ examples: [{ body: '<Message Text>' }] }),
)

export type Text = v.InferOutput<typeof TextSchema>

export const MessageTypeSchema = v.pipe(
  v.optional(
    v.picklist([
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
    ]),
    'text',
  ),
  v.description('type of the message'),
)

export type MessageType = v.InferOutput<typeof MessageTypeSchema>

export const CreateWhatsAppMessageRequestSchema = v.pipe(
  v.object({
    audio: v.optional(AudioSchema),
    contacts: v.optional(v.pipe(v.array(ContactSchema), v.description(''))),
    document: v.optional(DocumentSchema),
    hsm: v.optional(HsmSchema),
    image: v.optional(ImageSchema),
    location: v.optional(LocationSchema),
    preview_url: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Specifying preview_url in the request is optional when not including a URL in your message.\nTo include a URL preview, set preview_url to true in the message body and make sure the URL begins with http:// or https://.',
        ),
      ),
    ),
    template: v.optional(TemplateSchema),
    text: v.optional(TextSchema),
    to: v.pipe(
      v.string(),
      v.description('The WhatsApp ID (phone number) returned from contacts endpoint.'),
    ),
    type: v.optional(MessageTypeSchema),
    video: v.optional(VideoSchema),
    whatsapp_user_id: v.pipe(v.string(), v.description("The sender's WhatsApp ID.")),
  }),
  v.metadata({
    examples: [
      {
        preview_url: true,
        text: { body: 'Check out this site: http://www.telnyx.com' },
        to: '15125557878',
        type: 'text',
      },
    ],
  }),
)

export type CreateWhatsAppMessageRequest = v.InferOutput<typeof CreateWhatsAppMessageRequestSchema>

export const CreatedAtSchema = v.pipe(
  v.string(),
  v.description('ISO 8601 formatted date indicating when the resource was created.'),
  v.metadata({ examples: ['2020-02-02T22:25:27.521Z'] }),
)

export type CreatedAt = v.InferOutput<typeof CreatedAtSchema>

export const CredentialConnectionSchema = v.pipe(
  v.object({
    active: v.optional(v.pipe(v.boolean(), v.description('Defaults to true'))),
    anchorsite_override: v.optional(AnchorsiteOverrideSchema),
    connection_name: v.optional(v.string()),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO-8601 formatted date indicating when the resource was created.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
    ),
    default_on_hold_comfort_noise_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
      ),
    ),
    dtmf_type: v.optional(DtmfTypeSchema),
    encode_contact_header_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
      ),
    ),
    encrypted_media: v.optional(EncryptedMediaSchema),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['1293384261075731499'] }),
      ),
    ),
    inbound: v.optional(CredentialInboundSchema),
    onnet_t38_passthrough_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
      ),
    ),
    outbound: v.optional(CredentialOutboundSchema),
    password: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
        ),
        v.metadata({ examples: ['my123secure456password789'] }),
      ),
    ),
    record_type: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['credential_connection'] }),
      ),
    ),
    rtcp_settings: v.optional(ConnectionRtcpSettingsSchema),
    sip_uri_calling_preference: v.optional(
      v.pipe(
        v.picklist(['disabled', 'unrestricted', 'internal']),
        v.description(
          'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
        ),
        v.metadata({ examples: ['disabled'] }),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO-8601 formatted date indicating when the resource was updated.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
    ),
    user_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
        ),
        v.metadata({ examples: ['myusername123'] }),
      ),
    ),
    webhook_api_version: v.pipe(
      v.optional(v.picklist(['1', '2']), '1'),
      v.description('Determines which webhook format will be used, Telnyx API v1 or v2.'),
      v.metadata({ examples: ['1'] }),
    ),
    webhook_event_failover_url: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
      v.description(
        "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
      ),
      v.metadata({ examples: ['https://failover.example.com'] }),
    ),
    webhook_event_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        ),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
    webhook_timeout_secs: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30))), null),
      v.description('Specifies how many seconds to wait before timing out a webhook.'),
      v.metadata({ examples: [25] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type CredentialConnection = v.InferOutput<typeof CredentialConnectionSchema>

export const CsvDownloadSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the resource.'),
        v.metadata({ examples: ['42587e44-3a3e-46de-9255-0c9a7a1d1ec7'], readOnly: true }),
      ),
    ),
    record_type: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['csv_download'], readOnly: true }),
      ),
    ),
    status: v.pipe(
      v.optional(v.picklist(['pending', 'complete', 'failed', 'expired']), 'pending'),
      v.description(
        'Indicates the completion level of the CSV report. Only complete CSV download requests will be able to be retrieved.',
      ),
      v.metadata({ examples: ['pending'] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL at which the CSV file can be retrieved.'),
        v.metadata({
          examples: ['https://www.telnyx.com/sample/42587e44-3a3e-46de-9255-0c9a7a1d1ec7'],
        }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        id: '42587e44-3a3e-46de-9255-0c9a7a1d1ec7',
        record_type: 'csv_download',
        status: 'pending',
        url: 'https://www.telnyx.com/sample/42587e44-3a3e-46de-9255-0c9a7a1d1ec7',
      },
    ],
  }),
)

export type CsvDownload = v.InferOutput<typeof CsvDownloadSchema>

export const MessageDetailRecordSchema = v.object({
  carrier: v.optional(
    v.pipe(
      v.string(),
      v.description('Country-specific carrier used to send or receive the message'),
      v.metadata({ examples: ['T-Mobile USA'] }),
    ),
  ),
  carrier_fee: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Fee charged by certain carriers in order to deliver certain message types. Telnyx passes this fee on to the customer according to our pricing table',
      ),
      v.metadata({ examples: ['0.003'] }),
    ),
  ),
  cld: v.optional(
    v.pipe(
      v.string(),
      v.description('The recipient of the message (to parameter in the Messaging API)'),
      v.metadata({ examples: ['+1555123456'] }),
    ),
  ),
  cli: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The sender of the message (from parameter in the Messaging API). For Alphanumeric ID messages, this is the sender ID value',
      ),
      v.metadata({ examples: ['+1555123456'] }),
    ),
  ),
  completed_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Message completion time'),
      v.metadata({ examples: ['2020-07-01T00:00:00Z'] }),
    ),
  ),
  cost: v.optional(
    v.pipe(
      v.string(),
      v.description('Amount, in the user currency, for the Telnyx billing cost'),
      v.metadata({ examples: ['0.003'] }),
    ),
  ),
  country_code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Two-letter representation of the country of the cld property using the ISO 3166-1 alpha-2 format',
      ),
      v.metadata({ examples: ['US'] }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Message creation time'),
      v.metadata({ examples: ['2020-07-01T00:00:00Z'] }),
    ),
  ),
  currency: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Telnyx account currency used to describe monetary values, including billing cost',
      ),
      v.metadata({ examples: ['USD'] }),
    ),
  ),
  delivery_status: v.optional(
    v.pipe(
      v.string(),
      v.description('Final webhook delivery status'),
      v.metadata({ examples: ['success: webhook succeeded'] }),
    ),
  ),
  delivery_status_failover_url: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Failover customer-provided URL which Telnyx posts delivery status webhooks to',
      ),
      v.metadata({ examples: ['https://api.example.com/sms/telnyx/inbound'] }),
    ),
  ),
  delivery_status_webhook_url: v.optional(
    v.pipe(
      v.string(),
      v.description('Primary customer-provided URL which Telnyx posts delivery status webhooks to'),
      v.metadata({ examples: ['https://api.example.com/sms/telnyx/inbound'] }),
    ),
  ),
  direction: v.optional(
    v.pipe(
      v.picklist(['inbound', 'outbound']),
      v.description(
        "Logical direction of the message from the Telnyx customer's perspective. It's inbound when the Telnyx customer receives the message, or outbound otherwise",
      ),
      v.metadata({ examples: ['outbound'] }),
    ),
  ),
  errors: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['40001'] }))),
      v.description('Telnyx API error codes returned by the Telnyx gateway'),
    ),
  ),
  fteu: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Indicates whether this is a Free-To-End-User (FTEU) short code message'),
      v.metadata({ examples: [false] }),
    ),
  ),
  mcc: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Mobile country code. Only available for certain products, such as Global Outbound-Only from Alphanumeric Sender ID',
      ),
      v.metadata({ examples: ['204'] }),
    ),
  ),
  message_type: v.optional(
    v.pipe(
      v.picklist(['SMS', 'MMS', 'RCS']),
      v.description(
        'Describes the Messaging service used to send the message. Available services are: Short Message Service (SMS), Multimedia Messaging Service (MMS), and Rich Communication Services (RCS)',
      ),
      v.metadata({ examples: ['SMS'] }),
    ),
  ),
  mnc: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Mobile network code. Only available for certain products, such as Global Outbound-Only from Alphanumeric Sender ID',
      ),
      v.metadata({ examples: ['01'] }),
    ),
  ),
  on_net: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Indicates whether both sender and recipient numbers are Telnyx-managed'),
      v.metadata({ examples: [true] }),
    ),
  ),
  parts: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Number of message parts. The message is broken down in multiple parts when its length surpasses the limit of 160 characters',
      ),
      v.metadata({ examples: [2] }),
    ),
  ),
  profile_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unique identifier of the Messaging Profile used to send or receive the message',
      ),
      v.metadata({ examples: ['30ef55db-c4a2-4c4a-9804-a68077973d07'] }),
    ),
  ),
  profile_name: v.optional(
    v.pipe(
      v.string(),
      v.description('Name of the Messaging Profile used to send or receive the message'),
      v.metadata({ examples: ['My Messaging Profile'] }),
    ),
  ),
  rate: v.optional(
    v.pipe(
      v.string(),
      v.description('Currency amount per billing unit used to calculate the Telnyx billing cost'),
      v.metadata({ examples: ['0.003'] }),
    ),
  ),
  record_type: v.pipe(
    v.optional(v.string(), 'message_detail_record'),
    v.description('Identifies the record schema'),
    v.metadata({ examples: ['message_detail_record'] }),
  ),
  sent_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time when the message was sent'),
      v.metadata({ examples: ['2020-07-01T00:00:00Z'] }),
    ),
  ),
  source_country_code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Two-letter representation of the country of the cli property using the ISO 3166-1 alpha-2 format',
      ),
      v.metadata({ examples: ['US'] }),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist([
        'gw_timeout',
        'delivered',
        'dlr_unconfirmed',
        'dlr_timeout',
        'received',
        'gw_reject',
        'failed',
      ]),
      v.description('Final status of the message after the delivery attempt'),
      v.metadata({ examples: ['delivered'] }),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Comma-separated tags assigned to the Telnyx number associated with the message',
      ),
      v.metadata({ examples: ['tag1,tag2,tag3'] }),
    ),
  ),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Message updated time'),
      v.metadata({ examples: ['2020-07-01T00:00:00Z'] }),
    ),
  ),
  user_id: v.optional(
    v.pipe(
      v.string(),
      v.description('Identifier of the Telnyx account who owns the message'),
      v.metadata({ examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] }),
    ),
  ),
  uuid: v.optional(
    v.pipe(
      v.string(),
      v.description('Unique identifier of the message'),
      v.metadata({ examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] }),
    ),
  ),
})

export type MessageDetailRecord = v.InferOutput<typeof MessageDetailRecordSchema>

export const DetailRecordSchema = v.pipe(
  v.union([
    v.intersect([
      MessageDetailRecordSchema,
      v.object({ record_type: v.literal('MessageDetailRecord') }),
    ]),
    v.intersect([
      ConferenceDetailRecordSchema,
      v.object({ record_type: v.literal('ConferenceDetailRecord') }),
    ]),
    v.intersect([
      ConferenceParticipantDetailRecordSchema,
      v.object({ record_type: v.literal('ConferenceParticipantDetailRecord') }),
    ]),
  ]),
  v.description(
    'An object following one of the schemas published in https://developers.telnyx.com/docs/api/v2/detail-records',
  ),
)

export type DetailRecord = v.InferOutput<typeof DetailRecordSchema>

export const PaginationMetaSchema = v.partial(
  v.object({
    page_number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
    page_size: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [25] })),
    total_pages: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
    total_results: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [55] })),
  }),
)

export type PaginationMeta = v.InferOutput<typeof PaginationMetaSchema>

export const DetailRecordsSearchResponseSchema = v.partial(
  v.object({ data: v.array(DetailRecordSchema), meta: PaginationMetaSchema }),
)

export type DetailRecordsSearchResponse = v.InferOutput<typeof DetailRecordsSearchResponseSchema>

export const DirectionSchema = v.picklist(['INBOUND', 'OUTBOUND'])

export type Direction = v.InferOutput<typeof DirectionSchema>

export const DocReqsRequirementTypeSchema = v.partial(
  v.object({
    acceptance_criteria: v.pipe(
      v.partial(
        v.object({
          locality_limit: v.pipe(
            v.string(),
            v.description('Specifies geography-based acceptance criteria'),
            v.metadata({
              examples: ['Issued by the same country that the phone number belongs to'],
              readOnly: false,
            }),
          ),
          time_limit: v.pipe(
            v.string(),
            v.description('Specifies time-based acceptance criteria'),
            v.metadata({ examples: ['Current and not expired'], readOnly: false }),
          ),
        }),
      ),
      v.description('Specifies objective criteria for acceptance'),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was created.'),
      v.metadata({ examples: ['2021-04-09T22:25:27.521Z'], readOnly: true }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Describes the requirement type'),
      v.metadata({
        examples: [
          'Proves the customer has a physical address in the same locality as the phone number',
        ],
        readOnly: false,
      }),
    ),
    example: v.pipe(
      v.string(),
      v.description('Provides one or more examples of acceptable documents'),
      v.metadata({
        examples: ['Utility bill, internet bill, phone bill, or lease'],
        readOnly: false,
      }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifies the associated document'),
      v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'], readOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description('A short descriptive name for this requirement_type'),
      v.metadata({ examples: ['Proof of Address'], readOnly: true }),
    ),
    record_type: v.pipe(
      v.string(),
      v.description('Identifies the type of the resource'),
      v.metadata({ examples: ['requirement_type'], readOnly: true }),
    ),
    type: v.pipe(
      v.picklist(['document', 'address', 'textual']),
      v.description('Defines the type of this requirement type'),
      v.metadata({ examples: ['document'], readOnly: false }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was last updated.'),
      v.metadata({ examples: ['2021-04-12T20:20:20.020Z'], readOnly: true }),
    ),
  }),
)

export type DocReqsRequirementType = v.InferOutput<typeof DocReqsRequirementTypeSchema>

export const DocReqsRequirementSchema = v.partial(
  v.object({
    action: v.pipe(
      v.picklist(['both', 'ordering', 'porting']),
      v.description('Indicates whether this requirement applies to ordering, porting, or both'),
      v.metadata({ examples: ['ordering'], readOnly: false }),
    ),
    country_code: v.pipe(
      v.string(),
      v.description(
        'The 2-character (ISO 3166-1 alpha-2) country code where this requirement applies',
      ),
      v.metadata({ examples: ['FR'], readOnly: false }),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was created.'),
      v.metadata({ examples: ['2021-04-09T22:25:27.521Z'], readOnly: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifies the associated document'),
      v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'], readOnly: true }),
    ),
    locality: v.pipe(
      v.string(),
      v.description('The locality where this requirement applies'),
      v.metadata({ examples: ['Nice'], readOnly: false }),
    ),
    phone_number_type: v.pipe(
      v.picklist(['local', 'national', 'toll_free']),
      v.description(
        'Indicates the phone_number_type this requirement applies to. Leave blank if this requirement applies to all number_types.',
      ),
      v.metadata({ examples: ['local'], readOnly: false }),
    ),
    record_type: v.pipe(
      v.string(),
      v.description('Identifies the type of the resource.'),
      v.metadata({ examples: ['requirement'], readOnly: true }),
    ),
    requirements_types: v.pipe(
      v.array(DocReqsRequirementTypeSchema),
      v.description('Lists the requirement types necessary to fulfill this requirement'),
      v.metadata({ readOnly: true }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was last updated.'),
      v.metadata({ examples: ['2021-04-12T20:20:20.020Z'], readOnly: true }),
    ),
  }),
)

export type DocReqsRequirement = v.InferOutput<typeof DocReqsRequirementSchema>

export const DocReqsRequirementListSchema = v.array(DocReqsRequirementSchema)

export type DocReqsRequirementList = v.InferOutput<typeof DocReqsRequirementListSchema>

export const DocReqsRequirementTypeListSchema = v.array(DocReqsRequirementTypeSchema)

export type DocReqsRequirementTypeList = v.InferOutput<typeof DocReqsRequirementTypeListSchema>

export const DocServiceRecordSchema = v.partial(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was created.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifies the resource.'),
      v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'], readOnly: true }),
    ),
    record_type: v.pipe(
      v.string(),
      v.description('Identifies the type of the resource.'),
      v.metadata({ examples: ['sample_record_type'], readOnly: true }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was updated.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
    ),
  }),
)

export type DocServiceRecord = v.InferOutput<typeof DocServiceRecordSchema>

export const DocServiceDocumentSchema = v.intersect([
  DocServiceRecordSchema,
  v.partial(
    v.object({
      content_type: v.pipe(
        v.string(),
        v.description("The document's content_type."),
        v.metadata({ examples: ['application/pdf'], readOnly: true }),
      ),
      filename: v.pipe(
        v.string(),
        v.description('The filename of the document.'),
        v.metadata({ examples: ['test-document.pdf'] }),
      ),
      record_type: v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['document'], readOnly: true }),
      ),
      sha256: v.pipe(
        v.string(),
        v.description("The document's SHA256 hash provided for optional verification purposes."),
        v.metadata({
          examples: ['08a96c641c3a74e44eb59afb61a24f2cb9f4d7188748e76ba4bb5edfa3cb7d1c'],
          readOnly: true,
        }),
      ),
      size: v.pipe(
        v.partial(
          v.object({
            amount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of bytes'),
              v.metadata({ examples: [123456], readOnly: true }),
            ),
            unit: v.pipe(
              v.string(),
              v.description('Identifies the unit'),
              v.metadata({ examples: ['bytes'], readOnly: true }),
            ),
          }),
        ),
        v.description("Indicates the document's filesize"),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(
        v.picklist(['pending', 'verified', 'denied']),
        v.description('Indicates the current document reviewing status'),
        v.metadata({ examples: ['pending'], readOnly: true }),
      ),
    }),
  ),
])

export type DocServiceDocument = v.InferOutput<typeof DocServiceDocumentSchema>

export const DocServiceDocumentLinkSchema = v.intersect([
  DocServiceRecordSchema,
  v.partial(
    v.object({
      document_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the associated document.'),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'], readOnly: true }),
      ),
      linked_record_type: v.pipe(
        v.string(),
        v.description("The linked resource's record type."),
        v.metadata({ examples: ['porting_order'], readOnly: true }),
      ),
      linked_resource_id: v.pipe(
        v.string(),
        v.description('Identifies the linked resource.'),
        v.metadata({ examples: ['132091b4-442b-4a2a-b87f-61e707e46d54'], readOnly: true }),
      ),
      record_type: v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['document_link'], readOnly: true }),
      ),
    }),
  ),
])

export type DocServiceDocumentLink = v.InferOutput<typeof DocServiceDocumentLinkSchema>

export const DownlinkDataSchema = v.object({
  amount: v.optional(
    v.pipe(v.number(), v.description('Downlink data'), v.metadata({ examples: [1] })),
  ),
  unit: v.pipe(v.optional(v.picklist(['B', 'KB', 'MB']), 'MB'), v.description('Transmission unit')),
})

export type DownlinkData = v.InferOutput<typeof DownlinkDataSchema>

export const EmergencySettingsSchema = v.pipe(
  v.object({
    emergency_address_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the address to be used with emergency services.'),
      ),
    ),
    emergency_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Allows you to enable or disable emergency services on the phone number. In order to enable emergency services, you must also set an emergency_address_id.',
      ),
    ),
    emergency_status: v.pipe(
      v.optional(v.picklist(['disabled', 'active', 'provisioning', 'deprovisioning']), 'disabled'),
      v.description('Represents the state of the number regarding emergency activation.'),
    ),
  }),
  v.description('The emergency services settings for a phone number.'),
  v.metadata({
    examples: [{ emergency_address_id: '1315261609962112019', emergency_enabled: true }],
  }),
)

export type EmergencySettings = v.InferOutput<typeof EmergencySettingsSchema>

export const EnqueueRequestSchema = v.pipe(
  v.object({
    client_state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
    max_size: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 100),
      v.description(
        "The maximum number of calls allowed in the queue at a given time. Can't be modified for an existing queue.",
      ),
      v.metadata({ examples: [200] }),
    ),
    max_wait_time_secs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of seconds after which the call will be removed from the queue.'),
        v.metadata({ examples: [600] }),
      ),
    ),
    queue_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The name of the queue the call should be put in. If a queue with a given name doesn't exist yet it will be created.",
        ),
        v.metadata({ examples: ['tier_1_support'] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        max_size: 20,
        max_wait_time_secs: 600,
        queue: 'support',
      },
    ],
  }),
)

export type EnqueueRequest = v.InferOutput<typeof EnqueueRequestSchema>

export const ErrorSchema = v.object({
  code: v.string(),
  detail: v.optional(v.string()),
  meta: v.optional(v.object({})),
  source: v.optional(
    v.partial(
      v.object({
        parameter: v.pipe(
          v.string(),
          v.description('Indicates which query parameter caused the error.'),
        ),
        pointer: v.pipe(
          v.string(),
          v.description('JSON pointer (RFC6901) to the offending entity.'),
        ),
      }),
    ),
  ),
  title: v.string(),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorSourceSchema = v.partial(
  v.object({
    parameter: v.pipe(
      v.string(),
      v.description('Indicates which query parameter caused the error.'),
    ),
    pointer: v.pipe(v.string(), v.description('JSON pointer (RFC6901) to the offending entity.')),
  }),
)

export type ErrorSource = v.InferOutput<typeof ErrorSourceSchema>

export const ErrorsSchema = v.partial(v.object({ errors: v.array(ErrorSchema) }))

export type Errors = v.InferOutput<typeof ErrorsSchema>

export const MessageCostSchema = v.partial(
  v.object({
    amount: v.pipe(
      v.number(),
      v.description('Final cost. Cost is calculated as rate * parts'),
      v.metadata({ examples: [0.1] }),
    ),
    currency: CurrencySchema,
  }),
)

export type MessageCost = v.InferOutput<typeof MessageCostSchema>

export const PassThroughFeeSchema = v.partial(
  v.object({
    amount: v.pipe(
      v.number(),
      v.description('Normalized carrier pass through fee'),
      v.metadata({ examples: [0.1] }),
    ),
    currency: CurrencySchema,
  }),
)

export type PassThroughFee = v.InferOutput<typeof PassThroughFeeSchema>

export const ProductSchema = v.pipe(
  v.picklist(['LONG_CODE', 'SHORT_CODE', 'SHORT_CODE_FTEU', 'TOLL_FREE', 'ALPHANUMERIC_ID', 'RCS']),
  v.description('Used product'),
  v.metadata({ examples: ['LONG_CODE'] }),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const MessageRateSchema = v.partial(
  v.object({
    amount: v.pipe(
      v.number(),
      v.description('Rate applied to the message'),
      v.metadata({ examples: [0.1] }),
    ),
    currency: CurrencySchema,
  }),
)

export type MessageRate = v.InferOutput<typeof MessageRateSchema>

export const MessageStatusSchema = v.pipe(
  v.picklist([
    'GW_TIMEOUT',
    'DELIVERED',
    'DLR_UNCONFIRMED',
    'DLR_TIMEOUT',
    'RECEIVED',
    'GW_REJECT',
    'FAILED',
  ]),
  v.description('Message status'),
  v.metadata({ examples: ['DELIVERED'] }),
)

export type MessageStatus = v.InferOutput<typeof MessageStatusSchema>

export const ExternalMessageDetailRecordDtoSchema = v.object({
  cld: v.optional(
    v.pipe(
      v.string(),
      v.description('The destination number for a call, or the callee'),
      v.metadata({ examples: ['+1555123456'] }),
    ),
  ),
  cli: v.optional(
    v.pipe(
      v.string(),
      v.description('The number associated with the person initiating the call, or the caller'),
      v.metadata({ examples: ['+1555123456'] }),
    ),
  ),
  cost: v.optional(MessageCostSchema),
  country_iso: v.optional(
    v.pipe(
      v.string(),
      v.description('Cld number ISO country code.'),
      v.metadata({ examples: ['US'] }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Message sent time'),
      v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
  ),
  direction: v.optional(DirectionSchema),
  errors: v.optional(
    v.pipe(
      v.partial(v.object({ empty: v.boolean() })),
      v.description('Error returned by the gateway in case sending of message failed.'),
      v.metadata({ examples: ['US'] }),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('Message id'),
      v.metadata({ examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] }),
    ),
  ),
  mcc: v.optional(
    v.pipe(v.string(), v.description('Mobile country code.'), v.metadata({ examples: ['204'] })),
  ),
  message_type: v.optional(MessageTypeSchema),
  mnc: v.optional(
    v.pipe(v.string(), v.description('Mobile network code.'), v.metadata({ examples: ['01'] })),
  ),
  normalized_carrier: v.optional(
    v.pipe(v.string(), v.description('Cld carrier.'), v.metadata({ examples: ['T-Mobile'] })),
  ),
  outbound_profile_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Configured profile id. New profiles can be created and configured on Telnyx portal',
      ),
      v.metadata({ examples: ['30ef55db-c4a2-4c4a-9804-a68077973d07'] }),
    ),
  ),
  outbound_profile_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Configured profile name. New profiles can be created and configured on Telnyx portal',
      ),
      v.metadata({ examples: ['configured-profile-name'] }),
    ),
  ),
  parts: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Number of parts this message has. Max number of character is 160. If message contains more characters then that it will be broken down in multiple parts',
      ),
      v.metadata({ examples: [2] }),
    ),
  ),
  pass_through_fee: v.optional(PassThroughFeeSchema),
  product: v.optional(ProductSchema),
  rate: v.optional(MessageRateSchema),
  record_type: v.pipe(
    v.optional(v.string(), 'message_detail_record'),
    v.metadata({ examples: ['message_detail_record'] }),
  ),
  status: v.optional(MessageStatusSchema),
  tags: v.optional(
    v.pipe(v.string(), v.description('User tag.'), v.metadata({ examples: ['tag1'] })),
  ),
})

export type ExternalMessageDetailRecordDto = v.InferOutput<
  typeof ExternalMessageDetailRecordDtoSchema
>

export const WirelessCostSchema = v.partial(
  v.object({
    amount: v.pipe(
      v.string(),
      v.description('Final cost. Cost is calculated as rate * unit'),
      v.metadata({ examples: [0.1] }),
    ),
    currency: v.pipe(
      v.picklist(['AUD', 'CAD', 'EUR', 'GBP', 'USD']),
      v.description('Currency of the rate and cost'),
      v.metadata({ examples: ['USD'] }),
    ),
  }),
)

export type WirelessCost = v.InferOutput<typeof WirelessCostSchema>

export const WirelessRateSchema = v.partial(
  v.object({
    amount: v.pipe(
      v.string(),
      v.description('Rate from which cost is calculated'),
      v.metadata({ examples: [0.1] }),
    ),
    currency: v.pipe(
      v.picklist(['AUD', 'CAD', 'EUR', 'GBP', 'USD']),
      v.description('Currency of the rate and cost'),
      v.metadata({ examples: ['USD'] }),
    ),
  }),
)

export type WirelessRate = v.InferOutput<typeof WirelessRateSchema>

export const UplinkDataSchema = v.object({
  amount: v.optional(
    v.pipe(v.number(), v.description('Uplink data'), v.metadata({ examples: [1] })),
  ),
  unit: v.pipe(v.optional(v.picklist(['B', 'KB', 'MB']), 'MB'), v.description('Transmission unit')),
})

export type UplinkData = v.InferOutput<typeof UplinkDataSchema>

export const ExternalWdrDetailRecordDtoSchema = v.partial(
  v.object({
    cost: WirelessCostSchema,
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Record created time'),
      v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
    downlink_data: DownlinkDataSchema,
    duration_seconds: v.pipe(
      v.number(),
      v.description('Session duration in seconds.'),
      v.metadata({ examples: [1] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('WDR id'),
      v.metadata({ examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] }),
    ),
    imsi: v.pipe(
      v.string(),
      v.description('International mobile subscriber identity'),
      v.metadata({ examples: ['123'] }),
    ),
    mcc: v.pipe(
      v.string(),
      v.description('Mobile country code.'),
      v.metadata({ examples: ['204'] }),
    ),
    mnc: v.pipe(
      v.string(),
      v.description('Mobile network code.'),
      v.metadata({ examples: ['01'] }),
    ),
    phone_number: v.pipe(
      v.string(),
      v.description('Phone number'),
      v.metadata({ examples: ['+12345678910'] }),
    ),
    rate: WirelessRateSchema,
    record_type: v.pipe(v.string(), v.metadata({ examples: ['wdr'] })),
    sim_card_id: v.pipe(
      v.string(),
      v.description('Sim card unique identifier'),
      v.metadata({ examples: ['877f80a6-e5b2-4687-9a04-88076265720f'] }),
    ),
    sim_group_id: v.pipe(
      v.string(),
      v.description('Sim group unique identifier'),
      v.metadata({ examples: ['f05a189f-7c46-4531-ac56-1460dc465a42'] }),
    ),
    sim_group_name: v.pipe(
      v.string(),
      v.description('Defined sim group name'),
      v.metadata({ examples: ['sim name'] }),
    ),
    uplink_data: UplinkDataSchema,
  }),
)

export type ExternalWdrDetailRecordDto = v.InferOutput<typeof ExternalWdrDetailRecordDtoSchema>

export const ExternalWdrGetDetailResponseSchema = v.partial(
  v.object({ data: v.array(ExternalWdrDetailRecordDtoSchema), meta: PaginationMetaSchema }),
)

export type ExternalWdrGetDetailResponse = v.InferOutput<typeof ExternalWdrGetDetailResponseSchema>

export const FaxSchema = v.pipe(
  v.object({
    connection_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The connection ID to send the fax with.'),
        v.metadata({ examples: ['234423'] }),
      ),
    ),
    created_at: v.optional(
      v.pipe(v.string(), v.description('ISO 8601 timestamp when resource was created')),
    ),
    direction: v.optional(
      v.pipe(
        v.picklist(['inbound', 'outbound']),
        v.description('The direction of the fax.'),
        v.metadata({ examples: ['outbound'] }),
      ),
    ),
    from: v.optional(
      v.pipe(
        v.string(),
        v.description('The phone number, in E.164 format, the fax will be sent from.'),
        v.metadata({ examples: ['+13125790015'] }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the fax.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
    ),
    media_name: v.optional(
      v.pipe(
        v.string(),
        v.description("The media_name of a file used for the fax's media."),
        v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
      ),
    ),
    media_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The URL to the PDF used for the fax's media. If media_name was supplied, this is omitted.",
        ),
        v.metadata({
          examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
        }),
      ),
    ),
    quality: v.pipe(
      v.optional(v.string(), 'high'),
      v.description('The quality of the fax. Can be normal, high, very_high'),
      v.metadata({ examples: ['high'] }),
    ),
    record_type: v.optional(
      v.pipe(
        v.literal('fax'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['fax'] }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist([
          'queued',
          'media.processed',
          'sending',
          'delivered',
          'failed',
          'initiated',
          'receiving',
          'media.processing',
          'received',
        ]),
        v.description('Status of the fax'),
        v.metadata({ examples: ['queued'] }),
      ),
    ),
    store_media: v.optional(
      v.pipe(v.boolean(), v.description('Should fax media be stored on temporary URL.')),
    ),
    stored_media_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If store_media was set to true, this is a link to temporary location. Link expires after 7 days.',
        ),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.string(),
        v.description('The phone number, in E.164 format, the fax will be sent to or SIP URI'),
        v.metadata({ examples: ['+13127367276'] }),
      ),
    ),
    updated_at: v.optional(
      v.pipe(v.string(), v.description('ISO 8601 timestamp when resource was updated')),
    ),
    webhook_failover_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Optional failover URL that will receive fax webhooks if webhook_url doesn't return a 2XX response",
        ),
      ),
    ),
    webhook_url: v.optional(
      v.pipe(v.string(), v.description('URL that will receive fax webhooks')),
    ),
  }),
  v.metadata({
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
  }),
)

export type Fax = v.InferOutput<typeof FaxSchema>

export const IntIdSchema = v.pipe(
  v.string(),
  v.description('Uniquely identifies the resource.'),
  v.metadata({ examples: ['1293384261075731499'] }),
)

export type IntId = v.InferOutput<typeof IntIdSchema>

export const FaxApplicationSchema = v.pipe(
  v.partial(
    v.object({
      active: ConnectionActiveSchema,
      anchorsite_override: AnchorsiteOverrideSchema,
      application_name: ApplicationNameSchema,
      created_at: v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date indicating when the resource was created.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
      id: IntIdSchema,
      inbound: v.object({
        channel_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sip_subdomain: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            ),
            v.metadata({ examples: ['example'] }),
          ),
        ),
        sip_subdomain_receive_settings: v.pipe(
          v.optional(v.picklist(['only_my_connections', 'from_anyone']), 'from_anyone'),
          v.description(
            'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
          ),
          v.metadata({ examples: ['only_my_connections'] }),
        ),
      }),
      outbound: v.partial(
        v.object({
          channel_limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
            ),
            v.metadata({ examples: [10] }),
          ),
          outbound_voice_profile_id: OutboundVoiceProfileIdSchema,
        }),
      ),
      record_type: v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['fax_application'] }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date indicating when the resource was updated.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
      webhook_event_failover_url: WebhookEventFailoverUrlSchema,
      webhook_event_url: WebhookEventUrlSchema,
      webhook_timeout_secs: WebhookTimeoutSecsSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type FaxApplication = v.InferOutput<typeof FaxApplicationSchema>

export const FaxDeliveredSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('fax.delivered'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['fax.delivered'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      payload: v.partial(
        v.object({
          call_duration_secs: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The duration of the call in seconds.'),
            v.metadata({ examples: [25] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('The ID of the connection that was used to send the fax.'),
            v.metadata({ examples: ['234423'] }),
          ),
          direction: v.pipe(
            v.picklist(['inbound', 'outbound']),
            v.description('The direction of the fax.'),
            v.metadata({ examples: ['outbound'] }),
          ),
          fax_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifies the fax.'),
            v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
          ),
          from: v.pipe(
            v.string(),
            v.description('The phone number, in E.164 format, the fax will be sent from.'),
            v.metadata({ examples: ['+13125790015'] }),
          ),
          media_name: v.pipe(
            v.string(),
            v.description(
              "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
          original_media_url: v.pipe(
            v.string(),
            v.description(
              "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
            ),
            v.metadata({
              examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
            }),
          ),
          page_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of transferred pages'),
            v.metadata({ examples: [2] }),
          ),
          status: v.pipe(
            v.literal('delivered'),
            v.description('The status of the fax.'),
            v.metadata({ examples: ['delivered'] }),
          ),
          to: v.pipe(
            v.string(),
            v.description('The phone number, in E.164 format, the fax will be sent to or SIP URI'),
            v.metadata({ examples: ['+13127367276'] }),
          ),
          user_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifier of the user to whom the fax belongs'),
            v.metadata({ examples: ['yfff7c54-4df3-4bca-a65a-3da1ecc777f0'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type FaxDelivered = v.InferOutput<typeof FaxDeliveredSchema>

export const FaxFailedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('fax.failed'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['fax.failed'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      payload: v.partial(
        v.object({
          connection_id: v.pipe(
            v.string(),
            v.description('The ID of the connection that was used to send the fax.'),
            v.metadata({ examples: ['234423'] }),
          ),
          direction: v.pipe(
            v.picklist(['inbound', 'outbound']),
            v.description('The direction of the fax.'),
            v.metadata({ examples: ['outbound'] }),
          ),
          failure_reason: v.pipe(
            v.literal('rejected'),
            v.description('Cause of the sending failure'),
          ),
          fax_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifies the fax.'),
            v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
          ),
          from: v.pipe(
            v.string(),
            v.description('The phone number, in E.164 format, the fax will be sent from.'),
            v.metadata({ examples: ['+13125790015'] }),
          ),
          media_name: v.pipe(
            v.string(),
            v.description(
              "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
          original_media_url: v.pipe(
            v.string(),
            v.description(
              "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
            ),
            v.metadata({
              examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
            }),
          ),
          status: v.pipe(
            v.literal('failed'),
            v.description('The status of the fax.'),
            v.metadata({ examples: ['failed'] }),
          ),
          to: v.pipe(
            v.string(),
            v.description('The phone number, in E.164 format, the fax will be sent to or SIP URI'),
            v.metadata({ examples: ['+13127367276'] }),
          ),
          user_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifier of the user to whom the fax belongs'),
            v.metadata({ examples: ['yfff7c54-4df3-4bca-a65a-3da1ecc777f0'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type FaxFailed = v.InferOutput<typeof FaxFailedSchema>

export const FaxMediaProcessedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('fax.media.processed'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['fax.media.processed'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      payload: v.partial(
        v.object({
          connection_id: v.pipe(
            v.string(),
            v.description('The ID of the connection that was used to send the fax.'),
            v.metadata({ examples: ['234423'] }),
          ),
          direction: v.pipe(
            v.picklist(['inbound', 'outbound']),
            v.description('The direction of the fax.'),
            v.metadata({ examples: ['outbound'] }),
          ),
          fax_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifies the fax.'),
            v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
          ),
          from: v.pipe(
            v.string(),
            v.description('The phone number, in E.164 format, the fax will be sent from.'),
            v.metadata({ examples: ['+13125790015'] }),
          ),
          media_name: v.pipe(
            v.string(),
            v.description(
              "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
          original_media_url: v.pipe(
            v.string(),
            v.description(
              "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
            ),
            v.metadata({
              examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
            }),
          ),
          status: v.pipe(
            v.literal('media.processed'),
            v.description('The status of the fax.'),
            v.metadata({ examples: ['media.processed'] }),
          ),
          to: v.pipe(
            v.string(),
            v.description('The phone number, in E.164 format, the fax will be sent to or SIP URI'),
            v.metadata({ examples: ['+13127367276'] }),
          ),
          user_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifier of the user to whom the fax belongs'),
            v.metadata({ examples: ['yfff7c54-4df3-4bca-a65a-3da1ecc777f0'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type FaxMediaProcessed = v.InferOutput<typeof FaxMediaProcessedSchema>

export const FaxQueuedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('fax.queued'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['fax.queued'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      payload: v.partial(
        v.object({
          connection_id: v.pipe(
            v.string(),
            v.description('The ID of the connection that was used to send the fax.'),
            v.metadata({ examples: ['234423'] }),
          ),
          direction: v.pipe(
            v.picklist(['inbound', 'outbound']),
            v.description('The direction of the fax.'),
            v.metadata({ examples: ['outbound'] }),
          ),
          fax_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifies the fax.'),
            v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
          ),
          from: v.pipe(
            v.string(),
            v.description('The phone number, in E.164 format, the fax will be sent from.'),
            v.metadata({ examples: ['+13125790015'] }),
          ),
          media_name: v.pipe(
            v.string(),
            v.description(
              "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
          original_media_url: v.pipe(
            v.string(),
            v.description(
              "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
            ),
            v.metadata({
              examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
            }),
          ),
          status: v.pipe(
            v.literal('queued'),
            v.description('The status of the fax.'),
            v.metadata({ examples: ['queued'] }),
          ),
          to: v.pipe(
            v.string(),
            v.description('The phone number, in E.164 format, the fax will be sent to or SIP URI'),
            v.metadata({ examples: ['+13127367276'] }),
          ),
          user_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifier of the user to whom the fax belongs'),
            v.metadata({ examples: ['yfff7c54-4df3-4bca-a65a-3da1ecc777f0'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type FaxQueued = v.InferOutput<typeof FaxQueuedSchema>

export const FaxSendingStartedSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('fax.sending.started'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['fax.sending.started'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      payload: v.partial(
        v.object({
          connection_id: v.pipe(
            v.string(),
            v.description('The ID of the connection that was used to send the fax.'),
            v.metadata({ examples: ['234423'] }),
          ),
          direction: v.pipe(
            v.picklist(['inbound', 'outbound']),
            v.description('The direction of the fax.'),
            v.metadata({ examples: ['outbound'] }),
          ),
          fax_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifies the fax.'),
            v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
          ),
          from: v.pipe(
            v.string(),
            v.description('The phone number, in E.164 format, the fax will be sent from.'),
            v.metadata({ examples: ['+13125790015'] }),
          ),
          media_name: v.pipe(
            v.string(),
            v.description(
              "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
          original_media_url: v.pipe(
            v.string(),
            v.description(
              "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
            ),
            v.metadata({
              examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
            }),
          ),
          status: v.pipe(
            v.literal('sending'),
            v.description('The status of the fax.'),
            v.metadata({ examples: ['sending'] }),
          ),
          to: v.pipe(
            v.string(),
            v.description('The phone number, in E.164 format, the fax will be sent to or SIP URI'),
            v.metadata({ examples: ['+13127367276'] }),
          ),
          user_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifier of the user to whom the fax belongs'),
            v.metadata({ examples: ['yfff7c54-4df3-4bca-a65a-3da1ecc777f0'] }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type FaxSendingStarted = v.InferOutput<typeof FaxSendingStartedSchema>

export const FilterSchema = v.partial(
  v.object({
    billing_group: v.pipe(
      v.string(),
      v.metadata({ examples: ['adfaa016-f921-4b6c-97bb-e4c1dad231c5'] }),
    ),
    cld: v.pipe(v.string(), v.metadata({ examples: ['+13129457420'] })),
    cld_filter: v.picklist(['contains', 'starts_with', 'ends_with']),
    cli: v.pipe(v.string(), v.metadata({ examples: ['+13129457420'] })),
    cli_filter: v.picklist(['contains', 'starts_with', 'ends_with']),
    filter_type: v.picklist(['and', 'or']),
    tags_list: v.pipe(v.string(), v.metadata({ examples: ['tag1'] })),
  }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FqdnSchema = v.pipe(
  v.object({
    connection_id: v.optional(
      v.pipe(
        v.string(),
        v.description('ID of the FQDN connection to which this FQDN is attached.'),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date indicating when the resource was created.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
    ),
    dns_record_type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
        ),
        v.metadata({ examples: ['a'] }),
      ),
    ),
    fqdn: v.optional(
      v.pipe(
        v.string(),
        v.description('FQDN represented by this resource.'),
        v.metadata({ examples: ['example.com'] }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the resource.'),
        v.metadata({ examples: ['1293384261075731499'] }),
      ),
    ),
    port: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 5060),
      v.description('Port to use when connecting to this FQDN.'),
      v.metadata({ examples: [5060] }),
    ),
    record_type: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['fqdn'] }),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date indicating when the resource was updated.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type Fqdn = v.InferOutput<typeof FqdnSchema>

export const FqdnConnectionSchema = v.pipe(
  v.object({
    active: v.optional(v.pipe(v.boolean(), v.description('Defaults to true'))),
    anchorsite_override: v.optional(AnchorsiteOverrideSchema),
    connection_name: v.string(),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date indicating when the resource was created.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
    ),
    default_on_hold_comfort_noise_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
      ),
    ),
    dtmf_type: v.optional(DtmfTypeSchema),
    encode_contact_header_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
      ),
    ),
    encrypted_media: v.optional(EncryptedMediaSchema),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the resource.'),
        v.metadata({ examples: ['1293384261075731499'] }),
      ),
    ),
    inbound: v.optional(InboundFqdnSchema),
    onnet_t38_passthrough_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Enable on-net T38 if you prefer that the sender and receiver negotiate T38 directly when both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call according to each leg's settings.",
      ),
    ),
    record_type: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['fqdn_connection'] }),
      ),
    ),
    rtcp_settings: v.optional(ConnectionRtcpSettingsSchema),
    transport_protocol: v.optional(FqdnConnectionTransportProtocolSchema),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date indicating when the resource was updated.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
    ),
    webhook_api_version: v.pipe(
      v.optional(v.picklist(['1', '2']), '1'),
      v.description('Determines which webhook format will be used, Telnyx API v1 or v2.'),
      v.metadata({ examples: ['1'] }),
    ),
    webhook_event_failover_url: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
      v.description(
        "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
      ),
      v.metadata({ examples: ['https://failover.example.com'] }),
    ),
    webhook_event_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        ),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
    webhook_timeout_secs: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30))), null),
      v.description('Specifies how many seconds to wait before timing out a webhook.'),
      v.metadata({ examples: [25] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type FqdnConnection = v.InferOutput<typeof FqdnConnectionSchema>

export const GatherUsingAudioRequestSchema = v.pipe(
  v.object({
    audio_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL of a file to be played back at the beginning of each prompt. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
        ),
        v.metadata({ examples: ['http://example.com/message.wav'] }),
      ),
    ),
    client_state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
    inter_digit_timeout_millis: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        5000,
      ),
      v.description('The number of milliseconds to wait for input between digits.'),
      v.metadata({ examples: [10000] }),
    ),
    invalid_audio_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The URL of a file to play when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The URL can point to either a WAV or MP3 file. invalid_media_name and invalid_audio_url cannot be used together in one request.",
        ),
        v.metadata({ examples: ['http://example.com/invalid.wav'] }),
      ),
    ),
    invalid_media_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The media_name of a file to be played back when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.",
        ),
        v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
      ),
    ),
    maximum_digits: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        128,
      ),
      v.description(
        'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
      ),
      v.metadata({ examples: [10] }),
    ),
    maximum_tries: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        3,
      ),
      v.description(
        'The maximum number of times the file should be played if there is no input from the user on the call.',
      ),
      v.metadata({ examples: [3] }),
    ),
    media_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The media_name of a file to be played back at the beginning of each prompt. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        ),
        v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
      ),
    ),
    minimum_digits: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        1,
      ),
      v.description(
        'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
      ),
      v.metadata({ examples: [1] }),
    ),
    terminating_digit: v.pipe(
      v.optional(v.string(), '#'),
      v.description(
        'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
      ),
      v.metadata({ examples: ['#'] }),
    ),
    timeout_millis: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        60000,
      ),
      v.description(
        'The number of milliseconds to wait for a DTMF response after file playback ends before a replaying the sound file.',
      ),
      v.metadata({ examples: [60000] }),
    ),
    valid_digits: v.pipe(
      v.optional(v.string(), '0123456789#*'),
      v.description('A list of all digits accepted as valid.'),
      v.metadata({ examples: ['123'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type GatherUsingAudioRequest = v.InferOutput<typeof GatherUsingAudioRequestSchema>

export const GatherUsingSpeakRequestSchema = v.pipe(
  v.object({
    client_state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
    inter_digit_timeout_millis: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        5000,
      ),
      v.description('The number of milliseconds to wait for input between digits.'),
      v.metadata({ examples: [10000] }),
    ),
    invalid_payload: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The text or SSML to be converted into speech when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. There is a 5,000 character limit.",
        ),
        v.metadata({ examples: ['Say this on the call'] }),
      ),
    ),
    language: v.pipe(
      v.picklist([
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
      ]),
      v.description('The language you want spoken.'),
      v.metadata({ examples: ['en-US'] }),
    ),
    maximum_digits: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        128,
      ),
      v.description(
        'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
      ),
      v.metadata({ examples: [10] }),
    ),
    maximum_tries: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        3,
      ),
      v.description(
        'The maximum number of times that a file should be played back if there is no input from the user on the call.',
      ),
      v.metadata({ examples: [3] }),
    ),
    minimum_digits: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        1,
      ),
      v.description(
        'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
      ),
      v.metadata({ examples: [1] }),
    ),
    payload: v.pipe(
      v.string(),
      v.description(
        'The text or SSML to be converted into speech. There is a 5,000 character limit.',
      ),
      v.metadata({ examples: ['Say this on the call'] }),
    ),
    payload_type: v.pipe(
      v.optional(v.picklist(['text', 'ssml']), 'text'),
      v.description(
        'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
      ),
      v.metadata({ examples: ['ssml'] }),
    ),
    service_level: v.pipe(
      v.optional(v.picklist(['basic', 'premium']), 'premium'),
      v.description(
        'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
      ),
      v.metadata({ examples: ['premium'] }),
    ),
    terminating_digit: v.pipe(
      v.optional(v.string(), '#'),
      v.description(
        'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
      ),
      v.metadata({ examples: ['#'] }),
    ),
    timeout_millis: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        60000,
      ),
      v.description(
        'The number of milliseconds to wait for a DTMF response after speak ends before a replaying the sound file.',
      ),
      v.metadata({ examples: [60000] }),
    ),
    valid_digits: v.pipe(
      v.optional(v.string(), '0123456789#*'),
      v.description('A list of all digits accepted as valid.'),
      v.metadata({ examples: ['123'] }),
    ),
    voice: v.pipe(
      v.picklist(['male', 'female']),
      v.description('The gender of the voice used to speak back the text.'),
      v.metadata({ examples: ['female'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type GatherUsingSpeakRequest = v.InferOutput<typeof GatherUsingSpeakRequestSchema>

export const HangupRequestSchema = v.pipe(
  v.partial(
    v.object({
      client_state: v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
      command_id: v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  }),
)

export type HangupRequest = v.InferOutput<typeof HangupRequestSchema>

export const HostedNumberSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ readOnly: true }),
      ),
      phone_number: v.pipe(
        v.string(),
        v.description('The messaging hosted phone number (+E.164 format)'),
      ),
      record_type: v.pipe(v.string(), v.metadata({ examples: ['messaging_hosted_number'] })),
      status: v.picklist(['deleted', 'failed', 'pending', 'successful']),
    }),
  ),
  v.metadata({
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
  }),
)

export type HostedNumber = v.InferOutput<typeof HostedNumberSchema>

export const ImmutableListStringSchema = v.pipe(
  v.partial(v.object({ empty: v.boolean() })),
  v.description('Error returned by the gateway in case sending of message failed.'),
  v.metadata({ examples: ['US'] }),
)

export type ImmutableListString = v.InferOutput<typeof ImmutableListStringSchema>

export const ImmutableSetLongSchema = v.pipe(
  v.partial(v.object({ empty: v.boolean() })),
  v.metadata({ examples: ['[1234567890L, 9876543210L]'] }),
)

export type ImmutableSetLong = v.InferOutput<typeof ImmutableSetLongSchema>

export const InboundIpSchema = v.pipe(
  v.object({
    ani_number_format: v.pipe(
      v.optional(
        v.picklist(['+E.164', 'E.164', '+E.164-national', 'E.164-national']),
        'E.164-national',
      ),
      v.description(
        "This setting allows you to set the format with which the caller's number (ANI) is sent for inbound phone calls.",
      ),
    ),
    channel_limit: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    codecs: v.pipe(
      v.optional(v.array(v.string()), ['G722', 'G711U', 'G711A', 'G729', 'OPUS', 'H.264']),
      v.description(
        'Defines the list of codecs that Telnyx will send for inbound calls to a specific number on your portal account, in priority order. This only works when the Connection the number is assigned to uses Media Handling mode: default. OPUS and H.264 codecs are available only when using TCP or TLS transport for SIP.',
      ),
    ),
    default_primary_ip_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The default primary IP to use for the number. Only settable if the connection is\n              of IP authentication type. Value must be the ID of an authorized IP set on the connection.',
        ),
        v.metadata({ examples: ['192.168.0.0'] }),
      ),
    ),
    default_routing_method: v.optional(
      v.pipe(
        v.picklist(['sequential', 'round-robin']),
        v.description(
          'Default routing method to be used when a number is associated with the connection. Must be one of the routing method types or left blank, other values are not allowed.',
        ),
      ),
    ),
    default_secondary_ip_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The default secondary IP to use for the number. Only settable if the connection is\n              of IP authentication type. Value must be the ID of an authorized IP set on the connection.',
        ),
        v.metadata({ examples: ['192.168.0.0'] }),
      ),
    ),
    default_tertiary_ip_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The default tertiary IP to use for the number. Only settable if the connection is\n              of IP authentication type. Value must be the ID of an authorized IP set on the connection.',
        ),
        v.metadata({ examples: ['192.168.0.0'] }),
      ),
    ),
    dnis_number_format: v.optional(
      v.picklist(['+e164', 'e164', 'national', 'sip_username']),
      'e164',
    ),
    generate_ringback_tone: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Generate ringback tone through 183 session progress message with early media.',
      ),
    ),
    isup_headers_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When set, inbound phone calls will receive ISUP parameters via SIP headers. (Only when available and only when using TCP or TLS transport.)',
      ),
    ),
    prack_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Enable PRACK messages as defined in RFC3262.'),
    ),
    privacy_zone_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'By default, Telnyx does not send caller-id information when the caller has chosen to hide this information. When this option is enabled, Telnyx will send the SIP header Privacy:id plus the caller-id information so that the receiver side can choose when to hide it.',
      ),
    ),
    sip_compact_headers_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Defaults to true.'),
    ),
    sip_region: v.pipe(
      v.optional(v.picklist(['US', 'Europe', 'Australia']), 'US'),
      v.description(
        'Selects which `sip_region` to receive inbound calls from. If null, the default region (US) will be used.',
      ),
    ),
    sip_subdomain: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
        ),
      ),
    ),
    sip_subdomain_receive_settings: v.optional(
      v.pipe(
        v.picklist(['only_my_connections', 'from_anyone']),
        v.description(
          'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
        ),
      ),
    ),
    timeout_1xx_secs: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(120)), 3),
      v.description('Time(sec) before aborting if connection is not made.'),
    ),
    timeout_2xx_secs: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 90),
      v.description('Time(sec) before aborting if call is unanswered (min: 1, max: 600).'),
    ),
  }),
  v.metadata({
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
  }),
)

export type InboundIp = v.InferOutput<typeof InboundIpSchema>

export const InboundMessagePayloadSchema = v.pipe(
  v.partial(
    v.object({
      cc: v.array(
        v.partial(
          v.object({
            carrier: v.pipe(v.string(), v.description('The carrier of the receiver.')),
            line_type: v.pipe(
              v.picklist(['Wireline', 'Wireless', 'VoWiFi', 'VoIP', 'Pre-Paid Wireless', '']),
              v.description('The line-type of the receiver.'),
            ),
            phone_number: v.pipe(
              v.string(),
              v.description('Receiving address (+E.164 formatted phone number or short code).'),
            ),
            status: v.picklist([
              'queued',
              'sending',
              'sent',
              'delivered',
              'sending_failed',
              'delivery_failed',
              'delivery_unconfirmed',
            ]),
          }),
        ),
      ),
      completed_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Not used for inbound messages.'),
      ),
      cost: v.nullable(
        v.partial(
          v.object({
            amount: v.pipe(v.string(), v.description('The amount deducted from your account.')),
            currency: v.pipe(v.string(), v.description('The ISO 4217 currency identifier.')),
          }),
        ),
      ),
      direction: v.pipe(
        v.literal('inbound'),
        v.description(
          'The direction of the message. Inbound messages are sent to you whereas outbound messages are sent from you.',
        ),
        v.metadata({ examples: ['inbound'] }),
      ),
      encoding: v.pipe(v.string(), v.description('Encoding scheme used for the message body.')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description(
          'These errors may point at addressees when referring to unsuccessful/unconfirmed delivery statuses.',
        ),
      ),
      from: v.partial(
        v.object({
          carrier: v.pipe(v.string(), v.description('The carrier of the sender.')),
          line_type: v.pipe(
            v.picklist(['Wireline', 'Wireless', 'VoWiFi', 'VoIP', 'Pre-Paid Wireless', '']),
            v.description('The line-type of the sender.'),
          ),
          phone_number: v.pipe(
            v.string(),
            v.description(
              'Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short code).',
            ),
          ),
          status: v.picklist(['received', 'delivered']),
        }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
      ),
      media: v.array(
        v.partial(
          v.object({
            content_type: v.pipe(
              v.string(),
              v.description('The MIME type of the requested media.'),
            ),
            hash_sha256: v.pipe(
              v.pipe(v.string(), v.codePoints(32)),
              v.description('The SHA256 hash of the requested media.'),
            ),
            size: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The size of the requested media.'),
            ),
            url: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('The url of the media requested to be sent.'),
            ),
          }),
        ),
      ),
      messaging_profile_id: v.pipe(
        v.string(),
        v.description('Unique identifier for a messaging profile.'),
      ),
      parts: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
        v.description("Number of parts into which the message's body must be split."),
      ),
      received_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the message request was received.'),
      ),
      record_type: v.pipe(
        v.literal('message'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['message'] }),
      ),
      sent_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Not used for inbound messages.'),
      ),
      tags: v.pipe(v.array(v.string()), v.description('Tags associated with the resource.')),
      text: v.pipe(
        v.string(),
        v.description(
          'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
        ),
      ),
      to: v.array(
        v.partial(
          v.object({
            carrier: v.pipe(v.string(), v.description('The carrier of the receiver.')),
            line_type: v.pipe(
              v.picklist(['Wireline', 'Wireless', 'VoWiFi', 'VoIP', 'Pre-Paid Wireless', '']),
              v.description('The line-type of the receiver.'),
            ),
            phone_number: v.pipe(
              v.string(),
              v.description('Receiving address (+E.164 formatted phone number or short code).'),
            ),
            status: v.picklist([
              'queued',
              'sending',
              'sent',
              'delivered',
              'sending_failed',
              'delivery_failed',
              'delivery_unconfirmed',
              'webhook_delivered',
            ]),
          }),
        ),
      ),
      type: v.pipe(
        v.picklist(['SMS', 'MMS']),
        v.description("The type of message. This value can be either 'sms' or 'mms'."),
      ),
      valid_until: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Not used for inbound messages.'),
      ),
      webhook_failover_url: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description(
          'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
        ),
      ),
      webhook_url: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description('The URL where webhooks related to this message will be sent.'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type InboundMessagePayload = v.InferOutput<typeof InboundMessagePayloadSchema>

export const InboundMessageSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('message.received'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['message.received'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was created.'),
      ),
      payload: InboundMessagePayloadSchema,
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type InboundMessage = v.InferOutput<typeof InboundMessageSchema>

export const InboundMessageEventSchema = v.partial(v.object({ data: InboundMessageSchema }))

export type InboundMessageEvent = v.InferOutput<typeof InboundMessageEventSchema>

export const InventoryCoverageSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
      coverage_type: v.pipe(v.picklist(['number', 'block']), v.metadata({ examples: ['number'] })),
      group: v.pipe(v.string(), v.metadata({ examples: ['318'] })),
      group_type: v.pipe(v.string(), v.metadata({ examples: ['npa'] })),
      number_range: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      number_type: v.pipe(v.picklist(['did', 'toll-free']), v.metadata({ examples: ['did'] })),
      phone_number_type: v.pipe(
        v.picklist(['local', 'toll_free', 'national', 'landline', 'shared_cost', 'mobile']),
        v.metadata({ examples: ['local'] }),
      ),
      record_type: v.pipe(v.string(), v.metadata({ examples: ['inventory_coverage_group'] })),
    }),
  ),
  v.metadata({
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
  }),
)

export type InventoryCoverage = v.InferOutput<typeof InventoryCoverageSchema>

export const InventoryCoverageMetadataSchema = v.pipe(
  v.partial(
    v.object({
      total_results: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [25] })),
    }),
  ),
  v.metadata({ examples: [{ total_results: 25 }] }),
)

export type InventoryCoverageMetadata = v.InferOutput<typeof InventoryCoverageMetadataSchema>

export const IpSchema = v.pipe(
  v.object({
    connection_id: v.optional(
      v.pipe(
        v.string(),
        v.description('ID of the IP Connection to which this IP should be attached.'),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date indicating when the resource was created.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['1293384261075731499'] }),
      ),
    ),
    ip_address: v.optional(
      v.pipe(
        v.string(),
        v.description('IP adddress represented by this resource.'),
        v.metadata({ examples: ['192.168.0.0'] }),
      ),
    ),
    port: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 5060),
      v.description('Port to use when connecting to this IP.'),
      v.metadata({ examples: [5060] }),
    ),
    record_type: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['ip'] }),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date indicating when the resource was updated.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type Ip = v.InferOutput<typeof IpSchema>

export const IpConnectionSchema = v.pipe(
  v.object({
    active: v.optional(
      v.pipe(v.boolean(), v.description('Defaults to true'), v.metadata({ examples: [true] })),
    ),
    anchorsite_override: v.optional(AnchorsiteOverrideSchema),
    connection_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['string'] }))),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date indicating when the resource was created.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
    ),
    default_on_hold_comfort_noise_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
      ),
      v.metadata({ examples: [true] }),
    ),
    dtmf_type: v.optional(DtmfTypeSchema),
    encode_contact_header_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
      ),
      v.metadata({ examples: [true] }),
    ),
    encrypted_media: v.optional(EncryptedMediaSchema),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
    ),
    inbound: v.optional(InboundIpSchema),
    onnet_t38_passthrough_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
      ),
      v.metadata({ examples: [false] }),
    ),
    outbound: v.optional(OutboundIpSchema),
    record_type: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['ip_connection'] }),
      ),
    ),
    rtcp_settings: v.optional(ConnectionRtcpSettingsSchema),
    transport_protocol: v.pipe(
      v.optional(v.picklist(['UDP', 'TCP', 'TLS']), 'UDP'),
      v.description(
        'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
      ),
      v.metadata({ examples: ['UDP'] }),
    ),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date indicating when the resource was updated.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
    ),
    webhook_api_version: v.pipe(
      v.optional(v.picklist(['1', '2']), '1'),
      v.description('Determines which webhook format will be used, Telnyx API v1 or v2.'),
      v.metadata({ examples: ['1'] }),
    ),
    webhook_event_failover_url: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
      v.description(
        "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
      ),
      v.metadata({ examples: ['https://failover.example.com'] }),
    ),
    webhook_event_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        ),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
    webhook_timeout_secs: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30))), null),
      v.description('Specifies how many seconds to wait before timing out a webhook.'),
      v.metadata({ examples: [25] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type IpConnection = v.InferOutput<typeof IpConnectionSchema>

export const JoinConferenceRequestSchema = v.pipe(
  v.object({
    beep_enabled: v.optional(
      v.pipe(
        v.picklist(['always', 'never', 'on_enter', 'on_exit']),
        v.description(
          'Whether a beep sound should be played when the participant joins and/or leaves the conference. Can be used to override the conference-level setting.',
        ),
        v.metadata({ examples: ['on_exit'] }),
      ),
    ),
    call_control_id: v.pipe(
      v.string(),
      v.description('Unique identifier and token for controlling the call'),
      v.metadata({
        examples: [
          'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
        ],
      }),
    ),
    client_state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
    end_conference_on_exit: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the conference should end and all remaining participants be hung up after the participant leaves the conference. Defaults to "false".',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    hold: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the participant should be put on hold immediately after joining the conference. Defaults to "false".',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    hold_audio_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL of a file to be played to the participant when they are put on hold after joining the conference. hold_media_name and hold_audio_url cannot be used together in one request. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
        ),
        v.metadata({ examples: ['http://example.com/message.wav'] }),
      ),
    ),
    hold_media_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
        ),
        v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
      ),
    ),
    mute: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the participant should be muted immediately after joining the conference. Defaults to "false".',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    soft_end_conference_on_exit: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the conference should end after the participant leaves the conference. NOTE this doesn\'t hang up the other participants. Defaults to "false".',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    start_conference_on_enter: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the conference should be started after the participant joins the conference. Defaults to "false".',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    supervisor_role: v.optional(
      v.pipe(
        v.picklist(['barge', 'monitor', 'none', 'whisper']),
        v.description(
          'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
        ),
        v.metadata({ examples: ['whisper'] }),
      ),
    ),
    whisper_call_control_ids: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
        ),
        v.metadata({
          examples: [
            [
              'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
              'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
            ],
          ],
        }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type JoinConferenceRequest = v.InferOutput<typeof JoinConferenceRequestSchema>

export const LeaveConferenceRequestSchema = v.pipe(
  v.object({
    beep_enabled: v.optional(
      v.pipe(
        v.picklist(['always', 'never', 'on_enter', 'on_exit']),
        v.description(
          'Whether a beep sound should be played when the participant leaves the conference. Can be used to override the conference-level setting.',
        ),
        v.metadata({ examples: ['on_exit'] }),
      ),
    ),
    call_control_id: v.pipe(
      v.string(),
      v.description('Unique identifier and token for controlling the call'),
      v.metadata({ examples: ['f91269aa-61d1-417f-97b3-10e020e8bc47'] }),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
  }),
  v.metadata({
    examples: [{ beep_enabled: 'never', call_control_id: 'c46e06d7-b78f-4b13-96b6-c576af9640ff' }],
  }),
)

export type LeaveConferenceRequest = v.InferOutput<typeof LeaveConferenceRequestSchema>

export const LeaveQueueRequestSchema = v.pipe(
  v.partial(
    v.object({
      client_state: v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
      command_id: v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  }),
)

export type LeaveQueueRequest = v.InferOutput<typeof LeaveQueueRequestSchema>

export const LedgerBillingGroupReportSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was created.'),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
      ),
      organization_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Uniquely identifies the organization that owns the resource.'),
      ),
      record_type: v.pipe(
        v.literal('ledger_billing_group_report'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['ledger_billing_group_report'] }),
      ),
      report_url: v.pipe(
        v.nullable(v.string()),
        v.description('External url of the ledger billing group report, if the status is complete'),
      ),
      status: v.pipe(
        v.picklist(['pending', 'complete', 'failed', 'deleted']),
        v.description('Status of the ledger billing group report'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was updated.'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type LedgerBillingGroupReport = v.InferOutput<typeof LedgerBillingGroupReportSchema>

export const MetaSchema = v.partial(
  v.object({
    page_number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
    page_size: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [25] })),
    total_pages: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
    total_results: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [55] })),
  }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const ListVerificationsResponseSchema = v.object({
  data: v.array(VerificationSchema),
  meta: MetaSchema,
})

export type ListVerificationsResponse = v.InferOutput<typeof ListVerificationsResponseSchema>

export const VerifyProfileCallResponseSchema = v.object({
  default_call_timeout_secs: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 45),
    v.description('Must be less than default_verification_timeout_secs'),
    v.metadata({ examples: [30] }),
  ),
  default_verification_timeout_secs: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      ),
      v.metadata({ examples: [300] }),
    ),
  ),
  speech_template: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optionally sets a speech text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
      ),
      v.metadata({
        examples: ['Hello, this is the Acme Inc verification code you requested: {code}.'],
      }),
    ),
  ),
})

export type VerifyProfileCallResponse = v.InferOutput<typeof VerifyProfileCallResponseSchema>

export const VerifyProfileFlashcallResponseSchema = v.partial(
  v.object({
    default_verification_timeout_secs: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      ),
      v.metadata({ examples: [300] }),
    ),
  }),
)

export type VerifyProfileFlashcallResponse = v.InferOutput<
  typeof VerifyProfileFlashcallResponseSchema
>

export const VerifyProfilePSD2ResponseSchema = v.partial(
  v.object({
    default_verification_timeout_secs: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      ),
      v.metadata({ examples: [300] }),
    ),
  }),
)

export type VerifyProfilePSD2Response = v.InferOutput<typeof VerifyProfilePSD2ResponseSchema>

export const VerificationProfileRecordTypeSchema = v.pipe(
  v.literal('verification_profile'),
  v.description('The possible verification profile record types.'),
  v.metadata({ examples: ['verification_profile'] }),
)

export type VerificationProfileRecordType = v.InferOutput<
  typeof VerificationProfileRecordTypeSchema
>

export const VerifyProfileSMSResponseSchema = v.partial(
  v.object({
    default_verification_timeout_secs: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      ),
      v.metadata({ examples: [300] }),
    ),
    messaging_enabled: v.pipe(
      v.boolean(),
      v.description('Enables SMS text messaging for the Verify profile.'),
      v.metadata({ examples: [true] }),
    ),
    messaging_template: v.pipe(
      v.string(),
      v.description(
        'Optionally sets a messaging text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
      ),
      v.metadata({
        examples: ['Hello, this is the Acme Inc verification code you requested: {code}.'],
      }),
    ),
    rcs_enabled: v.pipe(
      v.boolean(),
      v.description('Enables RCS messaging for the Verify profile.'),
      v.metadata({ examples: [true] }),
    ),
    vsms_enabled: v.pipe(
      v.boolean(),
      v.description('Enables VSMS for the Verify profile.'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type VerifyProfileSMSResponse = v.InferOutput<typeof VerifyProfileSMSResponseSchema>

export const VerifyProfileWhatsappResponseSchema = v.partial(
  v.object({
    app_name: v.pipe(
      v.string(),
      v.description(
        'The name that identifies the application requesting 2fa in the verification message.',
      ),
      v.metadata({ examples: ['Example Secure App'] }),
    ),
    default_verification_timeout_secs: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      ),
      v.metadata({ examples: [300] }),
    ),
  }),
)

export type VerifyProfileWhatsappResponse = v.InferOutput<
  typeof VerifyProfileWhatsappResponseSchema
>

export const VerifyProfileResponseSchema = v.partial(
  v.object({
    call: VerifyProfileCallResponseSchema,
    created_at: v.pipe(v.string(), v.metadata({ examples: ['2020-09-14T17:03:32.965812'] })),
    flashcall: VerifyProfileFlashcallResponseSchema,
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
    ),
    language: v.pipe(v.string(), v.metadata({ examples: ['en-US'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['Test Profile'] })),
    psd2: VerifyProfilePSD2ResponseSchema,
    record_type: VerificationProfileRecordTypeSchema,
    sms: VerifyProfileSMSResponseSchema,
    updated_at: v.pipe(v.string(), v.metadata({ examples: ['2020-09-14T17:03:32.965812'] })),
    webhook_failover_url: v.pipe(
      v.string(),
      v.metadata({ examples: ['http://example.com/webhook/failover'] }),
    ),
    webhook_url: v.pipe(v.string(), v.metadata({ examples: ['http://example.com/webhook'] })),
    whatsapp: VerifyProfileWhatsappResponseSchema,
  }),
)

export type VerifyProfileResponse = v.InferOutput<typeof VerifyProfileResponseSchema>

export const ListVerifyProfilesResponseSchema = v.pipe(
  v.object({ data: v.array(VerifyProfileResponseSchema), meta: MetaSchema }),
  v.description('A paginated list of Verify profiles'),
)

export type ListVerifyProfilesResponse = v.InferOutput<typeof ListVerifyProfilesResponseSchema>

export const ManagedAccountBalanceSchema = v.pipe(
  v.partial(
    v.object({
      available_credit: v.pipe(
        v.string(),
        v.description('Available amount to spend (balance + credit limit)'),
        v.metadata({ examples: ['400.00'] }),
      ),
      balance: v.pipe(
        v.string(),
        v.description("The account's current balance."),
        v.metadata({ examples: ['300.00'] }),
      ),
      credit_limit: v.pipe(
        v.string(),
        v.description("The account's credit limit."),
        v.metadata({ examples: ['100.00'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('The ISO 4217 currency identifier.'),
        v.metadata({ examples: ['USD'] }),
      ),
      record_type: v.pipe(
        v.literal('balance'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['balance'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        available_credit: '400.00',
        balance: '300.00',
        credit_limit: '100.00',
        currency: 'USD',
        record_type: 'balance',
      },
    ],
  }),
)

export type ManagedAccountBalance = v.InferOutput<typeof ManagedAccountBalanceSchema>

export const ManagedAccountSchema = v.object({
  api_key: v.pipe(
    v.string(),
    v.description("The managed account's V2 API access key"),
    v.metadata({ examples: ['KEY0174227C1D16D1B180A8FF742AD37F70_1bA4vlJKHpZcJGaSXaadFu'] }),
  ),
  api_token: v.pipe(
    v.string(),
    v.description("The managed account's V1 API token"),
    v.metadata({ examples: ['x6oexQNHTs-fZ7-QsDMOeg'] }),
  ),
  api_user: v.pipe(
    v.string(),
    v.description("The manager account's email, which serves as the V1 API user identifier"),
    v.metadata({ examples: ['managed_account@example.com'] }),
  ),
  balance: v.optional(ManagedAccountBalanceSchema),
  created_at: v.pipe(
    v.string(),
    v.description('ISO 8601 formatted date indicating when the resource was created.'),
    v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
  ),
  email: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description("The managed account's email."),
    v.metadata({ examples: ['user@example.com'] }),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Uniquely identifies the managed account.'),
    v.metadata({ examples: ['f65ceda4-6522-4ad6-aede-98de83385123'] }),
  ),
  manager_account_id: v.pipe(
    v.string(),
    v.description('The ID of the manager account associated with the managed account.'),
    v.metadata({ examples: ['f65ceda4-6522-4ad6-aede-98de83385123'] }),
  ),
  organization_name: v.optional(
    v.pipe(
      v.string(),
      v.description('The organization the managed account is associated with.'),
      v.metadata({ examples: ['Example Company LLC'] }),
    ),
  ),
  record_type: v.pipe(
    v.literal('managed_account'),
    v.description('Identifies the type of the resource.'),
    v.metadata({ examples: ['managed_account'] }),
  ),
  updated_at: v.pipe(
    v.string(),
    v.description('ISO 8601 formatted date indicating when the resource was updated.'),
    v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
  ),
})

export type ManagedAccount = v.InferOutput<typeof ManagedAccountSchema>

export const MarkMessageAsReadRequestBodySchema = v.pipe(
  v.object({
    status: v.optional(v.string(), 'read'),
    whatsapp_user_id: v.pipe(
      v.string(),
      v.description("The user's WhatsApp ID."),
      v.metadata({ examples: ['15125551212'] }),
    ),
  }),
  v.metadata({ examples: [{ status: 'read', whatsapp_user_id: '15125551212' }] }),
)

export type MarkMessageAsReadRequestBody = v.InferOutput<typeof MarkMessageAsReadRequestBodySchema>

export const MdrDetailReportResponseSchema = v.partial(
  v.object({
    connections: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
    directions: v.array(v.picklist(['INBOUND', 'OUTBOUND'])),
    end_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
    filters: v.array(FilterSchema),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifies the resource'),
    ),
    profiles: v.pipe(v.string(), v.metadata({ examples: ['My profile'] })),
    record_type: v.pipe(v.string(), v.metadata({ examples: ['mdr_report'] })),
    record_types: v.array(v.picklist(['INCOMPLETE', 'COMPLETED', 'ERRORS'])),
    report_name: v.pipe(v.string(), v.metadata({ examples: ['report_name_8hvb45Gu'] })),
    report_url: v.pipe(
      v.string(),
      v.metadata({ examples: ['http://portal.telnyx.com/downloads/report_name_8hvb45Gu.csv'] }),
    ),
    start_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
    status: v.picklist(['PENDING', 'COMPLETE', 'FAILED', 'EXPIRED']),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
  }),
)

export type MdrDetailReportResponse = v.InferOutput<typeof MdrDetailReportResponseSchema>

export const MdrDeleteDetailReportResponseSchema = v.partial(
  v.object({ data: MdrDetailReportResponseSchema }),
)

export type MdrDeleteDetailReportResponse = v.InferOutput<
  typeof MdrDeleteDetailReportResponseSchema
>

export const MdrUsageRecordSchema = v.partial(
  v.object({
    carrier_passthrough_fee: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
    connection: v.pipe(v.string(), v.metadata({ examples: ['all'] })),
    cost: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
    currency: v.pipe(v.string(), v.metadata({ examples: ['USD'] })),
    delivered: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
    direction: v.pipe(v.string(), v.metadata({ examples: ['outbound'] })),
    message_type: v.pipe(v.string(), v.metadata({ examples: ['SMS'] })),
    parts: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
    product: v.pipe(v.string(), v.metadata({ examples: ['outbound'] })),
    profile_id: v.pipe(v.string(), v.metadata({ examples: ['All'] })),
    received: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
    sent: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
    tags: v.pipe(v.string(), v.metadata({ examples: ['All'] })),
    tn_type: v.pipe(v.string(), v.metadata({ examples: ['TF'] })),
  }),
)

export type MdrUsageRecord = v.InferOutput<typeof MdrUsageRecordSchema>

export const MdrUsageReportResponseSchema = v.partial(
  v.object({
    aggregation_type: v.picklist(['NO_AGGREGATION', 'PROFILE', 'TAGS']),
    connections: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
    end_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifies the resource'),
    ),
    profiles: v.pipe(v.string(), v.metadata({ examples: ['My profile'] })),
    record_type: v.pipe(v.string(), v.metadata({ examples: ['mdr_usage_report'] })),
    report_url: v.pipe(
      v.string(),
      v.metadata({ examples: ['http://portal.telnyx.com/downloads/report_name_8hvb45Gu.csv'] }),
    ),
    result: v.array(MdrUsageRecordSchema),
    start_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
    status: v.picklist(['PENDING', 'COMPLETE', 'FAILED', 'EXPIRED']),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
  }),
)

export type MdrUsageReportResponse = v.InferOutput<typeof MdrUsageReportResponseSchema>

export const MdrDeleteUsageReportsResponseSchema = v.partial(
  v.object({ data: MdrUsageReportResponseSchema }),
)

export type MdrDeleteUsageReportsResponse = v.InferOutput<
  typeof MdrDeleteUsageReportsResponseSchema
>

export const MdrDetailResponseSchema = v.partial(
  v.object({
    cld: v.pipe(
      v.string(),
      v.description('The destination number for a call, or the callee'),
      v.metadata({ examples: ['+1555123456'] }),
    ),
    cli: v.pipe(
      v.string(),
      v.description('The number associated with the person initiating the call, or the caller'),
      v.metadata({ examples: ['+1555123456'] }),
    ),
    cost: v.pipe(
      v.string(),
      v.description('Final cost. Cost is calculated as rate * parts'),
      v.metadata({ examples: ['0.1'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Message sent time'),
      v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
    ),
    currency: v.pipe(
      v.picklist(['AUD', 'CAD', 'EUR', 'GBP', 'USD']),
      v.description('Currency of the rate and cost'),
      v.metadata({ examples: ['USD'] }),
    ),
    direction: v.pipe(
      v.string(),
      v.description('Direction of message - inbound or outbound.'),
      v.metadata({ examples: ['outbound'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('Id of message detail record'),
      v.metadata({ examples: ['99b637f3-07fd-45ac-b9ca-b87208c24650'] }),
    ),
    message_type: v.pipe(
      v.picklist(['SMS', 'MMS']),
      v.description('Type of message'),
      v.metadata({ examples: ['SMS'] }),
    ),
    parts: v.pipe(
      v.number(),
      v.description(
        'Number of parts this message has. Max number of character is 160. If message contains more characters then that it will be broken down in multiple parts',
      ),
      v.metadata({ examples: [2] }),
    ),
    profile_name: v.pipe(
      v.string(),
      v.description(
        'Configured profile name. New profiles can be created and configured on Telnyx portal',
      ),
      v.metadata({ examples: ['configured-profile-name'] }),
    ),
    rate: v.pipe(
      v.string(),
      v.description('Rate applied to the message'),
      v.metadata({ examples: ['0.05'] }),
    ),
    record_type: v.pipe(v.string(), v.metadata({ examples: ['mdr_report'] })),
    status: v.pipe(
      v.picklist([
        'GW_TIMEOUT',
        'DELIVERED',
        'DLR_UNCONFIRMED',
        'DLR_TIMEOUT',
        'RECEIVED',
        'GW_REJECT',
        'FAILED',
      ]),
      v.description('Message status'),
      v.metadata({ examples: ['DELIVERED'] }),
    ),
  }),
)

export type MdrDetailResponse = v.InferOutput<typeof MdrDetailResponseSchema>

export const MdrGetDetailReportByIdResponseSchema = v.partial(
  v.object({ data: MdrDetailReportResponseSchema }),
)

export type MdrGetDetailReportByIdResponse = v.InferOutput<
  typeof MdrGetDetailReportByIdResponseSchema
>

export const MdrGetDetailReportResponseSchema = v.partial(
  v.object({ data: v.array(MdrDetailReportResponseSchema), meta: PaginationMetaSchema }),
)

export type MdrGetDetailReportResponse = v.InferOutput<typeof MdrGetDetailReportResponseSchema>

export const MdrGetDetailResponseSchema = v.partial(
  v.object({ data: v.array(MdrDetailResponseSchema), meta: PaginationMetaSchema }),
)

export type MdrGetDetailResponse = v.InferOutput<typeof MdrGetDetailResponseSchema>

export const MdrGetSyncUsageReportResponseSchema = v.partial(
  v.object({ data: MdrUsageReportResponseSchema }),
)

export type MdrGetSyncUsageReportResponse = v.InferOutput<
  typeof MdrGetSyncUsageReportResponseSchema
>

export const MdrGetUsageReportsByIdResponseSchema = v.partial(
  v.object({ data: MdrUsageReportResponseSchema }),
)

export type MdrGetUsageReportsByIdResponse = v.InferOutput<
  typeof MdrGetUsageReportsByIdResponseSchema
>

export const MdrGetUsageReportsResponseSchema = v.partial(
  v.object({ data: v.array(MdrUsageReportResponseSchema), meta: PaginationMetaSchema }),
)

export type MdrGetUsageReportsResponse = v.InferOutput<typeof MdrGetUsageReportsResponseSchema>

export const MessageBodySchema = v.object({
  message_body: v.optional(
    v.pipe(
      v.string(),
      v.description('Text of the message. This is available only for last 7 days'),
      v.metadata({ examples: ['This is message text'] }),
    ),
  ),
  record_type: v.pipe(
    v.optional(v.string(), 'message_body'),
    v.metadata({ examples: ['message_body'] }),
  ),
})

export type MessageBody = v.InferOutput<typeof MessageBodySchema>

export const MdrMessageBodyResponseSchema = v.partial(v.object({ data: MessageBodySchema }))

export type MdrMessageBodyResponse = v.InferOutput<typeof MdrMessageBodyResponseSchema>

export const MdrPostDetailReportRequestSchema = v.object({
  connections: v.optional(
    v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  ),
  directions: v.optional(v.array(v.picklist(['INBOUND', 'OUTBOUND']))),
  end_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
  ),
  filters: v.optional(v.array(FilterSchema)),
  include_message_body: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  profiles: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My profile'] }))),
  record_types: v.optional(v.array(v.picklist(['INCOMPLETE', 'COMPLETED', 'ERRORS']))),
  report_name: v.optional(v.string()),
  start_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
  ),
})

export type MdrPostDetailReportRequest = v.InferOutput<typeof MdrPostDetailReportRequestSchema>

export const MdrPostDetailReportResponseSchema = v.partial(
  v.object({ data: MdrDetailReportResponseSchema }),
)

export type MdrPostDetailReportResponse = v.InferOutput<typeof MdrPostDetailReportResponseSchema>

export const MdrPostUsageReportRequestSchema = v.object({
  aggregation_type: v.picklist(['NO_AGGREGATION', 'PROFILE', 'TAGS']),
  end_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
  ),
  profiles: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My profile'] }))),
  start_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
  ),
})

export type MdrPostUsageReportRequest = v.InferOutput<typeof MdrPostUsageReportRequestSchema>

export const MdrPostUsageReportsResponseSchema = v.partial(
  v.object({ data: MdrUsageReportResponseSchema }),
)

export type MdrPostUsageReportsResponse = v.InferOutput<typeof MdrPostUsageReportsResponseSchema>

export const MediaFeaturesSchema = v.pipe(
  v.object({
    accept_any_rtp_packets_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When enabled, Telnyx will accept RTP packets from any customer-side IP address and port, not just those to which Telnyx is sending RTP.',
      ),
    ),
    media_handling_mode: v.pipe(
      v.optional(v.picklist(['default', 'proxy']), 'default'),
      v.description(
        'Controls how media is handled for the phone number. default: media routed through Telnyx with transcode support. proxy: media routed through Telnyx with no transcode support.',
      ),
    ),
    rtp_auto_adjust_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'When RTP Auto-Adjust is enabled, the destination RTP address port will be automatically changed to match the source of the incoming RTP packets.',
      ),
    ),
    t38_fax_gateway_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Controls whether Telnyx will accept a T.38 re-INVITE for this phone number. Note that Telnyx will not send a T.38 re-INVITE; this option only controls whether one will be accepted.',
      ),
    ),
  }),
  v.description('The media features settings for a phone number.'),
  v.metadata({
    examples: [
      {
        accept_any_rtp_packets_enabled: true,
        media_handling_mode: 'default',
        rtp_auto_adjust_enabled: true,
        t38_fax_gateway_enabled: true,
      },
    ],
  }),
)

export type MediaFeatures = v.InferOutput<typeof MediaFeaturesSchema>

export const MediaRequestBodySchema = v.pipe(
  v.object({
    media_content_type: v.pipe(
      v.string(),
      v.description('The content-type of the uplaoded media.'),
    ),
    upload_file: v.pipe(v.file(), v.description('The media to store with WhatsApp.')),
    whatsapp_user_id: v.pipe(v.string(), v.description("The user's WhatsApp ID.")),
  }),
  v.description(''),
)

export type MediaRequestBody = v.InferOutput<typeof MediaRequestBodySchema>

export const MediaResourceSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date of when the media resource was created'),
        v.metadata({ examples: ['2019-01-23T18:10:02.574Z'] }),
      ),
      expires_at: v.pipe(
        v.string(),
        v.description(
          'ISO 8601 formatted date of when the media resource will expire and be deleted.',
        ),
        v.metadata({ examples: ['2020-01-23T18:10:02.574Z'] }),
      ),
      media_name: v.pipe(v.string(), v.description('Uniquely identifies a media resource.')),
      updated_at: v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date of when the media resource was last updated'),
        v.metadata({ examples: ['2019-01-23T18:10:02.574Z'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        created_at: '2019-01-23T18:10:02.574Z',
        expires_at: '2020-01-23T18:10:02.574Z',
        media_name: 'f5586561-8ff0-4291-a0ac-84fe544797bd',
        updated_at: '2019-01-23T18:10:02.574Z',
      },
    ],
  }),
)

export type MediaResource = v.InferOutput<typeof MediaResourceSchema>

export const MessageSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      record_type: v.pipe(
        v.literal('whatsapp_message_id'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(''),
  v.metadata({
    examples: [{ id: 'gBEGkYiEB1VXAglK1ZEqA1YKPrU', record_type: 'whatsapp_message_id' }],
  }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const MessagingFeatureSetSchema = v.pipe(
  v.nullable(
    v.object({
      domestic_two_way: v.pipe(
        v.boolean(),
        v.description('Send messages to and receive messages from numbers in the same country.'),
      ),
      international_inbound: v.pipe(
        v.boolean(),
        v.description('Receive messages from numbers in other countries.'),
      ),
      international_outbound: v.pipe(
        v.boolean(),
        v.description('Send messages to numbers in other countries.'),
      ),
    }),
  ),
  v.description(
    'The set of features available for a specific messaging use case (SMS or MMS). Features\ncan vary depending on the characteristics the phone number, as well as its current\nproduct configuration.\n',
  ),
  v.metadata({
    examples: [
      { domestic_two_way: true, international_inbound: false, international_outbound: true },
    ],
  }),
)

export type MessagingFeatureSet = v.InferOutput<typeof MessagingFeatureSetSchema>

export const MessagingHostedNumberOrderSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Resource unique identifier.'),
        v.metadata({ readOnly: true }),
      ),
      messaging_profile_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Automatically associate the number with this messaging profile ID when the order is complete.',
        ),
      ),
      phone_numbers: v.array(HostedNumberSchema),
      record_type: v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['messaging_hosted_number_order'], readOnly: true }),
      ),
      status: v.picklist(['failed', 'pending', 'successful']),
    }),
  ),
  v.metadata({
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
  }),
)

export type MessagingHostedNumberOrder = v.InferOutput<typeof MessagingHostedNumberOrderSchema>

export const MessagingProfileSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was created.'),
        v.metadata({ readOnly: true }),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('Specifies whether the messaging profile is enabled or not.'),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('A user friendly name for the messaging profile.')),
      number_pool_settings: NumberPoolSettingsSchema,
      record_type: v.pipe(
        v.literal('messaging_profile'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was updated.'),
        v.metadata({ readOnly: true }),
      ),
      url_shortener_settings: UrlShortenerSettingsSchema,
      v1_secret: v.pipe(
        v.string(),
        v.description('Secret used to authenticate with v1 endpoints.'),
      ),
      webhook_api_version: v.pipe(
        v.picklist(['1', '2', '2010-04-01']),
        v.description(
          'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
        ),
      ),
      webhook_failover_url: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description(
          'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
        ),
      ),
      webhook_url: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description('The URL where webhooks related to this messaging profile will be sent.'),
      ),
      whitelisted_destinations: v.pipe(
        v.nullable(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
              v.description('ISO 3166-1 alpha-2 country code.'),
            ),
          ),
        ),
        v.description(
          'Destinations to which the messaging profile is allowed to send. If set to `null`, all destinations will be allowed. Setting a value of `["*"]` has the equivalent effect. The elements in the list must be valid ISO 3166-1 alpha-2 country codes.',
        ),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type MessagingProfile = v.InferOutput<typeof MessagingProfileSchema>

export const MessagingProfileMessageTypeMetricsSchema = v.pipe(
  v.partial(
    v.object({
      delivered: v.pipe(
        v.number(),
        v.description('The number of outbound messages successfully delivered.'),
        v.metadata({ readOnly: true }),
      ),
      label: v.pipe(v.string(), v.description('The metric type.'), v.metadata({ readOnly: true })),
      outbound_error_ratio: v.pipe(
        v.number(),
        v.description('The ratio of outbound messages sent that resulted in errors.'),
        v.metadata({ readOnly: true }),
      ),
      received: v.pipe(
        v.number(),
        v.description('The number of inbound messages received.'),
        v.metadata({ readOnly: true }),
      ),
      sent: v.pipe(
        v.number(),
        v.description('The number of outbound messages sent.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({
    examples: [{ delivered: 990, errors: 0.01, label: 'longcode', received: 750, sent: 1000 }],
  }),
)

export type MessagingProfileMessageTypeMetrics = v.InferOutput<
  typeof MessagingProfileMessageTypeMetricsSchema
>

export const MessagingProfileDetailedMetricSchema = v.partial(
  v.object({
    metrics: v.array(MessagingProfileMessageTypeMetricsSchema),
    timestamp: v.pipe(
      v.string(),
      v.description('The timestamp of the aggregated data.'),
      v.metadata({ examples: ['2019-01-23T18:10:02.574Z'], readOnly: true }),
    ),
  }),
)

export type MessagingProfileDetailedMetric = v.InferOutput<
  typeof MessagingProfileDetailedMetricSchema
>

export const MessagingProfileHighLevelMetricsSchema = v.pipe(
  v.partial(
    v.object({
      inbound: v.partial(
        v.object({
          received: v.pipe(
            v.number(),
            v.description('The number of inbound messages received.'),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
      messaging_profile_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ readOnly: true }),
      ),
      outbound: v.partial(
        v.object({
          delivered: v.pipe(
            v.number(),
            v.description('The number of outbound messages successfully delivered.'),
            v.metadata({ readOnly: true }),
          ),
          error_ratio: v.pipe(
            v.number(),
            v.description('The ratio of messages sent that resulted in errors.'),
            v.metadata({ readOnly: true }),
          ),
          sent: v.pipe(
            v.number(),
            v.description('The number of outbound messages sent.'),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
      phone_numbers: v.pipe(
        v.number(),
        v.description('The number of phone numbers associated with the messaging profile.'),
        v.metadata({ readOnly: true }),
      ),
      record_type: v.pipe(
        v.literal('messaging_profile_metrics'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['messaging_profile_metrics'], readOnly: true }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        inbound: { received: 850 },
        messaging_profile_id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        outbound: { delivered: 990, errors: 0.01, sent: 1000 },
        phone_numbers: 250,
        record_type: 'messaging_profile_metrics',
      },
    ],
  }),
)

export type MessagingProfileHighLevelMetrics = v.InferOutput<
  typeof MessagingProfileHighLevelMetricsSchema
>

export const MessagingProfileDetailedMetricsSchema = v.pipe(
  v.partial(
    v.object({
      detailed: v.array(MessagingProfileDetailedMetricSchema),
      overview: MessagingProfileHighLevelMetricsSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type MessagingProfileDetailedMetrics = v.InferOutput<
  typeof MessagingProfileDetailedMetricsSchema
>

export const MessagingUrlDomainSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      record_type: v.string(),
      url_domain: v.string(),
      use_case: v.string(),
    }),
  ),
  v.metadata({
    examples: [
      {
        id: '464bd54e-a328-4b11-a131-28e6793cb6f2',
        record_type: 'messaging_url_domain',
        url_domain: 'http://example.com',
        use_case: 'test',
      },
    ],
  }),
)

export type MessagingUrlDomain = v.InferOutput<typeof MessagingUrlDomainSchema>

export const MetadataSchema = v.partial(
  v.object({
    page_number: v.pipe(
      v.number(),
      v.description('Current Page based on pagination settings (included when defaults are used.)'),
      v.metadata({ examples: [3] }),
    ),
    page_size: v.pipe(
      v.number(),
      v.description(
        'Number of results to return per page based on pagination settings (included when defaults are used.)',
      ),
      v.metadata({ examples: [1] }),
    ),
    total_pages: v.pipe(
      v.number(),
      v.description('Total number of pages based on pagination settings'),
      v.metadata({ examples: [13] }),
    ),
    total_results: v.pipe(
      v.number(),
      v.description('Total number of results'),
      v.metadata({ examples: [13] }),
    ),
  }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const MobileOperatorNetworkSchema = v.partial(
  v.object({
    country_code: v.pipe(
      v.string(),
      v.description('The mobile operator two-character (ISO 3166-1 alpha-2) origin country code.'),
      v.metadata({ examples: ['US'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifies the resource.'),
      v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'], readOnly: true }),
    ),
    mcc: v.pipe(
      v.string(),
      v.description(
        "MCC stands for Mobile Country Code. It's a three decimal digit that identifies a country.<br/><br/>\nThis code is commonly seen joined with a Mobile Network Code (MNC) in a tuple that allows identifying a carrier known as PLMN (Public Land Mobile Network) code.",
      ),
      v.metadata({ examples: ['310'] }),
    ),
    mnc: v.pipe(
      v.string(),
      v.description(
        "MNC stands for Mobile Network Code. It's a two to three decimal digits that identify a network.<br/><br/>\n This code is commonly seen joined with a Mobile Country Code (MCC) in a tuple that allows identifying a carrier known as PLMN (Public Land Mobile Network) code.",
      ),
      v.metadata({ examples: ['410'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The operator network name.'),
      v.metadata({ examples: ['AT&T Mobility (USACG)'] }),
    ),
    record_type: v.pipe(
      v.string(),
      v.description('Identifies the type of the resource.'),
      v.metadata({ examples: ['mobile_operator_network'], readOnly: true }),
    ),
    tadig: v.pipe(
      v.string(),
      v.description(
        'TADIG stands for Transferred Account Data Interchange Group. The TADIG code is a unique identifier for network operators in GSM mobile networks.',
      ),
      v.metadata({ examples: ['USACG'] }),
    ),
  }),
)

export type MobileOperatorNetwork = v.InferOutput<typeof MobileOperatorNetworkSchema>

export const MobileOperatorNetworkPreferencesRequestSchema = v.pipe(
  v.partial(
    v.object({
      mobile_operator_network_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The mobile operator network resource identification UUID.'),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
      priority: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'It determines what is the priority of a specific operator network that should be assumed by a SIM card when connecting to a network. The highest priority is 0, the second highest is 1 and so on.',
        ),
        v.metadata({ examples: [0] }),
      ),
    }),
  ),
  v.description(''),
)

export type MobileOperatorNetworkPreferencesRequest = v.InferOutput<
  typeof MobileOperatorNetworkPreferencesRequestSchema
>

export const MobileOperatorNetworksPreferencesRequestSchema = v.pipe(
  v.array(MobileOperatorNetworkPreferencesRequestSchema),
  v.description(
    'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
  ),
)

export type MobileOperatorNetworksPreferencesRequest = v.InferOutput<
  typeof MobileOperatorNetworksPreferencesRequestSchema
>

export const MoneySchema = v.partial(
  v.object({
    amount: v.pipe(v.string(), v.metadata({ examples: ['0.06'] })),
    currency: v.picklist(['AUD', 'CAD', 'EUR', 'GBP', 'USD']),
  }),
)

export type Money = v.InferOutput<typeof MoneySchema>

export const NewBillingGroupSchema = v.pipe(
  v.partial(v.object({ name: v.pipe(v.string(), v.description('A name for the billing group')) })),
  v.metadata({ examples: [{ name: 'string' }] }),
)

export type NewBillingGroup = v.InferOutput<typeof NewBillingGroupSchema>

export const NewLedgerBillingGroupReportSchema = v.pipe(
  v.partial(
    v.object({
      month: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Month of the ledger billing group report'),
        v.metadata({ examples: [10] }),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Year of the ledger billing group report'),
        v.metadata({ examples: [2019] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ month: 10, year: 2019 }] }),
)

export type NewLedgerBillingGroupReport = v.InferOutput<typeof NewLedgerBillingGroupReportSchema>

export const NotificationChannelSchema = v.pipe(
  v.partial(
    v.object({
      channel_destination: v.pipe(
        v.string(),
        v.description('The destination associated with the channel type.'),
        v.metadata({ examples: ['+13125550000'] }),
      ),
      channel_type_id: v.pipe(
        v.picklist(['sms', 'voice', 'email', 'webhook']),
        v.description('A Channel Type ID'),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was created.'),
        v.metadata({ examples: ['2019-10-15T10:07:15.527Z'], readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('A UUID.'),
        v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'], readOnly: true }),
      ),
      notification_profile_id: v.pipe(
        v.string(),
        v.description('A UUID reference to the associated Notification Profile.'),
        v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was updated.'),
        v.metadata({ examples: ['2019-10-15T10:07:15.527Z'], readOnly: true }),
      ),
    }),
  ),
  v.description('A Notification Channel'),
)

export type NotificationChannel = v.InferOutput<typeof NotificationChannelSchema>

export const NotificationEventSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was created.'),
        v.metadata({ examples: ['2019-10-15T10:07:15.527Z'] }),
      ),
      enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      id: v.pipe(
        v.string(),
        v.description('A UUID.'),
        v.metadata({ examples: ['d5c395cd-9864-4609-b5e2-3f9fd4ce201a'], readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('A human readable name.'),
        v.metadata({ examples: ['Emergency Number Dialed'] }),
      ),
      notification_category: v.pipe(v.string(), v.metadata({ examples: ['Calls'] })),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was updated.'),
        v.metadata({ examples: ['2019-10-15T10:07:15.527Z'] }),
      ),
    }),
  ),
  v.description('An object representing the available notifications.'),
)

export type NotificationEvent = v.InferOutput<typeof NotificationEventSchema>

export const NotificationEventConditionSchema = v.partial(
  v.object({
    allow_multiple_channels: v.pipe(
      v.boolean(),
      v.description(
        'Dictates whether a notification channel id needs to be provided when creating a notficiation setting.',
      ),
      v.metadata({ examples: [false] }),
    ),
    associated_record_type: v.pipe(
      v.picklist(['account', 'phone_number']),
      v.metadata({ examples: ['phone_number'] }),
    ),
    asynchronous: v.pipe(
      v.boolean(),
      v.description('Dictates whether a notification setting will take effect immediately.'),
      v.metadata({ examples: [true] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO 8601 formatted date indicating when the resource was created.'),
      v.metadata({ examples: ['2019-10-15T10:07:15.527Z'] }),
    ),
    description: v.pipe(
      v.string(),
      v.metadata({ examples: ['When emergency number dialed from phone number X'] }),
    ),
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    id: v.pipe(
      v.string(),
      v.description('A UUID.'),
      v.metadata({ examples: ['70c7c5cb-dce2-4124-accb-870d39dbe852'], readOnly: true }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['from phone number'] })),
    notification_event_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['d5c395cd-9864-4609-b5e2-3f9fd4ce201a'] }),
    ),
    parameters: v.array(
      v.partial(
        v.object({
          data_type: v.pipe(v.string(), v.metadata({ examples: ['string'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['phone_number'] })),
          optional: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    ),
    supported_channels: v.pipe(
      v.array(v.string()),
      v.description('Dictates the supported notification channel types that can be emitted.'),
      v.metadata({ examples: [['webhook', 'sms', 'email', 'voice']] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO 8601 formatted date indicating when the resource was updated.'),
      v.metadata({ examples: ['2019-10-15T10:07:15.527Z'] }),
    ),
  }),
)

export type NotificationEventCondition = v.InferOutput<typeof NotificationEventConditionSchema>

export const NotificationProfileSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was created.'),
        v.metadata({ examples: ['2019-10-15T10:07:15.527Z'], readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('A UUID.'),
        v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'], readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('A human readable name.')),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was updated.'),
        v.metadata({ examples: ['2019-10-15T10:07:15.527Z'], readOnly: true }),
      ),
    }),
  ),
  v.description('A Collection of Notification Channels'),
)

export type NotificationProfile = v.InferOutput<typeof NotificationProfileSchema>

export const NotificationSettingSchema = v.partial(
  v.object({
    associated_record_type: v.pipe(
      v.string(),
      v.metadata({ examples: ['phone_number'], readOnly: true }),
    ),
    associated_record_type_value: v.pipe(
      v.string(),
      v.metadata({ examples: ['+13125550000'], readOnly: true }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO 8601 formatted date indicating when the resource was created.'),
      v.metadata({ examples: ['2019-10-15T10:07:15.527Z'], readOnly: true }),
    ),
    id: v.pipe(
      v.string(),
      v.description('A UUID.'),
      v.metadata({ examples: ['8eb5b5f9-5893-423c-9f15-b487713d44d4'], readOnly: true }),
    ),
    notification_channel_id: v.pipe(
      v.string(),
      v.description('A UUID reference to the associated Notification Channel.'),
      v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] }),
    ),
    notification_event_condition_id: v.pipe(
      v.string(),
      v.description('A UUID reference to the associated Notification Event Condition.'),
      v.metadata({ examples: ['70c7c5cb-dce2-4124-accb-870d39dbe852'] }),
    ),
    notification_profile_id: v.pipe(
      v.string(),
      v.description('A UUID reference to the associated Notification Profile.'),
      v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] }),
    ),
    parameters: v.array(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['phone_number'] })),
          value: v.pipe(v.string(), v.metadata({ examples: ['+13125550000'] })),
        }),
      ),
    ),
    status: v.pipe(
      v.picklist([
        'enabled',
        'enable-received',
        'enable-pending',
        'enable-submtited',
        'delete-received',
        'delete-pending',
        'delete-submitted',
        'deleted',
      ]),
      v.description('Most preferences apply immediately; however, other may needs to propagate.'),
      v.metadata({ examples: ['enable-received'], readOnly: true }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO 8601 formatted date indicating when the resource was updated.'),
      v.metadata({ examples: ['2019-10-15T10:07:15.527Z'], readOnly: true }),
    ),
  }),
)

export type NotificationSetting = v.InferOutput<typeof NotificationSettingSchema>

export const NumberBlockOrderSchema = v.pipe(
  v.partial(
    v.object({
      connection_id: v.pipe(
        v.string(),
        v.description(
          'Identifies the connection associated to all numbers in the phone number block.',
        ),
        v.metadata({ examples: ['346789098765567'] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('An ISO 8901 datetime string denoting when the number order was created.'),
        v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
      ),
      customer_reference: v.pipe(
        v.string(),
        v.description('A customer reference string for customer look ups.'),
        v.metadata({ examples: ['MY REF 001'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true }),
      ),
      messaging_profile_id: v.pipe(
        v.string(),
        v.description(
          'Identifies the messaging profile associated to all numbers in the phone number block.',
        ),
        v.metadata({ examples: ['abc85f64-5717-4562-b3fc-2c9600'] }),
      ),
      phone_numbers_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The count of phone numbers in the number order.'),
        v.metadata({ examples: [1], readOnly: true }),
      ),
      range: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The phone number range included in the block.'),
        v.metadata({ examples: [10] }),
      ),
      record_type: v.pipe(
        v.string(),
        v.metadata({ examples: ['number_block_order'], readOnly: true }),
      ),
      requirements_met: v.pipe(
        v.boolean(),
        v.description('True if all requirements are met for every phone number, false otherwise.'),
        v.metadata({ examples: [true], readOnly: true }),
      ),
      starting_number: v.pipe(
        v.string(),
        v.description('Starting phone number block'),
        v.metadata({ examples: ['+19705555000'] }),
      ),
      status: v.pipe(
        v.picklist(['pending', 'success', 'failure']),
        v.description('The status of the order.'),
        v.metadata({ examples: ['success'], readOnly: true }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('An ISO 8901 datetime string for when the number order was updated.'),
        v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type NumberBlockOrder = v.InferOutput<typeof NumberBlockOrderSchema>

export const NumberHealthMetricsSchema = v.pipe(
  v.object({
    inbound_outbound_ratio: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The ratio of messages received to the number of messages sent.'),
    ),
    message_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of messages analyzed for the health metrics.'),
    ),
    spam_ratio: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The ratio of messages blocked for spam to the number of messages attempted.'),
    ),
    success_ratio: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'The ratio of messages sucessfully delivered to the number of messages attempted.',
      ),
    ),
  }),
  v.description(
    "High level health metrics about the number and it's messaging sending patterns.\n",
  ),
  v.metadata({
    examples: [{ inbound_outbound_ratio: 1, message_count: 10, spam_ratio: 10, success_ratio: 2 }],
  }),
)

export type NumberHealthMetrics = v.InferOutput<typeof NumberHealthMetricsSchema>

export const PortabilitySchema = v.partial(
  v.object({
    altspid: v.pipe(
      v.string(),
      v.description(
        'Alternative SPID (Service Provider ID). Often used when a carrier is using a number from another carrier',
      ),
      v.metadata({ examples: ['073H'] }),
    ),
    altspid_carrier_name: v.pipe(
      v.string(),
      v.description('Alternative service provider name'),
      v.metadata({ examples: ['Telnyx/4'] }),
    ),
    altspid_carrier_type: v.pipe(
      v.string(),
      v.description('Alternative service provider type'),
      v.metadata({ examples: ['3'] }),
    ),
    city: v.pipe(
      v.string(),
      v.description(
        'City name extracted from the locality in the Local Exchange Routing Guide (LERG) database',
      ),
      v.metadata({ examples: ['WAUKEGAN'] }),
    ),
    line_type: v.pipe(
      v.string(),
      v.description('Type of number'),
      v.metadata({ examples: ['voip'] }),
    ),
    lrn: v.pipe(
      v.string(),
      v.description('Local Routing Number, if assigned to the requested phone number'),
      v.metadata({ examples: ['2245701999'] }),
    ),
    ocn: v.pipe(
      v.string(),
      v.description(
        'Operating Company Name (OCN) as per the Local Exchange Routing Guide (LERG) database',
      ),
      v.metadata({ examples: ['073H'] }),
    ),
    ported_date: v.pipe(
      v.string(),
      v.description('ISO-formatted date when the requested phone number has been ported'),
      v.metadata({ examples: ['2017-10-20'] }),
    ),
    ported_status: v.pipe(
      v.picklist(['Y', 'N', '']),
      v.description('Indicates whether or not the requested phone number has been ported'),
      v.metadata({ examples: ['Y'] }),
    ),
    spid: v.pipe(
      v.string(),
      v.description('SPID (Service Provider ID)'),
      v.metadata({ examples: ['073H'] }),
    ),
    spid_carrier_name: v.pipe(
      v.string(),
      v.description('Service provider name'),
      v.metadata({ examples: ['Telnyx/4'] }),
    ),
    spid_carrier_type: v.pipe(
      v.string(),
      v.description('Service provider type'),
      v.metadata({ examples: ['3'] }),
    ),
    state: v.pipe(v.string(), v.metadata({ examples: ['Illinois'] })),
  }),
)

export type Portability = v.InferOutput<typeof PortabilitySchema>

export const NumberLookupRecordSchema = v.partial(
  v.object({
    caller_name: CallerNameSchema,
    carrier: CarrierSchema,
    country_code: v.pipe(
      v.string(),
      v.description('Region code that matches the specific country calling code'),
      v.metadata({ examples: ['US'] }),
    ),
    fraud: v.pipe(v.string(), v.description('Unused'), v.metadata({ examples: [null] })),
    national_format: v.pipe(
      v.string(),
      v.description(
        'Hyphen-separated national number, preceded by the national destination code (NDC), with a 0 prefix, if an NDC is found',
      ),
      v.metadata({ examples: ['(0312) 945-7420'] }),
    ),
    phone_number: v.pipe(
      v.string(),
      v.description('E164-formatted phone number'),
      v.metadata({ examples: ['+13129457420'] }),
    ),
    portability: PortabilitySchema,
    record_type: v.pipe(
      v.string(),
      v.description('Identifies the type of record'),
      v.metadata({ examples: ['number_lookup'] }),
    ),
  }),
)

export type NumberLookupRecord = v.InferOutput<typeof NumberLookupRecordSchema>

export const NumberOrderSchema = v.partial(
  v.object({
    billing_group_id: v.pipe(
      v.string(),
      v.description('Identifies the messaging profile associated with the phone number.'),
      v.metadata({ examples: ['abc85f64-5717-4562-b3fc-2c9600'] }),
    ),
    connection_id: v.pipe(
      v.string(),
      v.description('Identifies the connection associated with this phone number.'),
      v.metadata({ examples: ['346789098765567'] }),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('An ISO 8901 datetime string denoting when the number order was created.'),
      v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
    ),
    customer_reference: v.pipe(
      v.string(),
      v.description('A customer reference string for customer look ups.'),
      v.metadata({ examples: ['MY REF 001'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true }),
    ),
    messaging_profile_id: v.pipe(
      v.string(),
      v.description('Identifies the messaging profile associated with the phone number.'),
      v.metadata({ examples: ['abc85f64-5717-4562-b3fc-2c9600'] }),
    ),
    phone_numbers_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The count of phone numbers in the number order.'),
      v.metadata({ examples: [1], readOnly: true }),
    ),
    record_type: v.pipe(v.string(), v.metadata({ examples: ['number_order'], readOnly: true })),
    requirements_met: v.pipe(
      v.boolean(),
      v.description('True if all requirements are met for every phone number, false otherwise.'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    status: v.pipe(
      v.picklist(['pending', 'success', 'failure']),
      v.description('The status of the order.'),
      v.metadata({ readOnly: true }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('An ISO 8901 datetime string for when the number order was updated.'),
      v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
    ),
  }),
)

export type NumberOrder = v.InferOutput<typeof NumberOrderSchema>

export const NumberOrderBlockEventSchema = v.partial(v.object({ data: NumberBlockOrderSchema }))

export type NumberOrderBlockEvent = v.InferOutput<typeof NumberOrderBlockEventSchema>

export const NumberOrderDocumentSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.description(
          'An ISO 8901 datetime string denoting when the number order document was uploaded.',
        ),
        v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
      ),
      customer_reference: v.pipe(
        v.string(),
        v.description('A customer reference string for customer look ups.'),
        v.metadata({ examples: ['MY REF 001'] }),
      ),
      file_id: v.pipe(
        v.string(),
        v.description('The id of the file to associate as a number order document.'),
        v.metadata({ examples: ['1e3c5822-0362-4702-8e46-5a129f0d3976'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['387d1e31-a218-4375-8151-103f2d5e2d2c'], readOnly: true }),
      ),
      record_type: v.pipe(
        v.string(),
        v.metadata({ examples: ['number_order_document'], readOnly: true }),
      ),
      requirement_type: v.pipe(
        v.picklist(['address_proof', 'identification', 'reg_form']),
        v.metadata({ readOnly: true }),
      ),
      requirements_id: v.pipe(
        v.string(),
        v.description('Unique id for a requirement.'),
        v.metadata({ examples: ['36aaf27d-986b-493c-bd1b-de16af2e4292'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type NumberOrderDocument = v.InferOutput<typeof NumberOrderDocumentSchema>

export const NumberOrderPhoneNumberSchema = v.partial(
  v.object({
    country_code: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['dc8e4d67-33a0-4cbb-af74-7b58f05bd494'], readOnly: true }),
    ),
    order_request_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['dc8e4d67-33a0-4cbb-af74-7b58f05bd495'] }),
    ),
    phone_number: v.pipe(v.string(), v.metadata({ examples: ['+19705555098'] })),
    phone_number_type: v.pipe(
      v.picklist(['local', 'toll-free', 'mobile', 'national', 'shared-cost']),
      v.metadata({ examples: ['local'] }),
    ),
    record_type: v.pipe(
      v.string(),
      v.metadata({ examples: ['number_order_phone_number'], readOnly: true }),
    ),
    regulatory_requirements: v.array(PhoneNumberRegulatoryRequirementSchema),
    requirements_met: v.pipe(
      v.boolean(),
      v.description('True if all requirements are met for a phone number, false otherwise.'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    status: v.pipe(
      v.picklist(['pending', 'success', 'failure']),
      v.description('The status of the phone number in the order.'),
      v.metadata({ readOnly: true }),
    ),
    sub_number_order_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['dc8e4d67-33a0-4cbb-af74-7b58f05bd496'] }),
    ),
  }),
)

export type NumberOrderPhoneNumber = v.InferOutput<typeof NumberOrderPhoneNumberSchema>

export const NumberOrderWithPhoneNumbersSchema = v.intersect([
  NumberOrderSchema,
  v.partial(v.object({ phone_numbers: v.array(PhoneNumberSchema) })),
])

export type NumberOrderWithPhoneNumbers = v.InferOutput<typeof NumberOrderWithPhoneNumbersSchema>

export const NumberOrderedSchema = v.partial(
  v.object({
    event_type: v.pipe(
      v.string(),
      v.description('The type of event being delivered.'),
      v.metadata({ examples: ['number_order.complete'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifies the type of resource.'),
    ),
    occurred_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO 8601 formatted date indicating when the resource was created.'),
    ),
    payload: NumberOrderSchema,
    record_type: v.pipe(
      v.literal('event'),
      v.description('Identifies the type of the resource.'),
      v.metadata({ examples: ['event'] }),
    ),
  }),
)

export type NumberOrdered = v.InferOutput<typeof NumberOrderedSchema>

export const NumberOrderedEventSchema = v.partial(v.object({ data: NumberOrderedSchema }))

export type NumberOrderedEvent = v.InferOutput<typeof NumberOrderedEventSchema>

export const NumberReservationSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.description(
          'An ISO 8901 datetime string denoting when the numbers reservation was created.',
        ),
        v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
      ),
      customer_reference: v.pipe(
        v.string(),
        v.description('A customer reference string for customer look ups.'),
        v.metadata({ examples: ['MY REF 001'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true }),
      ),
      phone_numbers: v.array(ReservedPhoneNumberSchema),
      record_type: v.pipe(
        v.string(),
        v.metadata({ examples: ['number_reservation'], readOnly: true }),
      ),
      status: v.pipe(
        v.picklist(['pending', 'success', 'failure']),
        v.description('The status of the entire reservation.'),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('An ISO 8901 datetime string for when the number reservation was updated.'),
        v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type NumberReservation = v.InferOutput<typeof NumberReservationSchema>

export const OutboundMessagePayloadSchema = v.pipe(
  v.partial(
    v.object({
      completed_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the message was finalized.'),
      ),
      cost: v.nullable(
        v.partial(
          v.object({
            amount: v.pipe(v.string(), v.description('The amount deducted from your account.')),
            currency: v.pipe(v.string(), v.description('The ISO 4217 currency identifier.')),
          }),
        ),
      ),
      direction: v.pipe(
        v.literal('outbound'),
        v.description(
          'The direction of the message. Inbound messages are sent to you whereas outbound messages are sent from you.',
        ),
        v.metadata({ examples: ['outbound'] }),
      ),
      encoding: v.pipe(v.string(), v.description('Encoding scheme used for the message body.')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description(
          'These errors may point at addressees when referring to unsuccessful/unconfirmed delivery statuses.',
        ),
      ),
      from: v.partial(
        v.object({
          carrier: v.pipe(v.string(), v.description('The carrier of the receiver.')),
          line_type: v.pipe(
            v.picklist(['Wireline', 'Wireless', 'VoWiFi', 'VoIP', 'Pre-Paid Wireless', '']),
            v.description('The line-type of the receiver.'),
          ),
          phone_number: v.pipe(
            v.string(),
            v.description(
              'Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short code).',
            ),
          ),
        }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
      ),
      media: v.array(
        v.partial(
          v.object({
            content_type: v.pipe(
              v.nullable(v.string()),
              v.description('The MIME type of the requested media.'),
            ),
            sha256: v.pipe(
              v.nullable(v.string()),
              v.description('The SHA256 hash of the requested media.'),
            ),
            size: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('The size of the requested media.'),
            ),
            url: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('The url of the media requested to be sent.'),
            ),
          }),
        ),
      ),
      messaging_profile_id: v.pipe(
        v.string(),
        v.description('Unique identifier for a messaging profile.'),
      ),
      organization_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The id of the organization the messaging profile belongs to.'),
      ),
      parts: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
        v.description("Number of parts into which the message's body must be split."),
      ),
      received_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the message request was received.'),
      ),
      record_type: v.pipe(
        v.literal('message'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['message'] }),
      ),
      sent_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the message was sent.'),
      ),
      subject: v.pipe(v.nullable(v.string()), v.description('Subject of multimedia message')),
      tags: v.pipe(v.array(v.string()), v.description('Tags associated with the resource.')),
      text: v.pipe(
        v.string(),
        v.description(
          'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
        ),
      ),
      to: v.array(
        v.partial(
          v.object({
            carrier: v.pipe(v.string(), v.description('The carrier of the receiver.')),
            line_type: v.pipe(
              v.picklist(['Wireline', 'Wireless', 'VoWiFi', 'VoIP', 'Pre-Paid Wireless', '']),
              v.description('The line-type of the receiver.'),
            ),
            phone_number: v.pipe(
              v.string(),
              v.description('Receiving address (+E.164 formatted phone number or short code).'),
            ),
            status: v.pipe(
              v.picklist([
                'queued',
                'sending',
                'sent',
                'expired',
                'sending_failed',
                'delivery_unconfirmed',
                'delivered',
                'delivery_failed',
              ]),
              v.description('The delivery status of the message.'),
            ),
          }),
        ),
      ),
      type: v.pipe(v.picklist(['SMS', 'MMS']), v.description('The type of message.')),
      valid_until: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          "Message must be out of the queue by this time or else it will be discarded and marked as 'sending_failed'. Once the message moves out of the queue, this field will be nulled",
        ),
      ),
      webhook_failover_url: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description(
          'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
        ),
      ),
      webhook_url: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description('The URL where webhooks related to this message will be sent.'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type OutboundMessagePayload = v.InferOutput<typeof OutboundMessagePayloadSchema>

export const OutboundMessageSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.picklist(['message.sent', 'message.finalized']),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['message.sent'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was created.'),
      ),
      payload: OutboundMessagePayloadSchema,
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type OutboundMessage = v.InferOutput<typeof OutboundMessageSchema>

export const OutboundMessageEventSchema = v.partial(
  v.object({
    data: OutboundMessageSchema,
    meta: v.partial(
      v.object({
        attempt: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of attempts to deliver the webhook event.'),
          v.metadata({ examples: [1] }),
        ),
        delivered_to: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The webhook URL the event was delivered to.'),
          v.metadata({ examples: ['https://www.example.com/hooks'] }),
        ),
      }),
    ),
  }),
)

export type OutboundMessageEvent = v.InferOutput<typeof OutboundMessageEventSchema>

export const OutboundVoiceProfileSchema = v.pipe(
  v.object({
    billing_group_id: v.pipe(
      v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        null,
      ),
      v.description(
        'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
      ),
      v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
    ),
    call_recording: v.optional(OutboundCallRecordingSchema),
    concurrent_call_limit: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Must be no more than your global concurrent call limit. Null means no limit.',
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    connections_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Amount of connections associated with this outbound voice profile.'),
        v.metadata({ examples: [12] }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date-time indicating when the resource was created.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
    ),
    daily_spend_limit: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
        ),
        v.metadata({ examples: ['100.00'] }),
      ),
    ),
    daily_spend_limit_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
      ),
      v.metadata({ examples: [true] }),
    ),
    enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
      ),
      v.metadata({ examples: [true] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the resource.'),
        v.metadata({ examples: ['1293384261075731499'] }),
      ),
    ),
    max_destination_rate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
        ),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3)),
      v.description('A user-supplied name to help with organization.'),
      v.metadata({ examples: ['office'] }),
    ),
    record_type: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['outbound_voice_profile'] }),
      ),
    ),
    service_plan: v.optional(ServicePlanSchema),
    tags: v.optional(v.pipe(v.array(v.string()), v.metadata({ examples: [['office-profile']] }))),
    traffic_type: v.optional(TrafficTypeSchema),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date-time indicating when the resource was updated.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
    ),
    usage_payment_method: v.optional(UsagePaymentMethodSchema),
    whitelisted_destinations: v.pipe(
      v.optional(v.array(v.string()), ['US', 'CA']),
      v.description(
        'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
      ),
      v.metadata({ examples: [['US', 'BR', 'AU']] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type OutboundVoiceProfile = v.InferOutput<typeof OutboundVoiceProfileSchema>

export const PaginationMetaSimpleSchema = v.partial(
  v.object({
    page_number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
    page_size: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [25] })),
    total_pages: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
    total_results: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [55] })),
  }),
)

export type PaginationMetaSimple = v.InferOutput<typeof PaginationMetaSimpleSchema>

export const ParticipantSchema = v.pipe(
  v.object({
    call_control_id: v.pipe(
      v.string(),
      v.description('Call Control ID associated with the partiipant of the conference'),
      v.metadata({
        examples: [
          'v2:v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ',
        ],
      }),
    ),
    call_leg_id: v.pipe(
      v.string(),
      v.description('Uniquely identifies the call leg associated with the participant'),
      v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
    ),
    conference: v.pipe(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('Uniquely identifies the conference'),
            v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name of the conference'),
            v.metadata({ examples: ['All hands meeting'] }),
          ),
        }),
      ),
      v.description('Info about the conference that the participant is in'),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date of when the participant was created'),
      v.metadata({ examples: ['2019-01-23T18:10:02.574Z'] }),
    ),
    end_conference_on_exit: v.pipe(
      v.boolean(),
      v.description(
        'Whether the conference will end and all remaining participants be hung up after the participant leaves the conference.',
      ),
      v.metadata({ examples: [true] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('Uniquely identifies the participant'),
      v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
    ),
    muted: v.pipe(
      v.boolean(),
      v.description('Whether the participant is muted.'),
      v.metadata({ examples: [true] }),
    ),
    on_hold: v.pipe(
      v.boolean(),
      v.description('Whether the participant is put on_hold.'),
      v.metadata({ examples: [true] }),
    ),
    record_type: v.pipe(v.literal('participant'), v.metadata({ examples: ['participant'] })),
    soft_end_conference_on_exit: v.pipe(
      v.boolean(),
      v.description('Whether the conference will end after the participant leaves the conference.'),
      v.metadata({ examples: [true] }),
    ),
    status: v.pipe(
      v.picklist(['joining', 'joined', 'left']),
      v.description(
        'The status of the participant with respect to the lifecycle within the conference',
      ),
      v.metadata({ examples: ['joining'] }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date of when the participant was last updated'),
      v.metadata({ examples: ['2019-01-23T18:10:02.574Z'] }),
    ),
    whisper_call_control_ids: v.pipe(
      v.array(v.string()),
      v.description('Array of unique call_control_ids the participant can whisper to..'),
      v.metadata({
        examples: [
          [
            'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
            'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
          ],
        ],
      }),
    ),
  }),
  v.metadata({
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
  }),
)

export type Participant = v.InferOutput<typeof ParticipantSchema>

export const PauseRecordingRequestSchema = v.partial(
  v.object({
    client_state: v.pipe(
      v.string(),
      v.description(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
    ),
    command_id: v.pipe(
      v.string(),
      v.description(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
      v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
    ),
  }),
)

export type PauseRecordingRequest = v.InferOutput<typeof PauseRecordingRequestSchema>

export const PhoneNumberBlocksJobFailedOperationSchema = v.partial(
  v.object({
    errors: v.array(ErrorSchema),
    id: v.pipe(v.string(), v.description("The phone number's ID")),
    phone_number: v.pipe(
      v.pipe(v.string(), v.regex(/^\+[1-9]\d{6,14}$/)),
      v.description('The phone number in e164 format.'),
    ),
  }),
)

export type PhoneNumberBlocksJobFailedOperation = v.InferOutput<
  typeof PhoneNumberBlocksJobFailedOperationSchema
>

export const PhoneNumberBlocksJobSuccessfulOperationSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description("The phone number's ID")),
    phone_number: v.pipe(
      v.pipe(v.string(), v.regex(/^\+[1-9]\d{6,14}$/)),
      v.description('The phone number in e164 format.'),
    ),
  }),
)

export type PhoneNumberBlocksJobSuccessfulOperation = v.InferOutput<
  typeof PhoneNumberBlocksJobSuccessfulOperationSchema
>

export const PhoneNumberBlocksJobSchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date indicating when the resource was created.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    etc: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'ISO 8601 formatted date indicating when the estimated time of completion of the background job.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    failed_operations: v.optional(
      v.pipe(v.array(PhoneNumberBlocksJobFailedOperationSchema), v.metadata({ readOnly: true })),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the resource.'),
        v.metadata({ examples: ['42587e44-3a3e-46de-9255-0c9a7a1d1ec7'], readOnly: true }),
      ),
    ),
    record_type: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['phone_number_block_job'], readOnly: true }),
      ),
    ),
    status: v.pipe(
      v.optional(v.picklist(['pending', 'in_progress', 'completed', 'failed']), 'pending'),
      v.description('Indicates the completion status of the background operation.'),
      v.metadata({ examples: ['pending'], readOnly: true }),
    ),
    successful_operations: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            PhoneNumberBlocksJobSuccessfulOperationSchema,
            v.description('The phone numbers successfully updated.'),
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.literal('delete_phone_number_block'),
        v.description('Identifies the type of the background job.'),
        v.metadata({ examples: ['delete_phone_number_block'], readOnly: true }),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date indicating when the resource was updated.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type PhoneNumberBlocksJob = v.InferOutput<typeof PhoneNumberBlocksJobSchema>

export const PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema = v.pipe(
  v.object({ phone_number_block_id: v.string() }),
  v.metadata({ examples: [{ phone_number_block_id: 'f3946371-7199-4261-9c3d-81a0d7935146' }] }),
)

export type PhoneNumberBlocksJobDeletePhoneNumberBlockRequest = v.InferOutput<
  typeof PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema
>

export const PhoneNumberDeletedDetailedSchema = v.pipe(
  v.object({
    billing_group_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the billing group associated with the phone number.'),
      ),
    ),
    call_forwarding_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Indicates if call forwarding will be enabled for this number if forwards_to and forwarding_type are filled in. Defaults to true for backwards compatibility with APIV1 use of numbers endpoints.',
      ),
      v.metadata({ readOnly: true }),
    ),
    call_recording_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates whether call recording is enabled for this number.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    caller_id_name_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates whether caller ID is enabled for this number.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    cnam_listing_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates whether a CNAM listing is enabled for this number.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    connection_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the connection associated with the phone number.'),
      ),
    ),
    connection_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The user-assigned name of the connection to be associated with this phone number.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'ISO 8601 formatted date indicating when the time it took to activate after the purchase.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    customer_reference: v.optional(
      v.pipe(
        v.string(),
        v.description('A customer reference string for customer look ups.'),
        v.metadata({ examples: ['MY REF 001'] }),
      ),
    ),
    emergency_address_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the emergency address associated with the phone number.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    emergency_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates whether emergency services are enabled for this number.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    external_pin: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, Telnyx will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
        ),
      ),
    ),
    id: v.optional(IntIdSchema),
    messaging_profile_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the messaging profile associated with the phone number.'),
      ),
    ),
    messaging_profile_name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the messaging profile associated with the phone number.'),
        v.metadata({ examples: ['regional-customers'] }),
      ),
    ),
    number_level_routing: v.pipe(
      v.optional(v.picklist(['enabled', 'disabled']), 'enabled'),
      v.description(
        'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
      ),
    ),
    phone_number: v.optional(
      v.pipe(
        v.string(),
        v.description('The +E.164-formatted phone number associated with this record.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    phone_number_type: v.optional(
      v.pipe(
        v.picklist(['longcode', 'tollfree']),
        v.description("The phone number's type."),
        v.metadata({ readOnly: true }),
      ),
    ),
    purchased_at: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'ISO 8601 formatted date indicating the time the request was made to purchase the number.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    record_type: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['phone_number'], readOnly: true }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist([
          'purchase-pending',
          'purchase-failed',
          'port-pending',
          'port-failed',
          'active',
          'deleted',
          'emergency-only',
          'ported-out',
          'port-out-pending',
        ]),
        v.description("The phone number's current status."),
        v.metadata({ readOnly: true }),
      ),
    ),
    t38_fax_gateway_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates whether T38 Fax Gateway for inbound calls to this number.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('A list of user-assigned tags to help manage the phone number.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date indicating when the resource was updated.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type PhoneNumberDeletedDetailed = v.InferOutput<typeof PhoneNumberDeletedDetailedSchema>

export const PhoneNumberDetailedSchema = v.pipe(
  v.object({
    billing_group_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the billing group associated with the phone number.'),
      ),
    ),
    call_forwarding_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Indicates if call forwarding will be enabled for this number if forwards_to and forwarding_type are filled in. Defaults to true for backwards compatibility with APIV1 use of numbers endpoints.',
      ),
      v.metadata({ readOnly: true }),
    ),
    call_recording_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates whether call recording is enabled for this number.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    caller_id_name_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates whether caller ID is enabled for this number.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    cnam_listing_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates whether a CNAM listing is enabled for this number.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    connection_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the connection associated with the phone number.'),
      ),
    ),
    connection_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The user-assigned name of the connection to be associated with this phone number.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date indicating when the resource was created.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    customer_reference: v.optional(
      v.pipe(
        v.string(),
        v.description('A customer reference string for customer look ups.'),
        v.metadata({ examples: ['MY REF 001'] }),
      ),
    ),
    emergency_address_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the emergency address associated with the phone number.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    emergency_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates whether emergency services are enabled for this number.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    external_pin: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, Telnyx will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
        ),
      ),
    ),
    id: v.optional(IntIdSchema),
    messaging_profile_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the messaging profile associated with the phone number.'),
      ),
    ),
    messaging_profile_name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the messaging profile associated with the phone number.'),
        v.metadata({ examples: ['regional-customers'] }),
      ),
    ),
    number_level_routing: v.pipe(
      v.optional(v.picklist(['enabled', 'disabled']), 'enabled'),
      v.description(
        'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
      ),
    ),
    phone_number: v.optional(
      v.pipe(
        v.string(),
        v.description('The +E.164-formatted phone number associated with this record.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    phone_number_type: v.optional(
      v.pipe(
        v.picklist(['longcode', 'tollfree']),
        v.description("The phone number's type."),
        v.metadata({ readOnly: true }),
      ),
    ),
    purchased_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date indicating when the resource was purchased.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    record_type: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['phone_number'], readOnly: true }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist([
          'purchase-pending',
          'purchase-failed',
          'port-pending',
          'port-failed',
          'active',
          'deleted',
          'emergency-only',
          'ported-out',
          'port-out-pending',
        ]),
        v.description("The phone number's current status."),
        v.metadata({ readOnly: true }),
      ),
    ),
    t38_fax_gateway_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates whether T38 Fax Gateway for inbound calls to this number.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('A list of user-assigned tags to help manage the phone number.'),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type PhoneNumberDetailed = v.InferOutput<typeof PhoneNumberDetailedSchema>

export const PhoneNumberEnableEmergencyRequestSchema = v.pipe(
  v.object({
    emergency_address_id: v.pipe(
      v.string(),
      v.description('Identifies the address to be used with emergency services.'),
    ),
    emergency_enabled: v.pipe(
      v.boolean(),
      v.description('Indicates whether to enable emergency services on this number.'),
    ),
  }),
  v.metadata({ examples: [{ emergency_address_id: '53829456729313', emergency_enabled: true }] }),
)

export type PhoneNumberEnableEmergencyRequest = v.InferOutput<
  typeof PhoneNumberEnableEmergencyRequestSchema
>

export const PhoneNumberWithMessagingSettingsSchema = v.pipe(
  v.partial(
    v.object({
      country_code: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
        v.description('ISO 3166-1 alpha-2 country code.'),
        v.metadata({ examples: ['US'], readOnly: true }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was created.'),
        v.metadata({ readOnly: true }),
      ),
      eligible_messaging_products: v.pipe(
        v.array(v.string()),
        v.description('The messaging products that this number can be registered to use'),
        v.metadata({ readOnly: true }),
      ),
      features: v.pipe(
        v.partial(v.object({ mms: MessagingFeatureSetSchema, sms: MessagingFeatureSetSchema })),
        v.metadata({ readOnly: true }),
      ),
      health: NumberHealthMetricsSchema,
      id: v.pipe(
        v.string(),
        v.description('Identifies the type of resource.'),
        v.metadata({ readOnly: true }),
      ),
      messaging_product: v.pipe(
        v.string(),
        v.description('The messaging product that the number is registered to use'),
        v.metadata({ examples: ['P2P'] }),
      ),
      messaging_profile_id: v.pipe(
        v.nullable(v.string()),
        v.description('Unique identifier for a messaging profile.'),
      ),
      phone_number: v.pipe(
        v.pipe(v.string(), v.regex(/^\+[1-9]\d{6,14}$/)),
        v.description('+E.164 formatted phone number.'),
        v.metadata({ readOnly: true }),
      ),
      record_type: v.pipe(
        v.picklist(['messaging_phone_number', 'messaging_settings']),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['messaging_settings'], readOnly: true }),
      ),
      traffic_type: v.pipe(
        v.string(),
        v.description(
          'The messaging traffic or use case for which the number is currently configured.',
        ),
        v.metadata({ examples: ['P2P'], readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['long-code', 'toll-free', 'short-code', 'longcode', 'tollfree', 'shortcode']),
        v.description('The type of the phone number'),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type PhoneNumberWithMessagingSettings = v.InferOutput<
  typeof PhoneNumberWithMessagingSettingsSchema
>

export const PhoneNumberWithVoiceSettingsSchema = v.pipe(
  v.object({
    call_forwarding: v.optional(CallForwardingSchema),
    call_recording: v.optional(CallRecordingSchema),
    cnam_listing: v.optional(CnamListingSchema),
    connection_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the connection associated with this phone number.'),
        v.metadata({ examples: ['1d0e6cb8-8668-462e-94c6-49ae0f0ed48b'] }),
      ),
    ),
    customer_reference: v.optional(
      v.pipe(
        v.string(),
        v.description('A customer reference string for customer look ups.'),
        v.metadata({ examples: ['MY REF 001'] }),
      ),
    ),
    emergency: v.optional(EmergencySettingsSchema),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['1293384261075731499'], readOnly: true }),
      ),
    ),
    media_features: v.optional(MediaFeaturesSchema),
    phone_number: v.optional(
      v.pipe(
        v.string(),
        v.description('The phone number in +E164 format.'),
        v.metadata({ examples: ['+13035551234'], readOnly: true }),
      ),
    ),
    record_type: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['voice_settings'], readOnly: true }),
      ),
    ),
    tech_prefix_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Controls whether a tech prefix is enabled for this phone number.'),
      v.metadata({ examples: [false] }),
    ),
    translated_number: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'This field allows you to rewrite the destination number of an inbound call before the call is routed to you. The value of this field may be any alphanumeric value, and the value will replace the number originally dialed.',
      ),
      v.metadata({ examples: ['+13035559999'] }),
    ),
    usage_payment_method: v.pipe(
      v.optional(v.picklist(['pay-per-minute', 'channel']), 'pay-per-minute'),
      v.description(
        'Controls whether a number is billed per minute or uses your concurrent channels.',
      ),
      v.metadata({ examples: ['pay-per-minute'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type PhoneNumberWithVoiceSettings = v.InferOutput<typeof PhoneNumberWithVoiceSettingsSchema>

export const PhoneNumbersBulkUpdateErrorSchema = v.partial(
  v.object({
    errors: v.array(ErrorSchema),
    phone_number: v.pipe(
      v.pipe(v.string(), v.regex(/^\+[1-9]\d{6,14}$/)),
      v.description('The phone number in e164 format.'),
    ),
  }),
)

export type PhoneNumbersBulkUpdateError = v.InferOutput<typeof PhoneNumbersBulkUpdateErrorSchema>

export const PhoneNumbersJobFailedOperationSchema = v.partial(
  v.object({
    errors: v.array(ErrorSchema),
    id: v.pipe(v.string(), v.description("The phone number's ID")),
    phone_number: v.pipe(
      v.pipe(v.string(), v.regex(/^\+[1-9]\d{6,14}$/)),
      v.description('The phone number in e164 format.'),
    ),
  }),
)

export type PhoneNumbersJobFailedOperation = v.InferOutput<
  typeof PhoneNumbersJobFailedOperationSchema
>

export const PhoneNumbersJobPendingOperationSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description("The phone number's ID")),
    phone_number: v.pipe(
      v.pipe(v.string(), v.regex(/^\+[1-9]\d{6,14}$/)),
      v.description('The phone number in e164 format.'),
    ),
  }),
)

export type PhoneNumbersJobPendingOperation = v.InferOutput<
  typeof PhoneNumbersJobPendingOperationSchema
>

export const PhoneNumbersJobSuccessfulOperationSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description("The phone number's ID")),
    phone_number: v.pipe(
      v.pipe(v.string(), v.regex(/^\+[1-9]\d{6,14}$/)),
      v.description('The phone number in e164 format.'),
    ),
  }),
)

export type PhoneNumbersJobSuccessfulOperation = v.InferOutput<
  typeof PhoneNumbersJobSuccessfulOperationSchema
>

export const PhoneNumbersJobSchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date indicating when the resource was created.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    etc: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'ISO 8601 formatted date indicating when the estimated time of completion of the background job.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    failed_operations: v.optional(
      v.pipe(v.array(PhoneNumbersJobFailedOperationSchema), v.metadata({ readOnly: true })),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the resource.'),
        v.metadata({ examples: ['42587e44-3a3e-46de-9255-0c9a7a1d1ec7'], readOnly: true }),
      ),
    ),
    pending_operations: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            PhoneNumbersJobPendingOperationSchema,
            v.description(
              'The phone numbers pending confirmation on update results. Entries in this list are transient, and will be moved to either successful_operations or failed_operations once the processing is done.',
            ),
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    record_type: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['phone_numbers_job'], readOnly: true }),
      ),
    ),
    status: v.pipe(
      v.optional(
        v.picklist(['pending', 'in_progress', 'completed', 'failed', 'expired']),
        'pending',
      ),
      v.description('Indicates the completion status of the background update.'),
      v.metadata({ examples: ['pending'], readOnly: true }),
    ),
    successful_operations: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            PhoneNumbersJobSuccessfulOperationSchema,
            v.description('The phone numbers successfully updated.'),
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.picklist(['update_emergency_settings', 'delete_phone_numbers', 'update_phone_numbers']),
        v.description('Identifies the type of the background job.'),
        v.metadata({ examples: ['update_emergency_settings'], readOnly: true }),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date indicating when the resource was updated.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type PhoneNumbersJob = v.InferOutput<typeof PhoneNumbersJobSchema>

export const PhoneNumbersJobDeletePhoneNumbersRequestSchema = v.pipe(
  v.object({
    phone_numbers: v.array(
      v.pipe(v.string(), v.description('The phone numbers or IDs to be updated.')),
    ),
  }),
  v.metadata({ examples: [{ phone_numbers: ['+19705555098', '+19715555098', '32873127836'] }] }),
)

export type PhoneNumbersJobDeletePhoneNumbersRequest = v.InferOutput<
  typeof PhoneNumbersJobDeletePhoneNumbersRequestSchema
>

export const PhoneNumbersJobUpdateEmergencySettingsRequestSchema = v.pipe(
  v.object({
    emergency_address_id: v.pipe(
      v.string(),
      v.description('Identifies the address to be used with emergency services.'),
    ),
    emergency_enabled: v.pipe(
      v.boolean(),
      v.description('Indicates whether to enable emergency services on this number.'),
    ),
    phone_numbers: v.array(
      v.pipe(v.string(), v.description('The phone numbers or IDs to be updated.')),
    ),
  }),
  v.metadata({
    examples: [
      {
        emergency_address_id: '53829456729313',
        emergency_enabled: true,
        phone_numbers: ['+19705555098', '+19715555098', '32873127836'],
      },
    ],
  }),
)

export type PhoneNumbersJobUpdateEmergencySettingsRequest = v.InferOutput<
  typeof PhoneNumbersJobUpdateEmergencySettingsRequestSchema
>

export const PhoneNumbersJobUpdatePhoneNumbersRequestSchema = v.pipe(
  v.object({
    billing_group_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the billing group associated with the phone number.'),
      ),
    ),
    connection_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the connection associated with the phone number.'),
      ),
    ),
    customer_reference: v.optional(
      v.pipe(
        v.string(),
        v.description('A customer reference string for customer look ups.'),
        v.metadata({ examples: ['MY REF 001'] }),
      ),
    ),
    external_pin: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, we will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
        ),
      ),
    ),
    phone_numbers: v.pipe(
      v.array(v.string()),
      v.description('Array of phone number ids and/or phone numbers in E164 format to update'),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('A list of user-assigned tags to help organize phone numbers.'),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type PhoneNumbersJobUpdatePhoneNumbersRequest = v.InferOutput<
  typeof PhoneNumbersJobUpdatePhoneNumbersRequestSchema
>

export const PlayAudioUrlRequestSchema = v.pipe(
  v.object({
    audio_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL of a file to be played back on the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
        ),
        v.metadata({ examples: ['http://example.com/message.wav'] }),
      ),
    ),
    client_state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
    loop: v.pipe(
      v.optional(LoopcountSchema, 1),
      v.description(
        'The number of times the audio file should be played. If supplied, the value must be an integer between 1 and 100, or the special string `infinity` for an endless loop.',
      ),
      v.metadata({ examples: ['infinity'] }),
    ),
    media_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The media_name of a file to be played back on the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        ),
        v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
      ),
    ),
    overlay: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When enabled, audio will be mixed on top of any other audio that is actively being played back. Note that `overlay: true` will only work if there is another audio file already being played on the call.',
      ),
      v.metadata({ examples: [true] }),
    ),
    stop: v.pipe(
      v.optional(v.string(), 'all'),
      v.description(
        'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
      ),
      v.metadata({ examples: ['current'] }),
    ),
    target_legs: v.pipe(
      v.optional(v.string(), 'self'),
      v.description(
        'Specifies the leg or legs on which audio will be played. If supplied, the value must be either `self`, `opposite` or `both`.',
      ),
      v.metadata({ examples: ['self'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type PlayAudioUrlRequest = v.InferOutput<typeof PlayAudioUrlRequestSchema>

export const PlaybackStopRequestSchema = v.pipe(
  v.object({
    client_state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
    stop: v.pipe(
      v.optional(v.string(), 'all'),
      v.description(
        'Use `current` to stop only the current audio or `all` to stop all audios in the queue.',
      ),
      v.metadata({ examples: ['current'] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        stop: 'all',
      },
    ],
  }),
)

export type PlaybackStopRequest = v.InferOutput<typeof PlaybackStopRequestSchema>

export const PortabilityCheckDetailsSchema = v.partial(
  v.object({
    fast_portable: v.pipe(
      v.boolean(),
      v.description('Indicates whether this phone number is FastPort eligible'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    not_portable_reason: v.pipe(
      v.string(),
      v.description(
        'If this phone number is not portable, explains why. Empty string if the number is portable.',
      ),
      v.metadata({ examples: ['No coverage'], readOnly: true }),
    ),
    phone_number: v.pipe(
      v.string(),
      v.description('The +E.164 formatted phone number this result is about'),
      v.metadata({ examples: ['+13125550123'], readOnly: true }),
    ),
    portable: v.pipe(
      v.boolean(),
      v.description('Indicates whether this phone number is portable'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    record_type: v.pipe(
      v.string(),
      v.description('Identifies the type of the resource.'),
      v.metadata({ examples: ['portability_check_result'], readOnly: true }),
    ),
  }),
)

export type PortabilityCheckDetails = v.InferOutput<typeof PortabilityCheckDetailsSchema>

export const PortabilityStatusSchema = v.pipe(
  v.picklist(['pending', 'confirmed', 'provisional']),
  v.description(
    'Specifies whether Telnyx is able to confirm portability this number in the United States & Canada. International phone numbers are provisional by default.',
  ),
  v.metadata({ examples: ['confirmed'] }),
)

export type PortabilityStatus = v.InferOutput<typeof PortabilityStatusSchema>

export const PortingOrderEndUserAdminSchema = v.partial(
  v.object({
    account_number: v.pipe(
      v.string(),
      v.description("The authorized person's account number with the current service provider"),
      v.metadata({ examples: ['123abc'] }),
    ),
    auth_person_name: v.pipe(
      v.string(),
      v.description('Name of person authorizing the porting order'),
      v.metadata({ examples: ['Porter McPortersen II'] }),
    ),
    billing_phone_number: v.pipe(
      v.string(),
      v.description('Billing phone number associated with these phone numbers'),
      v.metadata({ examples: [13035551234] }),
    ),
    business_identifier: v.pipe(
      v.string(),
      v.description(
        'European business identification number. Applicable only in the European Union',
      ),
      v.metadata({ examples: ['abc123'] }),
    ),
    entity_name: v.pipe(
      v.string(),
      v.description('Person Name or Company name requesting the port'),
      v.metadata({ examples: ['Porter McPortersen'] }),
    ),
    pin_passcode: v.pipe(
      v.string(),
      v.description(
        'PIN/passcode possibly required by the old service provider for extra verification',
      ),
      v.metadata({ examples: [1234] }),
    ),
    tax_identifier: v.pipe(
      v.string(),
      v.description('European tax identification number. Applicable only in the European Union'),
      v.metadata({ examples: ['1234abcd'] }),
    ),
  }),
)

export type PortingOrderEndUserAdmin = v.InferOutput<typeof PortingOrderEndUserAdminSchema>

export const PortingOrderEndUserLocationSchema = v.partial(
  v.object({
    administrative_area: v.pipe(
      v.string(),
      v.description('State, province, or similar of billing address'),
      v.metadata({ examples: ['IL'] }),
    ),
    country_code: v.pipe(
      v.string(),
      v.description('ISO3166-1 alpha-2 country code of billing address'),
      v.metadata({ examples: ['US'] }),
    ),
    extended_address: v.pipe(
      v.string(),
      v.description('Second line of billing address'),
      v.metadata({ examples: ['Suite 504'] }),
    ),
    locality: v.pipe(
      v.string(),
      v.description('City or municipality of billing address'),
      v.metadata({ examples: ['Chicago'] }),
    ),
    postal_code: v.pipe(
      v.string(),
      v.description('Postal Code of billing address'),
      v.metadata({ examples: [60654] }),
    ),
    street_address: v.pipe(
      v.string(),
      v.description('First line of billing address'),
      v.metadata({ examples: ['311 W. Superior St'] }),
    ),
  }),
)

export type PortingOrderEndUserLocation = v.InferOutput<typeof PortingOrderEndUserLocationSchema>

export const PortingEndUserSchema = v.partial(
  v.object({ admin: PortingOrderEndUserAdminSchema, location: PortingOrderEndUserLocationSchema }),
)

export type PortingEndUser = v.InferOutput<typeof PortingEndUserSchema>

export const PortingOrderActivationSettingsSchema = v.partial(
  v.object({
    activation_status: ActivationStatusSchema,
    fast_port_eligible: v.pipe(
      v.boolean(),
      v.description('Indicates whether this porting order is eligible for FastPort'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    foc_datetime_actual: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO 8601 formatted Date/Time of the FOC date'),
      v.metadata({ examples: ['2021-03-19T10:07:15.527Z'] }),
    ),
    foc_datetime_requested: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO 8601 formatted Date/Time requested for the FOC date'),
      v.metadata({ examples: ['2021-03-19T10:07:15.527Z'] }),
    ),
  }),
)

export type PortingOrderActivationSettings = v.InferOutput<
  typeof PortingOrderActivationSettingsSchema
>

export const RemainingNumbersActionSchema = v.pipe(
  v.picklist(['keep', 'disconnect']),
  v.description(
    "Remaining numbers can be either kept with their current service provider or disconnected. 'new_billing_telephone_number' is required when 'remaining_numbers_action' is 'keep'.",
  ),
  v.metadata({ examples: ['disconnect'] }),
)

export type RemainingNumbersAction = v.InferOutput<typeof RemainingNumbersActionSchema>

export const PortingOrderTypeSchema = v.pipe(
  v.picklist(['full', 'partial']),
  v.description(
    "A port can be either 'full' or 'partial'. When type is 'full' the other attributes should be omitted.",
  ),
  v.metadata({ examples: ['full'] }),
)

export type PortingOrderType = v.InferOutput<typeof PortingOrderTypeSchema>

export const PortingOrderMiscSchema = v.partial(
  v.object({
    new_billing_phone_number: v.pipe(
      v.string(),
      v.description(
        'New billing phone number for the remaining numbers. Used in case the current billing phone number is being ported to Telnyx. This will be set on your account with your current service provider and should be one of the numbers remaining on that account.',
      ),
    ),
    remaining_numbers_action: RemainingNumbersActionSchema,
    type: PortingOrderTypeSchema,
  }),
)

export type PortingOrderMisc = v.InferOutput<typeof PortingOrderMiscSchema>

export const PortingOrderPhoneNumberConfigurationSchema = v.partial(
  v.object({
    connection_id: v.pipe(
      v.string(),
      v.description('identifies the connection to set on the numbers when ported'),
      v.metadata({ examples: ['f1486bae-f067-460c-ad43-73a92848f902'] }),
    ),
    emergency_address_id: v.pipe(
      v.string(),
      v.description('identifies the emergency address to set on the numbers when ported'),
      v.metadata({ examples: ['f1486bae-f067-460c-ad43-73a92848f902'] }),
    ),
    messaging_profile_id: v.pipe(
      v.string(),
      v.description('identifies the messaging profile to set on the numbers when ported'),
      v.metadata({ examples: ['f1486bae-f067-460c-ad43-73a92848f901'] }),
    ),
    tags: v.pipe(
      v.array(v.pipe(v.string(), v.description('Tag to set on the numbers when ported'))),
      v.metadata({ examples: [['abc', '123']] }),
    ),
  }),
)

export type PortingOrderPhoneNumberConfiguration = v.InferOutput<
  typeof PortingOrderPhoneNumberConfigurationSchema
>

export const PortingOrderRequirementSchema = v.partial(
  v.object({
    field_type: v.pipe(
      v.literal('document'),
      v.description('Type of value expected on field_value field'),
      v.metadata({ examples: ['document'] }),
    ),
    field_value: v.pipe(
      v.string(),
      v.description('identifies the document that satisfies this requirement'),
      v.metadata({ examples: ['9787fb5f-cbe5-4de4-b765-3303774ee9fe'] }),
    ),
    record_type: v.pipe(
      v.string(),
      v.description('Identifies the type of the resource.'),
      v.metadata({ examples: ['porting_requirement'] }),
    ),
    requirement_type_id: v.pipe(
      v.string(),
      v.description('Identifies the requirement type that meets this requirement'),
      v.metadata({ examples: ['59b0762a-b274-4f76-ac32-4d5cf0272e66'] }),
    ),
  }),
)

export type PortingOrderRequirement = v.InferOutput<typeof PortingOrderRequirementSchema>

export const PortingOrdersExceptionTypeSchema = v.partial(
  v.object({
    code: v.pipe(
      v.picklist([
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
      ]),
      v.description('Identifier of an exception type'),
      v.metadata({ examples: ['ENTITY_NAME_MISMATCH'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Description of an exception type'),
      v.metadata({ examples: ['Entity name does not match that on the CSR'] }),
    ),
  }),
)

export type PortingOrdersExceptionType = v.InferOutput<typeof PortingOrdersExceptionTypeSchema>

export const PortingOrderStatusSchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(
        v.array(PortingOrdersExceptionTypeSchema),
        v.description("A list of 0 or more details about this porting order's status"),
      ),
      value: v.pipe(
        v.picklist([
          'draft',
          'in-process',
          'submitted',
          'exception',
          'foc-date-confirmed',
          'ported',
          'canceled',
          'cancel-pending',
        ]),
        v.description('The current status of the porting order'),
        v.metadata({ examples: ['ported'] }),
      ),
    }),
  ),
  v.description('Porting order status'),
)

export type PortingOrderStatus = v.InferOutput<typeof PortingOrderStatusSchema>

export const PortingOrderUserFeedbackSchema = v.partial(
  v.object({
    user_comment: v.pipe(
      v.string(),
      v.description('A comment related to the customer rating.'),
      v.metadata({ examples: ['I loved my experience porting numbers with Telnyx'] }),
    ),
    user_rating: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Once an order is ported, cancellation is requested or the request is canceled, the user may rate their experience',
      ),
      v.metadata({ examples: [5] }),
    ),
  }),
)

export type PortingOrderUserFeedback = v.InferOutput<typeof PortingOrderUserFeedbackSchema>

export const PortingOrderSchema = v.partial(
  v.object({
    activation_settings: PortingOrderActivationSettingsSchema,
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO 8601 formatted date indicating when the resource was created.'),
      v.metadata({ examples: ['2021-03-19T10:07:15.527Z'], readOnly: true }),
    ),
    end_user: PortingEndUserSchema,
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Uniquely identifies this porting order'),
      v.metadata({ examples: ['f1486bae-f067-460c-ad43-73a92848f902'], readOnly: true }),
    ),
    misc: PortingOrderMiscSchema,
    old_service_provider_ocn: v.pipe(
      v.string(),
      v.description('Identifies the old service provider'),
      v.metadata({ examples: ['Unreal Communications'], readOnly: true }),
    ),
    phone_number_configuration: PortingOrderPhoneNumberConfigurationSchema,
    porting_phone_numbers_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Count of phone numbers associated with this porting order'),
      v.metadata({ examples: [1], readOnly: true }),
    ),
    record_type: v.pipe(
      v.string(),
      v.description('Identifies the type of the resource.'),
      v.metadata({ examples: ['porting_order'], readOnly: true }),
    ),
    requirements: v.pipe(
      v.array(PortingOrderRequirementSchema),
      v.description('List of documentation requirements for porting numbers.'),
    ),
    status: PortingOrderStatusSchema,
    support_key: v.pipe(
      v.string(),
      v.description(
        'A key to reference this porting order when contacting Telnyx customer support',
      ),
      v.metadata({ examples: ['123abc'], readOnly: true }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO 8601 formatted date indicating when the resource was created.'),
      v.metadata({ examples: ['2021-03-19T10:07:15.527Z'], readOnly: true }),
    ),
    user_feedback: PortingOrderUserFeedbackSchema,
    user_reference: v.pipe(
      v.string(),
      v.description('A customer-specified reference number for customer bookkeeping purposes'),
      v.metadata({ examples: ['Acct 123abc'] }),
    ),
    webhook_url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.metadata({ examples: ['https://example.com/porting_webhooks'] }),
    ),
  }),
)

export type PortingOrder = v.InferOutput<typeof PortingOrderSchema>

export const PortingOrdersActivationJobSchema = v.partial(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO 8601 formatted date indicating when the resource was created.'),
      v.metadata({ examples: ['2021-03-19T10:07:15.527Z'], readOnly: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Uniquely identifies this activation job'),
      v.metadata({ examples: ['f1486bae-f067-460c-ad43-73a92848f902'], readOnly: true }),
    ),
    record_type: v.pipe(
      v.string(),
      v.description('Identifies the type of the resource.'),
      v.metadata({ examples: ['porting_activation_job'], readOnly: true }),
    ),
    status: v.pipe(
      v.picklist(['created', 'in-process', 'completed', 'failed']),
      v.description('Specifies the status of this activation job'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO 8601 formatted date indicating when the resource was created.'),
      v.metadata({ examples: ['2021-03-19T10:07:15.527Z'], readOnly: true }),
    ),
  }),
)

export type PortingOrdersActivationJob = v.InferOutput<typeof PortingOrdersActivationJobSchema>

export const PortingOrdersCommentSchema = v.partial(
  v.object({
    body: v.pipe(
      v.string(),
      v.description('Body of comment'),
      v.metadata({ examples: ['Great experience so far'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO 8601 formatted date indicating when the resource was created.'),
      v.metadata({ examples: ['2021-03-19T10:07:15.527Z'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['f1486bae-f067-460c-ad43-73a92848f902'] }),
    ),
    porting_order_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['f1486bae-f067-460c-ad43-73a92848f902'] }),
    ),
    record_type: v.pipe(
      v.string(),
      v.description('Identifies the type of the resource.'),
      v.metadata({ examples: ['porting_comment'] }),
    ),
    user_type: v.pipe(
      v.picklist(['admin', 'user', 'system']),
      v.description(
        'Indicates whether this comment was created by a Telnyx Admin, user, or system',
      ),
      v.metadata({ examples: ['user'] }),
    ),
  }),
)

export type PortingOrdersComment = v.InferOutput<typeof PortingOrdersCommentSchema>

export const PortoutCommentSchema = v.pipe(
  v.object({
    body: v.pipe(
      v.string(),
      v.description('Comment body'),
      v.metadata({ examples: ['This is a comment'] }),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('Comment creation timestamp in ISO 8601 format'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
    ),
    id: v.pipe(v.string(), v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] })),
    portout_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the associated port request'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
    ),
    record_type: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['portout'], readOnly: true }),
      ),
    ),
    user_id: v.pipe(
      v.string(),
      v.description(
        'Identifies the user who created the comment. Will be null if created by Telnyx Admin',
      ),
      v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type PortoutComment = v.InferOutput<typeof PortoutCommentSchema>

export const PortoutDetailsSchema = v.pipe(
  v.partial(
    v.object({
      carrier_name: v.pipe(
        v.string(),
        v.description('Carrier the number will be ported out to'),
        v.metadata({ examples: ['test'] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date of when the portout was created'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
      foc_date: v.pipe(
        v.string(),
        v.description('ISO 8601 formatted Date/Time of the FOC date'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
      id: v.pipe(v.string(), v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] })),
      phone_numbers: v.pipe(
        v.array(v.pipe(v.string(), v.description('E164 formatted phone number'))),
        v.description('Phone numbers associated with this portout'),
        v.metadata({ examples: [['+35312345678']] }),
      ),
      record_type: v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['portout'], readOnly: true }),
      ),
      requested_foc_date: v.pipe(
        v.string(),
        v.description('ISO 8601 formatted Date/Time of the user requested FOC date'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
      spid: v.pipe(
        v.string(),
        v.description('New service provider spid'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      status: v.pipe(
        v.picklist(['pending', 'authorized', 'ported', 'rejected', 'rejected-pending', 'canceled']),
        v.description('Status of portout request'),
        v.metadata({ examples: ['rejected'] }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date of when the portout was last updated'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type PortoutDetails = v.InferOutput<typeof PortoutDetailsSchema>

export const PrivateWirelessGatewayStatusSchema = v.pipe(
  v.object({
    error_code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This attribute is an <a href="https://developers.telnyx.com/docs/api/v2/overview#errors">error code</a> related to the failure reason.',
        ),
        v.metadata({ examples: [null], readOnly: true }),
      ),
    ),
    error_description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This attribute provides a human-readable explanation of why a failure happened.',
        ),
        v.metadata({ examples: [null], readOnly: true }),
      ),
    ),
    value: v.pipe(
      v.optional(
        v.picklist(['provisioning', 'provisioned', 'failed', 'decommissioning']),
        'provisioning',
      ),
      v.description(
        'The current status or failure details of the Private Wireless Gateway. <ul>\n <li><code>provisioning</code> - the Private Wireless Gateway is being provisioned.</li>\n <li><code>provisioned</code> - the Private Wireless Gateway was provisioned and able to receive connections.</li>\n <li><code>failed</code> - the provisioning had failed for a reason and it requires an intervention.</li>\n <li><code>decommissioning</code> - the Private Wireless Gateway is being removed from the network.</li>\n </ul>\n Transitioning between the provisioning and provisioned states may take some time.',
      ),
      v.metadata({ examples: ['provisioned'], readOnly: true }),
    ),
  }),
  v.description('The current status or failure details of the Private Wireless Gateway.'),
)

export type PrivateWirelessGatewayStatus = v.InferOutput<typeof PrivateWirelessGatewayStatusSchema>

export const PrivateWirelessGatewaySchema = v.object({
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was created.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifies the resource.'),
      v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'], readOnly: true }),
    ),
  ),
  ip_range: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'IP block used to assign IPs to the SIM cards in the Private Wireless Gateway.',
      ),
      v.metadata({ examples: ['100.64.1.0/24'], readOnly: true }),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('The private wireless gateway name.'),
      v.metadata({ examples: ['My private wireless gateway'] }),
    ),
  ),
  network_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The identification of the related network resource.'),
      v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
    ),
  ),
  record_type: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['private_wireless_gateway'], readOnly: true })),
  ),
  region_code: v.pipe(
    v.optional(v.string(), 'ashburn-va'),
    v.description('The geographical region where the Private Wireless Gateway is deployed to.'),
    v.metadata({ examples: ['ashburn-va'] }),
  ),
  status: v.optional(PrivateWirelessGatewayStatusSchema),
  updated_at: v.optional(
    v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was updated.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
    ),
  ),
})

export type PrivateWirelessGateway = v.InferOutput<typeof PrivateWirelessGatewaySchema>

export const PrivateWirelessGatewayRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The private wireless gateway name.'),
        v.metadata({ examples: ['My private wireless gateway'] }),
      ),
      network_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The identification of the related network resource.'),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      { name: 'My private wireless gateway', network_id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' },
    ],
  }),
)

export type PrivateWirelessGatewayRequest = v.InferOutput<
  typeof PrivateWirelessGatewayRequestSchema
>

export const QueueSchema = v.pipe(
  v.object({
    average_wait_time_secs: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The average time that the calls currently in the queue have spent waiting, given in seconds.',
      ),
      v.metadata({ examples: [175] }),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date of when the queue was created'),
      v.metadata({ examples: ['2019-01-23T18:10:02.574Z'] }),
    ),
    current_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of calls currently in the queue'),
      v.metadata({ examples: [20] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('Uniquely identifies the queue'),
      v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
    ),
    max_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of calls allowed in the queue'),
      v.metadata({ examples: [50] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the queue'),
      v.metadata({ examples: ['support'] }),
    ),
    record_type: v.pipe(v.literal('queue'), v.metadata({ examples: ['queue'] })),
    updated_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date of when the queue was last updated'),
      v.metadata({ examples: ['2019-01-23T18:10:02.574Z'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type Queue = v.InferOutput<typeof QueueSchema>

export const QueueCallSchema = v.pipe(
  v.pipe(
    v.looseObject({
      call_control_id: v.pipe(
        v.string(),
        v.description('Unique identifier and token for controlling the call.'),
        v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
      ),
      call_leg_id: v.pipe(
        v.string(),
        v.description('ID that is unique to the call and can be used to correlate webhook events'),
        v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
      ),
      call_session_id: v.pipe(
        v.string(),
        v.description(
          'ID that is unique to the call session and can be used to correlate webhook events',
        ),
        v.metadata({ examples: ['428c31b6-7af4-4bcb-b68e-5013ef9657c1'] }),
      ),
      connection_id: v.pipe(
        v.string(),
        v.description('Telnyx connection ID used in the call.'),
        v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
      ),
      enqueued_at: v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date of when the call was put in the queue'),
        v.metadata({ examples: ['2019-01-23T18:10:02.574Z'] }),
      ),
      from: v.pipe(
        v.string(),
        v.description('Number or SIP URI placing the call.'),
        v.metadata({ examples: ['+35319605860'] }),
      ),
      queue_id: v.pipe(
        v.string(),
        v.description('Unique identifier of the queue the call is in.'),
        v.metadata({ examples: ['ae1626cc-6f42-11ea-becd-02420a0f8b69'] }),
      ),
      queue_position: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Current position of the call in the queue'),
        v.metadata({ examples: [3] }),
      ),
      record_type: v.pipe(v.literal('queue_call'), v.metadata({ examples: ['queue_call'] })),
      to: v.pipe(
        v.string(),
        v.description('Destination number or SIP URI of the call.'),
        v.metadata({ examples: ['+13129457420'] }),
      ),
      wait_time_secs: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the call has been waiting in the queue, given in seconds'),
        v.metadata({ examples: [272] }),
      ),
    }),
    v.check((input) => ['is_alive'].every((key) => key in input)),
  ),
  v.metadata({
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
  }),
)

export type QueueCall = v.InferOutput<typeof QueueCallSchema>

export const ReadCommentSchema = v.intersect([
  CommentSchema,
  v.partial(
    v.object({
      read_at: v.pipe(
        v.string(),
        v.description('An ISO 8901 datetime string for when the comment was read.'),
        v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
      ),
    }),
  ),
])

export type ReadComment = v.InferOutput<typeof ReadCommentSchema>

export const RecordingSchema = v.pipe(
  v.object({
    call_leg_id: v.optional(
      v.pipe(
        v.string(),
        v.description('If a call recording, uniquely identifies the recorded call leg'),
        v.metadata({ examples: ['11111111-5717-4562-b3fc-2c963f66afa6'] }),
      ),
    ),
    call_session_id: v.optional(
      v.pipe(
        v.string(),
        v.description('If a call recording, uniquely identifies the recorded call session'),
        v.metadata({ examples: ['22222222-5717-4562-b3fc-2c963f66afa6'] }),
      ),
    ),
    channels: v.pipe(
      v.picklist(['single', 'dual']),
      v.description(
        'When `dual`, final audio file has the first leg on channel A, and the rest on channel B.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    conference_id: v.optional(
      v.pipe(
        v.string(),
        v.description('If a conference recording, uniquely identifies the recorded conference'),
        v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date of when the recording was created'),
      v.metadata({ examples: ['2019-01-23T18:10:02.574Z'] }),
    ),
    download_urls: v.pipe(
      v.partial(
        v.object({
          mp3: v.pipe(v.string(), v.description('Link to download the recording in mp3 format')),
          wav: v.pipe(v.string(), v.description('Link to download the recording in wav format')),
        }),
      ),
      v.description('The links to download the recording files'),
    ),
    duration_millis: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The duration of the recording in milliseconds'),
      v.metadata({ examples: [60000] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('Uniquely identifies the recording'),
      v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
    ),
    record_type: v.pipe(v.literal('recording'), v.metadata({ examples: ['recording'] })),
    recording_ended_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date of when the recording ended'),
      v.metadata({ examples: ['2019-01-23T18:10:02.574Z'] }),
    ),
    recording_started_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date of when the recording started'),
      v.metadata({ examples: ['2019-01-23T18:10:02.574Z'] }),
    ),
    source: v.pipe(
      v.picklist(['conference', 'call']),
      v.description('The kind of event that led to this recording being created'),
      v.metadata({ examples: ['conference'] }),
    ),
    status: v.pipe(
      v.literal('completed'),
      v.description(
        'The status of the recording. Only resources for `completed` recordings are currently supported',
      ),
      v.metadata({ examples: ['completed'] }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date of when the recording was last updated'),
      v.metadata({ examples: ['2019-01-23T18:10:02.574Z'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type Recording = v.InferOutput<typeof RecordingSchema>

export const ReferRequestSchema = v.pipe(
  v.object({
    client_state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
    custom_headers: v.optional(
      v.pipe(
        v.array(CustomSipHeaderSchema),
        v.description('Custom headers to be added to the SIP INVITE.'),
        v.metadata({
          examples: [
            [
              { name: 'head_1', value: 'val_1' },
              { name: 'head_2', value: 'val_2' },
            ],
          ],
        }),
      ),
    ),
    sip_address: v.pipe(
      v.string(),
      v.description('The SIP URI to which the call will be referred to.'),
      v.metadata({ examples: ['sip:username@sip.non-telnyx-address.com'] }),
    ),
    sip_auth_password: v.optional(
      v.pipe(v.string(), v.description('SIP Authentication password used for SIP challenges.')),
    ),
    sip_auth_username: v.optional(
      v.pipe(v.string(), v.description('SIP Authentication username used for SIP challenges.')),
    ),
  }),
  v.metadata({ examples: [{ sip_address: 'sip:username@sip.non-telnyx-address.com' }] }),
)

export type ReferRequest = v.InferOutput<typeof ReferRequestSchema>

export const RefreshRoomClientTokenRequestSchema = v.object({
  refresh_token: v.pipe(
    v.string(),
    v.metadata({
      examples: [
        'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
      ],
    }),
  ),
  token_ttl_secs: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(3600)), 600),
    v.description(
      "The time to live in seconds of the Client Token, after that time the Client Token is invalid and can't be used to join a Room.",
    ),
    v.metadata({ examples: [600] }),
  ),
})

export type RefreshRoomClientTokenRequest = v.InferOutput<
  typeof RefreshRoomClientTokenRequestSchema
>

export const RejectRequestSchema = v.pipe(
  v.object({
    cause: v.pipe(
      v.picklist(['CALL_REJECTED', 'USER_BUSY']),
      v.description('Cause for call rejection.'),
      v.metadata({ examples: ['USER_BUSY'] }),
    ),
    client_state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        cause: 'USER_BUSY',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  }),
)

export type RejectRequest = v.InferOutput<typeof RejectRequestSchema>

export const ReplacedLinkClickSchema = v.pipe(
  v.partial(
    v.object({
      message_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The message ID associated with the clicked link.'),
      ),
      record_type: v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['link_clicked'] }),
      ),
      time_clicked: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the message request was received.'),
      ),
      to: v.pipe(
        v.string(),
        v.description(
          'Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short code).',
        ),
      ),
      url: v.pipe(
        v.string(),
        v.description('The original link that was sent in the message.'),
        v.metadata({ examples: ['link_clicked'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        message_id: '7ee4241c-f127-47e5-9c34-3aac291f8058',
        record_type: 'link_clicked',
        time_clicked: '2019-04-01T14:45:45.450Z',
        to: '18445550001',
        url: 'https://telnyx.com',
      },
    ],
  }),
)

export type ReplacedLinkClick = v.InferOutput<typeof ReplacedLinkClickSchema>

export const ReplacedLinkClickEventSchema = v.partial(v.object({ data: ReplacedLinkClickSchema }))

export type ReplacedLinkClickEvent = v.InferOutput<typeof ReplacedLinkClickEventSchema>

export const ResumeRecordingRequestSchema = v.partial(
  v.object({
    client_state: v.pipe(
      v.string(),
      v.description(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
    ),
    command_id: v.pipe(
      v.string(),
      v.description(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
      v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
    ),
  }),
)

export type ResumeRecordingRequest = v.InferOutput<typeof ResumeRecordingRequestSchema>

export const RetrieveVerificationResponseSchema = v.object({ data: VerificationSchema })

export type RetrieveVerificationResponse = v.InferOutput<typeof RetrieveVerificationResponseSchema>

export const RoomParticipantSchema = v.pipe(
  v.partial(
    v.object({
      context: v.pipe(
        v.string(),
        v.description('Context provided to the given participant through the client SDK'),
        v.metadata({ examples: ['Alice'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the room participant.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      joined_at: v.pipe(
        v.string(),
        v.description('ISO 8601 timestamp when the participant joined the session.'),
        v.metadata({ examples: ['2021-03-26T17:51:59.588408Z'] }),
      ),
      left_at: v.pipe(
        v.string(),
        v.description('ISO 8601 timestamp when the participant left the session.'),
        v.metadata({ examples: ['2021-03-26T17:51:59.588408Z'] }),
      ),
      record_type: v.pipe(
        v.string(),
        v.metadata({ examples: ['room_participant'], readOnly: true }),
      ),
      session_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identify the room session that participant is part of.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777b0'] }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('ISO 8601 timestamp when the participant was updated.'),
        v.metadata({ examples: ['2021-03-26T17:51:59.588408Z'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type RoomParticipant = v.InferOutput<typeof RoomParticipantSchema>

export const RoomSessionSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('Shows if the room session is active or not.'),
        v.metadata({ examples: [false] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('ISO 8601 timestamp when the room session was created.'),
        v.metadata({ examples: ['2021-03-26T17:51:59.588408Z'] }),
      ),
      ended_at: v.pipe(
        v.string(),
        v.description('ISO 8601 timestamp when the room session has ended.'),
        v.metadata({ examples: ['2021-03-26T17:51:59.588408Z'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the room session.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      participants: v.array(RoomParticipantSchema),
      record_type: v.pipe(v.string(), v.metadata({ examples: ['room_session'], readOnly: true })),
      room_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identify the room hosting that room session.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777b0'] }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('ISO 8601 timestamp when the room session was updated.'),
        v.metadata({ examples: ['2021-03-26T17:51:59.588408Z'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type RoomSession = v.InferOutput<typeof RoomSessionSchema>

export const RoomSchema = v.pipe(
  v.partial(
    v.object({
      active_session_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The identifier of the active room session if any.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('ISO 8601 timestamp when the room was created.'),
        v.metadata({ examples: ['2021-03-26T17:51:59.588408Z'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the room.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      max_participants: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum participants allowed in the room.'),
        v.metadata({ examples: [50] }),
      ),
      record_type: v.pipe(v.string(), v.metadata({ examples: ['room'], readOnly: true })),
      sessions: v.array(RoomSessionSchema),
      unique_name: v.pipe(
        v.string(),
        v.description('The unique (within the Telnyx account scope) name of the room.'),
        v.metadata({ examples: ['My room'] }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('ISO 8601 timestamp when the room was updated.'),
        v.metadata({ examples: ['2021-03-26T17:51:59.588408Z'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type Room = v.InferOutput<typeof RoomSchema>

export const SIMCardSchema = v.partial(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was created.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
    ),
    iccid: v.pipe(
      v.string(),
      v.description(
        "The ICCID is the identifier of the specific SIM card/chip. Each SIM is internationally identified by its integrated circuit card identifier (ICCID). ICCIDs are stored in the SIM card's memory and are also engraved or printed on the SIM card body during a process called personalization.\n",
      ),
      v.metadata({ examples: ['89310410106543789301'], readOnly: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifies the resource.'),
      v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'], readOnly: true }),
    ),
    imsi: v.pipe(
      v.string(),
      v.description(
        'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
      ),
      v.metadata({ examples: [81932214823362980], readOnly: true }),
    ),
    ipv4: v.pipe(
      v.string(),
      v.description(
        "The SIM's address in the currently connected network. This IPv4 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
      ),
      v.metadata({ examples: ['192.168.0.0'], readOnly: true }),
    ),
    ipv6: v.pipe(
      v.string(),
      v.description(
        "The SIM's address in the currently connected network. This IPv6 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
      ),
      v.metadata({ examples: ['2001:cdba:0000:0000:0000:0000:3257:9652'], readOnly: true }),
    ),
    msisdn: v.pipe(
      v.string(),
      v.description(
        "Mobile Station International Subscriber Directory Number (MSISDN) is a number used to identify a mobile phone number internationally. <br/>\nMSISDN is defined by the E.164 numbering plan. It includes a country code and a National Destination Code which identifies the subscriber's operator.\n",
      ),
      v.metadata({ examples: ['+13109976224'], readOnly: true }),
    ),
    record_type: v.pipe(v.string(), v.metadata({ examples: ['sim_card'], readOnly: true })),
    sim_card_group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
      ),
      v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
    ),
    status: v.pipe(
      v.picklist([
        'registering',
        'enabling',
        'enabled',
        'disabling',
        'disabled',
        'data_limit_exceeded',
      ]),
      v.description(
        'The current status of the SIM card. It will be one of the following: <br/>\n<ul>\n <li><code>registering</code> - the card is being registered</li>\n <li><code>enabling</code> - the card is being enabled</li>\n <li><code>enabled</code> - the card is enabled and ready for use</li>\n <li><code>disabling</code> - the card is being disabled</li>\n <li><code>disabled</code> - the card has been disabled and cannot be used</li>\n <li><code>data_limit_exceeded</code> - the card has exceeded its data consumption limit</li>\n</ul>\nTransitioning between the enabled and disabled states may take a period of time.\n',
      ),
      v.metadata({ examples: ['enabled'], readOnly: true }),
    ),
    tags: v.pipe(
      v.array(v.string()),
      v.description('Searchable tags associated with the SIM card'),
      v.metadata({ examples: [['personal', 'customers', 'active-customers']] }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was updated.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
    ),
  }),
)

export type SIMCard = v.InferOutput<typeof SIMCardSchema>

export const SIMCardGroupSchema = v.partial(
  v.object({
    consumed_data: ConsumedDataSchema,
    created_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was created.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
    ),
    data_limit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Upper limit on the amount of data the SIM cards, within the group, can use.'),
      v.metadata({ examples: [2048] }),
    ),
    default: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the SIM card group is the users default group.<br/>The default group is created for the user and can not be removed.',
      ),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifies the resource.'),
      v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'], readOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description('A user friendly name for the SIM card group.'),
      v.metadata({ examples: ['My Test Group'] }),
    ),
    private_wireless_gateway_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The identification of the related Private Wireless Gateway resource.'),
      v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
    ),
    record_type: v.pipe(
      v.string(),
      v.description('Identifies the type of the resource.'),
      v.metadata({ examples: ['sim_card_group'], readOnly: true }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was updated.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
    ),
  }),
)

export type SIMCardGroup = v.InferOutput<typeof SIMCardGroupSchema>

export const SIMCardGroupActionSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date-time indicating when the resource was created.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the resource.'),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'], readOnly: true }),
      ),
      record_type: v.pipe(
        v.string(),
        v.metadata({ examples: ['sim_card_group_action'], readOnly: true }),
      ),
      settings: v.pipe(
        v.partial(
          v.object({
            private_wireless_gateway_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('The identification of the related Private Wireless Gateway resource.'),
              v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
            ),
          }),
        ),
        v.description('A JSON object representation of the action params.'),
      ),
      sim_card_group_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The SIM card group identification.'),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
      status: v.pipe(
        v.picklist(['in-progress', 'completed', 'failed']),
        v.metadata({ examples: ['in-progress'] }),
      ),
      type: v.pipe(
        v.picklist(['set_private_wireless_gateway', 'remove_private_wireless_gateway']),
        v.description('Represents the type of the operation requested.'),
        v.metadata({ examples: ['set_private_wireless_gateway'] }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date-time indicating when the resource was updated.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
      ),
    }),
  ),
  v.description(
    'This object represents a SIM card group action request. It allows tracking the current status of an operation that impacts the SIM card group and SIM card in it.',
  ),
)

export type SIMCardGroupAction = v.InferOutput<typeof SIMCardGroupActionSchema>

export const SIMCardGroupCreateSchema = v.object({
  data_limit: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Upper limit on the amount of data the SIM cards, within the group, can use.'),
      v.metadata({ examples: [2048] }),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description('A user friendly name for the SIM card group.'),
    v.metadata({ examples: ['My Test Group'] }),
  ),
})

export type SIMCardGroupCreate = v.InferOutput<typeof SIMCardGroupCreateSchema>

export const SIMCardGroupPatchSchema = v.partial(
  v.object({
    data_limit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Upper limit on the amount of data the SIM cards, within the group, can use.'),
      v.metadata({ examples: [2048] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('A user friendly name for the SIM card group.'),
      v.metadata({ examples: ['My Test Group'] }),
    ),
  }),
)

export type SIMCardGroupPatch = v.InferOutput<typeof SIMCardGroupPatchSchema>

export const SIMCardNetworkPreferenceSchema = v.partial(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was created.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
    ),
    mobile_operator_networks_preferences: MobileOperatorNetworksPreferencesResponseSchema,
    record_type: v.pipe(
      v.string(),
      v.metadata({ examples: ['sim_card_network_preferences'], readOnly: true }),
    ),
    sim_card_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['6b14e151-8493-4fa1-8664-1cc4e6d14158'] }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was updated.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
    ),
  }),
)

export type SIMCardNetworkPreference = v.InferOutput<typeof SIMCardNetworkPreferenceSchema>

export const SIMCardNetworkPreferenceWithOTAUpdatesSchema = v.partial(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was created.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
    ),
    mobile_operator_networks_preferences: MobileOperatorNetworksPreferencesResponseSchema,
    ota_updates: v.array(CompleteOTAUpdateSchema),
    record_type: v.pipe(
      v.string(),
      v.metadata({ examples: ['sim_card_network_preferences'], readOnly: true }),
    ),
    sim_card_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['6b14e151-8493-4fa1-8664-1cc4e6d14158'] }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was updated.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
    ),
  }),
)

export type SIMCardNetworkPreferenceWithOTAUpdates = v.InferOutput<
  typeof SIMCardNetworkPreferenceWithOTAUpdatesSchema
>

export const SIMCardOrderSchema = v.partial(
  v.object({
    cost: v.pipe(
      v.partial(
        v.object({
          amount: v.pipe(
            v.string(),
            v.description('A string representing the cost amount.'),
            v.metadata({ examples: ['2.32'] }),
          ),
          currency: v.pipe(
            v.string(),
            v.description('Filter by ISO 4217 currency string.'),
            v.metadata({ examples: ['USD'] }),
          ),
        }),
      ),
      v.description('An object representing the total cost of the order.'),
      v.metadata({ examples: [{ amount: '2.52', currency: 'USD' }] }),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was last created.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifies the resource.'),
      v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'], readOnly: true }),
    ),
    order_address: v.pipe(
      v.partial(
        v.object({
          administrative_area: v.pipe(
            v.string(),
            v.description('State or province where the address is located.'),
            v.metadata({ examples: ['IL'] }),
          ),
          country_code: v.pipe(
            v.string(),
            v.description(
              'The mobile operator two-character (ISO 3166-1 alpha-2) origin country code.',
            ),
            v.metadata({ examples: ['US'] }),
          ),
          extended_address: v.pipe(
            v.string(),
            v.description('Supplemental field for address information.'),
            v.metadata({ examples: ['Suite 504'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description('Uniquely identifies the address for the order.'),
            v.metadata({ examples: ['1293384261075731499'] }),
          ),
          locality: v.pipe(
            v.string(),
            v.description('The name of the city where the address is located.'),
            v.metadata({ examples: ['Chicago'] }),
          ),
          postal_code: v.pipe(
            v.string(),
            v.description('Postal code for the address.'),
            v.metadata({ examples: ['60654'] }),
          ),
          street_address: v.pipe(
            v.string(),
            v.description('The name of the street where the address is located.'),
            v.metadata({ examples: ['311 W Superior St'] }),
          ),
        }),
      ),
      v.description(
        'An object representing the address information from when the order was submitted.',
      ),
      v.metadata({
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
      }),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('The amount of SIM cards requested in the SIM card order.'),
      v.metadata({ examples: [21] }),
    ),
    record_type: v.pipe(
      v.string(),
      v.description('Identifies the type of the resource.'),
      v.metadata({ examples: ['sim_card_order'], readOnly: true }),
    ),
    status: v.pipe(
      v.picklist(['pending', 'processing', 'ready_to_ship', 'shipped', 'delivered']),
      v.description(
        'The current status of the SIM Card order.<ul> <li><code>pending</code> - the order is waiting to be processed.</li> <li><code>processing</code> - the order is currently being processed.</li> <li><code>ready_to_ship</code> - the order is ready to be shipped to the specified <b>address</b>.</li> <li><code>shipped</code> - the order was shipped and is on its way to be delivered to the specified <b>address</b>.</li> <li><code>delivered</code> - the order was delivered to the specified <b>address</b>.</li> </ul>',
      ),
      v.metadata({ examples: ['pending'] }),
    ),
    tracking_url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The URL used to get tracking information about the order.'),
      v.metadata({ examples: ['http://www.example.com/'] }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was last updated.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
    ),
  }),
)

export type SIMCardOrder = v.InferOutput<typeof SIMCardOrderSchema>

export const SIMCardOrderPreviewSchema = v.partial(
  v.object({
    quantity: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The amount of SIM cards requested in the SIM card order.'),
      v.metadata({ examples: [21] }),
    ),
    record_type: v.pipe(
      v.string(),
      v.description('Identifies the type of the resource.'),
      v.metadata({ examples: ['sim_card_order_preview'], readOnly: true }),
    ),
    shipping_cost: v.partial(
      v.object({
        amount: v.pipe(
          v.string(),
          v.description('A string representing the cost amount.'),
          v.metadata({ examples: ['2.32'] }),
        ),
        currency: v.pipe(
          v.string(),
          v.description('ISO 4217 currency string.'),
          v.metadata({ examples: ['USD'] }),
        ),
      }),
    ),
    sim_cards_cost: v.partial(
      v.object({
        amount: v.pipe(
          v.string(),
          v.description('A string representing the cost amount.'),
          v.metadata({ examples: ['2.32'] }),
        ),
        currency: v.pipe(
          v.string(),
          v.description('ISO 4217 currency string.'),
          v.metadata({ examples: ['USD'] }),
        ),
      }),
    ),
    total_cost: v.partial(
      v.object({
        amount: v.pipe(
          v.string(),
          v.description('A string representing the cost amount.'),
          v.metadata({ examples: ['2.32'] }),
        ),
        currency: v.pipe(
          v.string(),
          v.description('ISO 4217 currency string.'),
          v.metadata({ examples: ['USD'] }),
        ),
      }),
    ),
  }),
)

export type SIMCardOrderPreview = v.InferOutput<typeof SIMCardOrderPreviewSchema>

export const SIMCardPublicIPStatusSchema = v.pipe(
  v.object({
    error_code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This attribute is an <a href="https://developers.telnyx.com/docs/api/v2/overview#errors">error code</a> related to the failure reason.',
        ),
        v.metadata({ examples: [null], readOnly: true }),
      ),
    ),
    error_description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This attribute provides a human-readable explanation of why a failure happened.',
        ),
        v.metadata({ examples: [null], readOnly: true }),
      ),
    ),
    value: v.pipe(
      v.optional(
        v.picklist(['provisioning', 'provisioned', 'failed', 'decommissioning']),
        'provisioning',
      ),
      v.description(
        "The current status or failure details of the SIM card's public IP. <ul>\n <li><code>provisioning</code> - the IP is being provisioned.</li>\n <li><code>provisioned</code> - the IP was provisioned and the SIM is reachable on the public internet.</li>\n <li><code>failed</code> - the provisioning had failed for a reason and it requires an intervention.</li>\n <li><code>decommissioning</code> - the public IP is being removed from the SIM card.</li>\n </ul>\n Transitioning between the provisioning and provisioned states may take some time.",
      ),
      v.metadata({ examples: ['provisioned'], readOnly: true }),
    ),
  }),
  v.description("The current status or failure details of the SIM card's public IP."),
)

export type SIMCardPublicIPStatus = v.InferOutput<typeof SIMCardPublicIPStatusSchema>

export const SIMCardPublicIPSchema = v.object({
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was created.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
    ),
  ),
  ip: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The provisioned IP address. This attribute will only be available when underlying resource status is in a "provisioned" status.',
      ),
      v.metadata({ examples: ['192.168.0.0'], readOnly: true }),
    ),
  ),
  record_type: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['sim_card_public_ip'], readOnly: true })),
  ),
  sim_card_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['6b14e151-8493-4fa1-8664-1cc4e6d14158'] }),
    ),
  ),
  status: v.optional(SIMCardPublicIPStatusSchema),
  type: v.pipe(
    v.optional(v.literal('ipv4'), 'ipv4'),
    v.metadata({ examples: ['ipv4'], readOnly: true }),
  ),
  updated_at: v.optional(
    v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was updated.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
    ),
  ),
})

export type SIMCardPublicIP = v.InferOutput<typeof SIMCardPublicIPSchema>

export const SIMCardRegistrationSchema = v.object({
  registration_codes: v.pipe(
    v.array(v.string()),
    v.metadata({ examples: [['0000000001', '0000000002', '0000000003']] }),
  ),
  sim_card_group_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
      ),
      v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
    ),
  ),
  status: v.pipe(
    v.optional(v.picklist(['enabled', 'disabled', 'standby']), 'enabled'),
    v.description('Status on which the SIM card will be set after being successful registered.'),
    v.metadata({ examples: ['standby'] }),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Searchable tags associated with the SIM card'),
      v.metadata({ examples: [['personal', 'customers', 'active-customers']] }),
    ),
  ),
})

export type SIMCardRegistration = v.InferOutput<typeof SIMCardRegistrationSchema>

export const SIMCardRegistrationCodeValidationSchema = v.partial(
  v.object({
    invalid_detail: v.pipe(
      v.nullable(v.string()),
      v.description('The validation message'),
      v.metadata({ examples: ['This code has already been used.'] }),
    ),
    record_type: v.pipe(
      v.string(),
      v.metadata({ examples: ['sim_card_registration_code_validation'] }),
    ),
    registration_code: v.pipe(
      v.string(),
      v.description('The 10-digit SIM card registration code'),
      v.metadata({ examples: [123456789] }),
    ),
    valid: v.pipe(
      v.boolean(),
      v.description('The attribute that denotes whether the code is valid or not'),
      v.metadata({ examples: [false] }),
    ),
  }),
)

export type SIMCardRegistrationCodeValidation = v.InferOutput<
  typeof SIMCardRegistrationCodeValidationSchema
>

export const SIMCardRegistrationCodeValidationsSchema = v.partial(
  v.object({ data: v.array(SIMCardRegistrationCodeValidationSchema) }),
)

export type SIMCardRegistrationCodeValidations = v.InferOutput<
  typeof SIMCardRegistrationCodeValidationsSchema
>

export const SendDTMFRequestSchema = v.pipe(
  v.object({
    client_state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
    digits: v.pipe(
      v.string(),
      v.description(
        'DTMF digits to send. Valid digits are 0-9, A-D, *, and #. Pauses can be added using w (0.5s) and W (1s).',
      ),
      v.metadata({ examples: ['1www2WABCDw9'] }),
    ),
    duration_millis: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        250,
      ),
      v.description(
        'Specifies for how many milliseconds each digit will be played in the audio stream. Ranges from 100 to 500ms',
      ),
      v.metadata({ examples: [500] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        digits: '1www2WABCDw9',
        duration_millis: 500,
      },
    ],
  }),
)

export type SendDTMFRequest = v.InferOutput<typeof SendDTMFRequestSchema>

export const SendFaxMultipartRequestSchema = v.object({
  connection_id: v.pipe(
    v.string(),
    v.description('The connection ID to send the fax with.'),
    v.metadata({ examples: ['234423'] }),
  ),
  contents: v.pipe(
    v.file(),
    v.description('The file you want to upload. The maximum allowed size is 20 MB.'),
  ),
  from: v.pipe(
    v.string(),
    v.description('The phone number, in E.164 format, the fax will be sent from.'),
    v.metadata({ examples: ['+13125790015'] }),
  ),
  quality: v.pipe(
    v.optional(v.string(), 'high'),
    v.description('The quality of the fax. Can be normal, high, very_high.'),
    v.metadata({ examples: ['high'] }),
  ),
  store_media: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Should fax media be stored on temporary URL.'),
  ),
  to: v.pipe(
    v.string(),
    v.description('The phone number, in E.164 format, the fax will be sent to or SIP URI.'),
    v.metadata({ examples: ['+13127367276'] }),
  ),
})

export type SendFaxMultipartRequest = v.InferOutput<typeof SendFaxMultipartRequestSchema>

export const SendFaxRequestSchema = v.object({
  connection_id: v.pipe(
    v.string(),
    v.description('The connection ID to send the fax with.'),
    v.metadata({ examples: ['234423'] }),
  ),
  from: v.pipe(
    v.string(),
    v.description('The phone number, in E.164 format, the fax will be sent from.'),
    v.metadata({ examples: ['+13125790015'] }),
  ),
  media_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The media_name of a file to be used for the fax's media. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. media_url and media_name can't be submitted together.",
      ),
      v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
    ),
  ),
  media_url: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The URL to the PDF used for the fax's media. media_url and media_name can't be submitted together.",
      ),
      v.metadata({
        examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
      }),
    ),
  ),
  quality: v.pipe(
    v.optional(v.string(), 'high'),
    v.description('The quality of the fax. Can be normal, high, very_high.'),
    v.metadata({ examples: ['high'] }),
  ),
  store_media: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "Should fax media be stored on temporary URL. It does not support media_name, they can't be submitted together.",
    ),
  ),
  to: v.pipe(
    v.string(),
    v.description('The phone number, in E.164 format, the fax will be sent to or SIP URI.'),
    v.metadata({ examples: ['+13127367276'] }),
  ),
})

export type SendFaxRequest = v.InferOutput<typeof SendFaxRequestSchema>

export const ShortCodeSchema = v.pipe(
  v.object({
    country_code: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
        v.description('ISO 3166-1 alpha-2 country code.'),
        v.metadata({ examples: ['US'], readOnly: true }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was created.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    messaging_profile_id: v.pipe(
      v.nullable(v.string()),
      v.description('Unique identifier for a messaging profile.'),
    ),
    record_type: v.optional(
      v.pipe(
        v.literal('short_code'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['short_code'], readOnly: true }),
      ),
    ),
    short_code: v.optional(
      v.pipe(
        v.string(),
        v.description('Short digit sequence used to address messages.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was updated.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type ShortCode = v.InferOutput<typeof ShortCodeSchema>

export const SimCardOrderCreateSchema = v.object({
  address_id: v.pipe(
    v.string(),
    v.description('Uniquely identifies the address for the order.'),
    v.metadata({ examples: ['1293384261075731499'] }),
  ),
  quantity: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1)),
    v.description('The amount of SIM cards to order.'),
    v.metadata({ examples: [23] }),
  ),
})

export type SimCardOrderCreate = v.InferOutput<typeof SimCardOrderCreateSchema>

export const SimpleSIMCardSchema = v.partial(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was created.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
    ),
    iccid: v.pipe(
      v.string(),
      v.description(
        "The ICCID is the identifier of the specific SIM card/chip. Each SIM is internationally identified by its integrated circuit card identifier (ICCID). ICCIDs are stored in the SIM card's memory and are also engraved or printed on the SIM card body during a process called personalization.\n",
      ),
      v.metadata({ examples: ['89310410106543789301'], readOnly: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifies the resource.'),
      v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'], readOnly: true }),
    ),
    imsi: v.pipe(
      v.string(),
      v.description(
        'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
      ),
      v.metadata({ examples: [81932214823362980], readOnly: true }),
    ),
    msisdn: v.pipe(
      v.string(),
      v.description(
        "Mobile Station International Subscriber Directory Number (MSISDN) is a number used to identify a mobile phone number internationally. <br/>\nMSISDN is defined by the E.164 numbering plan. It includes a country code and a National Destination Code which identifies the subscriber's operator.\n",
      ),
      v.metadata({ examples: ['+13109976224'], readOnly: true }),
    ),
    record_type: v.pipe(v.string(), v.metadata({ examples: ['sim_card'], readOnly: true })),
    sim_card_group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
      ),
      v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
    ),
    status: v.pipe(
      v.picklist([
        'registering',
        'enabling',
        'enabled',
        'disabling',
        'disabled',
        'data_limit_exceeded',
      ]),
      v.description(
        'The current status of the SIM card. It will be one of the following: <br/>\n<ul>\n <li><code>registering</code> - the card is being registered</li>\n <li><code>enabling</code> - the card is being enabled</li>\n <li><code>enabled</code> - the card is enabled and ready for use</li>\n <li><code>disabling</code> - the card is being disabled</li>\n <li><code>disabled</code> - the card has been disabled and cannot be used</li>\n <li><code>data_limit_exceeded</code> - the card has exceeded its data consumption limit</li>\n</ul>\nTransitioning between the enabled and disabled states may take a period of time.\n',
      ),
      v.metadata({ examples: ['enabled'], readOnly: true }),
    ),
    tags: v.pipe(
      v.array(v.string()),
      v.description('Searchable tags associated with the SIM card'),
      v.metadata({ examples: [['personal', 'customers', 'active-customers']] }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was updated.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
    ),
  }),
)

export type SimpleSIMCard = v.InferOutput<typeof SimpleSIMCardSchema>

export const SimplifiedOTAUpdateSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date-time indicating when the resource was created.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the resource.'),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'], readOnly: true }),
      ),
      record_type: v.pipe(v.string(), v.metadata({ examples: ['ota_update'], readOnly: true })),
      sim_card_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The identification UUID of the related SIM card resource.'),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
      status: v.pipe(
        v.picklist(['in-progress', 'completed', 'failed']),
        v.metadata({ examples: ['in-progress'] }),
      ),
      type: v.pipe(
        v.literal('sim_card_network_preferences'),
        v.description(
          'Represents the type of the operation requested. This will relate directly to the source of the request.',
        ),
        v.metadata({ examples: ['sim_card_network_preferences'] }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date-time indicating when the resource was updated.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
      ),
    }),
  ),
  v.description(
    'This object represents an Over the Air (OTA) update request. It allows tracking the current status of a operation that apply settings in a particular SIM card. <br/><br/>',
  ),
)

export type SimplifiedOTAUpdate = v.InferOutput<typeof SimplifiedOTAUpdateSchema>

export const SpeakRequestSchema = v.pipe(
  v.object({
    client_state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
    language: v.pipe(
      v.picklist([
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
      ]),
      v.description('The language you want spoken.'),
      v.metadata({ examples: ['en-US'] }),
    ),
    payload: v.pipe(
      v.string(),
      v.description(
        'The text or SSML to be converted into speech. There is a 5,000 character limit.',
      ),
      v.metadata({ examples: ['Say this on the call'] }),
    ),
    payload_type: v.pipe(
      v.optional(v.picklist(['text', 'ssml']), 'text'),
      v.description(
        'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
      ),
      v.metadata({ examples: ['ssml'] }),
    ),
    service_level: v.pipe(
      v.optional(v.picklist(['basic', 'premium']), 'premium'),
      v.description(
        'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
      ),
      v.metadata({ examples: ['premium'] }),
    ),
    stop: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
        ),
        v.metadata({ examples: ['current'] }),
      ),
    ),
    voice: v.pipe(
      v.picklist(['male', 'female']),
      v.description('The gender of the voice used to speak back the text.'),
      v.metadata({ examples: ['female'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type SpeakRequest = v.InferOutput<typeof SpeakRequestSchema>

export const StartForkingRequestSchema = v.pipe(
  v.object({
    client_state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
    rx: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The network target, <udp:ip_address:port>, where the call's incoming RTP media packets should be forwarded.",
        ),
        v.metadata({ examples: ['192.0.2.1:9000'] }),
      ),
    ),
    stream_type: v.pipe(
      v.optional(v.picklist(['raw', 'decrypted']), 'raw'),
      v.description(
        'Optionally specify a media type to stream. If `decrpyted` selected, Telnyx will decrypt incoming SIP media before forking to the target. `rx` and `tx` are required fields if `decrypted` selected.',
      ),
      v.metadata({ examples: ['decrypted'] }),
    ),
    target: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The network target, <udp:ip_address:port>, where the call's RTP media packets should be forwarded. Both incoming and outgoing media packets will be delivered to the specified target, and information about the stream will be included in the encapsulation protocol header, including the direction (0 = inbound; 1 = outbound), leg (0 = A-leg; 1 = B-leg), and call_leg_id.",
        ),
        v.metadata({ examples: ['udp:192.0.2.1:9000'] }),
      ),
    ),
    tx: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The network target, <udp:ip_address:port>, where the call's outgoing RTP media packets should be forwarded.",
        ),
        v.metadata({ examples: ['192.0.2.1:9001'] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        rx: '192.0.2.1:9000',
        target: 'udp:192.0.2.1:9000',
        tx: '192.0.2.1:9001',
      },
    ],
  }),
)

export type StartForkingRequest = v.InferOutput<typeof StartForkingRequestSchema>

export const StartRecordingRequestSchema = v.pipe(
  v.object({
    channels: v.pipe(
      v.picklist(['single', 'dual']),
      v.description(
        'When `dual`, final audio file will be stereo recorded with the first leg on channel A, and the rest on channel B.',
      ),
      v.metadata({ examples: ['single'] }),
    ),
    client_state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
    format: v.pipe(
      v.picklist(['wav', 'mp3']),
      v.description(
        'The audio file format used when storing the call recording. Can be either `mp3` or `wav`.',
      ),
      v.metadata({ examples: ['mp3'] }),
    ),
    max_length: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        0,
      ),
      v.description(
        'Defines the maximum length for the recording in seconds. Minimum value is 0. Maximum value is 14400. Default is 0 (infinite)',
      ),
      v.metadata({ examples: [100] }),
    ),
    play_beep: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If enabled, a beep sound will be played at the start of a recording.'),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type StartRecordingRequest = v.InferOutput<typeof StartRecordingRequestSchema>

export const StopForkingRequestSchema = v.pipe(
  v.partial(
    v.object({
      client_state: v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
      command_id: v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  }),
)

export type StopForkingRequest = v.InferOutput<typeof StopForkingRequestSchema>

export const StopGatherRequestSchema = v.pipe(
  v.partial(
    v.object({
      client_state: v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
      command_id: v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  }),
)

export type StopGatherRequest = v.InferOutput<typeof StopGatherRequestSchema>

export const StopRecordingRequestSchema = v.pipe(
  v.partial(
    v.object({
      client_state: v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
      command_id: v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  }),
)

export type StopRecordingRequest = v.InferOutput<typeof StopRecordingRequestSchema>

export const SubNumberOrderSchema = v.partial(
  v.object({
    country_code: v.pipe(v.string(), v.metadata({ examples: ['US'], readOnly: true })),
    created_at: v.pipe(
      v.string(),
      v.description('An ISO 8901 datetime string denoting when the number order was created.'),
      v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true }),
    ),
    order_request_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c293'], readOnly: true }),
    ),
    phone_number_type: v.pipe(
      v.picklist(['local', 'toll-free', 'mobile', 'national', 'shared-cost']),
      v.metadata({ examples: ['local'] }),
    ),
    phone_numbers_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The count of phone numbers in the number order.'),
      v.metadata({ examples: [1], readOnly: true }),
    ),
    record_type: v.pipe(v.string(), v.metadata({ examples: ['sub_number_order'], readOnly: true })),
    regulatory_requirements: v.array(SubNumberOrderRegulatoryRequirementSchema),
    requirements_met: v.pipe(
      v.boolean(),
      v.description('True if all requirements are met for every phone number, false otherwise.'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('An ISO 8901 datetime string for when the number order was updated.'),
      v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['d70873cd-7c98-401a-81b6-b1ae08246995'] }),
    ),
  }),
)

export type SubNumberOrder = v.InferOutput<typeof SubNumberOrderSchema>

export const TelephonyCredentialSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.description('ISO-8601 formatted date indicating when the resource was created.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
      expired: v.pipe(v.boolean(), v.description('Defaults to false')),
      expires_at: v.pipe(
        v.string(),
        v.description('ISO-8601 formatted date indicating when the resource will expire.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Identifies the resource.'),
        v.metadata({ examples: ['c215ade3-0d39-418e-94be-c5f780760199'] }),
      ),
      name: v.string(),
      record_type: v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['credential'] }),
      ),
      resource_id: v.pipe(
        v.string(),
        v.description('Identifies the resource this credential is associated with.'),
        v.metadata({ examples: ['connection:1234567890'] }),
      ),
      sip_password: v.pipe(
        v.string(),
        v.description('The randomly generated SIP password for the credential.'),
        v.metadata({ examples: ['a92dbcfb60184a8cb330b0acb2f7617b'] }),
      ),
      sip_username: v.pipe(
        v.string(),
        v.description('The randomly generated SIP username for the credential.'),
        v.metadata({ examples: ['gencrednCvHU5IYpSBPPsXI2iQsDX'] }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('ISO-8601 formatted date indicating when the resource was updated.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type TelephonyCredential = v.InferOutput<typeof TelephonyCredentialSchema>

export const TelephonyCredentialCreateRequestSchema = v.pipe(
  v.object({
    connection_id: v.pipe(
      v.string(),
      v.description('Identifies the Credential Connection this credential is associated with.'),
      v.metadata({ examples: ['1234567890'] }),
    ),
    expires_at: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO-8601 formatted date indicating when the credential will expire.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
    ),
    name: v.optional(v.string()),
    tag: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Tags a credential to filter for bulk operations. A single tag can hold at maximum 1000 credentials.',
        ),
        v.metadata({ examples: ['some_tag'] }),
      ),
    ),
  }),
  v.metadata({ examples: [{ connection_id: '1234567890', name: 'My-new-credential' }] }),
)

export type TelephonyCredentialCreateRequest = v.InferOutput<
  typeof TelephonyCredentialCreateRequestSchema
>

export const TelephonyCredentialUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      connection_id: v.pipe(
        v.string(),
        v.description('Identifies the Credential Connection this credential is associated with.'),
        v.metadata({ examples: ['987654321'] }),
      ),
      expires_at: v.pipe(
        v.string(),
        v.description('ISO-8601 formatted date indicating when the credential will expire.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
      name: v.string(),
      tag: v.pipe(
        v.string(),
        v.description(
          'Tags a credential to filter for bulk operations. A single tag can hold at maximum 1000 credentials.',
        ),
        v.metadata({ examples: ['some_tag'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ connection_id: '987654321', name: 'My-new-updated-credential' }] }),
)

export type TelephonyCredentialUpdateRequest = v.InferOutput<
  typeof TelephonyCredentialUpdateRequestSchema
>

export const UpdatedAtSchema = v.pipe(
  v.string(),
  v.description('ISO 8601 formatted date indicating when the resource was updated.'),
  v.metadata({ examples: ['2020-02-03T22:25:27.521Z'] }),
)

export type UpdatedAt = v.InferOutput<typeof UpdatedAtSchema>

export const TexmlApplicationSchema = v.pipe(
  v.object({
    active: v.optional(ConnectionActiveSchema),
    anchorsite_override: v.optional(AnchorsiteOverrideSchema),
    created_at: v.optional(CreatedAtSchema),
    dtmf_type: v.optional(DtmfTypeSchema),
    first_command_timeout: v.optional(FirstCommandTimeoutSchema),
    first_command_timeout_secs: v.optional(FirstCommandTimeoutSecsSchema),
    friendly_name: v.optional(ApplicationNameSchema),
    id: v.optional(IntIdSchema),
    inbound: v.optional(
      v.object({
        channel_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sip_subdomain: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            ),
            v.metadata({ examples: ['example'] }),
          ),
        ),
        sip_subdomain_receive_settings: v.pipe(
          v.optional(v.picklist(['only_my_connections', 'from_anyone']), 'from_anyone'),
          v.description(
            'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
          ),
          v.metadata({ examples: ['only_my_connections'] }),
        ),
      }),
    ),
    outbound: v.optional(
      v.partial(
        v.object({
          channel_limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
            ),
            v.metadata({ examples: [10] }),
          ),
          outbound_voice_profile_id: OutboundVoiceProfileIdSchema,
        }),
      ),
    ),
    record_type: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['texml_application'] }),
      ),
    ),
    status_callback: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'URL for Telnyx to send requests to containing information about call progress events.',
        ),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
    status_callback_method: v.pipe(
      v.optional(v.picklist(['get', 'post']), 'post'),
      v.description(
        'HTTP request method Telnyx should use when requesting the status_callback URL.',
      ),
      v.metadata({ examples: ['get'] }),
    ),
    updated_at: v.optional(UpdatedAtSchema),
    voice_fallback_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
        ),
        v.metadata({ examples: ['https://fallback.example.com'] }),
      ),
    ),
    voice_method: v.pipe(
      v.optional(v.picklist(['get', 'post']), 'post'),
      v.description(
        "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
      ),
      v.metadata({ examples: ['get'] }),
    ),
    voice_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL to which Telnyx will deliver your XML Translator webhooks.'),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type TexmlApplication = v.InferOutput<typeof TexmlApplicationSchema>

export const TranscriptionSchema = v.pipe(
  v.partial(
    v.object({
      event_type: v.pipe(
        v.literal('call.transcription'),
        v.description('The type of event being delivered.'),
        v.metadata({ examples: ['call.transcription'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 datetime of when the event occurred.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
      ),
      payload: v.partial(
        v.object({
          call_control_id: v.pipe(
            v.string(),
            v.description('Unique identifier and token for controlling the call.'),
            v.metadata({ examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }),
          ),
          call_leg_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] }),
          ),
          call_session_id: v.pipe(
            v.string(),
            v.description(
              'ID that is unique to the call session and can be used to correlate webhook events.',
            ),
            v.metadata({ examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'] }),
          ),
          client_state: v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('Telnyx connection ID used in the call.'),
            v.metadata({ examples: ['7267xxxxxxxxxxxxxx'] }),
          ),
          transcription_data: v.partial(
            v.object({
              confidence: v.pipe(
                v.number(),
                v.description('Speech recognition confidence level.'),
                v.metadata({ examples: [0.977219] }),
              ),
              transcript: v.pipe(
                v.string(),
                v.description('Recognized text.'),
                v.metadata({ examples: ['hello this is a test speech'] }),
              ),
            }),
          ),
        }),
      ),
      record_type: v.pipe(
        v.literal('event'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['event'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type Transcription = v.InferOutput<typeof TranscriptionSchema>

export const TranscriptionEventSchema = v.partial(v.object({ data: TranscriptionSchema }))

export type TranscriptionEvent = v.InferOutput<typeof TranscriptionEventSchema>

export const TranscriptionStartRequestSchema = v.pipe(
  v.object({
    client_state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
    language: v.pipe(
      v.optional(v.picklist(['de', 'en', 'es', 'fr', 'it', 'pl']), 'en'),
      v.description('Language to use for speech recognition'),
      v.metadata({ examples: ['en'] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        language: 'en',
      },
    ],
  }),
)

export type TranscriptionStartRequest = v.InferOutput<typeof TranscriptionStartRequestSchema>

export const TranscriptionStopRequestSchema = v.pipe(
  v.partial(
    v.object({
      client_state: v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
      command_id: v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  }),
)

export type TranscriptionStopRequest = v.InferOutput<typeof TranscriptionStopRequestSchema>

export const TransferCallRequestSchema = v.pipe(
  v.object({
    answering_machine_detection: v.pipe(
      v.optional(
        v.picklist(['detect', 'detect_beep', 'detect_words', 'greeting_end', 'disabled']),
        'disabled',
      ),
      v.description(
        "Enables Answering Machine Detection. When a call is answered, Telnyx runs real-time detection to determine if it was picked up by a human or a machine and sends an `call.machine.detection.ended` webhook with the analysis result. If 'greeting_end' or 'detect_words' is used and a 'machine' is detected, you will receive another 'call.machine.greeting.ended' webhook when the answering machine greeting ends with a beep or silence. If `detect_beep` is used, you will only receive 'call.machine.greeting.ended' if a beep is detected.",
      ),
    ),
    answering_machine_detection_config: v.optional(
      v.pipe(
        v.object({
          after_greeting_silence_millis: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              800,
            ),
            v.description(
              'Silence duration threshold after a greeting message or voice for it be considered human.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          between_words_silence_millis: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              50,
            ),
            v.description('Maximum threshold for silence between words.'),
            v.metadata({ examples: [100] }),
          ),
          greeting_duration_millis: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              3500,
            ),
            v.description(
              'Maximum threshold of a human greeting. If greeting longer than this value, considered machine.',
            ),
            v.metadata({ examples: [1500] }),
          ),
          greeting_silence_duration_millis: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              1500,
            ),
            v.description(
              'If machine already detected, maximum threshold for silence between words. If exceeded, the greeting is considered ended.',
            ),
            v.metadata({ examples: [2000] }),
          ),
          greeting_total_analysis_time_millis: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              5000,
            ),
            v.description(
              'If machine already detected, maximum timeout threshold to determine the end of the machine greeting.',
            ),
            v.metadata({ examples: [7500] }),
          ),
          initial_silence_millis: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              3500,
            ),
            v.description(
              'If initial silence duration is greater than this value, consider it a machine.',
            ),
            v.metadata({ examples: [1800] }),
          ),
          maximum_number_of_words: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              5,
            ),
            v.description(
              'If number of detected words is greater than this value, consder it a machine.',
            ),
            v.metadata({ examples: [3] }),
          ),
          maximum_word_length_millis: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              3500,
            ),
            v.description(
              'If a single word lasts longer than this threshold, consider it a machine.',
            ),
            v.metadata({ examples: [2000] }),
          ),
          silence_threshold: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              256,
            ),
            v.description('Minimum noise threshold for any analysis.'),
            v.metadata({ examples: [512] }),
          ),
          total_analysis_time_millis: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              3500,
            ),
            v.description('Maximum timeout threshold for overall detection.'),
            v.metadata({ examples: [5000] }),
          ),
        }),
        v.description(
          "Optional configuration parameters to modify 'answering_machine_detection' performance.",
        ),
      ),
    ),
    audio_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL of a file to be played back when the transfer destination answers before bridging the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
        ),
        v.metadata({ examples: ['http://example.com/message.wav'] }),
      ),
    ),
    client_state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
    custom_headers: v.optional(
      v.pipe(
        v.array(CustomSipHeaderSchema),
        v.description('Custom headers to be added to the SIP INVITE.'),
        v.metadata({
          examples: [
            [
              { name: 'head_1', value: 'val_1' },
              { name: 'head_2', value: 'val_2' },
            ],
          ],
        }),
      ),
    ),
    from: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `from` number to be used as the caller id presented to the destination (`to` number). The number should be in +E164 format. This attribute will default to the `from` number of the original call if omitted.',
        ),
        v.metadata({ examples: ['+18005550101'] }),
      ),
    ),
    from_display_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `from_display_name` string to be used as the caller id name (SIP From Display Name) presented to the destination (`to` number). The string should have a maximum of 128 characters, containing only letters, numbers, spaces, and -_~!.+ special characters. If ommited, the display name will be the same as the number in the `from` field.',
        ),
        v.metadata({ examples: ['Company Name'] }),
      ),
    ),
    media_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The media_name of a file to be played back when the transfer destination answers before bridging the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        ),
        v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
      ),
    ),
    sip_auth_password: v.optional(
      v.pipe(
        v.string(),
        v.description('SIP Authentication password used for SIP challenges.'),
        v.metadata({ examples: ['password'] }),
      ),
    ),
    sip_auth_username: v.optional(
      v.pipe(
        v.string(),
        v.description('SIP Authentication username used for SIP challenges.'),
        v.metadata({ examples: ['username'] }),
      ),
    ),
    target_leg_client_state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to add state to every subsequent webhook for the new leg. It must be a valid Base-64 encoded string.',
        ),
        v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
      ),
    ),
    time_limit_secs: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        14400,
      ),
      v.description(
        'Sets the maximum duration of a Call Control Leg in seconds. If the time limit is reached, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `time_limit` will be sent. For example, by setting a time limit of 120 seconds, a Call Leg will be automatically terminated two minutes after being answered. The default time limit is 14400 seconds or 4 hours and this is also the maximum allowed call length.',
      ),
      v.metadata({ examples: [600] }),
    ),
    timeout_secs: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        30,
      ),
      v.description(
        'The number of seconds that Telnyx will wait for the call to be answered by the destination to which it is being transferred. If the timeout is reached before an answer is received, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `timeout` will be sent. Minimum value is 5 seconds. Maximum value is 120 seconds.',
      ),
      v.metadata({ examples: [60] }),
    ),
    to: v.pipe(
      v.string(),
      v.description('The DID or SIP URI to dial out and bridge to the given call.'),
      v.metadata({ examples: ['+18005550100 or sip:username@sip.telnyx.com'] }),
    ),
    webhook_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
        ),
        v.metadata({ examples: ['https://www.example.com/server-b/'] }),
      ),
    ),
    webhook_url_method: v.pipe(
      v.optional(v.picklist(['POST', 'GET']), 'POST'),
      v.description('HTTP request type used for `webhook_url`.'),
      v.metadata({ examples: ['GET'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type TransferCallRequest = v.InferOutput<typeof TransferCallRequestSchema>

export const UnprocessableEntityErrorSchema = v.object({
  code: v.string(),
  detail: v.optional(v.string()),
  meta: v.optional(v.object({})),
  source: v.optional(
    v.partial(
      v.object({
        parameter: v.pipe(
          v.string(),
          v.description('Indicates which query parameter caused the error.'),
        ),
        pointer: v.pipe(
          v.string(),
          v.description('JSON pointer (RFC6901) to the offending entity.'),
        ),
      }),
    ),
  ),
  title: v.string(),
})

export type UnprocessableEntityError = v.InferOutput<typeof UnprocessableEntityErrorSchema>

export const UpdateAuthenticationProviderRequestSchema = v.pipe(
  v.partial(
    v.object({
      active: ActiveSchema,
      name: Name2Schema,
      settings: SettingsSchema,
      settings_url: SettingsUrlSchema,
      short_name: ShortNameSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type UpdateAuthenticationProviderRequest = v.InferOutput<
  typeof UpdateAuthenticationProviderRequestSchema
>

export const UpdateBillingGroupSchema = v.pipe(
  v.partial(v.object({ name: v.pipe(v.string(), v.description('A name for the billing group')) })),
  v.metadata({ examples: [{ name: 'string' }] }),
)

export type UpdateBillingGroup = v.InferOutput<typeof UpdateBillingGroupSchema>

export const UpdateCallControlApplicationRequestSchema = v.pipe(
  v.object({
    active: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Specifies whether the connection can be used.'),
    ),
    anchorsite_override: v.pipe(
      v.optional(
        v.picklist(['"Latency"', '"Chicago, IL"', '"Ashburn, VA"', '"San Jose, CA"']),
        '"Latency"',
      ),
      v.description(
        "<code>Latency</code> directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
      ),
      v.metadata({ examples: ['"Amsterdam, Netherlands"'] }),
    ),
    application_name: v.pipe(
      v.string(),
      v.description('A user-assigned name to help manage the application.'),
      v.metadata({ examples: ['call-router'] }),
    ),
    dtmf_type: v.pipe(
      v.optional(v.picklist(['RFC 2833', 'Inband', 'SIP INFO']), 'RFC 2833'),
      v.description(
        'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
      ),
      v.metadata({ examples: ['Inband'] }),
    ),
    first_command_timeout: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
      ),
      v.metadata({ examples: [true] }),
    ),
    first_command_timeout_secs: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 30),
      v.description('Specifies how many seconds to wait before timing out a dial command.'),
      v.metadata({ examples: [10] }),
    ),
    inbound: v.optional(CallControlApplicationInboundSchema),
    outbound: v.optional(CallControlApplicationOutboundSchema),
    webhook_api_version: v.pipe(
      v.optional(v.picklist(['1', '2']), '1'),
      v.description('Determines which webhook format will be used, Telnyx API v1 or v2.'),
      v.metadata({ examples: ['1'] }),
    ),
    webhook_event_failover_url: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
      v.description(
        "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
      ),
      v.metadata({ examples: ['https://failover.example.com'] }),
    ),
    webhook_event_url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
      ),
      v.metadata({ examples: ['https://example.com'] }),
    ),
    webhook_timeout_secs: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30))), null),
      v.description('Specifies how many seconds to wait before timing out a webhook.'),
      v.metadata({ examples: [25] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type UpdateCallControlApplicationRequest = v.InferOutput<
  typeof UpdateCallControlApplicationRequestSchema
>

export const UpdateConferenceRequestSchema = v.pipe(
  v.object({
    call_control_id: v.pipe(
      v.string(),
      v.description('Unique identifier and token for controlling the call'),
      v.metadata({
        examples: [
          'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
        ],
      }),
    ),
    command_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        ),
        v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
      ),
    ),
    supervisor_role: v.pipe(
      v.picklist(['barge', 'monitor', 'none', 'whisper']),
      v.description(
        'Sets the participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
      ),
      v.metadata({ examples: ['whisper'] }),
    ),
    whisper_call_control_ids: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Array of unique call_control_ids the supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
        ),
        v.metadata({
          examples: [
            [
              'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
              'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
            ],
          ],
        }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type UpdateConferenceRequest = v.InferOutput<typeof UpdateConferenceRequestSchema>

export const UpdateCredentialConnectionRequestSchema = v.pipe(
  v.object({
    active: v.optional(v.pipe(v.boolean(), v.description('Defaults to true'))),
    anchorsite_override: v.optional(AnchorsiteOverrideSchema),
    connection_name: v.optional(v.string()),
    default_on_hold_comfort_noise_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
      ),
    ),
    dtmf_type: v.optional(DtmfTypeSchema),
    encode_contact_header_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
      ),
    ),
    encrypted_media: v.optional(EncryptedMediaSchema),
    inbound: v.optional(CredentialInboundSchema),
    onnet_t38_passthrough_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
      ),
    ),
    outbound: v.optional(CredentialOutboundSchema),
    password: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
        ),
        v.metadata({ examples: ['my123secure456password789'] }),
      ),
    ),
    rtcp_settings: v.optional(ConnectionRtcpSettingsSchema),
    sip_uri_calling_preference: v.pipe(
      v.optional(v.picklist(['disabled', 'unrestricted', 'internal']), 'disabled'),
      v.description(
        'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
      ),
    ),
    user_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
        ),
        v.metadata({ examples: ['myusername123'] }),
      ),
    ),
    webhook_api_version: v.pipe(
      v.optional(v.picklist(['1', '2']), '1'),
      v.description('Determines which webhook format will be used, Telnyx API v1 or v2.'),
      v.metadata({ examples: ['1'] }),
    ),
    webhook_event_failover_url: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
      v.description(
        "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
      ),
      v.metadata({ examples: ['https://failover.example.com'] }),
    ),
    webhook_event_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        ),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
    webhook_timeout_secs: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30))), null),
      v.description('Specifies how many seconds to wait before timing out a webhook.'),
      v.metadata({ examples: [25] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type UpdateCredentialConnectionRequest = v.InferOutput<
  typeof UpdateCredentialConnectionRequestSchema
>

export const UpdateFaxApplicationRequestSchema = v.pipe(
  v.object({
    active: v.optional(ConnectionActiveSchema),
    anchorsite_override: v.optional(AnchorsiteOverrideSchema),
    application_name: ApplicationNameSchema,
    inbound: v.optional(
      v.object({
        channel_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sip_subdomain: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            ),
            v.metadata({ examples: ['example'] }),
          ),
        ),
        sip_subdomain_receive_settings: v.pipe(
          v.optional(v.picklist(['only_my_connections', 'from_anyone']), 'from_anyone'),
          v.description(
            'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
          ),
          v.metadata({ examples: ['only_my_connections'] }),
        ),
      }),
    ),
    outbound: v.optional(
      v.partial(
        v.object({
          channel_limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
            ),
            v.metadata({ examples: [10] }),
          ),
          outbound_voice_profile_id: OutboundVoiceProfileIdSchema,
        }),
      ),
    ),
    webhook_event_failover_url: v.optional(WebhookEventFailoverUrlSchema),
    webhook_event_url: WebhookEventUrlSchema,
    webhook_timeout_secs: v.optional(WebhookTimeoutSecsSchema),
  }),
  v.metadata({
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
  }),
)

export type UpdateFaxApplicationRequest = v.InferOutput<typeof UpdateFaxApplicationRequestSchema>

export const UpdateFqdnConnectionRequestSchema = v.pipe(
  v.object({
    active: v.optional(v.pipe(v.boolean(), v.description('Defaults to true'))),
    anchorsite_override: v.optional(AnchorsiteOverrideSchema),
    connection_name: v.optional(v.string()),
    default_on_hold_comfort_noise_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
      ),
    ),
    dtmf_type: v.optional(DtmfTypeSchema),
    encode_contact_header_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
      ),
    ),
    encrypted_media: v.optional(EncryptedMediaSchema),
    inbound: v.optional(InboundFqdnSchema),
    onnet_t38_passthrough_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Enable on-net T38 if you prefer that the sender and receiver negotiate T38 directly when both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call according to each leg's settings.",
      ),
    ),
    rtcp_settings: v.optional(ConnectionRtcpSettingsSchema),
    transport_protocol: v.optional(FqdnConnectionTransportProtocolSchema),
    webhook_api_version: v.pipe(
      v.optional(v.picklist(['1', '2']), '1'),
      v.description('Determines which webhook format will be used, Telnyx API v1 or v2.'),
      v.metadata({ examples: ['1'] }),
    ),
    webhook_event_failover_url: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
      v.description(
        "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
      ),
      v.metadata({ examples: ['https://failover.example.com'] }),
    ),
    webhook_event_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        ),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
    webhook_timeout_secs: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30))), null),
      v.description('Specifies how many seconds to wait before timing out a webhook.'),
      v.metadata({ examples: [25] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type UpdateFqdnConnectionRequest = v.InferOutput<typeof UpdateFqdnConnectionRequestSchema>

export const UpdateFqdnRequestSchema = v.pipe(
  v.object({
    connection_id: v.optional(
      v.pipe(
        v.string(),
        v.description('ID of the FQDN connection to which this IP should be attached.'),
      ),
    ),
    dns_record_type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
        ),
        v.metadata({ examples: ['a'] }),
      ),
    ),
    fqdn: v.optional(
      v.pipe(
        v.string(),
        v.description('FQDN represented by this resource.'),
        v.metadata({ examples: ['example.com'] }),
      ),
    ),
    port: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer())), 5060),
      v.description('Port to use when connecting to this FQDN.'),
      v.metadata({ examples: [5060] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        connection_id: '1516447646313612565',
        dns_record_type: 'a',
        fqdn: 'example.com',
        port: 8080,
      },
    ],
  }),
)

export type UpdateFqdnRequest = v.InferOutput<typeof UpdateFqdnRequestSchema>

export const UpdateIpConnectionRequestSchema = v.pipe(
  v.object({
    active: v.optional(v.pipe(v.boolean(), v.description('Defaults to true'))),
    anchorsite_override: v.optional(AnchorsiteOverrideSchema),
    connection_name: v.optional(v.string()),
    default_on_hold_comfort_noise_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
      ),
    ),
    dtmf_type: v.optional(DtmfTypeSchema),
    encode_contact_header_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
      ),
    ),
    encrypted_media: v.optional(EncryptedMediaSchema),
    inbound: v.optional(InboundIpSchema),
    onnet_t38_passthrough_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
      ),
    ),
    outbound: v.optional(OutboundIpSchema),
    rtcp_settings: v.optional(ConnectionRtcpSettingsSchema),
    transport_protocol: v.pipe(
      v.optional(v.picklist(['UDP', 'TCP', 'TLS']), 'UDP'),
      v.description(
        'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
      ),
    ),
    webhook_api_version: v.pipe(
      v.optional(v.picklist(['1', '2']), '1'),
      v.description('Determines which webhook format will be used, Telnyx API v1 or v2.'),
      v.metadata({ examples: ['1'] }),
    ),
    webhook_event_failover_url: v.pipe(
      v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
      v.description(
        "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
      ),
      v.metadata({ examples: ['https://failover.example.com'] }),
    ),
    webhook_event_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        ),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
    webhook_timeout_secs: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30))), null),
      v.description('Specifies how many seconds to wait before timing out a webhook.'),
      v.metadata({ examples: [25] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type UpdateIpConnectionRequest = v.InferOutput<typeof UpdateIpConnectionRequestSchema>

export const UpdateIpRequestSchema = v.pipe(
  v.object({
    connection_id: v.optional(
      v.pipe(
        v.string(),
        v.description('ID of the IP Connection to which this IP should be attached.'),
      ),
    ),
    ip_address: v.pipe(
      v.string(),
      v.description('IP adddress represented by this resource.'),
      v.metadata({ examples: ['192.168.0.0'] }),
    ),
    port: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 5060),
      v.description('Port to use when connecting to this IP.'),
      v.metadata({ examples: [5060] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        connection_id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        ip_address: '192.168.0.0',
        port: 5060,
      },
    ],
  }),
)

export type UpdateIpRequest = v.InferOutput<typeof UpdateIpRequestSchema>

export const UpdateMediaMultipartRequestSchema = v.pipe(
  v.partial(
    v.object({
      media: v.pipe(
        v.file(),
        v.description('The file you want to upload. The maximum allowed size is 20 MB.'),
      ),
      ttl_secs: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
        ),
        v.metadata({ examples: [86400] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ media: 'string($binary)', ttl_secs: 86400 }] }),
)

export type UpdateMediaMultipartRequest = v.InferOutput<typeof UpdateMediaMultipartRequestSchema>

export const UpdateMediaRequestSchema = v.pipe(
  v.partial(
    v.object({
      media_url: v.pipe(
        v.string(),
        v.description(
          'The URL where the media to be stored in Telnyx network is currently hosted. The maximum allowed size is 20 MB.',
        ),
        v.metadata({ examples: ['http://www.example.com/audio.mp3'] }),
      ),
      ttl_secs: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
        ),
        v.metadata({ examples: [86400] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ media_url: 'http://www.example.com/audio.mp3', ttl_secs: 86400 }] }),
)

export type UpdateMediaRequest = v.InferOutput<typeof UpdateMediaRequestSchema>

export const UpdateMessagingProfileRequestSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was created.'),
        v.metadata({ readOnly: true }),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('Specifies whether the messaging profile is enabled or not.'),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifies the type of resource.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('A user friendly name for the messaging profile.')),
      number_pool_settings: NumberPoolSettingsSchema,
      record_type: v.pipe(
        v.literal('messaging_profile'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 formatted date indicating when the resource was updated.'),
        v.metadata({ readOnly: true }),
      ),
      url_shortener_settings: UrlShortenerSettingsSchema,
      v1_secret: v.pipe(
        v.string(),
        v.description('Secret used to authenticate with v1 endpoints.'),
      ),
      webhook_api_version: v.pipe(
        v.picklist(['1', '2', '2010-04-01']),
        v.description(
          'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
        ),
      ),
      webhook_failover_url: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description(
          'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
        ),
      ),
      webhook_url: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description('The URL where webhooks related to this messaging profile will be sent.'),
      ),
      whitelisted_destinations: v.pipe(
        v.nullable(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
              v.description('ISO 3166-1 alpha-2 country code.'),
            ),
          ),
        ),
        v.description(
          'Destinations to which the messaging profile is allowed to send. If set to `null`, all destinations will be allowed. Setting a value of `["*"]` has the equivalent effect. The elements in the list must be valid ISO 3166-1 alpha-2 country codes.',
        ),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type UpdateMessagingProfileRequest = v.InferOutput<
  typeof UpdateMessagingProfileRequestSchema
>

export const UpdateNumberOrderDocumentRequestSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.description(
          'An ISO 8901 datetime string denoting when the number order document was uploaded.',
        ),
        v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
      ),
      customer_reference: v.pipe(
        v.string(),
        v.description('A customer reference string for customer look ups.'),
        v.metadata({ examples: ['MY REF 001'] }),
      ),
      file_id: v.pipe(
        v.string(),
        v.description('The id of the file to associate as a number order document.'),
        v.metadata({ examples: ['1e3c5822-0362-4702-8e46-5a129f0d3976'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['387d1e31-a218-4375-8151-103f2d5e2d2c'], readOnly: true }),
      ),
      record_type: v.pipe(
        v.string(),
        v.metadata({ examples: ['number_order_document'], readOnly: true }),
      ),
      requirement_type: v.pipe(
        v.picklist(['address_proof', 'identification', 'reg_form']),
        v.metadata({ readOnly: true }),
      ),
      requirements_id: v.pipe(
        v.string(),
        v.description('Unique id for a requirement.'),
        v.metadata({ examples: ['36aaf27d-986b-493c-bd1b-de16af2e4292'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type UpdateNumberOrderDocumentRequest = v.InferOutput<
  typeof UpdateNumberOrderDocumentRequestSchema
>

export const UpdateRegulatoryRequirementSchema = v.partial(
  v.object({
    field_value: v.pipe(
      v.string(),
      v.description(
        'The value of the requirement, this could be an id to a resource or a string value.',
      ),
      v.metadata({ examples: ['45f45a04-b4be-4592-95b1-9306b9db2b21'] }),
    ),
    requirement_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique id for a requirement.'),
      v.metadata({ examples: ['8ffb3622-7c6b-4ccc-b65f-7a3dc0099576'] }),
    ),
  }),
)

export type UpdateRegulatoryRequirement = v.InferOutput<typeof UpdateRegulatoryRequirementSchema>

export const UpdateNumberOrderPhoneNumberRequestSchema = v.partial(
  v.object({ regulatory_requirements: v.array(UpdateRegulatoryRequirementSchema) }),
)

export type UpdateNumberOrderPhoneNumberRequest = v.InferOutput<
  typeof UpdateNumberOrderPhoneNumberRequestSchema
>

export const UpdateNumberOrderRequestSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.description('An ISO 8901 datetime string denoting when the number order was created.'),
        v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
      ),
      customer_reference: v.pipe(
        v.string(),
        v.description('A customer reference string for customer look ups.'),
        v.metadata({ examples: ['MY REF 001'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true }),
      ),
      phone_numbers: v.pipe(v.array(PhoneNumberSchema), v.metadata({ writeOnly: true })),
      phone_numbers_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The count of phone numbers in the number order.'),
        v.metadata({ examples: [1], readOnly: true }),
      ),
      record_type: v.pipe(v.string(), v.metadata({ examples: ['number_order'], readOnly: true })),
      requirements_met: v.pipe(
        v.boolean(),
        v.description('True if all requirements are met for every phone number, false otherwise.'),
        v.metadata({ examples: [true], readOnly: true }),
      ),
      status: v.pipe(
        v.picklist(['pending', 'success', 'failure']),
        v.description('The status of the order.'),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('An ISO 8901 datetime string for when the number order was updated.'),
        v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type UpdateNumberOrderRequest = v.InferOutput<typeof UpdateNumberOrderRequestSchema>

export const UpdateOutboundVoiceProfileRequestSchema = v.pipe(
  v.object({
    billing_group_id: v.pipe(
      v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        null,
      ),
      v.description(
        'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
      ),
      v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
    ),
    call_recording: v.optional(OutboundCallRecordingSchema),
    concurrent_call_limit: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Must be no more than your global concurrent call limit. Null means no limit.',
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    daily_spend_limit: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
        ),
        v.metadata({ examples: ['100.00'] }),
      ),
    ),
    daily_spend_limit_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
      ),
      v.metadata({ examples: [true] }),
    ),
    enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
      ),
      v.metadata({ examples: [true] }),
    ),
    max_destination_rate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
        ),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3)),
      v.description('A user-supplied name to help with organization.'),
      v.metadata({ examples: ['office'] }),
    ),
    service_plan: v.optional(ServicePlanSchema),
    tags: v.optional(v.pipe(v.array(v.string()), v.metadata({ examples: [['office-profile']] }))),
    traffic_type: v.optional(TrafficTypeSchema),
    usage_payment_method: v.optional(UsagePaymentMethodSchema),
    whitelisted_destinations: v.pipe(
      v.optional(v.array(v.string()), ['US', 'CA']),
      v.description(
        'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
      ),
      v.metadata({ examples: [['US', 'BR', 'AU']] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type UpdateOutboundVoiceProfileRequest = v.InferOutput<
  typeof UpdateOutboundVoiceProfileRequestSchema
>

export const UpdatePhoneNumberMessagingSettingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      messaging_product: v.pipe(
        v.string(),
        v.description('The requested messaging product the number should be on'),
        v.metadata({ examples: ['P2P'] }),
      ),
      messaging_profile_id: v.pipe(
        v.string(),
        v.description('Unique identifier for a messaging profile.'),
      ),
    }),
  ),
  v.metadata({
    examples: [
      { messaging_product: 'P2P', messaging_profile_id: 'dd50eba1-a0c0-4563-9925-b25e842a7cb6' },
    ],
  }),
)

export type UpdatePhoneNumberMessagingSettingsRequest = v.InferOutput<
  typeof UpdatePhoneNumberMessagingSettingsRequestSchema
>

export const UpdatePhoneNumberRequestSchema = v.pipe(
  v.object({
    billing_group_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the billing group associated with the phone number.'),
      ),
    ),
    connection_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the connection associated with the phone number.'),
      ),
    ),
    customer_reference: v.optional(
      v.pipe(
        v.string(),
        v.description('A customer reference string for customer look ups.'),
        v.metadata({ examples: ['MY REF 001'] }),
      ),
    ),
    external_pin: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, we will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies the type of resource.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    number_level_routing: v.pipe(
      v.optional(v.picklist(['enabled', 'disabled']), 'enabled'),
      v.description(
        'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('A list of user-assigned tags to help organize phone numbers.'),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type UpdatePhoneNumberRequest = v.InferOutput<typeof UpdatePhoneNumberRequestSchema>

export const UpdatePhoneNumberVoiceSettingsRequestSchema = v.pipe(
  v.object({
    call_forwarding: v.optional(CallForwardingSchema),
    call_recording: v.optional(CallRecordingSchema),
    cnam_listing: v.optional(CnamListingSchema),
    media_features: v.optional(MediaFeaturesSchema),
    tech_prefix_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Controls whether a tech prefix is enabled for this phone number.'),
    ),
    translated_number: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This field allows you to rewrite the destination number of an inbound call before the call is routed to you. The value of this field may be any alphanumeric value, and the value will replace the number originally dialed.',
        ),
      ),
    ),
    usage_payment_method: v.pipe(
      v.optional(v.picklist(['pay-per-minute', 'channel']), 'pay-per-minute'),
      v.description(
        'Controls whether a number is billed per minute or uses your concurrent channels.',
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type UpdatePhoneNumberVoiceSettingsRequest = v.InferOutput<
  typeof UpdatePhoneNumberVoiceSettingsRequestSchema
>

export const UpdatePortingOrderRequirementSchema = v.object({
  field_value: v.pipe(
    v.string(),
    v.description('identifies the document that satisfies this requirement'),
    v.metadata({ examples: ['9787fb5f-cbe5-4de4-b765-3303774ee9fe'] }),
  ),
  requirement_type_id: v.pipe(
    v.string(),
    v.description('Identifies the requirement type that meets this requirement'),
    v.metadata({ examples: ['59b0762a-b274-4f76-ac32-4d5cf0272e66'] }),
  ),
})

export type UpdatePortingOrderRequirement = v.InferOutput<
  typeof UpdatePortingOrderRequirementSchema
>

export const UpdatePortingOrderSchema = v.partial(
  v.object({
    activation_settings: v.partial(
      v.object({
        foc_datetime_requested: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('ISO 8601 formatted Date/Time requested for the FOC date'),
          v.metadata({ examples: ['2021-03-19T10:07:15.527Z'] }),
        ),
      }),
    ),
    customer_reference: v.string(),
    end_user: PortingEndUserSchema,
    misc: PortingOrderMiscSchema,
    phone_number_configuration: PortingOrderPhoneNumberConfigurationSchema,
    requirements: v.pipe(
      v.array(UpdatePortingOrderRequirementSchema),
      v.description('List of requirements for porting numbers.'),
    ),
    user_feedback: PortingOrderUserFeedbackSchema,
    webhook_url: v.pipe(v.string(), v.url()),
  }),
)

export type UpdatePortingOrder = v.InferOutput<typeof UpdatePortingOrderSchema>

export const UpdateShortCodeRequestSchema = v.pipe(
  v.object({
    messaging_profile_id: v.pipe(
      v.string(),
      v.description('Unique identifier for a messaging profile.'),
    ),
  }),
  v.metadata({ examples: [{ messaging_profile_id: 'abc85f64-5717-4562-b3fc-2c9600000000' }] }),
)

export type UpdateShortCodeRequest = v.InferOutput<typeof UpdateShortCodeRequestSchema>

export const UpdateSubNumberOrderRequestSchema = v.partial(
  v.object({ regulatory_requirements: v.array(UpdateRegulatoryRequirementSchema) }),
)

export type UpdateSubNumberOrderRequest = v.InferOutput<typeof UpdateSubNumberOrderRequestSchema>

export const UpdateTexmlApplicationRequestSchema = v.pipe(
  v.object({
    active: v.optional(ConnectionActiveSchema),
    anchorsite_override: v.optional(AnchorsiteOverrideSchema),
    dtmf_type: v.optional(DtmfTypeSchema),
    first_command_timeout: v.optional(FirstCommandTimeoutSchema),
    first_command_timeout_secs: v.optional(FirstCommandTimeoutSecsSchema),
    friendly_name: ApplicationNameSchema,
    inbound: v.optional(
      v.object({
        channel_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sip_subdomain: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            ),
            v.metadata({ examples: ['example'] }),
          ),
        ),
        sip_subdomain_receive_settings: v.pipe(
          v.optional(v.picklist(['only_my_connections', 'from_anyone']), 'from_anyone'),
          v.description(
            'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
          ),
          v.metadata({ examples: ['only_my_connections'] }),
        ),
      }),
    ),
    outbound: v.optional(
      v.partial(
        v.object({
          channel_limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
            ),
            v.metadata({ examples: [10] }),
          ),
          outbound_voice_profile_id: OutboundVoiceProfileIdSchema,
        }),
      ),
    ),
    status_callback: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'URL for Telnyx to send requests to containing information about call progress events.',
        ),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    ),
    status_callback_method: v.pipe(
      v.optional(v.picklist(['get', 'post']), 'post'),
      v.description(
        'HTTP request method Telnyx should use when requesting the status_callback URL.',
      ),
      v.metadata({ examples: ['get'] }),
    ),
    voice_fallback_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
        ),
        v.metadata({ examples: ['https://fallback.example.com'] }),
      ),
    ),
    voice_method: v.pipe(
      v.optional(v.picklist(['get', 'post']), 'post'),
      v.description(
        "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
      ),
      v.metadata({ examples: ['get'] }),
    ),
    voice_url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('URL to which Telnyx will deliver your XML Translator webhooks.'),
      v.metadata({ examples: ['https://example.com'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type UpdateTexmlApplicationRequest = v.InferOutput<
  typeof UpdateTexmlApplicationRequestSchema
>

export const UpdateUserRequestSchema = v.object({
  webhook_url: v.pipe(
    v.string(),
    v.description('The desired URL to set for your WhatsApp webhook endpoint.'),
    v.metadata({ examples: ['https://mywebhook.com/example/endpoint'] }),
  ),
})

export type UpdateUserRequest = v.InferOutput<typeof UpdateUserRequestSchema>

export const UpdateVerifyProfileCallRequestSchema = v.object({
  default_call_timeout_secs: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 45),
    v.description('Must be less than default_verification_timeout_secs'),
    v.metadata({ examples: [30] }),
  ),
  default_verification_timeout_secs: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      ),
      v.metadata({ examples: [300] }),
    ),
  ),
  speech_template: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optionally sets a speech text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
      ),
      v.metadata({
        examples: ['Hello, this is the Acme Inc verification code you requested: {code}.'],
      }),
    ),
  ),
})

export type UpdateVerifyProfileCallRequest = v.InferOutput<
  typeof UpdateVerifyProfileCallRequestSchema
>

export const UpdateVerifyProfileFlashcallRequestSchema = v.partial(
  v.object({
    default_verification_timeout_secs: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      ),
      v.metadata({ examples: [300] }),
    ),
  }),
)

export type UpdateVerifyProfileFlashcallRequest = v.InferOutput<
  typeof UpdateVerifyProfileFlashcallRequestSchema
>

export const UpdateVerifyProfilePSD2RequestSchema = v.partial(
  v.object({
    default_verification_timeout_secs: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      ),
      v.metadata({ examples: [300] }),
    ),
  }),
)

export type UpdateVerifyProfilePSD2Request = v.InferOutput<
  typeof UpdateVerifyProfilePSD2RequestSchema
>

export const UpdateVerifyProfileSMSRequestSchema = v.partial(
  v.object({
    default_verification_timeout_secs: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      ),
      v.metadata({ examples: [300] }),
    ),
    messaging_enabled: v.pipe(
      v.boolean(),
      v.description('Enables SMS text messaging for the Verify profile.'),
      v.metadata({ examples: [true] }),
    ),
    messaging_template: v.pipe(
      v.string(),
      v.description(
        'Optionally sets a messaging text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
      ),
      v.metadata({
        examples: ['Hello, this is the Acme Inc verification code you requested: {code}.'],
      }),
    ),
    rcs_enabled: v.pipe(
      v.boolean(),
      v.description('Enables RCS messaging for the Verify profile.'),
      v.metadata({ examples: [true] }),
    ),
    vsms_enabled: v.pipe(
      v.boolean(),
      v.description('Enables VSMS for the Verify profile.'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type UpdateVerifyProfileSMSRequest = v.InferOutput<
  typeof UpdateVerifyProfileSMSRequestSchema
>

export const UpdateVerifyProfileWhatsappRequestSchema = v.partial(
  v.object({
    app_name: v.pipe(
      v.string(),
      v.description(
        'The name that identifies the application requesting 2fa in the verification message.',
      ),
      v.metadata({ examples: ['Example Secure App'] }),
    ),
    default_verification_timeout_secs: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
      ),
      v.metadata({ examples: [300] }),
    ),
  }),
)

export type UpdateVerifyProfileWhatsappRequest = v.InferOutput<
  typeof UpdateVerifyProfileWhatsappRequestSchema
>

export const UploadFileMessagingHostedNumberOrderRequestSchema = v.pipe(
  v.partial(
    v.object({
      bill: v.pipe(
        v.file(),
        v.description(
          "Must be the last month's bill with proof of ownership of all of the numbers in the order in PDF format.",
        ),
      ),
      loa: v.pipe(
        v.file(),
        v.description('Must be a signed LOA for the numbers in the order in PDF format.'),
      ),
    }),
  ),
  v.metadata({ examples: [{ bill: 'bill example', loa: 'example loa' }] }),
)

export type UploadFileMessagingHostedNumberOrderRequest = v.InferOutput<
  typeof UploadFileMessagingHostedNumberOrderRequestSchema
>

export const UploadMediaSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      record_type: v.pipe(
        v.literal('whatsapp_media_id'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(''),
  v.metadata({
    examples: [{ id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68', record_type: 'whatsapp_media_id' }],
  }),
)

export type UploadMedia = v.InferOutput<typeof UploadMediaSchema>

export const UploadMediaMultipartRequestSchema = v.pipe(
  v.object({
    media: v.pipe(
      v.file(),
      v.description('The file you want to upload. The maximum allowed size is 20 MB.'),
    ),
    media_name: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier of a file.'),
        v.metadata({ examples: ['my_file'] }),
      ),
    ),
    ttl_secs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
        ),
        v.metadata({ examples: [86400] }),
      ),
    ),
  }),
  v.metadata({ examples: [{ media: 'string($binary)', media_name: 'my-file', ttl_secs: 86400 }] }),
)

export type UploadMediaMultipartRequest = v.InferOutput<typeof UploadMediaMultipartRequestSchema>

export const UploadMediaRequestSchema = v.pipe(
  v.object({
    media_name: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier of a file.'),
        v.metadata({ examples: ['my_file'] }),
      ),
    ),
    media_url: v.pipe(
      v.string(),
      v.description(
        'The URL where the media to be stored in Telnyx network is currently hosted. The maximum allowed size is 20 MB.',
      ),
      v.metadata({ examples: ['http://www.example.com/audio.mp3'] }),
    ),
    ttl_secs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
        ),
        v.metadata({ examples: [86400] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      { media_name: 'my-file', media_url: 'http://www.example.com/audio.mp3', ttl_secs: 86400 },
    ],
  }),
)

export type UploadMediaRequest = v.InferOutput<typeof UploadMediaRequestSchema>

export const UserBalanceSchema = v.pipe(
  v.partial(
    v.object({
      available_credit: v.pipe(
        v.string(),
        v.description('Available amount to spend (balance + credit limit)'),
        v.metadata({ examples: ['400.00'] }),
      ),
      balance: v.pipe(
        v.string(),
        v.description("The account's current balance."),
        v.metadata({ examples: ['300.00'] }),
      ),
      credit_limit: v.pipe(
        v.string(),
        v.description("The account's credit limit."),
        v.metadata({ examples: ['100.00'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('The ISO 4217 currency identifier.'),
        v.metadata({ examples: ['USD'] }),
      ),
      record_type: v.pipe(
        v.literal('balance'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['balance'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        available_credit: '400.00',
        balance: '300.00',
        credit_limit: '100.00',
        currency: 'USD',
        record_type: 'balance',
      },
    ],
  }),
)

export type UserBalance = v.InferOutput<typeof UserBalanceSchema>

export const ValidateAddressSchema = v.partial(
  v.object({
    administrative_area: AdministrativeAreaSchema,
    country_code: CountryCodeSchema,
    extended_address: ExtendedAddressSchema,
    locality: LocalitySchema,
    postal_code: PostalCodeSchema,
    street_address: StreetAddressSchema,
  }),
)

export type ValidateAddress = v.InferOutput<typeof ValidateAddressSchema>

export const ValidateAddressRequestSchema = v.object({
  administrative_area: v.optional(AdministrativeAreaSchema),
  country_code: CountryCodeSchema,
  extended_address: v.optional(ExtendedAddressSchema),
  locality: v.optional(LocalitySchema),
  postal_code: PostalCodeSchema,
  street_address: StreetAddressSchema,
})

export type ValidateAddressRequest = v.InferOutput<typeof ValidateAddressRequestSchema>

export const ValidateAddressResultSchema = v.object({
  errors: v.optional(v.array(ErrorSchema)),
  record_type: v.optional(
    v.pipe(
      v.string(),
      v.description('Identifies the type of the resource.'),
      v.metadata({ examples: ['address_validation'] }),
    ),
  ),
  result: v.pipe(
    v.picklist(['valid', 'invalid']),
    v.description('Indicates whether an address is valid or invalid.'),
    v.metadata({ examples: ['valid'] }),
  ),
  suggested: v.pipe(
    ValidateAddressSchema,
    v.description('Provides normalized address when available.'),
  ),
})

export type ValidateAddressResult = v.InferOutput<typeof ValidateAddressResultSchema>

export const VerifyProfileResponseDataWrapperSchema = v.partial(
  v.object({ data: VerifyProfileResponseSchema }),
)

export type VerifyProfileResponseDataWrapper = v.InferOutput<
  typeof VerifyProfileResponseDataWrapperSchema
>

export const VerifyVerificationCodeRequestSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description('This is the code the user submits for verification.'),
    v.metadata({ examples: ['17686'] }),
  ),
})

export type VerifyVerificationCodeRequest = v.InferOutput<
  typeof VerifyVerificationCodeRequestSchema
>

export const VerifyVerificationCodeResponseSchema = v.object({
  data: v.object({
    phone_number: v.pipe(
      v.string(),
      v.description('+E164 formatted phone number.'),
      v.metadata({ examples: ['+13035551234'] }),
    ),
    response_code: v.pipe(
      v.picklist(['accepted', 'rejected']),
      v.description('Identifies if the verification code has been accepted or rejected.'),
      v.metadata({ examples: ['accepted'] }),
    ),
  }),
})

export type VerifyVerificationCodeResponse = v.InferOutput<
  typeof VerifyVerificationCodeResponseSchema
>

export const WdrReportSchema = v.partial(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was created.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
    ),
    end_time: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating the end time.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifies the resource.'),
      v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'], readOnly: true }),
    ),
    record_type: v.pipe(
      v.string(),
      v.metadata({ examples: ['detail_records_report'], readOnly: true }),
    ),
    report_url: v.pipe(
      v.string(),
      v.description('The URL where the report content, when generated, will be published to.'),
      v.metadata({ examples: ['http://example.com'] }),
    ),
    start_time: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating the start time.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
    ),
    status: v.pipe(
      v.picklist(['pending', 'complete', 'failed', 'deleted']),
      v.description('Indicates the status of the report, which is updated asynchronously.'),
      v.metadata({ examples: ['pending'] }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('ISO 8601 formatted date-time indicating when the resource was updated.'),
      v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
    ),
  }),
)

export type WdrReport = v.InferOutput<typeof WdrReportSchema>

export const WdrReportRequestSchema = v.pipe(
  v.partial(
    v.object({
      end_time: v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date-time indicating the end time.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
      start_time: v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date-time indicating the start time.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [{ end_time: '2018-02-02T22:25:27.521Z', start_time: '2018-02-02T22:25:27.521Z' }],
  }),
)

export type WdrReportRequest = v.InferOutput<typeof WdrReportRequestSchema>

export const WebhookApiVersionSchema = v.pipe(
  v.optional(v.picklist(['1', '2']), '1'),
  v.description('Determines which webhook format will be used, Telnyx API v1 or v2.'),
  v.metadata({ examples: ['1'] }),
)

export type WebhookApiVersion = v.InferOutput<typeof WebhookApiVersionSchema>

export const WhatsAppDetailRecordReportSchema = v.partial(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2020-05-01T00:00:00-06:00'] }),
    ),
    download_link: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://portal-cdrs-usage.s3.amazonaws.com'] }),
    ),
    end_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2020-05-01T00:00:00-06:00'] }),
    ),
    id: v.pipe(v.string(), v.metadata({ examples: ['ab76c3b6-80cd-11eb-9439-0242ac130002'] })),
    record_type: v.pipe(v.string(), v.metadata({ examples: ['whatsapp_detail_record_report'] })),
    start_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2020-05-01T00:00:00-06:00'] }),
    ),
    status: v.picklist(['PENDING', 'COMPLETE', 'FAILED', 'EXPIRED']),
  }),
)

export type WhatsAppDetailRecordReport = v.InferOutput<typeof WhatsAppDetailRecordReportSchema>

export const WhatsAppDetailReportResponseSchema = v.partial(
  v.object({ data: WhatsAppDetailRecordReportSchema }),
)

export type WhatsAppDetailReportResponse = v.InferOutput<typeof WhatsAppDetailReportResponseSchema>

export const WhatsAppGetAllDetailReportResponseSchema = v.partial(
  v.object({ data: v.array(WhatsAppDetailRecordReportSchema), meta: PaginationMetaSchema }),
)

export type WhatsAppGetAllDetailReportResponse = v.InferOutput<
  typeof WhatsAppGetAllDetailReportResponseSchema
>

export const WhatsAppReportsReqSchema = v.object({
  end_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ examples: ['2021-05-01T00:00:00-06:00'] }),
  ),
  start_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ examples: ['2021-05-01T00:00:00-06:00'] }),
  ),
})

export type WhatsAppReportsReq = v.InferOutput<typeof WhatsAppReportsReqSchema>

export const WhatsAppUsageAggregationSchema = v.partial(
  v.object({
    cost: MoneySchema,
    count: v.pipe(v.string(), v.metadata({ examples: ['3'] })),
    direction: v.pipe(v.string(), v.metadata({ examples: ['inbound'] })),
    message_type: v.pipe(v.string(), v.metadata({ examples: ['template'] })),
    recipient_country_code: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
    record_type: v.pipe(v.string(), v.metadata({ examples: ['whatsapp_usage_aggregation'] })),
    status: v.pipe(v.string(), v.metadata({ examples: ['delivered'] })),
    telnyx_fee: MoneySchema,
    whatsapp_fee: MoneySchema,
  }),
)

export type WhatsAppUsageAggregation = v.InferOutput<typeof WhatsAppUsageAggregationSchema>

export const WhatsAppUsageAggregationsResponseContainerSchema = v.partial(
  v.object({ data: v.array(WhatsAppUsageAggregationSchema) }),
)

export type WhatsAppUsageAggregationsResponseContainer = v.InferOutput<
  typeof WhatsAppUsageAggregationsResponseContainerSchema
>

export const WhatsAppUserSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The WhatsApp User ID, usually a phone number.'),
        v.metadata({ examples: ['15125551212'] }),
      ),
      record_type: v.pipe(
        v.literal('whatsapp_user'),
        v.description('Identifies the type of the resource.'),
        v.metadata({ readOnly: true }),
      ),
      webhook_url: v.pipe(
        v.string(),
        v.description('The URL that WhatsApp webhooks are sent to.'),
        v.metadata({ examples: ['https://mywebhook.com/example/endpoint'] }),
      ),
    }),
  ),
  v.description('The WhatsApp user object'),
  v.metadata({
    examples: [
      {
        id: '15125551212',
        record_type: 'whatsapp_user',
        webhook_url: 'https://mywebhook.com/example/endpoint',
      },
    ],
  }),
)

export type WhatsAppUser = v.InferOutput<typeof WhatsAppUserSchema>

export const WirelessConnectivityLogSchema = v.pipe(
  v.partial(
    v.object({
      apn: v.pipe(
        v.string(),
        v.description(
          'The Access Point Name (APN) identifies the packet data network that a mobile data user wants to communicate with.',
        ),
        v.metadata({ examples: ['data00.telnyx'], readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Uniquely identifies the session.'),
        v.metadata({ examples: [137509451], readOnly: true }),
      ),
      imei: v.pipe(
        v.string(),
        v.description(
          'The International Mobile Equipment Identity (or IMEI) is a number, usually unique, that identifies the device currently being used connect to the network.',
        ),
        v.metadata({ examples: ['490154203237518'], readOnly: true }),
      ),
      imsi: v.pipe(
        v.string(),
        v.description(
          'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
        ),
        v.metadata({ examples: [81932214823362980], readOnly: true }),
      ),
      ipv4: v.pipe(
        v.string(),
        v.description(
          "The SIM's address in the currently connected network. This IPv4 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
        ),
        v.metadata({ examples: ['192.168.0.0'], readOnly: true }),
      ),
      ipv6: v.pipe(
        v.string(),
        v.description(
          "The SIM's address in the currently connected network. This IPv6 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
        ),
        v.metadata({ examples: ['2001:cdba:0000:0000:0000:0000:3257:9652'], readOnly: true }),
      ),
      log_type: v.pipe(
        v.picklist(['registration', 'data']),
        v.description(
          "The type of the session, 'registration' being the initial authentication session and 'data' the actual data transfer sessions.",
        ),
        v.metadata({ examples: ['registration'], readOnly: true }),
      ),
      mobile_country_code: v.pipe(
        v.string(),
        v.description(
          "It's a three decimal digit that identifies a country.<br/><br/>\nThis code is commonly seen joined with a Mobile Network Code (MNC) in a tuple that allows identifying a carrier known as PLMN (Public Land Mobile Network) code.",
        ),
        v.metadata({ examples: ['310'], readOnly: true }),
      ),
      mobile_network_code: v.pipe(
        v.string(),
        v.description(
          "It's a two to three decimal digits that identify a network.<br/><br/>\n This code is commonly seen joined with a Mobile Country Code (MCC) in a tuple that allows identifying a carrier known as PLMN (Public Land Mobile Network) code.",
        ),
        v.metadata({ examples: ['410'], readOnly: true }),
      ),
      radio_access_technology: v.pipe(
        v.string(),
        v.description('The radio technology the SIM card used during the session.'),
        v.metadata({ examples: ['LTE'], readOnly: true }),
      ),
      record_type: v.pipe(
        v.string(),
        v.metadata({ examples: ['wireless_connectivity_log'], readOnly: true }),
      ),
      sim_card_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The identification UUID of the related SIM card resource.'),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
      start_time: v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date-time indicating when the session started.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
      ),
      state: v.pipe(
        v.string(),
        v.description('The state of the SIM card after when the session happened.'),
        v.metadata({ examples: ['provisioned'], readOnly: true }),
      ),
      stop_time: v.pipe(
        v.string(),
        v.description('ISO 8601 formatted date-time indicating when the session ended.'),
        v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
      ),
    }),
  ),
  v.description(
    'This object represents a wireless connectivity session log that happened through a SIM card. It aids in finding out potential problems when the SIM is not able to attach properly.',
  ),
)

export type WirelessConnectivityLog = v.InferOutput<typeof WirelessConnectivityLogSchema>

export const Error2Schema = v.partial(
  v.object({ code: v.string(), detail: v.string(), title: v.string() }),
)

export type Error2 = v.InferOutput<typeof Error2Schema>

export const HttpHeadersSchema = v.pipe(
  v.array(v.pipe(v.string(), v.metadata({ examples: ['Header-Name: header value'] }))),
  v.description('List of headers, limited to 10kB.'),
)

export type HttpHeaders = v.InferOutput<typeof HttpHeadersSchema>

export const HttpSchema = v.pipe(
  v.partial(
    v.object({
      request: v.pipe(
        v.partial(
          v.object({
            headers: HttpHeadersSchema,
            url: v.pipe(v.string(), v.metadata({ examples: ['https://example.com/webhooks'] })),
          }),
        ),
        v.description('Request details.'),
      ),
      response: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              body: v.pipe(v.string(), v.description('Raw response body, limited to 10kB.')),
              headers: HttpHeadersSchema,
              status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
            }),
          ),
        ),
        v.description('Response details, optional.'),
      ),
    }),
  ),
  v.description('HTTP request and response information.'),
)

export type Http = v.InferOutput<typeof HttpSchema>

export const AttemptSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.pipe(v.array(Error2Schema), v.description('Webhook delivery errors.')),
      finished_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 timestamp indicating when the attempt has finished.'),
      ),
      http: HttpSchema,
      started_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 timestamp indicating when the attempt was initiated.'),
      ),
      status: v.picklist(['delivered', 'failed']),
    }),
  ),
  v.description('Webhook delivery attempt details.'),
  v.metadata({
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
  }),
)

export type Attempt = v.InferOutput<typeof AttemptSchema>

export const WebhookDeliverySchema = v.pipe(
  v.partial(
    v.object({
      attempts: v.pipe(
        v.array(AttemptSchema),
        v.description('Detailed delivery attempts, ordered by most recent.'),
        v.metadata({
          examples: [
            [
              {
                finished_at: '2020-08-10T14:00:05.595Z',
                http: {
                  request: {
                    headers: ['Accept: */*'],
                    url: 'https://fallback.example.com/webhooks',
                  },
                  response: {
                    body: 'All good.',
                    headers: ['Content-Type: text/html'],
                    status: 200,
                  },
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
      finished_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'ISO 8601 timestamp indicating when the last webhook response has been received.',
        ),
        v.metadata({ examples: ['2020-08-10T14:00:05.595Z'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Uniquely identifies the webhook_delivery record.'),
        v.metadata({ examples: ['f5586561-8ff0-4291-a0ac-84fe544797bd'] }),
      ),
      record_type: v.pipe(
        v.string(),
        v.description('Identifies the type of the resource.'),
        v.metadata({ examples: ['webhook_delivery'] }),
      ),
      started_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'ISO 8601 timestamp indicating when the first request attempt was initiated.',
        ),
        v.metadata({ examples: ['2020-08-10T14:00:00.000Z'] }),
      ),
      status: v.pipe(
        v.picklist(['delivered', 'failed']),
        v.description(
          "Delivery status: 'delivered' when successfuly delivered or 'failed' if all attempts have failed.",
        ),
      ),
      user_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Uniquely identifies the user that owns the webhook_delivery record.'),
        v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      ),
      webhook: v.pipe(
        v.partial(
          v.object({
            event_type: v.pipe(
              v.literal('webhook.command'),
              v.description('The type of event being delivered.'),
              v.metadata({ examples: ['webhook.command'] }),
            ),
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Identifies the type of resource.'),
              v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
            ),
            occurred_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('ISO 8601 datetime of when the event occurred.'),
              v.metadata({ examples: ['2018-02-02T22:25:27.521992Z'] }),
            ),
            payload: v.partial(v.object({})),
            record_type: v.pipe(
              v.literal('event'),
              v.description('Identifies the type of the resource.'),
              v.metadata({ examples: ['event'] }),
            ),
          }),
        ),
        v.description('Original webhook JSON data. Payload fields vary according to event type.'),
        v.metadata({
          examples: [
            {
              event_type: 'call_initiated',
              id: 'C9C0797E-901D-4349-A33C-C2C8F31A92C2',
              occurred_at: '2020-08-10T13:02:01.000Z',
              payload: { useful: 'information' },
              record_type: 'event',
            },
          ],
        }),
      ),
    }),
  ),
  v.description('Record of all attempts to deliver a webhook.'),
)

export type WebhookDelivery = v.InferOutput<typeof WebhookDeliverySchema>

export const AssociatedRecordTypeParamsSchema = v.pipe(
  v.picklist(['account', 'phone_number']),
  v.metadata({ examples: ['phone_number'] }),
)
export const BillingGroupIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const CallControlIdParamsSchema = v.string()
export const ChannelTypeIdParamsSchema = v.pipe(
  v.picklist(['webhook', 'sms', 'email', 'voice']),
  v.metadata({ examples: ['webhook'] }),
)
export const DocReqsActionFilterParamsSchema = v.pipe(
  v.picklist(['ordering', 'porting']),
  v.metadata({ examples: ['porting'] }),
)
export const DocReqsCountryFilterParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['US'] }))
export const DocReqsPhoneNumberTypeFilterParamsSchema = v.pipe(
  v.picklist(['local', 'national', 'toll-free']),
  v.metadata({ examples: ['local'] }),
)
export const DocReqsRequirementIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const DocReqsRequirementTypeIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const DocReqsRequirementTypeNameFilterParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['utility bill'] }),
)
export const DocReqsRequirementTypesSortParamsSchema = v.pipe(
  v.picklist(['created_at', 'name', 'updated_at']),
  v.metadata({ examples: ['country_code'] }),
)
export const DocReqsRequirementsSortParamsSchema = v.pipe(
  v.picklist(['action', 'country_code', 'locality', 'phone_number_type']),
  v.metadata({ examples: ['country_code'] }),
)
export const DocServiceDocumentIdFilterParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
)
export const FilterAddressBookParamsSchema = v.optional(v.string(), 'null')
export const FilterAddressByAdministrativeAreaParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['IL'] }),
)
export const FilterAddressByCountryCodeParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['US'] }),
)
export const FilterAddressByExtendedAddressParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['Suite 504'] }),
)
export const FilterAddressByIdParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['1293384261075731499'] }),
)
export const FilterAddressByLocalityParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['Chicago'] }),
)
export const FilterAddressByPostalCodeParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['60654'] }),
)
export const FilterAddressByStreetAddressParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['311 W Superior St'] }),
)
export const FilterApplicationNameParamsSchema = v.optional(v.string(), 'null')
export const FilterBasicStatusLifecycleParamsSchema = v.pipe(
  v.picklist(['in-progress', 'completed', 'failed']),
  v.metadata({ examples: ['in-progress'] }),
)
export const FilterByActivationStatusParamsSchema = ActivationStatusSchema
export const FilterByPhoneNumberParamsSchema = v.string()
export const FilterByPortabilityStatusParamsSchema = PortabilityStatusSchema
export const FilterByPortingOrderIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const FilterByPortingOrderStatusParamsSchema = PortingOrderStatusSchema
export const FilterCallEventStatusParamsSchema = v.pipe(
  v.picklist(['delivered', 'failed']),
  v.metadata({ examples: ['delivered'] }),
)
export const FilterCallEventTimestampEqualToParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['2019-03-29T11:10:00Z'] }),
)
export const FilterCallEventTimestampGreaterThanParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['2019-03-29T11:10:00Z'] }),
)
export const FilterCallEventTimestampGreaterThanOrEqualToParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['2019-03-29T11:10:00Z'] }),
)
export const FilterCallEventTimestampLessThanParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['2019-03-29T11:10:00Z'] }),
)
export const FilterCallEventTimestampLessThanOrEqualToParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['2019-03-29T11:10:00Z'] }),
)
export const FilterCallEventTypeParamsSchema = v.pipe(
  v.picklist(['command', 'webhook']),
  v.metadata({ examples: ['webhook'] }),
)
export const FilterCallLegIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const FilterCallSessionIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const FilterConferenceNameParamsSchema = v.string()
export const FilterConnectionNameParamsSchema = v.string()
export const FilterCostByAmountParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['2.53'] }))
export const FilterCostByCurrencyParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['USD'] }),
)
export const FilterCreatedAtParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
)
export const FilterCustomerReferenceContainsParamsSchema = v.string()
export const FilterCustomerReferenceEqualsParamsSchema = v.string()
export const FilterEmailContainsParamsSchema = v.optional(v.string(), 'null')
export const FilterEmailEqParamsSchema = v.optional(v.string(), 'null')
export const FilterInnerOutboundVoiceProfileIdParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['1293384261075731499'] }),
)
export const FilterNameParamsSchema = v.string()
export const FilterOutboundVoiceProfileIdParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['1293384261075731499'] }),
)
export const FilterQuantityParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
  v.metadata({ examples: [21] }),
)
export const FilterQuantityLessThanParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
  v.metadata({ examples: [21] }),
)
export const FilterResourceIdParamsSchema = v.string()
export const FilterSIMCardGroupIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9'] }),
)
export const FilterSipUsernameParamsSchema = v.string()
export const FilterStatusParamsSchema = v.string()
export const FilterStreetAddressParamsSchema = v.optional(v.string(), 'null')
export const FilterUpdatedAtParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
)
export const FilterUsedAsEmergencyParamsSchema = v.optional(v.string(), 'null')
export const FqdnIdParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['1517907029795014409'] }),
)
export const IdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const IncludeOTAUpdatesParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
  v.metadata({ examples: [true] }),
)
export const IncludeSIMCardGroupParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
  v.metadata({ examples: [true] }),
)
export const IntIdParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['1293384261075731499'] }),
)
export const IpIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
)
export const LedgerBillingGroupReportIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const LinkedRecordTypeFilterParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['porting_order'] }),
)
export const LinkedResourceIdFilterParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
)
export const MediaNameParamsSchema = v.string()
export const MessagingProfileIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const MessagingProfileMetricParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const MessagingProfileMetricTimeFrameParamsSchema = v.optional(
  v.picklist(['1h', '3h', '24h', '3d', '7d', '30d']),
  '24h',
)
export const NameFilterParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['office-profile'] }),
)
export const NotificationChannelIdParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] }),
)
export const NotificationEventConditionIdParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] }),
)
export const NotificationProfileIdParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] }),
)
export const NumberLookupTypeParamsSchema = v.picklist(['carrier', 'caller-name'])
export const OptionalTagParamsSchema = v.string()
export const PageNumberParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
    ),
    '1',
  ),
  v.metadata({ default: 1 }),
)
export const PageSizeParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(250),
    ),
    '20',
  ),
  v.metadata({ default: 20 }),
)
export const PathCommentIDParamsSchema = v.string()
export const PathPhoneNumberParamsSchema = v.string()
export const PathPortingOrderIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const PathPortingOrdersActivationJobIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const PhoneNumberParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['+18665552368'] }),
)
export const QueryIncludePhoneNumbersParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'true',
)
export const RequiredTagParamsSchema = v.string()
export const ResourceIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
)
export const SIMCardIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
)
export const ShortCodeIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const SortParamsSchema = v.pipe(
  v.optional(v.picklist(['created_at', 'email']), 'created_at'),
  v.metadata({ examples: ['email'] }),
)
export const SortAddressParamsSchema = v.pipe(
  v.optional(
    v.picklist(['created_at', 'first_name', 'last_name', 'business_name', 'street_address']),
    'created_at',
  ),
  v.metadata({ examples: ['street_address'] }),
)
export const SortAuthenticationProviderParamsSchema = v.pipe(
  v.optional(
    v.picklist([
      'name',
      '-name',
      'short_name',
      '-short_name',
      'active',
      '-active',
      'created_at',
      '-created_at',
      'updated_at',
      '-updated_at',
    ]),
    '-created_at',
  ),
  v.metadata({ examples: ['name'] }),
)
export const SortConnectionParamsSchema = v.pipe(
  v.optional(v.picklist(['created_at', 'connection_name', 'active']), 'created_at'),
  v.metadata({ examples: ['connection_name'] }),
)
export const SortOutboundVoiceProfileParamsSchema = v.pipe(
  v.optional(
    v.picklist([
      'enabled',
      '-enabled',
      'created_at',
      '-created_at',
      'name',
      '-name',
      'service_plan',
      '-service_plan',
      'traffic_type',
      '-traffic_type',
      'usage_payment_method',
      '-usage_payment_method',
    ]),
    '-created_at',
  ),
  v.metadata({ examples: ['name'] }),
)
export const StatusParamsSchema = v.pipe(
  v.picklist([
    'enabled',
    'enable-received',
    'enable-pending',
    'enable-submtited',
    'delete-received',
    'delete-pending',
    'delete-submitted',
    'deleted',
  ]),
  v.metadata({ examples: ['enable-received'] }),
)
export const IdParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] }))

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }
export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const AddressResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: AddressSchema })) } },
  description: 'Successful response',
}
export const AuthenticationProviderResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: AuthenticationProviderSchema })) },
  },
  description: 'Successful response',
}
export const BulkCredentialResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          data: v.partial(
            v.object({
              credentials: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Amount of credentials affected'),
                v.metadata({ examples: [0] }),
              ),
            }),
          ),
        }),
      ),
    },
  },
  description: 'Successful response for Bulk credential requests',
}
export const BulkSIMCardNetworkPreferenceResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          data: v.pipe(
            v.array(SIMCardNetworkPreferenceWithOTAUpdatesSchema),
            v.description('Multi requested SIM cards network preferences.'),
          ),
          errors: v.array(ErrorSchema),
        }),
      ),
    },
  },
  description: '',
}
export const BulkUploadDocServiceDocumentsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(DocServiceDocumentSchema) })),
    },
  },
  description: 'Successful response',
}
export const CallControlApplicationResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: CallControlApplicationSchema })) },
  },
  description: 'Successful response with details about a call control application.',
}
export const CallControlCommandResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: CallControlCommandResultSchema })) },
  },
  description: 'Successful response upon making a call control command.',
}
export const CheckContactResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: v.array(CheckContactSchema) })) },
  },
  description: 'Successful response with details about WhatsApp contact(s).',
}
export const CommentResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.intersect([CommentSchema, v.object({})]) })),
    },
  },
  description: 'A Comment Response',
}
export const ConferenceCommandResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: ConferenceCommandResultSchema })) },
  },
  description: 'Successful response upon making a conference command.',
}
export const ConferenceResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: ConferenceSchema })) } },
  description: 'Successful response with details about a conference.',
}
export const ConnectionResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: ConnectionSchema })) } },
  description: 'Successful response with details about a connection.',
}
export const CreateBillingGroupResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: BillingGroupSchema })) } },
  description: 'Expected billing group response to a valid request',
}
export const CreateLedgerBillingGroupReportResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: LedgerBillingGroupReportSchema })) },
  },
  description: 'Expected ledger billing group report response to a valid request',
}
export const CreatePrivateWirelessGatewayResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: PrivateWirelessGatewaySchema })) },
  },
  description: 'Successful response',
}
export const CreateRoomClientTokenResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          data: v.pipe(
            v.partial(
              v.object({
                refresh_token: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
                    ],
                  }),
                ),
                refresh_token_expires_at: v.pipe(
                  v.string(),
                  v.description('ISO 8601 timestamp when the refresh token expires.'),
                  v.metadata({ examples: ['2021-03-26T17:51:59Z'] }),
                ),
                token: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
                    ],
                  }),
                ),
                token_expires_at: v.pipe(
                  v.string(),
                  v.description('ISO 8601 timestamp when the token expires.'),
                  v.metadata({ examples: ['2021-03-26T17:51:59Z'] }),
                ),
              }),
            ),
            v.metadata({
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
            }),
          ),
        }),
      ),
    },
  },
  description: 'Create room client token response.',
}
export const CreateRoomResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: RoomSchema })) } },
  description: 'Create room response.',
}
export const CreateSimCardGroupResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: SIMCardGroupSchema })) } },
  description: 'Successful Response',
}
export const CreateSimCardOrderResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: SIMCardOrderSchema })) } },
  description: 'Successful Response',
}
export const CreateWdrReportResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: WdrReportSchema })) } },
  description: 'Successful response',
}
export const CredentialConnectionResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: CredentialConnectionSchema })) },
  },
  description: 'Successful response with details about a credential connection.',
}
export const CsvDownloadResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: v.array(CsvDownloadSchema) })) },
  },
  description: 'Successful response with details about a CSV download.',
}
export const DELETESIMCardNetworkPreferenceResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: SIMCardNetworkPreferenceWithOTAUpdatesSchema })),
    },
  },
  description:
    "A successful network preferences deletion response. <br/><br/>\nThe delete won't be done right away - this is an asynchronous operation. The request will return the resource with an in-progress OTA update resource (in the ota_updates node) representing the delete operation. Similarly to the PUT API, the resource will only be deleted when the OTA updated is successfully completed.",
}
export const DecommissionedSIMCardPublicIPResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: SIMCardPublicIPSchema })) } },
  description:
    'A successful and synchronous decommission of a public IP. This response happens when no further processing is required. Therefore, a new public IP can be requested right away.',
}
export const DeleteBillingGroupResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: BillingGroupSchema })) } },
  description: 'Expected billing group response to a valid request',
}
export const DeletePhoneNumberResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: PhoneNumberDeletedDetailedSchema })) },
  },
  description: 'Successful response with details about a phone number.',
}
export const DeletePrivateWirelessGatewayResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: PrivateWirelessGatewaySchema })) },
  },
  description: 'Successful response',
}
export const DeleteSimCardGroupResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: SIMCardGroupSchema })) } },
  description: 'Successful Response',
}
export const DeleteSimCardResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: SIMCardSchema })) } },
  description: 'Successful response',
}
export const DeleteWdrReportResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: WdrReportSchema })) } },
  description: 'Successful response',
}
export const DocReqsListRequirementTypesResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: DocReqsRequirementTypeListSchema, meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const DocReqsRequirementResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: DocReqsRequirementSchema })) },
  },
  description: 'Successful response',
}
export const DocReqsRequirementTypeResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: DocReqsRequirementTypeSchema })) },
  },
  description: 'Successful response',
}
export const DocServiceDocumentResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: DocServiceDocumentSchema })) },
  },
  description: 'Successful response',
}
export const DownloadDocServiceDocumentResponseResponse = {
  content: { '*': { schema: v.file() } },
  description: 'Successful response',
}
export const DownloadLOATemplateResponse = {
  content: { 'application/pdf': { schema: v.file() } },
  description: 'Successful response',
}
export const FaxApplicationResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: FaxApplicationSchema })) } },
  description: 'Successful response',
}
export const ForbiddenResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Forbidden',
}
export const FqdnConnectionResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: FqdnConnectionSchema })) } },
  description: 'Successful response with details about an FQDN connection.',
}
export const FqdnResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: FqdnSchema })) } },
  description: 'Successful response with details about an FQDN connection.',
}
export const GenericErrorResponseResponse = {
  content: { 'application/json': { schema: ErrorsSchema } },
  description: 'Unexpected error',
}
export const GetAllAddressResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(AddressSchema), meta: PaginationMetaSchema })),
    },
  },
  description: 'Successful response',
}
export const GetAllAuthenticationProviderResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(AuthenticationProviderSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllFaxApplicationsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(FaxApplicationSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllPrivateWirelessGatewaysResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(PrivateWirelessGatewaySchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllSimCardGroupsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(SIMCardGroupSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllSimCardOrdersResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(SIMCardOrderSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllTelephonyCredentialResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(TelephonyCredentialSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with multiple credentials',
}
export const GetAllTexmlApplicationsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(TexmlApplicationSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const GetFaxResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: FaxSchema })) } },
  description: 'Get fax response',
}
export const GetPrivateWirelessGatewayResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: PrivateWirelessGatewaySchema })) },
  },
  description: 'Successful response',
}
export const GetRoomParticipantResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: RoomParticipantSchema })) } },
  description: 'Get room participant response.',
}
export const GetRoomResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: RoomSchema })) } },
  description: 'Get room response.',
}
export const GetRoomSessionResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: RoomSessionSchema })) } },
  description: 'Get room session response.',
}
export const GetSimCardGroupResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: SIMCardGroupSchema })) } },
  description: 'Successful Response',
}
export const GetSimCardOrderResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: SIMCardOrderSchema })) } },
  description: 'Successful Response',
}
export const GetSimCardResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: SIMCardSchema })) } },
  description: 'Successful response',
}
export const GetWdrReportResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: WdrReportSchema })) } },
  description: 'Successful response',
}
export const GetWdrReportsResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: v.array(WdrReportSchema) })) },
  },
  description: 'Successful response',
}
export const InventoryCoverageResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(InventoryCoverageSchema), meta: InventoryCoverageMetadataSchema }),
      ),
    },
  },
  description: 'Successful response with a list of inventory coverage levels',
}
export const IpConnectionResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: IpConnectionSchema })) } },
  description: 'Successful response with details about an IP connection.',
}
export const IpResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: IpSchema })) } },
  description: 'Successful response with details about an IP.',
}
export const ListAvailablePhoneNumbersBlockResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          data: v.array(AvailablePhoneNumberBlockSchema),
          meta: AvailablePhoneNumbersMetadataSchema,
        }),
      ),
    },
  },
  description: 'Successful response with a list of available phone numbers blocks.',
}
export const ListAvailablePhoneNumbersResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          data: v.array(AvailablePhoneNumberSchema),
          meta: AvailablePhoneNumbersMetadataSchema,
        }),
      ),
    },
  },
  description: 'Successful response with a list of available phone numbers.',
}
export const ListBillingGroupsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(BillingGroupSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'A paginated array of billing groups',
}
export const ListCallControlApplicationsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(CallControlApplicationSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of call control applications.',
}
export const ListCallEventsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(CallEventSchema), meta: PaginationMetaSchema })),
    },
  },
  description: 'Successful response with a list of call events.',
}
export const ListConferencesResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(ConferenceSchema), meta: PaginationMetaSchema })),
    },
  },
  description: 'Successful response with a list of conferences.',
}
export const ListConnectionsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(ConnectionSchema), meta: PaginationMetaSchema })),
    },
  },
  description: 'Successful response with a list of connections.',
}
export const ListCredentialConnectionsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(CredentialConnectionSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of credential connections.',
}
export const ListCsvDownloadsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(CsvDownloadSchema), meta: PaginationMetaSchema })),
    },
  },
  description: 'Successful response with a list of CSV downloads.',
}
export const ListDocServiceDocumentLinksResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(DocServiceDocumentLinkSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListDocServiceDocumentsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(DocServiceDocumentSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListFaxesResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          data: v.array(FaxSchema),
          meta: v.pipe(
            v.object({}),
            v.metadata({
              examples: [{ page_number: 2, page_size: 1, total_pages: 3, total_results: 3 }],
            }),
          ),
        }),
      ),
    },
  },
  description: 'List faxes response',
}
export const ListFqdnConnectionsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(FqdnConnectionSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of FQDN connections.',
}
export const ListFqdnsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(FqdnSchema), meta: PaginationMetaSchema })),
    },
  },
  description: 'Successful response with a list of FQDN connections.',
}
export const ListIpConnectionsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(IpConnectionSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of IP connections.',
}
export const ListIpsResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: v.array(IpSchema) })) } },
  description: 'Successful response with a list of IPs.',
}
export const ListManagedAccountsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(ManagedAccountSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of managed accounts.',
}
export const ListMediaResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(MediaResourceSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'A response with a list of media resources',
}
export const ListMessagingHostedNumberOrdersResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(MessagingHostedNumberOrderSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of messaging hosted number orders.',
}
export const ListMessagingProfileMetricsResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          data: v.array(MessagingProfileHighLevelMetricsSchema),
          meta: PaginationMetaSchema,
        }),
      ),
    },
  },
  description: 'Successful response with a list of messaging profile metrics.',
}
export const ListMessagingProfilePhoneNumbersResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          data: v.array(PhoneNumberWithMessagingSettingsSchema),
          meta: PaginationMetaSchema,
        }),
      ),
    },
  },
  description: 'Successful response with a list of messaging profile phone numbers.',
}
export const ListMessagingProfileShortCodesResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(ShortCodeSchema), meta: PaginationMetaSchema })),
    },
  },
  description: 'Successful response with a list of messaging profile short codes.',
}
export const ListMessagingProfilesResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(MessagingProfileSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of messaging profiles.',
}
export const ListMessagingUrlDomainsResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(MessagingUrlDomainSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with details about a messaging URL domain.',
}
export const ListNumberBlockOrdersResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(NumberBlockOrderSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of number block orders.',
}
export const ListNumberOrderDocumentsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(NumberOrderDocumentSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of number order documents.',
}
export const ListNumberOrderPhoneNumbersResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(NumberOrderPhoneNumberSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of number order phone numbers.',
}
export const ListNumberOrdersResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(NumberOrderSchema), meta: PaginationMetaSchema })),
    },
  },
  description: 'Successful response with a list of number orders.',
}
export const ListNumberReservationsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(NumberReservationSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of number reservations.',
}
export const ListOutboundVoiceProfilesResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(OutboundVoiceProfileSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListParticipantsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(ParticipantSchema), meta: PaginationMetaSchema })),
    },
  },
  description: 'Successful response with a list of conference participants.',
}
export const ListPhoneNumberBlocksJobsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(PhoneNumberBlocksJobSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of phone number blocks background jobs.',
}
export const ListPhoneNumbersResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(PhoneNumberSchema), meta: PaginationMetaSchema })),
    },
  },
  description: 'Successful response',
}
export const ListPhoneNumbersJobsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(PhoneNumbersJobSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of phone numbers background jobs.',
}
export const ListPhoneNumbersResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(PhoneNumberDetailedSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of phone numbers.',
}
export const ListPhoneNumbersWithMessagingSettingsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          data: v.array(PhoneNumberWithMessagingSettingsSchema),
          meta: PaginationMetaSchema,
        }),
      ),
    },
  },
  description: 'Successful response with a list of phone numbers with messaging settings.',
}
export const ListPhoneNumbersWithVoiceSettingsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(PhoneNumberWithVoiceSettingsSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of phone numbers with voice settings.',
}
export const ListPortingOrderResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(PortingOrderSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListPortingOrderWithoutPaginationResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: v.array(PortingOrderSchema) })) },
  },
  description: 'Successful response',
}
export const ListPortingOrdersActivationJobsResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(PortingOrdersActivationJobSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListPortingOrdersCommentsResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(PortingOrdersCommentSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListPortingOrdersExceptionTypesResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(PortingOrdersExceptionTypeSchema) })),
    },
  },
  description: 'Successful response',
}
export const ListPortoutCommentsResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(PortoutCommentSchema), meta: MetadataSchema })),
    },
  },
  description: 'Portout Comments',
}
export const ListPortoutResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(PortoutDetailsSchema), meta: MetadataSchema })),
    },
  },
  description: 'Portout Response',
}
export const ListQueueCallsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(QueueCallSchema), meta: PaginationMetaSchema })),
    },
  },
  description: 'Successful response with a list of calls in a queue.',
}
export const ListRecordingsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(RecordingSchema), meta: PaginationMetaSchema })),
    },
  },
  description: 'Successful response with a list of recordings.',
}
export const ListRequirementsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: DocReqsRequirementListSchema, meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListRoomParticipantsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(RoomParticipantSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'List room participants response.',
}
export const ListRoomSessionsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(RoomSessionSchema), meta: PaginationMetaSchema })),
    },
  },
  description: 'List room sessions response.',
}
export const ListRoomsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(RoomSchema), meta: PaginationMetaSchema })),
    },
  },
  description: 'List rooms response.',
}
export const ListShortCodesResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(ShortCodeSchema), meta: PaginationMetaSchema })),
    },
  },
  description: 'Successful response with a list of short codes.',
}
export const ListSubNumberOrdersResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(SubNumberOrderSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response with a list of sub number orders.',
}
export const ListTagsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          data: v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                tag: v.pipe(v.string(), v.metadata({ examples: ['a_tag'] })),
              }),
            ),
          ),
          meta: PaginationMetaSchema,
        }),
      ),
    },
  },
  description: 'Successful response with multiple tags',
}
export const ListWebhookDeliveriesResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(WebhookDeliverySchema), meta: PaginationMetaSimpleSchema }),
      ),
    },
  },
  description: 'A paginated array of webhook_delivery attempts',
}
export const ManagedAccountResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: ManagedAccountSchema })) } },
  description: 'Successful response with information about a single managed account.',
}
export const MediaDownloadResponseResponse = {
  content: { '*/*': { schema: v.file() } },
  description: 'A response describing a media resource',
}
export const MediaResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: MediaResourceSchema })) } },
  description: 'A response describing a media resource',
}
export const MessageResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: OutboundMessagePayloadSchema })) },
  },
  description: 'Successful response with details about a message.',
}
export const MessagingHostedNumberOrderResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: MessagingHostedNumberOrderSchema })) },
  },
  description: 'Successful response with details about a messaging hosted number order.',
}
export const MessagingHostedNumberResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: HostedNumberSchema })) } },
  description: 'Successful response with details about a messaging hosted number.',
}
export const MessagingProfileResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: MessagingProfileSchema })) },
  },
  description: 'Successful response with details about a messaging profile.',
}
export const NotFoundResponseResponse = { description: 'Conference does not exist' }
export const NumberBlockOrderResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: NumberBlockOrderSchema })) },
  },
  description: 'Successful response with details about a number block order.',
}
export const NumberLookupResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: NumberLookupRecordSchema })) },
  },
  description: 'Successful response',
}
export const NumberOrderDocumentResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: NumberOrderDocumentSchema })) },
  },
  description: 'Successful response with details about a number order document.',
}
export const NumberOrderPhoneNumberResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: NumberOrderPhoneNumberSchema })) },
  },
  description: 'Successful response with details about a number order phone number.',
}
export const NumberOrderResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: NumberOrderWithPhoneNumbersSchema })),
    },
  },
  description: 'Successful response with details about a number order.',
}
export const NumberReservationResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: NumberReservationSchema })) },
  },
  description: 'Successful response with details about a number reservation.',
}
export const OTAUpdateResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: CompleteOTAUpdateSchema })) },
  },
  description: 'Successful response',
}
export const OutboundVoiceProfileResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: OutboundVoiceProfileSchema })) },
  },
  description: 'Successful response',
}
export const PUTSIMCardNetworkPreferenceResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: SIMCardNetworkPreferenceWithOTAUpdatesSchema })),
    },
  },
  description:
    "A successful network preferences definition response. <br/><br/>\nThe sent mobile_operator_networks_preferences parameter won't be applied to the main resource right away - this is an asynchronous operation. While interacting with this API, you will face the following scenarios:\n\n  * The first request for this API will return an empty mobile_operator_networks_preferences with an in-progress OTA update resource in the ota_updates node containing the exact sent parameters to indicate the operation progress. The value will be applied to the principal object when the OTA update finishes its processing, thus indicating the SIM card network preference current state. \n  * The subsequent requests will contain the current state, that is what's applied to the SIM card settings, and return the related OTA update in the ota_updates node.\n  \nThe returned OTA updated (present in the ota_updates node) will, by default, be the resource related to the operation, not all of them.",
}
export const PhoneNumberResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: PhoneNumberDetailedSchema })) },
  },
  description: 'Successful response with details about a phone number.',
}
export const PhoneNumberWithMessagingSettingsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: PhoneNumberWithMessagingSettingsSchema })),
    },
  },
  description: 'Successful response with details about a phone number including voice settings.',
}
export const PhoneNumberWithVoiceSettingsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: PhoneNumberWithVoiceSettingsSchema })),
    },
  },
  description: 'Successful response with details about a phone number including voice settings.',
}
export const PortabilityCheckResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(PortabilityCheckDetailsSchema) })),
    },
  },
  description: 'PortabilityCheck Response',
}
export const PortoutCommentResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: PortoutCommentSchema })) } },
  description: 'Portout Comment Response',
}
export const PortoutResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: PortoutDetailsSchema })) } },
  description: 'Portout Response',
}
export const QueueCallResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: QueueCallSchema })) } },
  description: 'Successful response with details about a call in a queue.',
}
export const QueueResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: QueueSchema })) } },
  description: 'Successful response with details about a queue.',
}
export const ReadCommentResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.intersect([ReadCommentSchema, v.object({})]) })),
    },
  },
  description: 'A Comment Response',
}
export const ReceivedSIMCardPublicIPResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: SIMCardPublicIPSchema })) } },
  description:
    "A successful response on an asynchronous operation. The content in this response represents the current status of the public IP. But, it'll change during the operation processing.",
}
export const RecordingResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: RecordingSchema })) } },
  description: 'Successful response with details about a recording.',
}
export const RefreshFaxResponseResponse = {
  content: {
    'application/json': {
      schema: v.pipe(
        v.partial(v.object({ result: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) })),
        v.metadata({ examples: [{ data: { result: 'ok' } }] }),
      ),
    },
  },
  description: 'Refresh fax response',
}
export const RefreshRoomClientTokenResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          data: v.pipe(
            v.partial(
              v.object({
                token: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
                    ],
                  }),
                ),
                token_expires_at: v.pipe(
                  v.string(),
                  v.description('ISO 8601 timestamp when the token expires.'),
                  v.metadata({ examples: ['2021-03-26T17:51:59Z'] }),
                ),
              }),
            ),
            v.metadata({
              examples: [
                {
                  token:
                    'eyJhbGciOiJFZDI1NTE5IiwidHlwIjoiSldUIn0.eyJhdWQiOiJ0ZWxueXhfYWNjZXNzX3Rva2VuIiwiZXhwIjoxNjE5MDk0Mjk1LCJncmFudHMiOlt7ImFjdGlvbnMiOlsiam9pbiJdLCJyZXNvdXJjZXMiOlsidGVsbnl4OnZpZGVvOnJvb21zOjllMmEwY2JlLWNlNjYtNDExZS1hMWFjLTQ2OGYwYjEwM2M5YSJdLCJzdWJqZWN0cyI6WyJ0ZWxueXg6dXNlcnM6NzgyYjJjYmUtODQ2Ni00ZTNmLWE0ZDMtOTc4MWViNTc3ZTUwIl19XSwiZ3JhbnRzX3ZlcnNpb24iOiIxLjAuMCIsImlhdCI6MTYxOTA5MzY5NSwiaXNzIjoidGVsbnl4X2FjY2Vzc190b2tlbiIsImp0aSI6IjllNjIyOTA2LTc1ZTctNDBiNi1iOTAwLTc1NGIxZjNlZDMyZiIsIm5iZiI6MTYxOTA5MzY5NCwic3ViIjoibnVsbCIsInR5cCI6ImFjY2VzcyJ9.1JGK9PyHkTtoP_iMu-8TzXH_fhmnsDtZZOAJLDzLW6DDtAb80wZ93l1VH5yNx5tFqwIFG0t48dRiBKWlW-nzDA',
                  token_expires_at: '2021-04-22T12:24:55Z',
                },
              ],
            }),
          ),
        }),
      ),
    },
  },
  description: 'Refresh room client token response.',
}
export const RegisterSimCardsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          data: v.pipe(
            v.array(SimpleSIMCardSchema),
            v.description('Successfully registered SIM cards.'),
          ),
          errors: v.array(ErrorSchema),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const ResourceNotFoundResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Resource not found',
}
export const RetrieveBillingGroupResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: BillingGroupSchema })) } },
  description: 'Expected billing group response to a valid request',
}
export const RetrieveCallStatusResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: CallSchema })) } },
  description: 'Successful response with details about a call status.',
}
export const RetrieveLedgerBillingGroupReportResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: LedgerBillingGroupReportSchema })) },
  },
  description: 'Expected ledger billing group report response to a valid request',
}
export const RetrieveMessagingProfileMetricsResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: MessagingProfileDetailedMetricsSchema })),
    },
  },
  description: "Successful response with details about a messaging profile's metrics.",
}
export const RetrievePortoutResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: PortoutDetailsSchema })) } },
  description: 'Expected portout response to a valid request',
}
export const SIMCardGroupActionResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: SIMCardGroupActionSchema })) },
  },
  description: 'Successful Response',
}
export const SIMCardNetworkPreferenceResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: SIMCardNetworkPreferenceSchema })) },
  },
  description: 'A successful network preferences definition response.',
}
export const SIMCardNetworkPreferenceWithOTAUpdatesResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: SIMCardNetworkPreferenceWithOTAUpdatesSchema })),
    },
  },
  description: 'A successful network preferences definition response.',
}
export const SIMCardOrdersPreviewResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: SIMCardOrderPreviewSchema })) },
  },
  description: 'Successful response',
}
export const SIMCardPublicIPResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: SIMCardPublicIPSchema })) } },
  description: 'Successful response',
}
export const SearchMobileOperatorNetworksResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(MobileOperatorNetworkSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const SearchOTAUpdateResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(SimplifiedOTAUpdateSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const SearchSimCardsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(SimpleSIMCardSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const SendFaxResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: FaxSchema })) } },
  description: 'Send fax response',
}
export const ShortCodeResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: ShortCodeSchema })) } },
  description: 'Successful response with details about a short code.',
}
export const ShowPhoneNumberResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          data: PhoneNumberSchema,
          meta: v.partial(
            v.object({
              porting_order_url: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Link to list porting order'),
                v.metadata({ examples: ['/porting_orders/a700d03c-4062-4091-8189-1b75216cf7a2'] }),
              ),
            }),
          ),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const ShowPortingOrderResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          data: PortingOrderSchema,
          meta: v.partial(
            v.object({
              phone_numbers_url: v.pipe(
                v.string(),
                v.description('Link to list all phone numbers'),
                v.metadata({
                  examples: [
                    '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
                  ],
                }),
              ),
            }),
          ),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const ShowPortingOrdersActivationJobResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: PortingOrdersActivationJobSchema })) },
  },
  description: 'Successful response',
}
export const ShowPortingOrdersCommentResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: PortingOrdersCommentSchema })) },
  },
  description: 'Successful response',
}
export const SimCardGroupActionCollectionResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(SIMCardGroupActionSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const SimpleSimCardResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: SimpleSIMCardSchema })) } },
  description: 'Successful response',
}
export const SubNumberOrderResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: SubNumberOrderSchema })) } },
  description: 'Successful response with details about a sub number order.',
}
export const TelephonyCredentialResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: TelephonyCredentialSchema })) },
  },
  description: 'Successful response with details about a credential',
}
export const TexmlApplicationResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: TexmlApplicationSchema })) },
  },
  description: 'Successful response',
}
export const UnauthorizedResponseResponse = {
  description: 'Unauthorized response. Happens when the current user is not a manager account.',
}
export const UnprocessableEntityResponse = {
  content: { 'application/json': { schema: ErrorsSchema } },
  description: "Unprocessable entity. Check the 'detail' field in response for details.",
}
export const UnprocessableEntityResponseResponse = { description: 'Unprocessable entity' }
export const UnprocessableManagedAccountEntityResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ errors: v.array(UnprocessableEntityErrorSchema) })),
    },
  },
  description: "Unprocessable entity. Check the 'detail' field in response for details.",
}
export const UpdateBillingGroupResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: BillingGroupSchema })) } },
  description: 'Expected billing group response to a valid request',
}
export const UpdatePortoutResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: PortoutDetailsSchema })) } },
  description: 'Expected portout response to a valid request',
}
export const UpdateSimCardGroupResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: SIMCardGroupSchema })) } },
  description: 'Successful Response',
}
export const UpdateSimCardResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: SIMCardSchema })) } },
  description: 'Successful response',
}
export const UploadMediaResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: v.array(UploadMediaSchema) })) },
  },
  description: 'Successful response',
}
export const UploadedMediaResponseResponse = {
  content: { '*': { schema: v.file() } },
  description: 'Successful response',
}
export const UserBalanceResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: UserBalanceSchema })) } },
  description: 'Retrieve user balance details',
}
export const ValidateAddressResponseResponse = {
  content: {
    'application/json': { schema: v.partial(v.object({ data: ValidateAddressResultSchema })) },
  },
  description: 'Action response',
}
export const WhatsAppMessageResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: MessageSchema })) } },
  description: 'Successful response',
}
export const WhatsAppUserResponseResponse = {
  content: { 'application/json': { schema: v.partial(v.object({ data: WhatsAppUserSchema })) } },
  description: 'Successful response',
}
export const WirelessConnectivityLogCollectionResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ data: v.array(WirelessConnectivityLogSchema), meta: PaginationMetaSchema }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListCommentsResponseResponse = {
  content: {
    'application/json': {
      schema: v.partial(v.object({ data: v.array(CommentSchema), meta: PaginationMetaSchema })),
    },
  },
  description: 'An array of Comment Responses',
}
