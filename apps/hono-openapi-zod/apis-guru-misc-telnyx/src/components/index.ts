import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ActivationStatusSchema = z
  .enum([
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
  ])
  .meta({ description: 'Activation status', examples: ['Active'] })
  .meta({ ref: 'ActivationStatus' })

export type ActivationStatus = z.infer<typeof ActivationStatusSchema>

export const AddressBookSchema = z
  .boolean()
  .default(true)
  .meta({
    description:
      'Indicates whether or not the address should be considered part of your list of addresses that appear for regular use.',
    examples: [false],
  })
  .meta({ ref: 'address_book' })

export type AddressBook = z.infer<typeof AddressBookSchema>

export const AdministrativeAreaSchema = z
  .string()
  .meta({
    description:
      'The locality of the address. For US addresses, this corresponds to the state of the address.',
    examples: ['IL'],
  })
  .meta({ ref: 'administrative_area' })

export type AdministrativeArea = z.infer<typeof AdministrativeAreaSchema>

export const BoroughSchema = z
  .string()
  .meta({
    description:
      'The borough of the address. This field is not used for addresses in the US but is used for some international addresses.',
    examples: ['Guadalajara'],
  })
  .meta({ ref: 'borough' })

export type Borough = z.infer<typeof BoroughSchema>

export const BusinessNameSchema = z
  .string()
  .meta({
    description:
      'The business name associated with the address. An address must have either a first last name or a business name.',
    examples: ["Toy-O'Kon"],
  })
  .meta({ ref: 'business_name' })

export type BusinessName = z.infer<typeof BusinessNameSchema>

export const CountryCodeSchema = z
  .string()
  .meta({
    description: 'The two-character (ISO 3166-1 alpha-2) country code of the address.',
    examples: ['US'],
  })
  .meta({ ref: 'country_code' })

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const CustomerReferenceSchema = z
  .string()
  .meta({
    description: 'A customer reference string for customer look ups.',
    examples: ['MY REF 001'],
  })
  .meta({ ref: 'customer_reference' })

export type CustomerReference = z.infer<typeof CustomerReferenceSchema>

export const ExtendedAddressSchema = z
  .string()
  .meta({
    description:
      'Additional street address information about the address such as, but not limited to, unit number or apartment number.',
    examples: ['#504'],
  })
  .meta({ ref: 'extended_address' })

export type ExtendedAddress = z.infer<typeof ExtendedAddressSchema>

export const FirstNameSchema = z
  .string()
  .meta({
    description:
      'The first name associated with the address. An address must have either a first last name or a business name.',
    examples: ['Alfred'],
  })
  .meta({ ref: 'first_name' })

export type FirstName = z.infer<typeof FirstNameSchema>

export const LastNameSchema = z
  .string()
  .meta({
    description:
      'The last name associated with the address. An address must have either a first last name or a business name.',
    examples: ['Foster'],
  })
  .meta({ ref: 'last_name' })

export type LastName = z.infer<typeof LastNameSchema>

export const LocalitySchema = z
  .string()
  .meta({
    description:
      'The locality of the address. For US addresses, this corresponds to the city of the address.',
    examples: ['Chicago'],
  })
  .meta({ ref: 'locality' })

export type Locality = z.infer<typeof LocalitySchema>

export const NeighborhoodSchema = z
  .string()
  .meta({
    description:
      'The neighborhood of the address. This field is not used for addresses in the US but is used for some international addresses.',
    examples: ['Ciudad de los deportes'],
  })
  .meta({ ref: 'neighborhood' })

export type Neighborhood = z.infer<typeof NeighborhoodSchema>

export const PhoneNumber2Schema = z
  .string()
  .meta({
    description: 'The phone number associated with the address.',
    examples: ['+12125559000'],
  })
  .meta({ ref: 'phone_number' })

export type PhoneNumber2 = z.infer<typeof PhoneNumber2Schema>

export const PostalCodeSchema = z
  .string()
  .meta({ description: 'The postal code of the address.', examples: ['60654'] })
  .meta({ ref: 'postal_code' })

export type PostalCode = z.infer<typeof PostalCodeSchema>

export const StreetAddressSchema = z
  .string()
  .meta({
    description: 'The primary street address information about the address.',
    examples: ['311 W Superior Street'],
  })
  .meta({ ref: 'street_address' })

export type StreetAddress = z.infer<typeof StreetAddressSchema>

export const ValidateAddress2Schema = z
  .boolean()
  .default(true)
  .meta({
    description:
      'Indicates whether or not the address should be validated for emergency use upon creation or not. This should be left with the default value of `true` unless you have used the `/addresses/actions/validate` endpoint to validate the address separately prior to creation. If an address is not validated for emergency use upon creation and it is not valid, it will not be able to be used for emergency services.',
    examples: [true],
  })
  .meta({ ref: 'validate_address' })

export type ValidateAddress2 = z.infer<typeof ValidateAddress2Schema>

export const AddressSchema = z
  .object({
    address_book: AddressBookSchema.exactOptional(),
    administrative_area: AdministrativeAreaSchema.exactOptional(),
    borough: BoroughSchema.exactOptional(),
    business_name: BusinessNameSchema.exactOptional(),
    country_code: CountryCodeSchema.exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    customer_reference: CustomerReferenceSchema.exactOptional(),
    extended_address: ExtendedAddressSchema.exactOptional(),
    first_name: FirstNameSchema.exactOptional(),
    id: z
      .string()
      .meta({ description: 'Uniquely identifies the address.', examples: ['1293384261075731499'] })
      .exactOptional(),
    last_name: LastNameSchema.exactOptional(),
    locality: LocalitySchema.exactOptional(),
    neighborhood: NeighborhoodSchema.exactOptional(),
    phone_number: PhoneNumber2Schema.exactOptional(),
    postal_code: PostalCodeSchema.exactOptional(),
    record_type: z
      .string()
      .meta({ description: 'Identifies the type of the resource.', examples: ['address'] })
      .exactOptional(),
    street_address: StreetAddressSchema.exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    validate_address: ValidateAddress2Schema.exactOptional(),
  })
  .meta({ ref: 'Address' })

export type Address = z.infer<typeof AddressSchema>

export const AddressCreateSchema = z
  .object({
    address_book: AddressBookSchema.exactOptional(),
    administrative_area: AdministrativeAreaSchema.exactOptional(),
    borough: BoroughSchema.exactOptional(),
    business_name: BusinessNameSchema,
    country_code: CountryCodeSchema,
    customer_reference: CustomerReferenceSchema.exactOptional(),
    extended_address: ExtendedAddressSchema.exactOptional(),
    first_name: FirstNameSchema,
    last_name: LastNameSchema,
    locality: LocalitySchema,
    neighborhood: NeighborhoodSchema.exactOptional(),
    phone_number: PhoneNumber2Schema.exactOptional(),
    postal_code: PostalCodeSchema.exactOptional(),
    street_address: StreetAddressSchema,
    validate_address: ValidateAddress2Schema.exactOptional(),
  })
  .meta({ ref: 'AddressCreate' })

export type AddressCreate = z.infer<typeof AddressCreateSchema>

export const AnchorsiteOverrideSchema = z
  .enum([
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
  ])
  .default('Latency')
  .meta({
    description:
      "`Latency` directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.",
    examples: ['Amsterdam, Netherlands'],
  })
  .meta({ ref: 'AnchorsiteOverride' })

export type AnchorsiteOverride = z.infer<typeof AnchorsiteOverrideSchema>

export const AnswerRequestSchema = z
  .object({
    billing_group_id: z
      .uuid()
      .meta({
        description:
          'Use this field to set the Billing Group ID for the call. Must be a valid and existing Billing Group ID.',
        examples: ['f5586561-8ff0-4291-a0ac-84fe544797bd'],
      })
      .exactOptional(),
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
    webhook_url: z
      .string()
      .meta({
        description:
          'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
        examples: ['https://www.example.com/server-b/'],
      })
      .exactOptional(),
    webhook_url_method: z
      .enum(['POST', 'GET'])
      .default('POST')
      .meta({ description: 'HTTP request type used for `webhook_url`.', examples: ['GET'] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        webhook_url: 'https://www.example.com/server-b/',
        webhook_url_method: 'POST',
      },
    ],
  })
  .meta({ ref: 'AnswerRequest' })

export type AnswerRequest = z.infer<typeof AnswerRequestSchema>

export const ApplicationNameSchema = z
  .string()
  .meta({
    description: 'A user-assigned name to help manage the application.',
    examples: ['call-router'],
  })
  .meta({ ref: 'ApplicationName' })

export type ApplicationName = z.infer<typeof ApplicationNameSchema>

export const AudioSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The media object ID returned when the media is successfully uploaded to the media endpoint.',
        examples: ['your-media-id'],
      })
      .exactOptional(),
    link: z
      .string()
      .meta({
        description:
          'The protocol and URL of the media to be sent. Use only with HTTP/HTTPS URLs. Either id or link must be provided, not both.',
        examples: ['http://www.example.com/file'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'The media object containing audio details.',
    examples: [{ id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' }],
  })
  .meta({ ref: 'Audio' })

export type Audio = z.infer<typeof AudioSchema>

export const ActiveSchema = z
  .boolean()
  .default(true)
  .meta({ description: 'The active status of the authentication provider', examples: [true] })
  .meta({ ref: 'active' })

export type Active = z.infer<typeof ActiveSchema>

export const Name2Schema = z
  .string()
  .meta({
    description: 'The name associated with the authentication provider.',
    examples: ['Okta'],
  })
  .meta({ ref: 'name' })

export type Name2 = z.infer<typeof Name2Schema>

export const OrganizationIdSchema = z
  .uuid()
  .meta({
    description: 'The id from the Organization the authentication provider belongs to.',
    examples: ['24b4a4bb-c4df-46ad-bbcb-23fc741c5ad7'],
  })
  .meta({ ref: 'organization_id' })

export type OrganizationId = z.infer<typeof OrganizationIdSchema>

export const ShortNameSchema = z
  .string()
  .meta({
    description:
      "The short name associated with the authentication provider. This must be unique and URL-friendly, as it's going to be part of the login URL.",
    examples: ['myorg'],
  })
  .meta({ ref: 'short_name' })

export type ShortName = z.infer<typeof ShortNameSchema>

export const AuthenticationProviderSchema = z
  .object({
    active: ActiveSchema.exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Uniquely identifies the authentication provider.',
        examples: ['35146afd-df93-4963-b1e9-1a085e2ae874'],
      })
      .exactOptional(),
    name: Name2Schema.exactOptional(),
    organization_id: OrganizationIdSchema.exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['authentication_provider'],
      })
      .exactOptional(),
    settings: z
      .object({
        assertion_consumer_service_url: z
          .string()
          .meta({
            description: 'The Assertion Consumer Service URL for the service provider (Telnyx).',
            examples: ['https://api.telnyx.com/sso/saml/auth/myorg'],
          })
          .exactOptional(),
        idp_cert_fingerprint: z
          .string()
          .meta({
            description: 'The certificate fingerprint for the identity provider (IdP)',
            examples: ['13:38:C7:BB:C9:FF:4A:70:38:3A:E3:D9:5C:CD:DB:2E:50:1E:80:A7'],
          })
          .exactOptional(),
        idp_cert_fingerprint_algorithm: z
          .enum(['sha1', 'sha256', 'sha384', 'sha512'])
          .default('sha1')
          .meta({
            description:
              "The algorithm used to generate the identity provider's (IdP) certificate fingerprint",
            examples: ['sha256'],
          })
          .exactOptional(),
        idp_entity_id: z
          .string()
          .meta({
            description: 'The Entity ID for the identity provider (IdP).',
            examples: ['https://myorg.myidp.com/saml/metadata'],
          })
          .exactOptional(),
        idp_sso_target_url: z
          .string()
          .meta({
            description: 'The SSO target url for the identity provider (IdP).',
            examples: ['https://myorg.myidp.com/trust/saml2/http-post/sso'],
          })
          .exactOptional(),
        name_identifier_format: z
          .string()
          .meta({
            description:
              'The name identifier format associated with the authentication provider. This must be the same for both the Identity Provider (IdP) and the service provider (Telnyx).',
            examples: ['urn:oasis:names:tc:SAML:1.1:nameid-format'],
          })
          .exactOptional(),
        service_provider_entity_id: z
          .string()
          .meta({
            description: 'The Entity ID for the service provider (Telnyx).',
            examples: ['https://api.telnyx.com/sso/saml/metadata/myorg'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The settings associated with the authentication provider.' })
      .exactOptional(),
    short_name: ShortNameSchema.exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'AuthenticationProvider' })

export type AuthenticationProvider = z.infer<typeof AuthenticationProviderSchema>

export const SettingsSchema = z
  .object({
    idp_cert_fingerprint: z
      .string()
      .meta({
        description: 'The certificate fingerprint for the identity provider (IdP)',
        examples: ['13:38:C7:BB:C9:FF:4A:70:38:3A:E3:D9:5C:CD:DB:2E:50:1E:80:A7'],
      }),
    idp_cert_fingerprint_algorithm: z
      .enum(['sha1', 'sha256', 'sha384', 'sha512'])
      .default('sha1')
      .meta({
        description:
          "The algorithm used to generate the identity provider's (IdP) certificate fingerprint",
        examples: ['sha256'],
      })
      .exactOptional(),
    idp_entity_id: z
      .string()
      .meta({
        description: 'The Entity ID for the identity provider (IdP).',
        examples: ['https://myorg.myidp.com/saml/metadata'],
      }),
    idp_sso_target_url: z
      .string()
      .meta({
        description: 'The SSO target url for the identity provider (IdP).',
        examples: ['https://myorg.myidp.com/trust/saml2/http-post/sso'],
      }),
  })
  .meta({ description: 'The settings associated with the authentication provider.' })
  .meta({ ref: 'settings' })

export type Settings = z.infer<typeof SettingsSchema>

export const SettingsUrlSchema = z
  .string()
  .meta({
    description:
      'The URL for the identity provider metadata file to populate the settings automatically. If the settings attribute is provided, that will be used instead.',
    examples: ['https://myorg.myidp.com/saml/metadata'],
  })
  .meta({ ref: 'settings_url' })

export type SettingsUrl = z.infer<typeof SettingsUrlSchema>

export const AuthenticationProviderCreateSchema = z
  .object({
    active: ActiveSchema.exactOptional(),
    name: Name2Schema,
    settings: SettingsSchema,
    settings_url: SettingsUrlSchema.exactOptional(),
    short_name: ShortNameSchema,
  })
  .meta({ ref: 'AuthenticationProviderCreate' })

export type AuthenticationProviderCreate = z.infer<typeof AuthenticationProviderCreateSchema>

export const CostInformationSchema = z
  .object({
    currency: z
      .string()
      .meta({ description: 'The ISO 4217 code for the currency.', examples: ['USD'] })
      .exactOptional(),
    monthly_cost: z
      .string()
      .meta({ examples: ['6.54'] })
      .exactOptional(),
    upfront_cost: z
      .string()
      .meta({ examples: ['3.21'] })
      .exactOptional(),
  })
  .meta({ examples: [{ currency: 'USD', monthly_cost: '6.54', upfront_cost: '3.21' }] })
  .meta({ ref: 'CostInformation' })

export type CostInformation = z.infer<typeof CostInformationSchema>

export const FeatureSchema = z
  .object({
    name: z
      .string()
      .meta({ examples: ['sms'] })
      .exactOptional(),
  })
  .meta({ examples: [{ name: 'sms' }] })
  .meta({ ref: 'Feature' })

export type Feature = z.infer<typeof FeatureSchema>

export const RegionInformationSchema = z
  .object({
    region_name: z
      .string()
      .meta({ examples: ['US'] })
      .exactOptional(),
    region_type: z
      .enum(['country_code', 'rate_center', 'state', 'location'])
      .meta({ examples: ['country_code'] })
      .exactOptional(),
  })
  .meta({ examples: [{ region_name: 'US', region_type: 'country_code' }] })
  .meta({ ref: 'RegionInformation' })

export type RegionInformation = z.infer<typeof RegionInformationSchema>

export const AvailablePhoneNumberSchema = z
  .object({
    best_effort: z
      .boolean()
      .meta({
        description:
          'Specifies whether the phone number is an exact match based on the search criteria or not.',
        examples: [false],
      })
      .exactOptional(),
    cost_information: CostInformationSchema.exactOptional(),
    features: z.array(FeatureSchema).exactOptional(),
    phone_number: z
      .string()
      .meta({ examples: ['+19705555098'] })
      .exactOptional(),
    quickship: z
      .boolean()
      .meta({
        description:
          'Specifies whether the phone number can receive calls immediately after purchase or not.',
        examples: [true],
      })
      .exactOptional(),
    record_type: z
      .literal('available_phone_number')
      .meta({ examples: ['available_phone_number'] })
      .exactOptional(),
    region_information: z.array(RegionInformationSchema).exactOptional(),
    reservable: z
      .boolean()
      .meta({
        description: 'Specifies whether the phone number can be reserved before purchase or not.',
        examples: [true],
      })
      .exactOptional(),
    vanity_format: z.string().exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'AvailablePhoneNumber' })

export type AvailablePhoneNumber = z.infer<typeof AvailablePhoneNumberSchema>

export const AvailablePhoneNumberBlockSchema = z
  .object({
    cost_information: CostInformationSchema.exactOptional(),
    features: z.array(FeatureSchema).exactOptional(),
    range: z
      .int()
      .meta({ examples: [10] })
      .exactOptional(),
    record_type: z
      .literal('available_phone_number_block')
      .meta({ examples: ['available_phone_number_block'] })
      .exactOptional(),
    region_information: z.array(RegionInformationSchema).exactOptional(),
    starting_number: z
      .string()
      .meta({ examples: ['+19705555000'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'AvailablePhoneNumberBlock' })

export type AvailablePhoneNumberBlock = z.infer<typeof AvailablePhoneNumberBlockSchema>

export const AvailablePhoneNumbersMetadataSchema = z
  .object({
    best_effort_results: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    total_results: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({ examples: [{ best_effort_results: 50, total_results: 100 }] })
  .meta({ ref: 'AvailablePhoneNumbersMetadata' })

export type AvailablePhoneNumbersMetadata = z.infer<typeof AvailablePhoneNumbersMetadataSchema>

export const BillingGroupSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2019-10-15T10:07:15.527Z'],
      })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was removed.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['f5586561-8ff0-4291-a0ac-84fe544797bd'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'A user-specified name for the billing group',
        examples: ['My billing group name'],
      })
      .exactOptional(),
    organization_id: z
      .uuid()
      .meta({
        description: 'Identifies the organization that owns the resource.',
        examples: ['f1486bae-f067-460c-ad43-73a92848f902'],
      })
      .exactOptional(),
    record_type: z
      .literal('billing_group')
      .meta({ description: 'Identifies the type of the resource.', examples: ['billing_group'] })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2019-10-15T10:07:15.527Z'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'BillingGroup' })

export type BillingGroup = z.infer<typeof BillingGroupSchema>

export const BridgeRequestSchema = z
  .object({
    call_control_id: z
      .string()
      .meta({
        description: 'The Call Control ID of the call you want to bridge with.',
        examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
      }),
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
    park_after_unbridge: z
      .string()
      .meta({
        description:
          'Specifies behavior after the bridge ends (i.e. the opposite leg either hangs up or is transferred). If supplied with the value `self`, the current leg will be parked after unbridge. If not set, the default behavior is to hang up the leg.',
        examples: ['self'],
      })
      .exactOptional(),
    queue: z
      .string()
      .meta({
        description:
          "The name of the queue you want to bridge with, can't be used together with call_control_id parameter. Bridging with a queue means bridging with the first call in the queue. The call will always be removed from the queue regardless of whether bridging succeeds. Returns an error when the queue is empty.",
        examples: ['support'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        park_after_unbridge: 'self',
      },
    ],
  })
  .meta({ ref: 'BridgeRequest' })

export type BridgeRequest = z.infer<typeof BridgeRequestSchema>

export const BulkCredentialRequestSchema = z
  .object({
    amount: z
      .int()
      .meta({
        description:
          'Amount of credentials to be created. A single tag can hold at maximum 1000 credentials',
        examples: [100],
      })
      .exactOptional(),
    connection_id: z
      .string()
      .meta({
        description: 'Identifies the connection this credential is associated with.',
        examples: ['1234567890'],
      }),
    name: z
      .string()
      .meta({
        description: 'A default name for all credentials.',
        examples: ['Default Credentials'],
      })
      .exactOptional(),
    tag: z
      .string()
      .meta({
        description:
          'Tags a credential for bulk operations. A single tag can hold at maximum 1000 credentials.',
        examples: ['My Credentials'],
      }),
  })
  .meta({
    examples: [
      { connection_id: '804252963366242252', name: 'Default Name', tag: 'My Credentials' },
    ],
  })
  .meta({ ref: 'BulkCredentialRequest' })

export type BulkCredentialRequest = z.infer<typeof BulkCredentialRequestSchema>

export const CallSchema = z
  .object({
    call_control_id: z
      .string()
      .meta({
        description: 'Unique identifier and token for controlling the call.',
        examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
      }),
    call_leg_id: z
      .string()
      .meta({
        description: 'ID that is unique to the call and can be used to correlate webhook events',
        examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
      }),
    call_session_id: z
      .string()
      .meta({
        description:
          'ID that is unique to the call session and can be used to correlate webhook events',
        examples: ['428c31b6-7af4-4bcb-b68e-5013ef9657c1'],
      }),
    is_alive: z
      .boolean()
      .meta({
        description:
          'Indicates whether the call is alive or not. For Dial command it will always be `false` (dialing is asynchronous).',
        examples: [true],
      }),
    record_type: z.literal('call').meta({ examples: ['call'] }),
  })
  .meta({
    examples: [
      {
        call_control_id: 'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ',
        call_leg_id: '2dc6fc34-f9e0-11ea-b68e-02420a0f7768',
        call_session_id: '2dc1b3c8-f9e0-11ea-bc5a-02420a0f7768',
        is_alive: false,
        record_type: 'call',
      },
    ],
  })
  .meta({ ref: 'Call' })

export type Call = z.infer<typeof CallSchema>

export const CallAnsweredSchema = z
  .object({
    event_type: z
      .literal('call.answered')
      .meta({ description: 'The type of event being delivered.', examples: ['call.answered'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        from: z
          .string()
          .meta({ description: 'Number or SIP URI placing the call.', examples: ['+35319605860'] })
          .exactOptional(),
        state: z
          .literal('answered')
          .meta({ description: 'State received from a command.', examples: ['answered'] })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallAnswered' })

export type CallAnswered = z.infer<typeof CallAnsweredSchema>

export const CallAnsweredEventSchema = z
  .object({ data: CallAnsweredSchema.exactOptional() })
  .meta({ ref: 'CallAnsweredEvent' })

export type CallAnsweredEvent = z.infer<typeof CallAnsweredEventSchema>

export const CallBridgedSchema = z
  .object({
    event_type: z
      .literal('call.bridged')
      .meta({ description: 'The type of event being delivered.', examples: ['call.bridged'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        from: z
          .string()
          .meta({ description: 'Number or SIP URI placing the call.', examples: ['+35319605860'] })
          .exactOptional(),
        state: z
          .literal('bridged')
          .meta({ description: 'State received from a command.', examples: ['bridged'] })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallBridged' })

export type CallBridged = z.infer<typeof CallBridgedSchema>

export const CallBridgedEventSchema = z
  .object({ data: CallBridgedSchema.exactOptional() })
  .meta({ ref: 'CallBridgedEvent' })

export type CallBridgedEvent = z.infer<typeof CallBridgedEventSchema>

export const CallControlApplicationInboundSchema = z
  .object({
    channel_limit: z
      .int()
      .meta({
        description:
          'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
        examples: [10],
      })
      .exactOptional(),
    sip_subdomain: z
      .string()
      .meta({
        description:
          'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
        examples: ['example'],
      })
      .exactOptional(),
    sip_subdomain_receive_settings: z
      .enum(['only_my_connections', 'from_anyone'])
      .default('from_anyone')
      .meta({
        description:
          'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
        examples: ['only_my_connections'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'CallControlApplicationInbound' })

export type CallControlApplicationInbound = z.infer<typeof CallControlApplicationInboundSchema>

export const CallControlApplicationOutboundSchema = z
  .object({
    channel_limit: z
      .int()
      .meta({
        description:
          'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
        examples: [10],
      })
      .exactOptional(),
    outbound_voice_profile_id: z
      .string()
      .meta({
        description: 'Identifies the associated outbound voice profile.',
        examples: ['1293384261075731499'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'CallControlApplicationOutbound' })

export type CallControlApplicationOutbound = z.infer<typeof CallControlApplicationOutboundSchema>

export const CallControlApplicationSchema = z
  .object({
    active: z
      .boolean()
      .default(true)
      .meta({ description: 'Specifies whether the connection can be used.' })
      .exactOptional(),
    anchorsite_override: z
      .enum(['"Latency"', '"Chicago, IL"', '"Ashburn, VA"', '"San Jose, CA"'])
      .default('"Latency"')
      .meta({
        description:
          "`Latency` directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
        examples: ['"Amsterdam, Netherlands"'],
      })
      .exactOptional(),
    application_name: z
      .string()
      .meta({
        description: 'A user-assigned name to help manage the application.',
        examples: ['call-router'],
      })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date of when the resource was created',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    dtmf_type: z
      .enum(['RFC 2833', 'Inband', 'SIP INFO'])
      .default('RFC 2833')
      .meta({
        description:
          'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
        examples: ['Inband'],
      })
      .exactOptional(),
    first_command_timeout: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
        examples: [true],
      })
      .exactOptional(),
    first_command_timeout_secs: z
      .int()
      .default(30)
      .meta({
        description: 'Specifies how many seconds to wait before timing out a dial command.',
        examples: [10],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ examples: ['1293384261075731499'] })
      .exactOptional(),
    inbound: CallControlApplicationInboundSchema.exactOptional(),
    outbound: CallControlApplicationOutboundSchema.exactOptional(),
    record_type: z
      .literal('call_control_application')
      .default('call_control_application')
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date of when the resource was last updated',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    webhook_api_version: z
      .enum(['1', '2'])
      .default('1')
      .meta({
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
      })
      .exactOptional(),
    webhook_event_failover_url: z
      .url()
      .nullable()
      .default('')
      .meta({
        description:
          'The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as `https`.',
        examples: ['https://failover.example.com'],
      })
      .exactOptional(),
    webhook_event_url: z
      .url()
      .meta({
        description:
          'The URL where webhooks related to this connection will be sent. Must include a scheme, such as `https`.',
        examples: ['https://example.com'],
      })
      .exactOptional(),
    webhook_timeout_secs: z
      .int()
      .min(0)
      .max(30)
      .nullable()
      .default(null)
      .meta({ examples: [25] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallControlApplication' })

export type CallControlApplication = z.infer<typeof CallControlApplicationSchema>

export const CallControlCommandResultSchema = z
  .object({
    result: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  })
  .meta({ examples: [{ result: 'ok' }] })
  .meta({ ref: 'CallControlCommandResult' })

export type CallControlCommandResult = z.infer<typeof CallControlCommandResultSchema>

export const CallDtmfReceivedSchema = z
  .object({
    event_type: z
      .literal('call.dtmf.received')
      .meta({ description: 'The type of event being delivered.', examples: ['call.dtmf.received'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Identifies the type of resource.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        digit: z
          .string()
          .meta({ description: 'The received DTMF digit or symbol.', examples: ['#'] })
          .exactOptional(),
        from: z
          .string()
          .meta({ description: 'Number or SIP URI placing the call.', examples: ['+35319605860'] })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallDtmfReceived' })

export type CallDtmfReceived = z.infer<typeof CallDtmfReceivedSchema>

export const CallDtmfReceivedEventSchema = z
  .object({ data: CallDtmfReceivedSchema.exactOptional() })
  .meta({ ref: 'CallDtmfReceivedEvent' })

export type CallDtmfReceivedEvent = z.infer<typeof CallDtmfReceivedEventSchema>

export const CallEnqueuedSchema = z
  .object({
    event_type: z
      .literal('call.enqueued')
      .meta({ description: 'The type of event being delivered.', examples: ['call.enqueued'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Telnyx connection ID used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        current_position: z
          .int()
          .meta({ description: 'Current position of the call in the queue.', examples: [7] })
          .exactOptional(),
        queue: z
          .string()
          .meta({ description: 'The name of the queue', examples: ['support'] })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallEnqueued' })

export type CallEnqueued = z.infer<typeof CallEnqueuedSchema>

export const CallEnqueuedEventSchema = z
  .object({ data: CallEnqueuedSchema.exactOptional() })
  .meta({ ref: 'CallEnqueuedEvent' })

export type CallEnqueuedEvent = z.infer<typeof CallEnqueuedEventSchema>

export const CallEventSchema = z
  .object({
    call_leg_id: z
      .string()
      .meta({
        description: 'Uniquely identifies an individual call leg.',
        examples: ['308fe500-5213-11e9-ace7-02420a0f0668'],
      }),
    call_session_id: z
      .string()
      .meta({
        description:
          'Uniquely identifies the call control session. A session may include multiple call leg events.',
        examples: ['308fec30-5213-11e9-9d3f-02420a0f0668'],
      }),
    event_timestamp: z
      .string()
      .meta({ description: 'Event timestamp', examples: ['2019-03-29T11:10:19.127783Z'] }),
    metadata: z
      .object({})
      .meta({
        description:
          'Event metadata, which includes raw event, and extra information based on event type',
      }),
    name: z.string().meta({ description: 'Event name', examples: ['call.hangup'] }),
    record_type: z.literal('call_event').meta({ examples: ['call_event'] }),
    type: z.enum(['command', 'webhook']).meta({ description: 'Event type', examples: ['webhook'] }),
  })
  .meta({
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
  })
  .meta({ ref: 'CallEvent' })

export type CallEvent = z.infer<typeof CallEventSchema>

export const CallForkStartedSchema = z
  .object({
    event_type: z
      .literal('call.fork.started')
      .meta({ description: 'The type of event being delivered.', examples: ['call.fork.started'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallForkStarted' })

export type CallForkStarted = z.infer<typeof CallForkStartedSchema>

export const CallForkStartedEventSchema = z
  .object({ data: CallForkStartedSchema.exactOptional() })
  .meta({ ref: 'CallForkStartedEvent' })

export type CallForkStartedEvent = z.infer<typeof CallForkStartedEventSchema>

export const CallForkStoppedSchema = z
  .object({
    event_type: z
      .literal('call.fork.stopped')
      .meta({ description: 'The type of event being delivered.', examples: ['call.fork.stopped'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallForkStopped' })

export type CallForkStopped = z.infer<typeof CallForkStoppedSchema>

export const CallForkStoppedEventSchema = z
  .object({ data: CallForkStoppedSchema.exactOptional() })
  .meta({ ref: 'CallForkStoppedEvent' })

export type CallForkStoppedEvent = z.infer<typeof CallForkStoppedEventSchema>

export const CallForwardingSchema = z
  .object({
    call_forwarding_enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Indicates if call forwarding will be enabled for this number if forwards_to and forwarding_type are filled in. Defaults to true for backwards compatibility with APIV1 use of numbers endpoints.',
        examples: [true],
      })
      .exactOptional(),
    forwarding_type: z
      .enum(['always', 'on_failure'])
      .meta({
        description: "Call forwarding type. 'forwards_to' must be set for this to have an effect.",
        examples: ['always'],
      })
      .exactOptional(),
    forwards_to: z
      .string()
      .meta({
        description:
          'The phone number to which inbound calls to this number are forwarded. Inbound calls will not be forwarded if this field is left blank. If set, must be a +E.164-formatted phone number.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The call forwarding settings for a phone number.',
    examples: [
      { call_forwarding_enabled: true, forwarding_type: 'always', forwards_to: '+13035559123' },
    ],
  })
  .meta({ ref: 'CallForwarding' })

export type CallForwarding = z.infer<typeof CallForwardingSchema>

export const CallGatherEndedSchema = z
  .object({
    event_type: z
      .literal('call.gather.ended')
      .meta({ description: 'The type of event being delivered.', examples: ['call.gather.ended'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        digits: z
          .string()
          .meta({ description: 'The received DTMF digit or symbol.', examples: ['5503'] })
          .exactOptional(),
        from: z
          .string()
          .meta({ description: 'Number or SIP URI placing the call.', examples: ['+35319605860'] })
          .exactOptional(),
        status: z
          .enum(['valid', 'invalid', 'call_hangup', 'cancelled', 'cancelled_amd'])
          .meta({ description: 'Reflects how command ended.', examples: ['valid'] })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallGatherEnded' })

export type CallGatherEnded = z.infer<typeof CallGatherEndedSchema>

export const CallGatherEndedEventSchema = z
  .object({ data: CallGatherEndedSchema.exactOptional() })
  .meta({ ref: 'CallGatherEndedEvent' })

export type CallGatherEndedEvent = z.infer<typeof CallGatherEndedEventSchema>

export const CallHangupSchema = z
  .object({
    event_type: z
      .literal('call.hangup')
      .meta({ description: 'The type of event being delivered.', examples: ['call.hangup'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        from: z
          .string()
          .meta({ description: 'Number or SIP URI placing the call.', examples: ['+35319605860'] })
          .exactOptional(),
        hangup_cause: z
          .enum([
            'call_rejected',
            'normal_clearing',
            'originator_cancel',
            'timeout',
            'time_limit',
            'user_busy',
            'not_found',
            'unspecified',
          ])
          .meta({
            description:
              'The reason the call was ended (`call_rejected`, `normal_clearing`, `originator_cancel`, `timeout`, `time_limit`, `user_busy`, `not_found` or `unspecified`).',
            examples: ['call_rejected'],
          })
          .exactOptional(),
        hangup_source: z
          .enum(['caller', 'callee', 'unknown'])
          .meta({
            description: 'The party who ended the call (`callee`, `caller`, `unknown`).',
            examples: ['caller'],
          })
          .exactOptional(),
        sip_hangup_cause: z
          .string()
          .meta({
            description:
              'The reason the call was ended (SIP response code). If the SIP response is unavailable (in inbound calls for example) this is set to `unspecified`.',
            examples: ['603'],
          })
          .exactOptional(),
        start_time: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 datetime of when the call started.',
            examples: ['2018-02-02T22:20:27.521992Z'],
          })
          .exactOptional(),
        state: z
          .literal('hangup')
          .meta({ description: 'State received from a command.', examples: ['hangup'] })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallHangup' })

export type CallHangup = z.infer<typeof CallHangupSchema>

export const CallHangupEventSchema = z
  .object({ data: CallHangupSchema.exactOptional() })
  .meta({ ref: 'CallHangupEvent' })

export type CallHangupEvent = z.infer<typeof CallHangupEventSchema>

export const CallInitiatedSchema = z
  .object({
    event_type: z
      .literal('call.initiated')
      .meta({ description: 'The type of event being delivered.', examples: ['call.initiated'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        direction: z
          .enum(['incoming', 'outgoing'])
          .meta({
            description: 'Whether the call is `incoming` or `outgoing`.',
            examples: ['incoming'],
          })
          .exactOptional(),
        from: z
          .string()
          .meta({ description: 'Number or SIP URI placing the call.', examples: ['+35319605860'] })
          .exactOptional(),
        state: z
          .enum(['parked', 'bridging'])
          .meta({ description: 'State received from a command.', examples: ['parked'] })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallInitiated' })

export type CallInitiated = z.infer<typeof CallInitiatedSchema>

export const CallInitiatedEventSchema = z
  .object({ data: CallInitiatedSchema.exactOptional() })
  .meta({ ref: 'CallInitiatedEvent' })

export type CallInitiatedEvent = z.infer<typeof CallInitiatedEventSchema>

export const CallLeftQueueSchema = z
  .object({
    event_type: z
      .literal('call.left.queue')
      .meta({ description: 'The type of event being delivered.', examples: ['call.left.queue'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Telnyx connection ID used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        queue: z
          .string()
          .meta({ description: 'The name of the queue', examples: ['support'] })
          .exactOptional(),
        reason: z
          .enum(['bridged', 'bridging-in-process', 'hangup', 'leave', 'timeout'])
          .meta({ description: 'The reason for leaving the queue', examples: ['bridged'] })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallLeftQueue' })

export type CallLeftQueue = z.infer<typeof CallLeftQueueSchema>

export const CallLeftQueueEventSchema = z
  .object({ data: CallLeftQueueSchema.exactOptional() })
  .meta({ ref: 'CallLeftQueueEvent' })

export type CallLeftQueueEvent = z.infer<typeof CallLeftQueueEventSchema>

export const CallMachineDetectionEndedSchema = z
  .object({
    event_type: z
      .literal('call.machine.detection.ended')
      .meta({
        description: 'The type of event being delivered.',
        examples: ['call.machine.detection.ended'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        from: z
          .string()
          .meta({ description: 'Number or SIP URI placing the call.', examples: ['+35319605860'] })
          .exactOptional(),
        result: z
          .enum(['human', 'machine', 'not_sure'])
          .meta({ description: 'Answering machine detection result.', examples: ['machine'] })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallMachineDetectionEnded' })

export type CallMachineDetectionEnded = z.infer<typeof CallMachineDetectionEndedSchema>

export const CallMachineDetectionEndedEventSchema = z
  .object({ data: CallMachineDetectionEndedSchema.exactOptional() })
  .meta({ ref: 'CallMachineDetectionEndedEvent' })

export type CallMachineDetectionEndedEvent = z.infer<typeof CallMachineDetectionEndedEventSchema>

export const CallMachineGreetingEndedSchema = z
  .object({
    event_type: z
      .literal('call.machine.greeting.ended')
      .meta({
        description: 'The type of event being delivered.',
        examples: ['call.machine.greeting.ended'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        from: z
          .string()
          .meta({ description: 'Number or SIP URI placing the call.', examples: ['+35319605860'] })
          .exactOptional(),
        result: z
          .enum(['ended', 'not_sure'])
          .meta({ description: 'Answering machine greeting ended result.', examples: ['ended'] })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallMachineGreetingEnded' })

export type CallMachineGreetingEnded = z.infer<typeof CallMachineGreetingEndedSchema>

export const CallMachineGreetingEndedEventSchema = z
  .object({ data: CallMachineGreetingEndedSchema.exactOptional() })
  .meta({ ref: 'CallMachineGreetingEndedEvent' })

export type CallMachineGreetingEndedEvent = z.infer<typeof CallMachineGreetingEndedEventSchema>

export const CallPlaybackEndedSchema = z
  .object({
    event_type: z
      .literal('call.playback.ended')
      .meta({
        description: 'The type of event being delivered.',
        examples: ['call.playback.ended'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        media_name: z
          .string()
          .meta({
            description:
              'The name of the audio media file being played back, if media_name has been used to start.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        media_url: z
          .string()
          .meta({
            description: 'The audio URL being played back, if audio_url has been used to start.',
            examples: ['http://example.com/audio.wav'],
          })
          .exactOptional(),
        overlay: z
          .boolean()
          .meta({
            description: 'Whether the audio is going to be played in overlay mode or not.',
            examples: [false],
          })
          .exactOptional(),
        status: z
          .enum(['valid', 'invalid', 'call_hangup'])
          .meta({ description: 'Reflects how command ended.', examples: ['valid'] })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallPlaybackEnded' })

export type CallPlaybackEnded = z.infer<typeof CallPlaybackEndedSchema>

export const CallPlaybackEndedEventSchema = z
  .object({ data: CallPlaybackEndedSchema.exactOptional() })
  .meta({ ref: 'CallPlaybackEndedEvent' })

export type CallPlaybackEndedEvent = z.infer<typeof CallPlaybackEndedEventSchema>

export const CallPlaybackStartedSchema = z
  .object({
    event_type: z
      .literal('call.playback.started')
      .meta({
        description: 'The type of event being delivered.',
        examples: ['call.playback.started'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        media_name: z
          .string()
          .meta({
            description:
              'The name of the audio media file being played back, if media_name has been used to start.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        media_url: z
          .string()
          .meta({
            description: 'The audio URL being played back, if audio_url has been used to start.',
            examples: ['http://example.com/audio.wav'],
          })
          .exactOptional(),
        overlay: z
          .boolean()
          .meta({
            description: 'Whether the audio is going to be played in overlay mode or not.',
            examples: [false],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallPlaybackStarted' })

export type CallPlaybackStarted = z.infer<typeof CallPlaybackStartedSchema>

export const CallPlaybackStartedEventSchema = z
  .object({ data: CallPlaybackStartedSchema.exactOptional() })
  .meta({ ref: 'CallPlaybackStartedEvent' })

export type CallPlaybackStartedEvent = z.infer<typeof CallPlaybackStartedEventSchema>

export const CallRecordingSchema = z
  .object({
    inbound_call_recording_channels: z
      .enum(['single', 'dual'])
      .default('single')
      .meta({
        description:
          "When using 'dual' channels, final audio file will be stereo recorded with the first leg on channel A, and the rest on channel B.",
      })
      .exactOptional(),
    inbound_call_recording_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'When enabled, any inbound call to this number will be recorded.' })
      .exactOptional(),
    inbound_call_recording_format: z
      .enum(['wav', 'mp3'])
      .default('wav')
      .meta({ description: 'The audio file format for calls being recorded.' })
      .exactOptional(),
  })
  .meta({
    description: 'The call recording settings for a phone number.',
    examples: [
      {
        inbound_call_recording_channels: 'single',
        inbound_call_recording_enabled: true,
        inbound_call_recording_format: 'wav',
      },
    ],
  })
  .meta({ ref: 'CallRecording' })

export type CallRecording = z.infer<typeof CallRecordingSchema>

export const CallRecordingSavedSchema = z
  .object({
    event_type: z
      .literal('call.recording.saved')
      .meta({
        description: 'The type of event being delivered.',
        examples: ['call.recording.saved'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        channels: z
          .enum(['single', 'dual'])
          .meta({
            description: 'Whether recording was recorded in `single` or `dual` channel.',
            examples: ['single'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        public_recording_urls: z
          .object({
            mp3: z
              .string()
              .nullable()
              .meta({
                description: 'Recording URL in requested `mp3` format.',
                examples: ['http://example.com/recording.mp3'],
              })
              .exactOptional(),
            wav: z
              .string()
              .nullable()
              .meta({
                description: 'Recording URL in requested `wav` format.',
                examples: ['http://example.com/recording.wav'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Recording URLs in requested format. The URL is valid for as long as the file exists. For security purposes, this feature is activated on a per request basis.  Please contact customer support with your Account ID to request activation.',
          })
          .exactOptional(),
        recording_ended_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 datetime of when recording ended.',
            examples: ['2018-02-02T22:25:27.521992Z'],
          })
          .exactOptional(),
        recording_started_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 datetime of when recording started.',
            examples: ['2018-02-02T22:20:27.521992Z'],
          })
          .exactOptional(),
        recording_urls: z
          .object({
            mp3: z
              .string()
              .nullable()
              .meta({
                description: 'Recording URL in requested `mp3` format.',
                examples: ['http://example.com/recording.mp3'],
              })
              .exactOptional(),
            wav: z
              .string()
              .nullable()
              .meta({
                description: 'Recording URL in requested `wav` format.',
                examples: ['http://example.com/recording.wav'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Recording URLs in requested format. These URLs are valid for 10 minutes. After 10 minutes, you may retrieve recordings via API using Reports -> Call Recordings documentation, or via Mission Control under Reporting -> Recordings.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallRecordingSaved' })

export type CallRecordingSaved = z.infer<typeof CallRecordingSavedSchema>

export const CallRecordingSavedEventSchema = z
  .object({ data: CallRecordingSavedSchema.exactOptional() })
  .meta({ ref: 'CallRecordingSavedEvent' })

export type CallRecordingSavedEvent = z.infer<typeof CallRecordingSavedEventSchema>

export const CallReferCompletedSchema = z
  .object({
    event_type: z
      .literal('call.refer.completed')
      .meta({
        description: 'The type of event being delivered.',
        examples: ['call.refer.completed'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Unique ID for controlling the call.',
            examples: ['v2:OycMASgvIjsGIAVEx8x3n9rYeKnUJx6a3V8VGhs5futnr17KZhujZA'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        from: z
          .string()
          .meta({ description: 'Number or SIP URI placing the call.', examples: ['+35319605860'] })
          .exactOptional(),
        sip_notify_response: z
          .int()
          .meta({
            description: 'SIP NOTIFY event status for tracking the REFER attempt.',
            examples: [200],
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallReferCompleted' })

export type CallReferCompleted = z.infer<typeof CallReferCompletedSchema>

export const CallReferCompletedEventSchema = z
  .object({ data: CallReferCompletedSchema.exactOptional() })
  .meta({ ref: 'CallReferCompletedEvent' })

export type CallReferCompletedEvent = z.infer<typeof CallReferCompletedEventSchema>

export const CallReferFailedSchema = z
  .object({
    event_type: z
      .literal('call.refer.failed')
      .meta({ description: 'The type of event being delivered.', examples: ['call.refer.failed'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Unique ID for controlling the call.',
            examples: ['v2:OycMASgvIjsGIAVEx8x3n9rYeKnUJx6a3V8VGhs5futnr17KZhujZA'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        from: z
          .string()
          .meta({ description: 'Number or SIP URI placing the call.', examples: ['+35319605860'] })
          .exactOptional(),
        sip_notify_response: z
          .int()
          .meta({
            description: 'SIP NOTIFY event status for tracking the REFER attempt.',
            examples: [603],
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallReferFailed' })

export type CallReferFailed = z.infer<typeof CallReferFailedSchema>

export const CallReferFailedEventSchema = z
  .object({ data: CallReferFailedSchema.exactOptional() })
  .meta({ ref: 'CallReferFailedEvent' })

export type CallReferFailedEvent = z.infer<typeof CallReferFailedEventSchema>

export const CallReferStartedSchema = z
  .object({
    event_type: z
      .literal('call.refer.started')
      .meta({ description: 'The type of event being delivered.', examples: ['call.refer.started'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Unique ID for controlling the call.',
            examples: ['v2:OycMASgvIjsGIAVEx8x3n9rYeKnUJx6a3V8VGhs5futnr17KZhujZA'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        from: z
          .string()
          .meta({ description: 'Number or SIP URI placing the call.', examples: ['+35319605860'] })
          .exactOptional(),
        sip_notify_response: z
          .int()
          .meta({
            description: 'SIP NOTIFY event status for tracking the REFER attempt.',
            examples: [100],
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'Destination number or SIP URI of the call.',
            examples: ['+13129457420'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallReferStarted' })

export type CallReferStarted = z.infer<typeof CallReferStartedSchema>

export const CallReferStartedEventSchema = z
  .object({ data: CallReferStartedSchema.exactOptional() })
  .meta({ ref: 'CallReferStartedEvent' })

export type CallReferStartedEvent = z.infer<typeof CallReferStartedEventSchema>

export const CustomSipHeaderSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the header to add.', examples: ['head_1'] }),
    value: z.string().meta({ description: 'The value of the header.', examples: ['val_1'] }),
  })
  .meta({ examples: [{ name: 'head_1', value: 'val_1' }] })
  .meta({ ref: 'CustomSipHeader' })

export type CustomSipHeader = z.infer<typeof CustomSipHeaderSchema>

export const CallRequestSchema = z
  .object({
    answering_machine_detection: z
      .enum(['detect', 'detect_beep', 'detect_words', 'greeting_end', 'disabled'])
      .default('disabled')
      .meta({
        description:
          "Enables Answering Machine Detection. When a call is answered, Telnyx runs real-time detection to determine if it was picked up by a human or a machine and sends an `call.machine.detection.ended` webhook with the analysis result. If 'greeting_end' or 'detect_words' is used and a 'machine' is detected, you will receive another 'call.machine.greeting.ended' webhook when the answering machine greeting ends with a beep or silence. If `detect_beep` is used, you will only receive 'call.machine.greeting.ended' if a beep is detected.",
      })
      .exactOptional(),
    answering_machine_detection_config: z
      .object({
        after_greeting_silence_millis: z
          .int32()
          .default(800)
          .meta({
            description:
              'Silence duration threshold after a greeting message or voice for it be considered human.',
            examples: [1000],
          })
          .exactOptional(),
        between_words_silence_millis: z
          .int32()
          .default(50)
          .meta({ description: 'Maximum threshold for silence between words.', examples: [100] })
          .exactOptional(),
        greeting_duration_millis: z
          .int32()
          .default(3500)
          .meta({
            description:
              'Maximum threshold of a human greeting. If greeting longer than this value, considered machine.',
            examples: [1500],
          })
          .exactOptional(),
        greeting_silence_duration_millis: z
          .int32()
          .default(1500)
          .meta({
            description:
              'If machine already detected, maximum threshold for silence between words. If exceeded, the greeting is considered ended.',
            examples: [2000],
          })
          .exactOptional(),
        greeting_total_analysis_time_millis: z
          .int32()
          .default(5000)
          .meta({
            description:
              'If machine already detected, maximum timeout threshold to determine the end of the machine greeting.',
            examples: [7500],
          })
          .exactOptional(),
        initial_silence_millis: z
          .int32()
          .default(3500)
          .meta({
            description:
              'If initial silence duration is greater than this value, consider it a machine.',
            examples: [1800],
          })
          .exactOptional(),
        maximum_number_of_words: z
          .int32()
          .default(5)
          .meta({
            description:
              'If number of detected words is greater than this value, consder it a machine.',
            examples: [3],
          })
          .exactOptional(),
        maximum_word_length_millis: z
          .int32()
          .default(3500)
          .meta({
            description:
              'If a single word lasts longer than this threshold, consider it a machine.',
            examples: [2000],
          })
          .exactOptional(),
        silence_threshold: z
          .int32()
          .default(256)
          .meta({ description: 'Minimum noise threshold for any analysis.', examples: [512] })
          .exactOptional(),
        total_analysis_time_millis: z
          .int32()
          .default(3500)
          .meta({
            description: 'Maximum timeout threshold for overall detection.',
            examples: [5000],
          })
          .exactOptional(),
      })
      .meta({
        description:
          "Optional configuration parameters to modify 'answering_machine_detection' performance.",
      })
      .exactOptional(),
    audio_url: z
      .string()
      .meta({
        description:
          'The URL of a file to be played back to the callee when the call is answered. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
        examples: ['http://example.com/message.wav'],
      })
      .exactOptional(),
    billing_group_id: z
      .uuid()
      .meta({
        description:
          'Use this field to set the Billing Group ID for the call. Must be a valid and existing Billing Group ID.',
        examples: ['f5586561-8ff0-4291-a0ac-84fe544797bd'],
      })
      .exactOptional(),
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
    connection_id: z
      .string()
      .meta({
        description:
          'The ID of the Call Control App (formerly ID of the connection) to be used when dialing the destination.',
      }),
    custom_headers: z
      .array(CustomSipHeaderSchema)
      .meta({
        description: 'Custom headers to be added to the SIP INVITE.',
        examples: [
          [
            { name: 'head_1', value: 'val_1' },
            { name: 'head_2', value: 'val_2' },
          ],
        ],
      })
      .exactOptional(),
    from: z
      .string()
      .meta({
        description:
          'The `from` number to be used as the caller id presented to the destination (`to` number). The number should be in +E164 format. This attribute will default to the `from` number of the original call if omitted.',
        examples: ['+18005550101'],
      }),
    from_display_name: z
      .string()
      .meta({
        description:
          'The `from_display_name` string to be used as the caller id name (SIP From Display Name) presented to the destination (`to` number). The string should have a maximum of 128 characters, containing only letters, numbers, spaces, and -_~!.+ special characters. If ommited, the display name will be the same as the number in the `from` field.',
        examples: ['Company Name'],
      })
      .exactOptional(),
    link_to: z
      .string()
      .meta({
        description: "Use another call's control id for sharing the same call session id",
        examples: ['ilditnZK_eVysupV21KzmzN_sM29ygfauQojpm4BgFtfX5hXAcjotg=='],
      })
      .exactOptional(),
    media_name: z
      .string()
      .meta({
        description:
          'The media_name of a file to be played back to the callee when the call is answered. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        examples: ['my_media_uploaded_to_media_storage_api'],
      })
      .exactOptional(),
    sip_auth_password: z
      .string()
      .meta({ description: 'SIP Authentication password used for SIP challenges.' })
      .exactOptional(),
    sip_auth_username: z
      .string()
      .meta({ description: 'SIP Authentication username used for SIP challenges.' })
      .exactOptional(),
    time_limit_secs: z
      .int32()
      .default(14400)
      .meta({
        description:
          'Sets the maximum duration of a Call Control Leg in seconds. If the time limit is reached, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `time_limit` will be sent. For example, by setting a time limit of 120 seconds, a Call Leg will be automatically terminated two minutes after being answered. The default time limit is 14400 seconds or 4 hours and this is also the maximum allowed call length.',
        examples: [600],
      })
      .exactOptional(),
    timeout_secs: z
      .int32()
      .default(30)
      .meta({
        description:
          'The number of seconds that Telnyx will wait for the call to be answered by the destination to which it is being called. If the timeout is reached before an answer is received, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `timeout` will be sent. Minimum value is 5 seconds. Maximum value is 120 seconds.',
        examples: [60],
      })
      .exactOptional(),
    to: z
      .string()
      .meta({
        description: 'The DID or SIP URI to dial out to.',
        examples: ['+18005550100 or sip:username@sip.telnyx.com'],
      }),
    webhook_url: z
      .string()
      .meta({
        description:
          'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
        examples: ['https://www.example.com/server-b/'],
      })
      .exactOptional(),
    webhook_url_method: z
      .enum(['POST', 'GET'])
      .default('POST')
      .meta({ description: 'HTTP request type used for `webhook_url`.', examples: ['GET'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallRequest' })

export type CallRequest = z.infer<typeof CallRequestSchema>

export const CallSpeakEndedSchema = z
  .object({
    event_type: z
      .literal('call.speak.ended')
      .meta({ description: 'The type of event being delivered.', examples: ['call.speak.ended'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        status: z
          .enum(['completed', 'call_hangup'])
          .meta({ description: 'Reflects how `speak` ended.', examples: ['completed'] })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallSpeakEnded' })

export type CallSpeakEnded = z.infer<typeof CallSpeakEndedSchema>

export const CallSpeakEndedEventSchema = z
  .object({ data: CallSpeakEndedSchema.exactOptional() })
  .meta({ ref: 'CallSpeakEndedEvent' })

export type CallSpeakEndedEvent = z.infer<typeof CallSpeakEndedEventSchema>

export const CallSpeakStartedSchema = z
  .object({
    event_type: z
      .literal('call.speak.started')
      .meta({ description: 'The type of event being delivered.', examples: ['call.speak.started'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CallSpeakStarted' })

export type CallSpeakStarted = z.infer<typeof CallSpeakStartedSchema>

export const CallSpeakStartedEventSchema = z
  .object({ data: CallSpeakStartedSchema.exactOptional() })
  .meta({ ref: 'CallSpeakStartedEvent' })

export type CallSpeakStartedEvent = z.infer<typeof CallSpeakStartedEventSchema>

export const CallerNameSchema = z
  .object({
    caller_name: z
      .string()
      .meta({
        description: "The name of the requested phone number's owner as per the CNAM database",
        examples: ['TELNYX LLC'],
      })
      .exactOptional(),
    error_code: z
      .string()
      .meta({
        description:
          'A caller-name lookup specific error code, expressed as a stringified 5-digit integer',
        examples: ['10001'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'CallerName' })

export type CallerName = z.infer<typeof CallerNameSchema>

export const CarrierSchema = z
  .object({
    error_code: z
      .string()
      .meta({ description: 'Unused', examples: [null] })
      .exactOptional(),
    mobile_country_code: z
      .string()
      .meta({
        description:
          'Region code that matches the specific country calling code if the requested phone number type is mobile',
        examples: ['US'],
      })
      .exactOptional(),
    mobile_network_code: z
      .string()
      .meta({
        description:
          'National destination code (NDC), with a 0 prefix, if an NDC is found and the requested phone number type is mobile',
        examples: [866],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'SPID (Service Provider ID) name, if the requested phone number has been ported; otherwise, the name of carrier who owns the phone number block',
        examples: ['Telnyx/4'],
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'A phone number type that identifies the type of service associated with the requested phone number',
        examples: ['voip'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Carrier' })

export type Carrier = z.infer<typeof CarrierSchema>

export const CdrUsageReportResponseSchema = z
  .object({
    aggregation_type: z
      .enum(['NO_AGGREGATION', 'CONNECTION', 'TAG', 'BILLING_GROUP'])
      .exactOptional(),
    connections: z
      .object({ empty: z.boolean().exactOptional() })
      .meta({ examples: ['[1234567890L, 9876543210L]'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2018-02-02T22:25:27.521Z'] })
      .exactOptional(),
    end_time: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2018-02-02T22:25:27.521Z'] })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Identifies the resource' }).exactOptional(),
    product_breakdown: z
      .enum(['NO_BREAKDOWN', 'DID_VS_TOLL_FREE', 'COUNTRY', 'DID_VS_TOLL_FREE_PER_COUNTRY'])
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['cdr_usage_report'] })
      .exactOptional(),
    report_url: z
      .string()
      .meta({ examples: ['http://portal.telnyx.com/downloads/report_name_8hvb45Gu.csv'] })
      .exactOptional(),
    result: z.object({}).exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2018-02-02T22:25:27.521Z'] })
      .exactOptional(),
    status: z.enum(['PENDING', 'COMPLETE', 'FAILED', 'EXPIRED']).exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2018-02-02T22:25:27.521Z'] })
      .exactOptional(),
  })
  .meta({ ref: 'CdrUsageReportResponse' })

export type CdrUsageReportResponse = z.infer<typeof CdrUsageReportResponseSchema>

export const CdrGetSyncUsageReportResponseSchema = z
  .object({ data: CdrUsageReportResponseSchema.exactOptional() })
  .meta({ ref: 'CdrGetSyncUsageReportResponse' })

export type CdrGetSyncUsageReportResponse = z.infer<typeof CdrGetSyncUsageReportResponseSchema>

export const CheckContactSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'WhatsApp user identifier that can be used in other API calls. Only returned if the status is valid.',
      })
      .exactOptional(),
    input: z
      .string()
      .meta({ description: 'The value you sent in the contacts field of the JSON request.' })
      .exactOptional(),
    record_type: z
      .literal('whatsapp_contact')
      .meta({ description: 'Identifies the type of the resource.', readOnly: true })
      .exactOptional(),
    status: z
      .enum(['processing', 'valid', 'invalid'])
      .meta({ description: 'Status of the user.' })
      .exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        id: '15125551234',
        input: '+1 (512) 555-1234',
        record_type: 'whatsapp_contact',
        status: 'valid',
      },
    ],
  })
  .meta({ ref: 'CheckContact' })

export type CheckContact = z.infer<typeof CheckContactSchema>

export const CheckContactRequestBodySchema = z
  .object({
    blocking: z
      .enum(['no_wait', 'wait'])
      .default('no_wait')
      .meta({
        description:
          'Blocking determines whether the request should wait for the processing to complete (synchronous) or not (asynchronous).',
      })
      .exactOptional(),
    contacts: z
      .array(z.string())
      .meta({
        description:
          'Array of contact phone numbers. The numbers can be in any standard telephone number format.',
      }),
    whatsapp_user_id: z.string().meta({ description: "The sender's WhatsApp ID." }),
  })
  .meta({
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
  })
  .meta({ ref: 'CheckContactRequestBody' })

export type CheckContactRequestBody = z.infer<typeof CheckContactRequestBodySchema>

export const CnamListingSchema = z
  .object({
    cnam_listing_details: z
      .string()
      .meta({
        description:
          'The CNAM listing details for this number. Must be alphanumeric characters or spaces with a maximum length of 15. Requires cnam_listing_enabled to also be set to true.',
      })
      .exactOptional(),
    cnam_listing_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Enables CNAM listings for this number. Requires cnam_listing_details to also be set.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The CNAM listing settings for a phone number.',
    examples: [{ cnam_listing_details: 'example', cnam_listing_enabled: true }],
  })
  .meta({ ref: 'CnamListing' })

export type CnamListing = z.infer<typeof CnamListingSchema>

export const CommentSchema = z
  .object({
    body: z
      .string()
      .meta({ examples: ['Hi there, ....'] })
      .exactOptional(),
    comment_record_id: z
      .uuid()
      .meta({ examples: ['8ffb3622-7c6b-4ccc-b65f-7a3dc0099576'] })
      .exactOptional(),
    comment_record_type: z
      .enum(['number_order', 'sub_number_order', 'number_order_phone_number'])
      .meta({ examples: ['sub_number_order'] })
      .exactOptional(),
    commenter: z
      .string()
      .meta({ examples: ['user@company.com'], readOnly: true })
      .exactOptional(),
    commenter_type: z
      .enum(['admin', 'user'])
      .meta({ examples: ['user'], readOnly: true })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'An ISO 8901 datetime string denoting when the comment was created.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true })
      .exactOptional(),
    read_at: z
      .string()
      .meta({
        description: 'An ISO 8901 datetime string for when the comment was read.',
        examples: [null],
        readOnly: true,
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'An ISO 8901 datetime string for when the comment was updated.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Comment' })

export type Comment = z.infer<typeof CommentSchema>

export const MobileOperatorNetworkPreferencesResponseSchema = z
  .object({
    mobile_operator_network_id: z
      .uuid()
      .meta({
        description: 'The mobile operator network resource identification UUID.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      })
      .exactOptional(),
    mobile_operator_network_name: z
      .string()
      .meta({
        description: 'The mobile operator network resource name.',
        examples: ['AT&T Mobility (USACG)'],
      })
      .exactOptional(),
    priority: z
      .int()
      .meta({
        description:
          'It determines what is the priority of a specific operator network that should be assumed by a SIM card when connecting to a network. The highest priority is 0, the second highest is 1 and so on.',
        examples: [0],
      })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'MobileOperatorNetworkPreferencesResponse' })

export type MobileOperatorNetworkPreferencesResponse = z.infer<
  typeof MobileOperatorNetworkPreferencesResponseSchema
>

export const MobileOperatorNetworksPreferencesResponseSchema = z
  .array(MobileOperatorNetworkPreferencesResponseSchema)
  .meta({
    description:
      'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
  })
  .meta({ ref: 'MobileOperatorNetworksPreferencesResponse' })

export type MobileOperatorNetworksPreferencesResponse = z.infer<
  typeof MobileOperatorNetworksPreferencesResponseSchema
>

export const CompleteOTAUpdateSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['ota_update'], readOnly: true })
      .exactOptional(),
    settings: z
      .object({
        mobile_operator_networks_preferences:
          MobileOperatorNetworksPreferencesResponseSchema.exactOptional(),
      })
      .meta({
        description:
          'A JSON object representation of the operation. The information present here will relate directly to the source of the OTA request.',
      })
      .exactOptional(),
    sim_card_id: z
      .uuid()
      .meta({
        description: 'The identification UUID of the related SIM card resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      })
      .exactOptional(),
    status: z
      .enum(['in-progress', 'completed', 'failed'])
      .meta({ examples: ['in-progress'] })
      .exactOptional(),
    type: z
      .literal('sim_card_network_preferences')
      .meta({
        description:
          'Represents the type of the operation requested. This will relate directly to the source of the request.',
        examples: ['sim_card_network_preferences'],
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CompleteOTAUpdate' })

export type CompleteOTAUpdate = z.infer<typeof CompleteOTAUpdateSchema>

export const ConferenceSchema = z
  .object({
    connection_id: z
      .string()
      .meta({
        description: 'Identifies the connection (Call Control App) associated with the conference',
        examples: ['3fa85f64-9191-4567-b3fc-2c963f66afa6'],
      })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date of when the conference was created',
        examples: ['2019-01-23T18:10:02.574Z'],
      }),
    end_reason: z
      .enum(['all_left', 'ended_via_api', 'host_left', 'time_exceeded'])
      .meta({ description: 'Reason why the conference ended', examples: ['all_left'] })
      .exactOptional(),
    ended_by: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Call Control ID which ended the conference',
            examples: [
              'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
            ],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description: 'Call Session ID which ended the conference',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'IDs related to who ended the conference. It is expected for them to all be there or all be null',
      })
      .exactOptional(),
    expires_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date of when the conference will expire',
        examples: ['2019-01-23T18:10:02.574Z'],
      }),
    id: z
      .string()
      .meta({
        description: 'Uniquely identifies the conference',
        examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
      }),
    name: z
      .string()
      .meta({ description: 'Name of the conference', examples: ['All hands meeting'] }),
    record_type: z.literal('conference').meta({ examples: ['conference'] }),
    region: z
      .string()
      .meta({ description: 'Region where the conference is hosted', examples: ['sv1'] })
      .exactOptional(),
    status: z
      .enum(['init', 'in_progress', 'completed'])
      .meta({ description: 'Status of the conference', examples: ['completed'] })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date of when the conference was last updated',
        examples: ['2019-01-23T18:10:02.574Z'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Conference' })

export type Conference = z.infer<typeof ConferenceSchema>

export const ConferenceCallRequestSchema = z
  .object({
    call_control_id: z
      .string()
      .meta({
        description: 'Unique identifier and token for controlling the call',
        examples: [
          'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
        ],
      }),
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
    from: z
      .string()
      .meta({
        description:
          'The `from` number to be used as the caller id presented to the destination (`to` number).',
        examples: ['+18005550101'],
      }),
    hold: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the participant should be put on hold immediately after joining the conference.',
        examples: [true],
      })
      .exactOptional(),
    hold_audio_url: z
      .string()
      .meta({
        description:
          'The URL of a file to be played to the participant when they are put on hold after joining the conference. If media_name is also supplied, this is currently ignored. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
        examples: ['http://example.com/message.wav'],
      })
      .exactOptional(),
    hold_media_name: z
      .string()
      .meta({
        description:
          'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
        examples: ['my_media_uploaded_to_media_storage_api'],
      })
      .exactOptional(),
    mute: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the participant should be muted immediately after joining the conference.',
        examples: [false],
      })
      .exactOptional(),
    start_conference_on_enter: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the conference should be started after the participant joins the conference.',
        examples: [true],
      })
      .exactOptional(),
    supervisor_role: z
      .enum(['barge', 'monitor', 'none', 'whisper'])
      .meta({
        description:
          'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
        examples: ['whisper'],
      })
      .exactOptional(),
    to: z
      .string()
      .meta({
        description: 'The DID or SIP URI to dial out and bridge to the given call.',
        examples: ['+18005550100 or sip:username@sip.telnyx.com'],
      }),
    whisper_call_control_ids: z
      .array(z.string())
      .meta({
        description:
          'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
        examples: [
          [
            'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
            'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
          ],
        ],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConferenceCallRequest' })

export type ConferenceCallRequest = z.infer<typeof ConferenceCallRequestSchema>

export const ConferenceCommandResultSchema = z
  .object({ result: z.string().meta({ examples: ['ok'] }) })
  .meta({ examples: [{ result: 'ok' }] })
  .meta({ ref: 'ConferenceCommandResult' })

export type ConferenceCommandResult = z.infer<typeof ConferenceCommandResultSchema>

export const ConferenceCreatedSchema = z
  .object({
    event_type: z
      .literal('conference.created')
      .meta({ description: 'The type of event being delivered.', examples: ['conference.created'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        conference_id: z
          .string()
          .meta({
            description: 'Conference ID that the participant joined.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        occurred_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConferenceCreated' })

export type ConferenceCreated = z.infer<typeof ConferenceCreatedSchema>

export const ConferenceCreatedEventSchema = z
  .object({ data: ConferenceCreatedSchema.exactOptional() })
  .meta({ ref: 'ConferenceCreatedEvent' })

export type ConferenceCreatedEvent = z.infer<typeof ConferenceCreatedEventSchema>

export const ConferenceDetailRecordSchema = z
  .object({
    call_leg_id: z
      .string()
      .meta({
        description: 'Telnyx UUID that identifies the conference call leg',
        examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'],
      })
      .exactOptional(),
    call_sec: z
      .int()
      .meta({ description: 'Duration of the conference call in seconds', examples: [100] })
      .exactOptional(),
    call_session_id: z
      .string()
      .meta({
        description: 'Telnyx UUID that identifies with conference call session',
        examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'],
      })
      .exactOptional(),
    connection_id: z
      .string()
      .meta({ description: 'Connection id', examples: ['1583941447772537867'] })
      .exactOptional(),
    ended_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Conference end time', examples: ['2020-07-01T00:00:00-06:00'] })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Conference expiry time', examples: ['2020-07-01T00:00:00-06:00'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Conference id', examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] })
      .exactOptional(),
    is_telnyx_billable: z
      .boolean()
      .meta({
        description: 'Indicates whether Telnyx billing charges might be applicable',
        examples: [false],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Conference name', examples: ['My Conference'] })
      .exactOptional(),
    participant_call_sec: z
      .int()
      .meta({
        description: 'Sum of the conference call duration for all participants in seconds',
        examples: [100],
      })
      .exactOptional(),
    participant_count: z
      .int()
      .meta({
        description: 'Number of participants that joined the conference call',
        examples: [5],
      })
      .exactOptional(),
    record_type: z
      .string()
      .default('conference_detail_record')
      .meta({ examples: ['conference_detail_record'] }),
    region: z
      .string()
      .meta({ description: 'Region where the conference is hosted', examples: ['ch1'] })
      .exactOptional(),
    started_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Conference start time', examples: ['2020-07-01T00:00:00-06:00'] })
      .exactOptional(),
    user_id: z
      .string()
      .meta({ description: 'User id', examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] })
      .exactOptional(),
  })
  .meta({ ref: 'ConferenceDetailRecord' })

export type ConferenceDetailRecord = z.infer<typeof ConferenceDetailRecordSchema>

export const ConferenceEndedSchema = z
  .object({
    event_type: z
      .literal('conference.ended')
      .meta({ description: 'The type of event being delivered.', examples: ['conference.ended'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        conference_id: z
          .string()
          .meta({
            description: 'Conference ID that the participant joined.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        occurred_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          })
          .exactOptional(),
        reason: z
          .enum(['all_left', 'host_left', 'time_exceeded'])
          .meta({ description: 'Reason the conference ended.' })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConferenceEnded' })

export type ConferenceEnded = z.infer<typeof ConferenceEndedSchema>

export const ConferenceEndedEventSchema = z
  .object({ data: ConferenceEndedSchema.exactOptional() })
  .meta({ ref: 'ConferenceEndedEvent' })

export type ConferenceEndedEvent = z.infer<typeof ConferenceEndedEventSchema>

export const ConferenceFloorChangedEventSchema = z
  .object({
    event_type: z
      .literal('conference.floor.changed')
      .meta({
        description: 'The type of event being delivered.',
        examples: ['conference.floor.changed'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Call Control ID of the new speaker.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description: 'Call Leg ID of the new speaker.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description: 'Call Session ID of the new speaker.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        conference_id: z
          .string()
          .meta({
            description: 'Conference ID that had a speaker change event.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Telnyx connection ID used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        occurred_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConferenceFloorChangedEvent' })

export type ConferenceFloorChangedEvent = z.infer<typeof ConferenceFloorChangedEventSchema>

export const ConferenceHoldRequestSchema = z
  .object({
    audio_url: z
      .string()
      .meta({
        description:
          'The URL of a file to be played to the participants when they are put on hold. media_name and audio_url cannot be used together in one request.',
        examples: ['http://example.com/message.wav'],
      })
      .exactOptional(),
    call_control_ids: z
      .array(z.string())
      .meta({
        description:
          'List of unique identifiers and tokens for controlling the call. When empty all participants will be placed on hold.',
      })
      .exactOptional(),
    media_name: z
      .string()
      .meta({
        description:
          'The media_name of a file to be played to the participants when they are put on hold. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        examples: ['my_media_uploaded_to_media_storage_api'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        audio_url: 'http://example.com/message.wav',
        call_control_ids: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
      },
    ],
  })
  .meta({ ref: 'ConferenceHoldRequest' })

export type ConferenceHoldRequest = z.infer<typeof ConferenceHoldRequestSchema>

export const ConferenceMuteRequestSchema = z
  .object({
    call_control_ids: z
      .array(z.string())
      .meta({
        description:
          'Array of unique identifiers and tokens for controlling the call. When empty all participants will be muted.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [{ call_control_ids: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }],
  })
  .meta({ ref: 'ConferenceMuteRequest' })

export type ConferenceMuteRequest = z.infer<typeof ConferenceMuteRequestSchema>

export const ConferenceParticipantDetailRecordSchema = z
  .object({
    billed_sec: z
      .int()
      .meta({
        description: 'Duration of the conference call for billing purposes',
        examples: [120],
      })
      .exactOptional(),
    call_leg_id: z
      .string()
      .meta({
        description: 'Telnyx UUID that identifies the conference call leg',
        examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'],
      })
      .exactOptional(),
    call_sec: z
      .int()
      .meta({ description: 'Duration of the conference call in seconds', examples: [100] })
      .exactOptional(),
    call_session_id: z
      .string()
      .meta({
        description: 'Telnyx UUID that identifies with conference call session',
        examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'],
      })
      .exactOptional(),
    conference_id: z
      .string()
      .meta({ description: 'Conference id', examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] })
      .exactOptional(),
    cost: z
      .string()
      .meta({ description: 'Currency amount for Telnyx billing cost', examples: ['0.004'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'Telnyx account currency used to describe monetary values, including billing cost',
        examples: ['USD'],
      })
      .exactOptional(),
    destination_number: z
      .string()
      .meta({
        description: 'Number called by the participant to join the conference',
        examples: ['+18005550199'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Participant id', examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] })
      .exactOptional(),
    is_telnyx_billable: z
      .boolean()
      .meta({
        description: 'Indicates whether Telnyx billing charges might be applicable',
        examples: [true],
      })
      .exactOptional(),
    joined_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Participant join time', examples: ['2020-07-01T00:00:00-06:00'] })
      .exactOptional(),
    left_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Participant leave time', examples: ['2020-07-01T00:00:00-06:00'] })
      .exactOptional(),
    originating_number: z
      .string()
      .meta({
        description: 'Participant origin number used in the conference call',
        examples: ['+18005550199'],
      })
      .exactOptional(),
    rate: z
      .string()
      .meta({
        description: 'Currency amount per billing unit used to calculate the Telnyx billing cost',
        examples: ['0.002'],
      })
      .exactOptional(),
    rate_measured_in: z
      .string()
      .meta({
        description: 'Billing unit used to calculate the Telnyx billing cost',
        examples: ['minutes'],
      })
      .exactOptional(),
    record_type: z
      .string()
      .default('conference_participant_detail_record')
      .meta({ examples: ['conference_participant_detail_record'] }),
    user_id: z
      .string()
      .meta({ description: 'User id', examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] })
      .exactOptional(),
  })
  .meta({ ref: 'ConferenceParticipantDetailRecord' })

export type ConferenceParticipantDetailRecord = z.infer<
  typeof ConferenceParticipantDetailRecordSchema
>

export const ConferenceParticipantJoinedSchema = z
  .object({
    event_type: z
      .literal('conference.participant.joined')
      .meta({
        description: 'The type of event being delivered.',
        examples: ['conference.participant.joined'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        conference_id: z
          .string()
          .meta({
            description: 'Conference ID that the participant joined.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConferenceParticipantJoined' })

export type ConferenceParticipantJoined = z.infer<typeof ConferenceParticipantJoinedSchema>

export const ConferenceParticipantJoinedEventSchema = z
  .object({ data: ConferenceParticipantJoinedSchema.exactOptional() })
  .meta({ ref: 'ConferenceParticipantJoinedEvent' })

export type ConferenceParticipantJoinedEvent = z.infer<
  typeof ConferenceParticipantJoinedEventSchema
>

export const ConferenceParticipantLeftSchema = z
  .object({
    event_type: z
      .literal('conference.participant.left')
      .meta({
        description: 'The type of event being delivered.',
        examples: ['conference.participant.left'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Call ID used to issue commands via Call Control API.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        conference_id: z
          .string()
          .meta({
            description: 'Conference ID that the participant joined.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConferenceParticipantLeft' })

export type ConferenceParticipantLeft = z.infer<typeof ConferenceParticipantLeftSchema>

export const ConferenceParticipantLeftEventSchema = z
  .object({ data: ConferenceParticipantLeftSchema.exactOptional() })
  .meta({ ref: 'ConferenceParticipantLeftEvent' })

export type ConferenceParticipantLeftEvent = z.infer<typeof ConferenceParticipantLeftEventSchema>

export const ConferenceParticipantPlaybackEndedSchema = z
  .object({
    event_type: z
      .literal('conference.participant.playback.ended')
      .meta({
        description: 'The type of event being delivered.',
        examples: ['conference.participant.playback.ended'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: "Participant's call ID used to issue commands via Call Control API.",
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        conference_id: z
          .string()
          .meta({
            description: 'ID of the conference the text was spoken in.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        creator_call_session_id: z
          .string()
          .meta({
            description: 'ID that is unique to the call session that started the conference.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        media_name: z
          .string()
          .meta({
            description:
              'The name of the audio media file being played back, if media_name has been used to start.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        media_url: z
          .string()
          .meta({
            description: 'The audio URL being played back, if audio_url has been used to start.',
            examples: ['http://example.com/audio.wav'],
          })
          .exactOptional(),
        occurred_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConferenceParticipantPlaybackEnded' })

export type ConferenceParticipantPlaybackEnded = z.infer<
  typeof ConferenceParticipantPlaybackEndedSchema
>

export const ConferenceParticipantPlaybackEndedEventSchema = z
  .object({ data: ConferenceParticipantPlaybackEndedSchema.exactOptional() })
  .meta({ ref: 'ConferenceParticipantPlaybackEndedEvent' })

export type ConferenceParticipantPlaybackEndedEvent = z.infer<
  typeof ConferenceParticipantPlaybackEndedEventSchema
>

export const ConferenceParticipantPlaybackStartedSchema = z
  .object({
    event_type: z
      .literal('conference.participant.playback.started')
      .meta({
        description: 'The type of event being delivered.',
        examples: ['conference.participant.playback.started'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: "Participant's call ID used to issue commands via Call Control API.",
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        conference_id: z
          .string()
          .meta({
            description: 'ID of the conference the text was spoken in.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        creator_call_session_id: z
          .string()
          .meta({
            description: 'ID that is unique to the call session that started the conference.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        media_name: z
          .string()
          .meta({
            description:
              'The name of the audio media file being played back, if media_name has been used to start.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        media_url: z
          .string()
          .meta({
            description: 'The audio URL being played back, if audio_url has been used to start.',
            examples: ['http://example.com/audio.wav'],
          })
          .exactOptional(),
        occurred_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConferenceParticipantPlaybackStarted' })

export type ConferenceParticipantPlaybackStarted = z.infer<
  typeof ConferenceParticipantPlaybackStartedSchema
>

export const ConferenceParticipantPlaybackStartedEventSchema = z
  .object({ data: ConferenceParticipantPlaybackStartedSchema.exactOptional() })
  .meta({ ref: 'ConferenceParticipantPlaybackStartedEvent' })

export type ConferenceParticipantPlaybackStartedEvent = z.infer<
  typeof ConferenceParticipantPlaybackStartedEventSchema
>

export const ConferenceParticipantSpeakEndedSchema = z
  .object({
    event_type: z
      .literal('conference.participant.speak.ended')
      .meta({
        description: 'The type of event being delivered.',
        examples: ['conference.participant.speak.ended'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: "Participant's call ID used to issue commands via Call Control API.",
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        conference_id: z
          .string()
          .meta({
            description: 'ID of the conference the text was spoken in.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        creator_call_session_id: z
          .string()
          .meta({
            description: 'ID that is unique to the call session that started the conference.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        occurred_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConferenceParticipantSpeakEnded' })

export type ConferenceParticipantSpeakEnded = z.infer<typeof ConferenceParticipantSpeakEndedSchema>

export const ConferenceParticipantSpeakEndedEventSchema = z
  .object({ data: ConferenceParticipantSpeakEndedSchema.exactOptional() })
  .meta({ ref: 'ConferenceParticipantSpeakEndedEvent' })

export type ConferenceParticipantSpeakEndedEvent = z.infer<
  typeof ConferenceParticipantSpeakEndedEventSchema
>

export const ConferenceParticipantSpeakStartedSchema = z
  .object({
    event_type: z
      .literal('conference.participant.speak.started')
      .meta({
        description: 'The type of event being delivered.',
        examples: ['conference.participant.speak.started'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: "Participant's call ID used to issue commands via Call Control API.",
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description: 'State received from a command.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        conference_id: z
          .string()
          .meta({
            description: 'ID of the conference the text was spoken in.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        creator_call_session_id: z
          .string()
          .meta({
            description: 'ID that is unique to the call session that started the conference.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        occurred_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConferenceParticipantSpeakStarted' })

export type ConferenceParticipantSpeakStarted = z.infer<
  typeof ConferenceParticipantSpeakStartedSchema
>

export const ConferenceParticipantSpeakStartedEventSchema = z
  .object({ data: ConferenceParticipantSpeakStartedSchema.exactOptional() })
  .meta({ ref: 'ConferenceParticipantSpeakStartedEvent' })

export type ConferenceParticipantSpeakStartedEvent = z.infer<
  typeof ConferenceParticipantSpeakStartedEventSchema
>

export const LoopcountSchema = z.xor([z.string(), z.int()]).meta({ ref: 'Loopcount' })

export type Loopcount = z.infer<typeof LoopcountSchema>

export const ConferencePlayRequestSchema = z
  .object({
    audio_url: z
      .string()
      .meta({
        description:
          'The URL of a file to be played back in the conference. media_name and audio_url cannot be used together in one request.',
        examples: ['http://example.com/message.wav'],
      })
      .exactOptional(),
    call_control_ids: z
      .array(z.string())
      .meta({
        description:
          'List of call control ids identifying participants the audio file should be played to. If not given, the audio file will be played to the entire conference.',
      })
      .exactOptional(),
    loop: LoopcountSchema.default(1)
      .meta({
        description:
          'The number of times the audio file should be played. If supplied, the value must be an integer between 1 and 100, or the special string `infinity` for an endless loop.',
        examples: ['infinity'],
      })
      .exactOptional(),
    media_name: z
      .string()
      .meta({
        description:
          'The media_name of a file to be played back in the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        examples: ['my_media_uploaded_to_media_storage_api'],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ audio_url: 'http://www.example.com/sounds/greeting.wav' }] })
  .meta({ ref: 'ConferencePlayRequest' })

export type ConferencePlayRequest = z.infer<typeof ConferencePlayRequestSchema>

export const ConferencePlaybackEndedSchema = z
  .object({
    event_type: z
      .literal('conference.playback.ended')
      .meta({
        description: 'The type of event being delivered.',
        examples: ['conference.playback.ended'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    payload: z
      .object({
        conference_id: z
          .string()
          .meta({
            description: 'ID of the conference the text was spoken in.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        creator_call_session_id: z
          .string()
          .meta({
            description: 'ID that is unique to the call session that started the conference.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        media_name: z
          .string()
          .meta({
            description:
              'The name of the audio media file being played back, if media_name has been used to start.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        media_url: z
          .string()
          .meta({
            description: 'The audio URL being played back, if audio_url has been used to start.',
            examples: ['http://example.com/audio.wav'],
          })
          .exactOptional(),
        occurred_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConferencePlaybackEnded' })

export type ConferencePlaybackEnded = z.infer<typeof ConferencePlaybackEndedSchema>

export const ConferencePlaybackEndedEventSchema = z
  .object({ data: ConferencePlaybackEndedSchema.exactOptional() })
  .meta({ ref: 'ConferencePlaybackEndedEvent' })

export type ConferencePlaybackEndedEvent = z.infer<typeof ConferencePlaybackEndedEventSchema>

export const ConferencePlaybackStartedSchema = z
  .object({
    event_type: z
      .literal('conference.playback.started')
      .meta({
        description: 'The type of event being delivered.',
        examples: ['conference.playback.started'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    payload: z
      .object({
        conference_id: z
          .string()
          .meta({
            description: 'ID of the conference the text was spoken in.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        creator_call_session_id: z
          .string()
          .meta({
            description: 'ID that is unique to the call session that started the conference.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        media_name: z
          .string()
          .meta({
            description:
              'The name of the audio media file being played back, if media_name has been used to start.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        media_url: z
          .string()
          .meta({
            description: 'The audio URL being played back, if audio_url has been used to start.',
            examples: ['http://example.com/audio.wav'],
          })
          .exactOptional(),
        occurred_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConferencePlaybackStarted' })

export type ConferencePlaybackStarted = z.infer<typeof ConferencePlaybackStartedSchema>

export const ConferencePlaybackStartedEventSchema = z
  .object({ data: ConferencePlaybackStartedSchema.exactOptional() })
  .meta({ ref: 'ConferencePlaybackStartedEvent' })

export type ConferencePlaybackStartedEvent = z.infer<typeof ConferencePlaybackStartedEventSchema>

export const ConferenceRecordingSavedSchema = z
  .object({
    event_type: z
      .literal('conference.recording.saved')
      .meta({
        description: 'The type of event being delivered.',
        examples: ['conference.recording.saved'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: "Participant's call ID used to issue commands via Call Control API.",
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        channels: z
          .enum(['single', 'dual'])
          .meta({
            description: 'Whether recording was recorded in `single` or `dual` channel.',
            examples: ['single'],
          })
          .exactOptional(),
        conference_id: z
          .uuid()
          .meta({
            description: 'ID of the conference that is being recorded.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        format: z
          .enum(['wav', 'mp3'])
          .meta({
            description:
              'The audio file format used when storing the call recording. Can be either `mp3` or `wav`.',
            examples: ['mp3'],
          })
          .exactOptional(),
        public_recording_urls: z
          .object({
            mp3: z
              .string()
              .nullable()
              .meta({
                description: 'Recording URL in requested `mp3` format.',
                examples: ['http://example.com/recording.mp3'],
              })
              .exactOptional(),
            wav: z
              .string()
              .nullable()
              .meta({
                description: 'Recording URL in requested `wav` format.',
                examples: ['http://example.com/recording.wav'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Recording URLs in requested format. The URL is valid for as long as the file exists. For security purposes, this feature is activated on a per request basis.  Please contact customer support with your Account ID to request activation.',
          })
          .exactOptional(),
        recording_ended_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 datetime of when recording ended.',
            examples: ['2018-02-02T22:25:27.521992Z'],
          })
          .exactOptional(),
        recording_id: z
          .uuid()
          .meta({
            description: 'ID of the conference recording.',
            examples: ['4577f9a2-cf0e-44f3-ac57-9f95fb03fa47'],
          })
          .exactOptional(),
        recording_started_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 datetime of when recording started.',
            examples: ['2018-02-02T22:20:27.521992Z'],
          })
          .exactOptional(),
        recording_urls: z
          .object({
            mp3: z
              .string()
              .nullable()
              .meta({
                description: 'Recording URL in requested `mp3` format.',
                examples: ['http://example.com/recording.mp3'],
              })
              .exactOptional(),
            wav: z
              .string()
              .nullable()
              .meta({
                description: 'Recording URL in requested `wav` format.',
                examples: ['http://example.com/recording.wav'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Recording URLs in requested format. These URLs are valid for 10 minutes. After 10 minutes, you may retrieve recordings via API using Reports -> Call Recordings documentation, or via Mission Control under Reporting -> Recordings.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConferenceRecordingSaved' })

export type ConferenceRecordingSaved = z.infer<typeof ConferenceRecordingSavedSchema>

export const ConferenceRecordingSavedEventSchema = z
  .object({ data: ConferenceRecordingSavedSchema.exactOptional() })
  .meta({ ref: 'ConferenceRecordingSavedEvent' })

export type ConferenceRecordingSavedEvent = z.infer<typeof ConferenceRecordingSavedEventSchema>

export const ConferenceSpeakEndedSchema = z
  .object({
    event_type: z
      .literal('conference.speak.ended')
      .meta({
        description: 'The type of event being delivered.',
        examples: ['conference.speak.ended'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    payload: z
      .object({
        conference_id: z
          .string()
          .meta({
            description: 'ID of the conference the text was spoken in.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        creator_call_session_id: z
          .string()
          .meta({
            description: 'ID that is unique to the call session that started the conference.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        occurred_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConferenceSpeakEnded' })

export type ConferenceSpeakEnded = z.infer<typeof ConferenceSpeakEndedSchema>

export const ConferenceSpeakEndedEventSchema = z
  .object({ data: ConferenceSpeakEndedSchema.exactOptional() })
  .meta({ ref: 'ConferenceSpeakEndedEvent' })

export type ConferenceSpeakEndedEvent = z.infer<typeof ConferenceSpeakEndedEventSchema>

export const ConferenceSpeakRequestSchema = z
  .object({
    call_control_ids: z
      .array(z.string())
      .meta({
        description:
          'Call Control IDs of participants who will hear the spoken text. When empty all participants will hear the spoken text.',
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
    language: z
      .enum([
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
      ])
      .meta({ description: 'The language used to speak the text.', examples: ['en-US'] }),
    payload: z
      .string()
      .meta({
        description:
          'The text or SSML to be converted into speech. There is a 5,000 character limit.',
        examples: ['Say this to participants'],
      }),
    payload_type: z
      .enum(['text', 'ssml'])
      .default('text')
      .meta({
        description:
          'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
        examples: ['ssml'],
      })
      .exactOptional(),
    voice: z
      .enum(['male', 'female'])
      .meta({
        description: 'The gender of the voice used to speak the text.',
        examples: ['female'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'ConferenceSpeakRequest' })

export type ConferenceSpeakRequest = z.infer<typeof ConferenceSpeakRequestSchema>

export const ConferenceSpeakStartedSchema = z
  .object({
    event_type: z
      .literal('conference.speak.started')
      .meta({
        description: 'The type of event being delivered.',
        examples: ['conference.speak.started'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    payload: z
      .object({
        conference_id: z
          .string()
          .meta({
            description: 'ID of the conference the text was spoken in.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Call Control App ID (formerly Telnyx connection ID) used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        creator_call_session_id: z
          .string()
          .meta({
            description: 'ID that is unique to the call session that started the conference.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        occurred_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521Z'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConferenceSpeakStarted' })

export type ConferenceSpeakStarted = z.infer<typeof ConferenceSpeakStartedSchema>

export const ConferenceSpeakStartedEventSchema = z
  .object({ data: ConferenceSpeakStartedSchema.exactOptional() })
  .meta({ ref: 'ConferenceSpeakStartedEvent' })

export type ConferenceSpeakStartedEvent = z.infer<typeof ConferenceSpeakStartedEventSchema>

export const ConferenceStopRequestSchema = z
  .object({
    call_control_ids: z
      .array(z.string())
      .meta({
        description:
          'List of call control ids identifying participants the audio file should stop be played to. If not given, the audio will be stoped to the entire conference.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ConferenceStopRequest' })

export type ConferenceStopRequest = z.infer<typeof ConferenceStopRequestSchema>

export const ConferenceUnholdRequestSchema = z
  .object({
    call_control_ids: z
      .array(z.string())
      .meta({
        description:
          'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unheld.',
      }),
  })
  .meta({
    examples: [{ call_control_ids: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }],
  })
  .meta({ ref: 'ConferenceUnholdRequest' })

export type ConferenceUnholdRequest = z.infer<typeof ConferenceUnholdRequestSchema>

export const ConferenceUnmuteRequestSchema = z
  .object({
    call_control_ids: z
      .array(z.string())
      .meta({
        description:
          'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unmuted. When empty all participants will be unmuted.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [{ call_control_ids: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'] }],
  })
  .meta({ ref: 'ConferenceUnmuteRequest' })

export type ConferenceUnmuteRequest = z.infer<typeof ConferenceUnmuteRequestSchema>

export const OutboundVoiceProfileIdSchema = z
  .string()
  .meta({
    description: 'Identifies the associated outbound voice profile.',
    examples: ['1293384261075731499'],
  })
  .meta({ ref: 'OutboundVoiceProfileId' })

export type OutboundVoiceProfileId = z.infer<typeof OutboundVoiceProfileIdSchema>

export const ConnectionSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'Defaults to true', examples: [true] })
      .exactOptional(),
    anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
    connection_name: z
      .string()
      .meta({ examples: ['string'] })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Identifies the specific resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      })
      .exactOptional(),
    outbound_voice_profile_id: OutboundVoiceProfileIdSchema.exactOptional(),
    record_type: z
      .string()
      .meta({ description: 'Identifies the type of the resource.', examples: ['ip_connection'] })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    webhook_api_version: z
      .enum(['1', '2'])
      .default('1')
      .meta({
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
      })
      .exactOptional(),
    webhook_event_failover_url: z
      .url()
      .nullable()
      .default('')
      .meta({
        description:
          'The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails.',
        examples: ['https://failover.example.com'],
      })
      .exactOptional(),
    webhook_event_url: z
      .url()
      .nullable()
      .default(null)
      .meta({
        description: 'The URL where webhooks related to this connection will be sent.',
        examples: ['https://example.com'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Connection' })

export type Connection = z.infer<typeof ConnectionSchema>

export const ConnectionActiveSchema = z
  .boolean()
  .default(true)
  .meta({ description: 'Specifies whether the connection can be used.', examples: [false] })
  .meta({ ref: 'ConnectionActive' })

export type ConnectionActive = z.infer<typeof ConnectionActiveSchema>

export const ConnectionNameSchema = z
  .string()
  .meta({
    description: 'A user-assigned name to help manage the connection.',
    examples: ['office-connection'],
  })
  .meta({ ref: 'ConnectionName' })

export type ConnectionName = z.infer<typeof ConnectionNameSchema>

export const ConnectionRtcpSettingsSchema = z
  .object({
    capture_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'BETA - Enable the capture and storage of RTCP messages to create QoS reports on the Telnyx Mission Control Portal.',
        examples: [true],
      })
      .exactOptional(),
    port: z
      .enum(['rtcp-mux', 'rtp+1'])
      .default('rtp+1')
      .meta({ description: 'RTCP port by default is rtp+1, it can also be set to rtcp-mux' })
      .exactOptional(),
    report_frequency_secs: z
      .int()
      .default(5)
      .meta({
        description:
          'RTCP reports are sent to customers based on the frequency set. Frequency is in seconds and it can be set to values from 5 to 3000 seconds.',
        examples: [10],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ capture_enabled: true, port: 'rtcp-mux', report_frequency_secs: 10 }] })
  .meta({ ref: 'ConnectionRtcpSettings' })

export type ConnectionRtcpSettings = z.infer<typeof ConnectionRtcpSettingsSchema>

export const ConsumedDataSchema = z
  .object({
    amount: z
      .int()
      .meta({ examples: [10] })
      .exactOptional(),
    unit: z
      .string()
      .default('B')
      .meta({ examples: ['B'] })
      .exactOptional(),
  })
  .meta({ description: 'Represents the amount of data consumed.' })
  .meta({ ref: 'ConsumedData' })

export type ConsumedData = z.infer<typeof ConsumedDataSchema>

export const WhatsAppContactAddressSchema = z
  .object({
    city: z.string().meta({ description: 'City name' }),
    country: z.string().meta({ description: 'Full country name' }),
    country_code: z.string().meta({ description: 'Two-letter country abbreviation' }),
    state: z.string().meta({ description: 'State abbreviation' }),
    street: z.string().meta({ description: 'Street number and name' }),
    type: z.string().meta({ description: 'Standard Values: HOME, WORK' }),
    zip: z.string().meta({ description: 'ZIP code' }),
  })
  .meta({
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
  })
  .meta({ ref: 'WhatsAppContactAddress' })

export type WhatsAppContactAddress = z.infer<typeof WhatsAppContactAddressSchema>

export const EmailSchema = z
  .object({ email: z.string(), type: z.string() })
  .meta({ examples: [{ email: "<Contact's Email>", type: "<Contact's Email Type>" }] })
  .meta({ ref: 'Email' })

export type Email = z.infer<typeof EmailSchema>

export const NameSchema = z
  .object({
    first_name: z.string().meta({ description: 'First name' }).exactOptional(),
    formatted_name: z.string().meta({ description: 'Full name as it normally appears' }),
    last_name: z.string().meta({ description: 'Last name' }).exactOptional(),
    prefix: z.string().meta({ description: 'Name preffix' }).exactOptional(),
    suffix: z.string().meta({ description: 'Name suffix' }).exactOptional(),
  })
  .meta({
    description: 'Full contact name',
    examples: [{ first_name: 'John', formatted_name: 'John Smith', last_name: 'Smith' }],
  })
  .meta({ ref: 'Name' })

export type Name = z.infer<typeof NameSchema>

export const OrganizationSchema = z
  .object({
    company: z.string().meta({ description: "Name of the contact's company" }),
    department: z
      .string()
      .meta({ description: "Name of the contact's department" })
      .exactOptional(),
    title: z.string().meta({ description: "Contact's business title" }).exactOptional(),
  })
  .meta({
    description: 'Contact organization information',
    examples: [{ company: 'WhatsApp', department: 'Design', title: 'Manager' }],
  })
  .meta({ ref: 'Organization' })

export type Organization = z.infer<typeof OrganizationSchema>

export const PhoneSchema = z
  .object({
    id: z.string().meta({ description: 'WhatsApp ID' }).exactOptional(),
    phone: z.string().exactOptional(),
    type: z
      .string()
      .meta({ description: 'Standard Values: CELL, MAIN, IPHONE, HOME, WORK' })
      .exactOptional(),
  })
  .meta({ examples: [{ id: '16505551234', phone: '+1 (650) 555-1234', type: 'WORK' }] })
  .meta({ ref: 'Phone' })

export type Phone = z.infer<typeof PhoneSchema>

export const UrlSchema = z
  .object({
    type: z.string().meta({ description: 'Standard Values: HOME, WORK' }).exactOptional(),
    url: z.string().meta({ description: 'URL' }).exactOptional(),
  })
  .meta({
    description: 'Standard Values: HOME, WORK',
    examples: [{ type: 'WORK', url: 'https://www.facebook.com' }],
  })
  .meta({ ref: 'Url' })

export type Url = z.infer<typeof UrlSchema>

export const ContactSchema = z
  .object({
    addresses: z
      .array(WhatsAppContactAddressSchema)
      .meta({ description: 'Full contact address(es)' })
      .exactOptional(),
    birthday: z.string().meta({ description: 'YYYY-MM-DD formatted string' }).exactOptional(),
    emails: z.array(EmailSchema).meta({ description: 'Contact email address(es)' }).exactOptional(),
    ims: z.array(z.string()).meta({ description: '' }).exactOptional(),
    name: NameSchema.exactOptional(),
    org: OrganizationSchema.exactOptional(),
    phones: z.array(PhoneSchema).meta({ description: 'Contact phone number(s)' }).exactOptional(),
    urls: z.array(UrlSchema).meta({ description: 'Contact URL(s)' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Contact' })

export type Contact = z.infer<typeof ContactSchema>

export const CreateCallControlApplicationRequestSchema = z
  .object({
    active: z
      .boolean()
      .default(true)
      .meta({ description: 'Specifies whether the connection can be used.' })
      .exactOptional(),
    anchorsite_override: z
      .enum(['"Latency"', '"Chicago, IL"', '"Ashburn, VA"', '"San Jose, CA"'])
      .default('"Latency"')
      .meta({
        description:
          "<code>Latency</code> directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
        examples: ['"Amsterdam, Netherlands"'],
      })
      .exactOptional(),
    application_name: z
      .string()
      .meta({
        description: 'A user-assigned name to help manage the application.',
        examples: ['call-router'],
      }),
    dtmf_type: z
      .enum(['RFC 2833', 'Inband', 'SIP INFO'])
      .default('RFC 2833')
      .meta({
        description:
          'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
        examples: ['Inband'],
      })
      .exactOptional(),
    first_command_timeout: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
        examples: [true],
      })
      .exactOptional(),
    first_command_timeout_secs: z
      .int()
      .default(30)
      .meta({
        description: 'Specifies how many seconds to wait before timing out a dial command.',
        examples: [10],
      })
      .exactOptional(),
    inbound: CallControlApplicationInboundSchema.exactOptional(),
    outbound: CallControlApplicationOutboundSchema.exactOptional(),
    webhook_api_version: z
      .enum(['1', '2'])
      .default('1')
      .meta({
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
      })
      .exactOptional(),
    webhook_event_failover_url: z
      .url()
      .nullable()
      .default('')
      .meta({
        description:
          "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
        examples: ['https://failover.example.com'],
      })
      .exactOptional(),
    webhook_event_url: z
      .url()
      .meta({
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        examples: ['https://example.com'],
      }),
    webhook_timeout_secs: z
      .int()
      .min(0)
      .max(30)
      .nullable()
      .default(null)
      .meta({
        description: 'Specifies how many seconds to wait before timing out a webhook.',
        examples: [25],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateCallControlApplicationRequest' })

export type CreateCallControlApplicationRequest = z.infer<
  typeof CreateCallControlApplicationRequestSchema
>

export const CreateConferenceRequestSchema = z
  .object({
    beep_enabled: z
      .enum(['always', 'never', 'on_enter', 'on_exit'])
      .default('never')
      .meta({
        description:
          'Whether a beep sound should be played when participants join and/or leave the conference.',
        examples: ['on_exit'],
      })
      .exactOptional(),
    call_control_id: z
      .string()
      .meta({
        description: 'Unique identifier and token for controlling the call',
        examples: [
          'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
        ],
      }),
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    comfort_noise: z
      .boolean()
      .default(true)
      .meta({ description: 'Toggle background comfort noise.', examples: [false] })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
    duration_minutes: z
      .int()
      .meta({
        description: 'Time length (minutes) after which the conference will end.',
        examples: [5],
      })
      .exactOptional(),
    hold_audio_url: z
      .string()
      .meta({
        description:
          'The URL of a file to be played to participants joining the conference. The URL can point to either a WAV or MP3 file. hold_media_name and hold_audio_url cannot be used together in one request. Takes effect only when "start_conference_on_create" is set to "false".',
        examples: ['http://example.com/message.wav'],
      })
      .exactOptional(),
    hold_media_name: z
      .string()
      .meta({
        description:
          'The media_name of a file to be played to participants joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false".',
        examples: ['my_media_uploaded_to_media_storage_api'],
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the conference', examples: ['Business'] }),
    start_conference_on_create: z
      .boolean()
      .meta({
        description:
          'Whether the conference should be started on creation. If the conference isn\'t started all participants that join are automatically put on hold. Defaults to "true".',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateConferenceRequest' })

export type CreateConferenceRequest = z.infer<typeof CreateConferenceRequestSchema>

export const DtmfTypeSchema = z
  .enum(['RFC 2833', 'Inband', 'SIP INFO'])
  .default('RFC 2833')
  .meta({
    description:
      'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
    examples: ['Inband'],
  })
  .meta({ ref: 'DtmfType' })

export type DtmfType = z.infer<typeof DtmfTypeSchema>

export const EncryptedMediaSchema = z
  .enum(['SRTP', 'ZRTP'])
  .nullable()
  .meta({
    description:
      'Enable use of SRTP or ZRTP for encryption. Valid values are those listed or null. Cannot be set to non-null if the transport_portocol is TLS.',
    examples: ['SRTP'],
  })
  .meta({ ref: 'EncryptedMedia' })

export type EncryptedMedia = z.infer<typeof EncryptedMediaSchema>

export const CredentialInboundSchema = z
  .object({
    ani_number_format: z
      .enum(['+E.164', 'E.164', '+E.164-national', 'E.164-national'])
      .default('E.164-national')
      .meta({
        description:
          "This setting allows you to set the format with which the caller's number (ANI) is sent for inbound phone calls.",
      })
      .exactOptional(),
    channel_limit: z
      .int()
      .meta({
        description:
          'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
      })
      .exactOptional(),
    codecs: z
      .array(z.string())
      .default(['G722', 'G711U', 'G711A', 'G729', 'OPUS', 'H.264'])
      .meta({
        description:
          'Defines the list of codecs that Telnyx will send for inbound calls to a specific number on your portal account, in priority order. This only works when the Connection the number is assigned to uses Media Handling mode: default. OPUS and H.264 codecs are available only when using TCP or TLS transport for SIP.',
      })
      .exactOptional(),
    dnis_number_format: z
      .enum(['+e164', 'e164', 'national', 'sip_username'])
      .default('e164')
      .exactOptional(),
    generate_ringback_tone: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Generate ringback tone through 183 session progress message with early media.',
      })
      .exactOptional(),
    isup_headers_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When set, inbound phone calls will receive ISUP parameters via SIP headers. (Only when available and only when using TCP or TLS transport.)',
      })
      .exactOptional(),
    prack_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'Enable PRACK messages as defined in RFC3262.' })
      .exactOptional(),
    privacy_zone_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'By default, Telnyx does not send caller-id information when the caller has chosen to hide this information. When this option is enabled, Telnyx will send the SIP header Privacy:id plus the caller-id information so that the receiver side can choose when to hide it.',
      })
      .exactOptional(),
    sip_compact_headers_enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'Defaults to true.' })
      .exactOptional(),
    timeout_1xx_secs: z
      .int()
      .min(1)
      .max(120)
      .default(3)
      .meta({ description: 'Time(sec) before aborting if connection is not made.' })
      .exactOptional(),
    timeout_2xx_secs: z
      .string()
      .default('90')
      .meta({ description: 'Time(sec) before aborting if call is unanswered (min: 1, max: 600).' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CredentialInbound' })

export type CredentialInbound = z.infer<typeof CredentialInboundSchema>

export const CredentialOutboundSchema = z
  .object({
    ani_override: z
      .string()
      .default('')
      .meta({
        description:
          'Set a phone number as the ani_override value to override caller id number on outbound calls.',
      })
      .exactOptional(),
    ani_override_type: z
      .enum(['always', 'normal', 'emergency'])
      .default('always')
      .meta({
        description:
          'Specifies when we apply your ani_override setting. Only applies when ani_override is not blank.',
      })
      .exactOptional(),
    call_parking_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Forces all SIP calls originated on this connection to be "parked" instead of "bridged" to the destination specified on the URI. Parked calls will return ringback to the caller and will await for a Call Control command to define which action will be taken next.',
      })
      .exactOptional(),
    channel_limit: z
      .int()
      .meta({
        description:
          'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
      })
      .exactOptional(),
    generate_ringback_tone: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Generate ringback tone through 183 session progress message with early media.',
      })
      .exactOptional(),
    instant_ringback_enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'When set, ringback will not wait for indication before sending ringback tone to calling party.',
      })
      .exactOptional(),
    localization: z
      .string()
      .default('US')
      .meta({
        description:
          'A 2-character country code specifying the country whose national dialing rules should be used. For example, if set to `US` then any US number can be dialed without preprending +1 to the number. When left blank, Telnyx will try US and GB dialing rules, in that order, by default.',
        examples: ['US'],
      })
      .exactOptional(),
    outbound_voice_profile_id: OutboundVoiceProfileIdSchema.exactOptional(),
    t38_reinvite_source: z
      .enum(['telnyx', 'customer', 'disabled', 'passthru', 'caller-passthru', 'callee-passthru'])
      .default('telnyx')
      .meta({
        description:
          'This setting only affects connections with Fax-type Outbound Voice Profiles. The setting dictates whether or not Telnyx sends a t.38 reinvite.<br/><br/> By default, Telnyx will send the re-invite. If set to `customer`, the caller is expected to send the t.38 reinvite.',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CredentialOutbound' })

export type CredentialOutbound = z.infer<typeof CredentialOutboundSchema>

export const CreateCredentialConnectionRequestSchema = z
  .object({
    active: z.boolean().meta({ description: 'Defaults to true' }).exactOptional(),
    anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
    connection_name: z.string(),
    default_on_hold_comfort_noise_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
      })
      .exactOptional(),
    dtmf_type: DtmfTypeSchema.exactOptional(),
    encode_contact_header_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
      })
      .exactOptional(),
    encrypted_media: EncryptedMediaSchema.exactOptional(),
    inbound: CredentialInboundSchema.exactOptional(),
    onnet_t38_passthrough_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
      })
      .exactOptional(),
    outbound: CredentialOutboundSchema.exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
        examples: ['my123secure456password789'],
      }),
    rtcp_settings: ConnectionRtcpSettingsSchema.exactOptional(),
    sip_uri_calling_preference: z
      .enum(['disabled', 'unrestricted', 'internal'])
      .default('disabled')
      .meta({
        description:
          'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
      })
      .exactOptional(),
    user_name: z
      .string()
      .meta({
        description:
          'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
        examples: ['myusername123'],
      }),
    webhook_api_version: z
      .enum(['1', '2'])
      .default('1')
      .meta({
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
      })
      .exactOptional(),
    webhook_event_failover_url: z
      .url()
      .nullable()
      .default('')
      .meta({
        description:
          "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
        examples: ['https://failover.example.com'],
      })
      .exactOptional(),
    webhook_event_url: z
      .url()
      .meta({
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        examples: ['https://example.com'],
      })
      .exactOptional(),
    webhook_timeout_secs: z
      .int()
      .min(0)
      .max(30)
      .nullable()
      .default(null)
      .meta({
        description: 'Specifies how many seconds to wait before timing out a webhook.',
        examples: [25],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateCredentialConnectionRequest' })

export type CreateCredentialConnectionRequest = z.infer<
  typeof CreateCredentialConnectionRequestSchema
>

export const DocServiceDocumentUploadURLSchema = z
  .object({
    url: z
      .string()
      .meta({
        description:
          'If the file is already hosted publicly, you can provide a URL and have the documents service fetch it for you.',
        examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
      }),
  })
  .meta({ ref: 'DocServiceDocumentUploadURL' })

export type DocServiceDocumentUploadURL = z.infer<typeof DocServiceDocumentUploadURLSchema>

export const DocServiceDocumentUploadInlineSchema = z
  .object({
    file: z
      .string()
      .meta({
        description: 'The Base64 encoded contents of the file you are uploading.',
        examples: ['[Base64 encoded content]'],
      }),
  })
  .meta({ ref: 'DocServiceDocumentUploadInline' })

export type DocServiceDocumentUploadInline = z.infer<typeof DocServiceDocumentUploadInlineSchema>

export const CreateDocServiceDocumentRequestSchema = z
  .xor([DocServiceDocumentUploadURLSchema, DocServiceDocumentUploadInlineSchema])
  .meta({ ref: 'CreateDocServiceDocumentRequest' })

export type CreateDocServiceDocumentRequest = z.infer<typeof CreateDocServiceDocumentRequestSchema>

export const WebhookEventFailoverUrlSchema = z
  .url()
  .nullable()
  .default('')
  .meta({
    description:
      "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
    examples: ['https://failover.example.com'],
  })
  .meta({ ref: 'WebhookEventFailoverUrl' })

export type WebhookEventFailoverUrl = z.infer<typeof WebhookEventFailoverUrlSchema>

export const WebhookEventUrlSchema = z
  .url()
  .meta({
    description:
      "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
    examples: ['https://example.com'],
  })
  .meta({ ref: 'WebhookEventUrl' })

export type WebhookEventUrl = z.infer<typeof WebhookEventUrlSchema>

export const WebhookTimeoutSecsSchema = z
  .int()
  .min(0)
  .max(30)
  .nullable()
  .default(null)
  .meta({
    description: 'Specifies how many seconds to wait before timing out a webhook.',
    examples: [25],
  })
  .meta({ ref: 'WebhookTimeoutSecs' })

export type WebhookTimeoutSecs = z.infer<typeof WebhookTimeoutSecsSchema>

export const CreateFaxApplicationRequestSchema = z
  .object({
    active: ConnectionActiveSchema.exactOptional(),
    anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
    application_name: ApplicationNameSchema,
    inbound: z
      .object({
        channel_limit: z
          .int()
          .meta({
            description:
              'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
            examples: [10],
          })
          .exactOptional(),
        sip_subdomain: z
          .string()
          .meta({
            description:
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            examples: ['example'],
          })
          .exactOptional(),
        sip_subdomain_receive_settings: z
          .enum(['only_my_connections', 'from_anyone'])
          .default('from_anyone')
          .meta({
            description:
              'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
            examples: ['only_my_connections'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    outbound: z
      .object({
        channel_limit: z
          .int()
          .meta({
            description:
              'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
            examples: [10],
          })
          .exactOptional(),
        outbound_voice_profile_id: OutboundVoiceProfileIdSchema.exactOptional(),
      })
      .exactOptional(),
    webhook_event_failover_url: WebhookEventFailoverUrlSchema.exactOptional(),
    webhook_event_url: WebhookEventUrlSchema,
    webhook_timeout_secs: WebhookTimeoutSecsSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateFaxApplicationRequest' })

export type CreateFaxApplicationRequest = z.infer<typeof CreateFaxApplicationRequestSchema>

export const InboundFqdnSchema = z
  .object({
    ani_number_format: z
      .enum(['+E.164', 'E.164', '+E.164-national', 'E.164-national'])
      .default('E.164-national')
      .meta({
        description:
          "This setting allows you to set the format with which the caller's number (ANI) is sent for inbound phone calls.",
      })
      .exactOptional(),
    channel_limit: z
      .int()
      .nullable()
      .default(null)
      .meta({
        description:
          'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
      })
      .exactOptional(),
    codecs: z
      .array(z.string())
      .default(['G722', 'G711U', 'G711A', 'G729', 'OPUS', 'H.264'])
      .meta({
        description:
          'Defines the list of codecs that Telnyx will send for inbound calls to a specific number on your portal account, in priority order. This only works when the Connection the number is assigned to uses Media Handling mode: default. OPUS and H.264 codecs are available only when using TCP or TLS transport for SIP.',
      })
      .exactOptional(),
    default_routing_method: z
      .enum(['sequential', 'round-robin'])
      .nullable()
      .default(null)
      .meta({
        description:
          'Default routing method to be used when a number is associated with the connection. Must be one of the routing method types or null, other values are not allowed.',
      })
      .exactOptional(),
    dnis_number_format: z
      .enum(['+e164', 'e164', 'national', 'sip_username'])
      .default('e164')
      .exactOptional(),
    generate_ringback_tone: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Generate ringback tone through 183 session progress message with early media.',
      })
      .exactOptional(),
    isup_headers_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When set, inbound phone calls will receive ISUP parameters via SIP headers. (Only when available and only when using TCP or TLS transport.)',
      })
      .exactOptional(),
    prack_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'Enable PRACK messages as defined in RFC3262.' })
      .exactOptional(),
    privacy_zone_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'By default, Telnyx does not send caller-id information when the caller has chosen to hide this information. When this option is enabled, Telnyx will send the SIP header Privacy:id plus the caller-id information so that the receiver side can choose when to hide it.',
      })
      .exactOptional(),
    sip_compact_headers_enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'Defaults to true.' })
      .exactOptional(),
    sip_region: z
      .enum(['US', 'Europe', 'Australia'])
      .default('US')
      .meta({
        description:
          'Selects which `sip_region` to receive inbound calls from. If null, the default region (US) will be used.',
      })
      .exactOptional(),
    sip_subdomain: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
      })
      .exactOptional(),
    sip_subdomain_receive_settings: z
      .enum(['only_my_connections', 'from_anyone'])
      .default('from_anyone')
      .meta({
        description:
          'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
      })
      .exactOptional(),
    timeout_1xx_secs: z
      .int()
      .min(1)
      .max(120)
      .default(3)
      .meta({ description: 'Time(sec) before aborting if connection is not made.' })
      .exactOptional(),
    timeout_2xx_secs: z
      .int()
      .default(90)
      .meta({ description: 'Time(sec) before aborting if call is unanswered (min: 1, max: 600).' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'InboundFqdn' })

export type InboundFqdn = z.infer<typeof InboundFqdnSchema>

export const FqdnConnectionTransportProtocolSchema = z
  .enum(['UDP', 'TCP', 'TLS'])
  .default('UDP')
  .meta({
    description:
      'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
  })
  .meta({ ref: 'FqdnConnectionTransportProtocol' })

export type FqdnConnectionTransportProtocol = z.infer<typeof FqdnConnectionTransportProtocolSchema>

export const CreateFqdnConnectionRequestSchema = z
  .object({
    active: z.boolean().default(true).meta({ description: 'Defaults to true' }).exactOptional(),
    anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
    connection_name: z.string(),
    default_on_hold_comfort_noise_enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
      })
      .exactOptional(),
    dtmf_type: DtmfTypeSchema.exactOptional(),
    encode_contact_header_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
      })
      .exactOptional(),
    encrypted_media: EncryptedMediaSchema.exactOptional(),
    inbound: InboundFqdnSchema.exactOptional(),
    onnet_t38_passthrough_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
      })
      .exactOptional(),
    rtcp_settings: ConnectionRtcpSettingsSchema.exactOptional(),
    transport_protocol: FqdnConnectionTransportProtocolSchema.exactOptional(),
    webhook_api_version: z
      .enum(['1', '2'])
      .default('1')
      .meta({
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
      })
      .exactOptional(),
    webhook_event_failover_url: z
      .url()
      .nullable()
      .default('')
      .meta({
        description:
          "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
        examples: ['https://failover.example.com'],
      })
      .exactOptional(),
    webhook_event_url: z
      .url()
      .meta({
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        examples: ['https://example.com'],
      })
      .exactOptional(),
    webhook_timeout_secs: z
      .int()
      .min(0)
      .max(30)
      .nullable()
      .default(null)
      .meta({
        description: 'Specifies how many seconds to wait before timing out a webhook.',
        examples: [25],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateFqdnConnectionRequest' })

export type CreateFqdnConnectionRequest = z.infer<typeof CreateFqdnConnectionRequestSchema>

export const CreateFqdnRequestSchema = z
  .object({
    connection_id: z
      .string()
      .meta({ description: 'ID of the FQDN connection to which this IP should be attached.' }),
    dns_record_type: z
      .string()
      .meta({
        description:
          "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
        examples: ['a'],
      }),
    fqdn: z
      .string()
      .meta({ description: 'FQDN represented by this resource.', examples: ['example.com'] }),
    port: z
      .int()
      .nullable()
      .default(5060)
      .meta({ description: 'Port to use when connecting to this FQDN.', examples: [5060] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        connection_id: '1516447646313612565',
        dns_record_type: 'a',
        fqdn: 'example.com',
        port: 8080,
      },
    ],
  })
  .meta({ ref: 'CreateFqdnRequest' })

export type CreateFqdnRequest = z.infer<typeof CreateFqdnRequestSchema>

export const CreateInboundIpRequestSchema = z
  .object({
    ani_number_format: z
      .enum(['+E.164', 'E.164', '+E.164-national', 'E.164-national'])
      .default('E.164-national')
      .meta({
        description:
          "This setting allows you to set the format with which the caller's number (ANI) is sent for inbound phone calls.",
      })
      .exactOptional(),
    channel_limit: z
      .int()
      .meta({
        description:
          'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
      })
      .exactOptional(),
    codecs: z
      .array(z.string())
      .default(['G722', 'G711U', 'G711A', 'G729', 'OPUS', 'H.264'])
      .meta({
        description:
          'Defines the list of codecs that Telnyx will send for inbound calls to a specific number on your portal account, in priority order. This only works when the Connection the number is assigned to uses Media Handling mode: default. OPUS and H.264 codecs are available only when using TCP or TLS transport for SIP.',
      })
      .exactOptional(),
    default_routing_method: z
      .enum(['sequential', 'round-robin'])
      .meta({
        description:
          'Default routing method to be used when a number is associated with the connection. Must be one of the routing method types or left blank, other values are not allowed.',
      })
      .exactOptional(),
    dnis_number_format: z
      .enum(['+e164', 'e164', 'national', 'sip_username'])
      .default('e164')
      .exactOptional(),
    generate_ringback_tone: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Generate ringback tone through 183 session progress message with early media.',
      })
      .exactOptional(),
    isup_headers_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When set, inbound phone calls will receive ISUP parameters via SIP headers. (Only when available and only when using TCP or TLS transport.)',
      })
      .exactOptional(),
    prack_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'Enable PRACK messages as defined in RFC3262.' })
      .exactOptional(),
    privacy_zone_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'By default, Telnyx does not send caller-id information when the caller has chosen to hide this information. When this option is enabled, Telnyx will send the SIP header Privacy:id plus the caller-id information so that the receiver side can choose when to hide it.',
      })
      .exactOptional(),
    sip_compact_headers_enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'Defaults to true.' })
      .exactOptional(),
    sip_region: z
      .enum(['US', 'Europe', 'Australia'])
      .default('US')
      .meta({
        description:
          'Selects which `sip_region` to receive inbound calls from. If null, the default region (US) will be used.',
      })
      .exactOptional(),
    sip_subdomain: z
      .string()
      .meta({
        description:
          'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
      })
      .exactOptional(),
    sip_subdomain_receive_settings: z
      .enum(['only_my_connections', 'from_anyone'])
      .meta({
        description:
          'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
      })
      .exactOptional(),
    timeout_1xx_secs: z
      .int()
      .min(1)
      .max(120)
      .default(3)
      .meta({ description: 'Time(sec) before aborting if connection is not made.' })
      .exactOptional(),
    timeout_2xx_secs: z
      .int()
      .default(90)
      .meta({ description: 'Time(sec) before aborting if call is unanswered (min: 1, max: 600).' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateInboundIpRequest' })

export type CreateInboundIpRequest = z.infer<typeof CreateInboundIpRequestSchema>

export const OutboundIpSchema = z
  .object({
    ani_override: z
      .string()
      .default('')
      .meta({
        description:
          'Set a phone number as the ani_override value to override caller id number on outbound calls.',
      })
      .exactOptional(),
    ani_override_type: z
      .enum(['always', 'normal', 'emergency'])
      .default('always')
      .meta({
        description:
          'Specifies when we apply your ani_override setting. Only applies when ani_override is not blank.',
      })
      .exactOptional(),
    call_parking_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Forces all SIP calls originated on this connection to be "parked" instead of "bridged" to the destination specified on the URI. Parked calls will return ringback to the caller and will await for a Call Control command to define which action will be taken next.',
      })
      .exactOptional(),
    channel_limit: z
      .int()
      .meta({
        description:
          'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
      })
      .exactOptional(),
    generate_ringback_tone: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Generate ringback tone through 183 session progress message with early media.',
      })
      .exactOptional(),
    instant_ringback_enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'When set, ringback will not wait for indication before sending ringback tone to calling party.',
      })
      .exactOptional(),
    ip_authentication_method: z
      .enum(['tech-prefixp-charge-info', 'token'])
      .default('tech-prefixp-charge-info')
      .meta({ examples: ['tech-prefixp-charge-info'] })
      .exactOptional(),
    ip_authentication_token: z.string().exactOptional(),
    localization: z
      .string()
      .meta({
        description:
          'A 2-character country code specifying the country whose national dialing rules should be used. For example, if set to `US` then any US number can be dialed without preprending +1 to the number. When left blank, Telnyx will try US and GB dialing rules, in that order, by default.',
      })
      .exactOptional(),
    outbound_voice_profile_id: OutboundVoiceProfileIdSchema.exactOptional(),
    t38_reinvite_source: z
      .enum(['telnyx', 'customer', 'disabled', 'passthru', 'caller-passthru', 'callee-passthru'])
      .default('telnyx')
      .meta({
        description:
          'This setting only affects connections with Fax-type Outbound Voice Profiles. The setting dictates whether or not Telnyx sends a t.38 reinvite.<br/><br/> By default, Telnyx will send the re-invite. If set to `customer`, the caller is expected to send the t.38 reinvite.',
      })
      .exactOptional(),
    tech_prefix: z
      .string()
      .default('')
      .meta({ description: 'Numerical chars only, exactly 4 characters.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'OutboundIp' })

export type OutboundIp = z.infer<typeof OutboundIpSchema>

export const CreateIpConnectionRequestSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'Defaults to true', examples: [true] })
      .exactOptional(),
    anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
    connection_name: z
      .string()
      .meta({ examples: ['string'] })
      .exactOptional(),
    default_on_hold_comfort_noise_enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        examples: [true],
      })
      .exactOptional(),
    dtmf_type: DtmfTypeSchema.exactOptional(),
    encode_contact_header_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        examples: [true],
      })
      .exactOptional(),
    encrypted_media: EncryptedMediaSchema.exactOptional(),
    inbound: CreateInboundIpRequestSchema.exactOptional(),
    onnet_t38_passthrough_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        examples: [false],
      })
      .exactOptional(),
    outbound: OutboundIpSchema.exactOptional(),
    rtcp_settings: ConnectionRtcpSettingsSchema.exactOptional(),
    transport_protocol: z
      .enum(['UDP', 'TCP', 'TLS'])
      .default('UDP')
      .meta({
        description:
          'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
        examples: ['UDP'],
      })
      .exactOptional(),
    webhook_api_version: z
      .enum(['1', '2'])
      .default('1')
      .meta({
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
      })
      .exactOptional(),
    webhook_event_failover_url: z
      .url()
      .nullable()
      .default('')
      .meta({
        description:
          "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
        examples: ['https://failover.example.com'],
      })
      .exactOptional(),
    webhook_event_url: z
      .url()
      .meta({
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        examples: ['https://example.com'],
      })
      .exactOptional(),
    webhook_timeout_secs: z
      .int()
      .min(0)
      .max(30)
      .nullable()
      .default(null)
      .meta({
        description: 'Specifies how many seconds to wait before timing out a webhook.',
        examples: [25],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateIpConnectionRequest' })

export type CreateIpConnectionRequest = z.infer<typeof CreateIpConnectionRequestSchema>

export const CreateIpRequestSchema = z
  .object({
    connection_id: z
      .string()
      .meta({ description: 'ID of the IP Connection to which this IP should be attached.' })
      .exactOptional(),
    ip_address: z
      .string()
      .meta({
        description: 'IP adddress represented by this resource.',
        examples: ['192.168.0.0'],
      }),
    port: z
      .int()
      .default(5060)
      .meta({ description: 'Port to use when connecting to this IP.', examples: [5060] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        connection_id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        ip_address: '192.168.0.0',
        port: 5060,
      },
    ],
  })
  .meta({ ref: 'CreateIpRequest' })

export type CreateIpRequest = z.infer<typeof CreateIpRequestSchema>

export const ToNumberSchema = z
  .string()
  .meta({
    description: 'Receiving address (+E.164 formatted phone number or short code).',
    examples: ['+E.164'],
  })
  .meta({ ref: 'ToNumber' })

export type ToNumber = z.infer<typeof ToNumberSchema>

export const CreateLongCodeMessageRequestSchema = z
  .object({
    auto_detect: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Automatically detect if an SMS message is unusually long and exceeds a recommended limit of message parts.',
      })
      .exactOptional(),
    from: z
      .string()
      .meta({ description: 'Phone number, in +E.164 format, used to send the message.' }),
    media_urls: z
      .array(z.url())
      .meta({
        description:
          'A list of media URLs. The total media size must be less than 1 MB.\n\n**Required for MMS**',
      })
      .exactOptional(),
    subject: z.string().meta({ description: 'Subject of multimedia message' }).exactOptional(),
    text: z
      .string()
      .meta({
        description: 'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
      })
      .exactOptional(),
    to: ToNumberSchema,
    type: z
      .enum(['SMS', 'MMS'])
      .meta({ description: 'The protocol for sending the message, either SMS or MMS.' })
      .exactOptional(),
    use_profile_webhooks: z
      .boolean()
      .default(true)
      .meta({
        description:
          'If the profile this number is associated with has webhooks, use them for delivery notifications. If webhooks are also specified on the message itself, they will be attempted first, then those on the profile.',
      })
      .exactOptional(),
    webhook_failover_url: z
      .url()
      .meta({
        description:
          'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
      })
      .exactOptional(),
    webhook_url: z
      .url()
      .meta({ description: 'The URL where webhooks related to this message will be sent.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateLongCodeMessageRequest' })

export type CreateLongCodeMessageRequest = z.infer<typeof CreateLongCodeMessageRequestSchema>

export const CreateManagedAccountRequestSchema = z
  .object({
    business_name: z
      .string()
      .meta({
        description:
          "The name of the business for which the new managed account is being created, that will be used as the managed accounts's organization's name.",
        examples: ["Larry's Cat Food Inc"],
      }),
    email: z
      .string()
      .meta({
        description:
          'The email address for the managed account. If not provided, the email address will be generated based on the email address of the manager account.',
        examples: ['new_managed_account@customer.org'],
      })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'Password for the managed account. If a password is not supplied, the account will not be able to be signed into directly. (A password reset may still be performed later to enable sign-in via password.)',
        examples: ['3jVjLq!tMuWKyWx4NN*CvhnB'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        business_name: "Larry's Cat Food Inc",
        email: 'larry_cat_food@customer.org',
        password: '3jVjLq!tMuWKyWx4NN*CvhnB',
      },
    ],
  })
  .meta({ ref: 'CreateManagedAccountRequest' })

export type CreateManagedAccountRequest = z.infer<typeof CreateManagedAccountRequestSchema>

export const CreateMessageRequestSchema = z
  .object({
    auto_detect: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Automatically detect if an SMS message is unusually long and exceeds a recommended limit of message parts.',
      })
      .exactOptional(),
    from: z
      .string()
      .meta({
        description:
          'Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short code).\n\n**Required if sending with a phone number, short code, or alphanumeric sender ID.**\n',
      })
      .exactOptional(),
    media_urls: z
      .array(z.url())
      .meta({
        description:
          'A list of media URLs. The total media size must be less than 1 MB.\n\n**Required for MMS**',
      })
      .exactOptional(),
    messaging_profile_id: z
      .string()
      .meta({
        description:
          'Unique identifier for a messaging profile.\n\n**Required if sending via number pool or with an alphanumeric sender ID.**\n',
      })
      .exactOptional(),
    subject: z.string().meta({ description: 'Subject of multimedia message' }).exactOptional(),
    text: z
      .string()
      .meta({
        description: 'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
      })
      .exactOptional(),
    to: ToNumberSchema,
    type: z
      .enum(['SMS', 'MMS'])
      .meta({ description: 'The protocol for sending the message, either SMS or MMS.' })
      .exactOptional(),
    use_profile_webhooks: z
      .boolean()
      .default(true)
      .meta({
        description:
          'If the profile this number is associated with has webhooks, use them for delivery notifications. If webhooks are also specified on the message itself, they will be attempted first, then those on the profile.',
      })
      .exactOptional(),
    webhook_failover_url: z
      .url()
      .meta({
        description:
          'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
      })
      .exactOptional(),
    webhook_url: z
      .url()
      .meta({ description: 'The URL where webhooks related to this message will be sent.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateMessageRequest' })

export type CreateMessageRequest = z.infer<typeof CreateMessageRequestSchema>

export const CreateMessagingHostedNumberOrderRequestSchema = z
  .object({
    messaging_profile_id: z
      .string()
      .meta({
        description:
          'Automatically associate the number with this messaging profile ID when the order is complete.',
      })
      .exactOptional(),
    phone_numbers: z
      .array(z.string())
      .meta({ description: 'Phone numbers to be used for hosted messaging.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        messaging_profile_id: 'dc8f39ac-953d-4520-b93b-786ae87db0da',
        phone_numbers: ['+18665550001', '+18665550002'],
      },
    ],
  })
  .meta({ ref: 'CreateMessagingHostedNumberOrderRequest' })

export type CreateMessagingHostedNumberOrderRequest = z.infer<
  typeof CreateMessagingHostedNumberOrderRequestSchema
>

export const NumberPoolSettingsSchema = z
  .object({
    geomatch: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If set to true, Number Pool will try to choose a sending number with the same area code as the destination\nnumber. If there are no such numbers available, a nunber with a different area code will be chosen. Currently\nonly NANP numbers are supported.\n',
      })
      .exactOptional(),
    long_code_weight: z
      .number()
      .meta({
        description:
          'Defines the probability weight for a Long Code number to be selected when sending a message.\nThe higher the weight the higher the probability. The sum of the weights for all number types\ndoes not necessarily need to add to 100.  Weight must be a non-negative number, and when equal\nto zero it will remove the number type from the pool.\n',
        examples: [1],
      }),
    skip_unhealthy: z
      .boolean()
      .meta({
        description:
          'If set to true all unhealthy numbers will be automatically excluded from the pool.\nHealth metrics per number are calculated on a regular basis, taking into account the deliverability\nrate and the amount of messages marked as spam by upstream carriers.\nNumbers with a deliverability rate below 25% or spam ratio over 75% will be considered unhealthy.\n',
        examples: [true],
      }),
    sticky_sender: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If set to true, Number Pool will try to choose the same sending number for all messages to a particular\nrecipient. If the sending number becomes unhealthy and `skip_unhealthy` is set to true, a new\nnumber will be chosen.\n',
      })
      .exactOptional(),
    toll_free_weight: z
      .number()
      .meta({
        description:
          'Defines the probability weight for a Toll Free number to be selected when sending a message.\nThe higher the weight the higher the probability. The sum of the weights for all number types\ndoes not necessarily need to add to 100. Weight must be a non-negative number, and when equal\nto zero it will remove the number type from the pool.\n',
        examples: [10],
      }),
  })
  .nullable()
  .meta({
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
  })
  .meta({ ref: 'NumberPoolSettings' })

export type NumberPoolSettings = z.infer<typeof NumberPoolSettingsSchema>

export const UrlShortenerSettingsSchema = z
  .object({
    domain: z
      .string()
      .meta({
        description: 'One of the domains provided by the Telnyx URL shortener service.\n',
        examples: ['acct.fyi'],
      }),
    prefix: z
      .string()
      .meta({
        description:
          'Optional prefix that can be used to identify your brand, and will appear in the Telnyx generated URLs after the domain name.\n',
        examples: [''],
      })
      .exactOptional(),
    replace_blacklist_only: z
      .boolean()
      .meta({
        description:
          'Use the link replacement tool only for links that are specifically blacklisted by Telnyx.\n',
        examples: [true],
      })
      .exactOptional(),
    send_webhooks: z
      .boolean()
      .meta({
        description:
          'Receive webhooks for when your replaced links are clicked. Webhooks are sent to the webhooks on the messaging profile.\n',
        examples: [false],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'The URL shortener feature allows automatic replacement of URLs that were generated using\na public URL shortener service. Some examples include bit.do, bit.ly, goo.gl, ht.ly,\nis.gd, ow.ly, rebrand.ly, t.co, tiny.cc, and tinyurl.com. Such URLs are replaced with\nwith links generated by Telnyx. The use of custom links can improve branding and message\ndeliverability.\n\nTo disable this feature, set the object field to `null`.\n',
    examples: [
      { domain: 'example.ex', prefix: '', replace_blacklist_only: true, send_webhooks: false },
    ],
  })
  .meta({ ref: 'UrlShortenerSettings' })

export type UrlShortenerSettings = z.infer<typeof UrlShortenerSettingsSchema>

export const CreateMessagingProfileRequestSchema = z
  .object({
    enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'Specifies whether the messaging profile is enabled or not.' })
      .exactOptional(),
    name: z.string().meta({ description: 'A user friendly name for the messaging profile.' }),
    number_pool_settings: NumberPoolSettingsSchema.exactOptional(),
    url_shortener_settings: UrlShortenerSettingsSchema.exactOptional(),
    webhook_api_version: z
      .enum(['1', '2', '2010-04-01'])
      .default('2')
      .meta({
        description:
          'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
      })
      .exactOptional(),
    webhook_failover_url: z
      .url()
      .nullable()
      .default('')
      .meta({
        description:
          'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
      })
      .exactOptional(),
    webhook_url: z
      .url()
      .nullable()
      .default('')
      .meta({
        description: 'The URL where webhooks related to this messaging profile will be sent.',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateMessagingProfileRequest' })

export type CreateMessagingProfileRequest = z.infer<typeof CreateMessagingProfileRequestSchema>

export const CreateMultiPartDocServiceDocumentRequestSchema = z
  .object({ file: z.file().meta({ description: 'The file you are uploading.' }).exactOptional() })
  .meta({ ref: 'CreateMultiPartDocServiceDocumentRequest' })

export type CreateMultiPartDocServiceDocumentRequest = z.infer<
  typeof CreateMultiPartDocServiceDocumentRequestSchema
>

export const CreateNumberBlockOrderRequestSchema = z
  .object({
    connection_id: z
      .string()
      .meta({
        description: 'Identifies the connection associated with this phone number.',
        examples: ['346789098765567'],
      })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'An ISO 8901 datetime string denoting when the number order was created.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
    customer_reference: z
      .string()
      .meta({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      })
      .exactOptional(),
    errors: z
      .string()
      .meta({
        description: 'Errors the reservation could happen upon',
        examples: ['Number is already on hold'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true })
      .exactOptional(),
    messaging_profile_id: z
      .string()
      .meta({
        description: 'Identifies the messaging profile associated with the phone number.',
        examples: ['abc85f64-5717-4562-b3fc-2c9600'],
      })
      .exactOptional(),
    phone_numbers_count: z
      .int()
      .meta({
        description: 'The count of phone numbers in the number order.',
        examples: [10],
        readOnly: true,
      })
      .exactOptional(),
    range: z
      .int()
      .meta({
        description: 'The phone number range included in the block.',
        examples: [10],
        writeOnly: true,
      }),
    record_type: z
      .string()
      .meta({ examples: ['number_block_order'], readOnly: true })
      .exactOptional(),
    requirements_met: z
      .boolean()
      .meta({
        description: 'True if all requirements are met for every phone number, false otherwise.',
        examples: [true],
        readOnly: true,
      })
      .exactOptional(),
    starting_number: z
      .string()
      .meta({
        description: 'Starting phone number block',
        examples: ['+19705555000'],
        writeOnly: true,
      }),
    status: z
      .enum(['pending', 'success', 'failure'])
      .meta({ description: 'The status of the order.', readOnly: true })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'An ISO 8901 datetime string for when the number order was updated.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ examples: [{ range: 10, starting_number: '+19705555000' }] })
  .meta({ ref: 'CreateNumberBlockOrderRequest' })

export type CreateNumberBlockOrderRequest = z.infer<typeof CreateNumberBlockOrderRequestSchema>

export const CreateNumberOrderDocumentRequestSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description:
          'An ISO 8901 datetime string denoting when the number order document was uploaded.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
    customer_reference: z
      .string()
      .meta({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      })
      .exactOptional(),
    file_id: z
      .string()
      .meta({
        description: 'The id of the file to associate as a number order document.',
        examples: ['1e3c5822-0362-4702-8e46-5a129f0d3976'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['387d1e31-a218-4375-8151-103f2d5e2d2c'], readOnly: true })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['number_order_document'], readOnly: true })
      .exactOptional(),
    requirement_type: z
      .enum(['address_proof', 'identification', 'reg_form'])
      .meta({ readOnly: true })
      .exactOptional(),
    requirements_id: z
      .string()
      .meta({
        description: 'Unique id for a requirement.',
        examples: ['36aaf27d-986b-493c-bd1b-de16af2e4292'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateNumberOrderDocumentRequest' })

export type CreateNumberOrderDocumentRequest = z.infer<
  typeof CreateNumberOrderDocumentRequestSchema
>

export const SubNumberOrderRegulatoryRequirementSchema = z
  .object({
    field_type: z
      .enum(['textual', 'datetime', 'address', 'document'])
      .meta({ examples: ['address'], readOnly: true })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['phone_number_regulatory_requirement'], readOnly: true })
      .exactOptional(),
    requirement_id: z
      .uuid()
      .meta({
        description: 'Unique id for a requirement.',
        examples: ['8ffb3622-7c6b-4ccc-b65f-7a3dc0099576'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'SubNumberOrderRegulatoryRequirement' })

export type SubNumberOrderRegulatoryRequirement = z.infer<
  typeof SubNumberOrderRegulatoryRequirementSchema
>

export const PhoneNumberRegulatoryRequirementSchema = z
  .intersection(
    SubNumberOrderRegulatoryRequirementSchema,
    z.object({
      field_value: z
        .string()
        .meta({
          description:
            'The value of the requirement, this could be an id to a resource or a string value.',
          examples: ['45f45a04-b4be-4592-95b1-9306b9db2b21'],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'PhoneNumberRegulatoryRequirement' })

export type PhoneNumberRegulatoryRequirement = z.infer<
  typeof PhoneNumberRegulatoryRequirementSchema
>

export const PhoneNumberSchema = z
  .object({
    id: z
      .uuid()
      .meta({ examples: ['dc8e4d67-33a0-4cbb-af74-7b58f05bd494'], readOnly: true })
      .exactOptional(),
    phone_number: z
      .string()
      .meta({ examples: ['+19705555098'] })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['number_order_phone_number'], readOnly: true })
      .exactOptional(),
    regulatory_group_id: z
      .string()
      .meta({ examples: ['dc8e4d67-33a0-4cbb-af74-7b58f05bd494'], readOnly: true })
      .exactOptional(),
    regulatory_requirements: z.array(PhoneNumberRegulatoryRequirementSchema).exactOptional(),
    requirements_met: z
      .boolean()
      .meta({
        description: 'True if all requirements are met for a phone number, false otherwise.',
        examples: [true],
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['pending', 'success', 'failure'])
      .meta({ description: 'The status of the phone number in the order.', readOnly: true })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'PhoneNumber' })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const CreateNumberOrderRequestSchema = z
  .object({
    billing_group_id: z
      .string()
      .meta({
        description: 'Identifies the billing group associated with the phone number.',
        examples: ['abc85f64-5717-4562-b3fc-2c9600'],
      })
      .exactOptional(),
    connection_id: z
      .string()
      .meta({
        description: 'Identifies the connection associated with this phone number.',
        examples: ['346789098765567'],
      })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'An ISO 8901 datetime string denoting when the number order was created.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
    customer_reference: z
      .string()
      .meta({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true })
      .exactOptional(),
    messaging_profile_id: z
      .string()
      .meta({
        description: 'Identifies the messaging profile associated with the phone number.',
        examples: ['abc85f64-5717-4562-b3fc-2c9600'],
      })
      .exactOptional(),
    phone_numbers: z.array(PhoneNumberSchema).meta({ writeOnly: true }).exactOptional(),
    phone_numbers_count: z
      .int()
      .meta({
        description: 'The count of phone numbers in the number order.',
        examples: [1],
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['number_order'], readOnly: true })
      .exactOptional(),
    requirements_met: z
      .boolean()
      .meta({
        description: 'True if all requirements are met for every phone number, false otherwise.',
        examples: [true],
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['pending', 'success', 'failure'])
      .meta({ description: 'The status of the order.', examples: ['success'], readOnly: true })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'An ISO 8901 datetime string for when the number order was updated.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateNumberOrderRequest' })

export type CreateNumberOrderRequest = z.infer<typeof CreateNumberOrderRequestSchema>

export const CreateNumberPoolMessageRequestSchema = z
  .object({
    auto_detect: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Automatically detect if an SMS message is unusually long and exceeds a recommended limit of message parts.',
      })
      .exactOptional(),
    media_urls: z
      .array(z.url())
      .meta({
        description:
          'A list of media URLs. The total media size must be less than 1 MB.\n\n**Required for MMS**',
      })
      .exactOptional(),
    messaging_profile_id: z
      .string()
      .meta({ description: 'Unique identifier for a messaging profile.' }),
    subject: z.string().meta({ description: 'Subject of multimedia message' }).exactOptional(),
    text: z
      .string()
      .meta({
        description: 'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
      })
      .exactOptional(),
    to: ToNumberSchema,
    type: z
      .enum(['SMS', 'MMS'])
      .meta({ description: 'The protocol for sending the message, either SMS or MMS.' })
      .exactOptional(),
    use_profile_webhooks: z
      .boolean()
      .default(true)
      .meta({
        description:
          'If the profile this number is associated with has webhooks, use them for delivery notifications. If webhooks are also specified on the message itself, they will be attempted first, then those on the profile.',
      })
      .exactOptional(),
    webhook_failover_url: z
      .url()
      .meta({
        description:
          'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
      })
      .exactOptional(),
    webhook_url: z
      .url()
      .meta({ description: 'The URL where webhooks related to this message will be sent.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateNumberPoolMessageRequest' })

export type CreateNumberPoolMessageRequest = z.infer<typeof CreateNumberPoolMessageRequestSchema>

export const ReservedPhoneNumberSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description:
          'An ISO 8901 datetime string denoting when the individual number reservation was created.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
    expired_at: z
      .string()
      .meta({
        description:
          'An ISO 8901 datetime string for when the individual number reservation is going to expire',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true })
      .exactOptional(),
    phone_number: z
      .string()
      .meta({ examples: ['+19705555098'] })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['reserved_phone_number'], readOnly: true })
      .exactOptional(),
    status: z
      .enum(['pending', 'success', 'failure'])
      .meta({
        description: "The status of the phone number's reservation.",
        examples: ['success'],
        readOnly: true,
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description:
          'An ISO 8901 datetime string for when the the individual number reservation was updated.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ReservedPhoneNumber' })

export type ReservedPhoneNumber = z.infer<typeof ReservedPhoneNumberSchema>

export const CreateNumberReservationRequestSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description:
          'An ISO 8901 datetime string denoting when the numbers reservation was created.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
    customer_reference: z
      .string()
      .meta({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true })
      .exactOptional(),
    phone_numbers: z.array(ReservedPhoneNumberSchema).exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['number_reservation'], readOnly: true })
      .exactOptional(),
    status: z
      .enum(['pending', 'success', 'failure'])
      .meta({ description: 'The status of the entire reservation.', readOnly: true })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'An ISO 8901 datetime string for when the number reservation was updated.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateNumberReservationRequest' })

export type CreateNumberReservationRequest = z.infer<typeof CreateNumberReservationRequestSchema>

export const OutboundCallRecordingSchema = z
  .object({
    call_recording_caller_phone_numbers: z
      .array(z.string())
      .meta({
        description:
          "When call_recording_type is 'by_caller_phone_number', only outbound calls using one of these numbers will be recorded. Numbers must be specified in E164 format.",
        examples: [['+19705555098']],
      })
      .exactOptional(),
    call_recording_channels: z
      .enum(['single', 'dual'])
      .default('single')
      .meta({
        description:
          "When using 'dual' channels, the final audio file will be a stereo recording with the first leg on channel A, and the rest on channel B.",
        examples: ['dual'],
      })
      .exactOptional(),
    call_recording_format: z
      .enum(['wav', 'mp3'])
      .default('wav')
      .meta({ description: 'The audio file format for calls being recorded.', examples: ['mp3'] })
      .exactOptional(),
    call_recording_type: z
      .enum(['all', 'none', 'by_caller_phone_number'])
      .meta({ description: 'Specifies which calls are recorded.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        call_recording_caller_phone_numbers: ['+19705555098'],
        call_recording_channels: 'dual',
        call_recording_format: 'mp3',
        call_recording_type: 'by_caller_phone_number',
      },
    ],
  })
  .meta({ ref: 'OutboundCallRecording' })

export type OutboundCallRecording = z.infer<typeof OutboundCallRecordingSchema>

export const ServicePlanSchema = z
  .enum(['us', 'international', 'global'])
  .default('global')
  .meta({
    description:
      'Indicates the coverage of the termination regions. International and Global are the same but International may only be used for high volume/short duration Outbound Voice Profiles.',
    examples: ['global'],
  })
  .meta({ ref: 'ServicePlan' })

export type ServicePlan = z.infer<typeof ServicePlanSchema>

export const TrafficTypeSchema = z
  .enum(['conversational', 'short_duration'])
  .default('conversational')
  .meta({
    description: 'Specifies the type of traffic allowed in this profile.',
    examples: ['conversational'],
  })
  .meta({ ref: 'TrafficType' })

export type TrafficType = z.infer<typeof TrafficTypeSchema>

export const UsagePaymentMethodSchema = z
  .enum(['tariff', 'rate-deck'])
  .default('rate-deck')
  .meta({
    description: 'Setting for how costs for outbound profile are calculated.',
    examples: ['tariff'],
  })
  .meta({ ref: 'UsagePaymentMethod' })

export type UsagePaymentMethod = z.infer<typeof UsagePaymentMethodSchema>

export const CreateOutboundVoiceProfileRequestSchema = z
  .object({
    billing_group_id: z
      .uuid()
      .nullable()
      .default(null)
      .meta({
        description:
          'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      })
      .exactOptional(),
    call_recording: OutboundCallRecordingSchema.exactOptional(),
    concurrent_call_limit: z
      .int()
      .nullable()
      .meta({
        description: 'Must be no more than your global concurrent call limit. Null means no limit.',
        examples: [10],
      })
      .exactOptional(),
    daily_spend_limit: z
      .string()
      .meta({
        description:
          'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
        examples: ['100.00'],
      })
      .exactOptional(),
    daily_spend_limit_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
        examples: [true],
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
        examples: [true],
      })
      .exactOptional(),
    max_destination_rate: z
      .number()
      .meta({
        description:
          'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
      })
      .exactOptional(),
    name: z
      .string()
      .min(3)
      .meta({
        description: 'A user-supplied name to help with organization.',
        examples: ['office'],
      }),
    service_plan: ServicePlanSchema.exactOptional(),
    tags: z
      .array(z.string())
      .meta({ examples: [['office-profile']] })
      .exactOptional(),
    traffic_type: TrafficTypeSchema.exactOptional(),
    usage_payment_method: UsagePaymentMethodSchema.exactOptional(),
    whitelisted_destinations: z
      .array(z.string())
      .default(['US', 'CA'])
      .meta({
        description:
          'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
        examples: [['US', 'BR', 'AU']],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateOutboundVoiceProfileRequest' })

export type CreateOutboundVoiceProfileRequest = z.infer<
  typeof CreateOutboundVoiceProfileRequestSchema
>

export const CreatePortingOrderSchema = z
  .object({
    phone_numbers: z
      .array(z.string())
      .meta({
        description: 'The list of +E.164 formatted phone numbers',
        examples: [['+13035550000', '+13035550001', '+13035550002']],
      }),
  })
  .meta({ ref: 'CreatePortingOrder' })

export type CreatePortingOrder = z.infer<typeof CreatePortingOrderSchema>

export const CreatePortingOrderCommentSchema = z
  .object({
    body: z
      .string()
      .meta({ examples: ['Please, let me know when the port completes'] })
      .exactOptional(),
  })
  .meta({ ref: 'CreatePortingOrderComment' })

export type CreatePortingOrderComment = z.infer<typeof CreatePortingOrderCommentSchema>

export const CreateRoomClientTokenRequestSchema = z
  .object({
    refresh_token_ttl_secs: z
      .int()
      .min(60)
      .max(86400)
      .default(3600)
      .meta({
        description:
          "The time to live in seconds of the Refresh Token, after that time the Refresh Token is invalid and can't be used to refresh Client Token.",
        examples: [3600],
      })
      .exactOptional(),
    token_ttl_secs: z
      .int()
      .min(10)
      .max(3600)
      .default(600)
      .meta({
        description:
          "The time to live in seconds of the Client Token, after that time the Client Token is invalid and can't be used to join a Room.",
        examples: [600],
      })
      .exactOptional(),
  })
  .meta({ ref: 'CreateRoomClientTokenRequest' })

export type CreateRoomClientTokenRequest = z.infer<typeof CreateRoomClientTokenRequestSchema>

export const CreateRoomRequestSchema = z
  .object({
    max_participants: z
      .int()
      .min(2)
      .max(50)
      .default(10)
      .meta({
        description:
          'The maximum amount of participants allowed in a room. If new participants try to join after that limit is reached, their request will be rejected.',
        examples: [10],
      })
      .exactOptional(),
    unique_name: z
      .string()
      .meta({
        description: 'The unique (within the Telnyx account scope) name of the room.',
        examples: ['My room'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'CreateRoomRequest' })

export type CreateRoomRequest = z.infer<typeof CreateRoomRequestSchema>

export const CreateShortCodeMessageRequestSchema = z
  .object({
    auto_detect: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Automatically detect if an SMS message is unusually long and exceeds a recommended limit of message parts.',
      })
      .exactOptional(),
    from: z
      .string()
      .meta({ description: 'Phone number, in +E.164 format, used to send the message.' }),
    media_urls: z
      .array(z.url())
      .meta({
        description:
          'A list of media URLs. The total media size must be less than 1 MB.\n\n**Required for MMS**',
      })
      .exactOptional(),
    subject: z.string().meta({ description: 'Subject of multimedia message' }).exactOptional(),
    text: z
      .string()
      .meta({
        description: 'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
      })
      .exactOptional(),
    to: ToNumberSchema,
    type: z
      .enum(['SMS', 'MMS'])
      .meta({ description: 'The protocol for sending the message, either SMS or MMS.' })
      .exactOptional(),
    use_profile_webhooks: z
      .boolean()
      .default(true)
      .meta({
        description:
          'If the profile this number is associated with has webhooks, use them for delivery notifications. If webhooks are also specified on the message itself, they will be attempted first, then those on the profile.',
      })
      .exactOptional(),
    webhook_failover_url: z
      .url()
      .meta({
        description:
          'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
      })
      .exactOptional(),
    webhook_url: z
      .url()
      .meta({ description: 'The URL where webhooks related to this message will be sent.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateShortCodeMessageRequest' })

export type CreateShortCodeMessageRequest = z.infer<typeof CreateShortCodeMessageRequestSchema>

export const FirstCommandTimeoutSchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
    examples: [true],
  })
  .meta({ ref: 'FirstCommandTimeout' })

export type FirstCommandTimeout = z.infer<typeof FirstCommandTimeoutSchema>

export const FirstCommandTimeoutSecsSchema = z
  .int()
  .default(30)
  .meta({
    description: 'Specifies how many seconds to wait before timing out a dial command.',
    examples: [10],
  })
  .meta({ ref: 'FirstCommandTimeoutSecs' })

export type FirstCommandTimeoutSecs = z.infer<typeof FirstCommandTimeoutSecsSchema>

export const CreateTexmlApplicationRequestSchema = z
  .object({
    active: ConnectionActiveSchema.exactOptional(),
    anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
    dtmf_type: DtmfTypeSchema.exactOptional(),
    first_command_timeout: FirstCommandTimeoutSchema.exactOptional(),
    first_command_timeout_secs: FirstCommandTimeoutSecsSchema.exactOptional(),
    friendly_name: ApplicationNameSchema,
    inbound: z
      .object({
        channel_limit: z
          .int()
          .meta({
            description:
              'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
            examples: [10],
          })
          .exactOptional(),
        sip_subdomain: z
          .string()
          .meta({
            description:
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            examples: ['example'],
          })
          .exactOptional(),
        sip_subdomain_receive_settings: z
          .enum(['only_my_connections', 'from_anyone'])
          .default('from_anyone')
          .meta({
            description:
              'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
            examples: ['only_my_connections'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    outbound: z
      .object({
        channel_limit: z
          .int()
          .meta({
            description:
              'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
            examples: [10],
          })
          .exactOptional(),
        outbound_voice_profile_id: OutboundVoiceProfileIdSchema.exactOptional(),
      })
      .exactOptional(),
    status_callback: z
      .url()
      .meta({
        description:
          'URL for Telnyx to send requests to containing information about call progress events.',
        examples: ['https://example.com'],
      })
      .exactOptional(),
    status_callback_method: z
      .enum(['get', 'post'])
      .default('post')
      .meta({
        description:
          'HTTP request method Telnyx should use when requesting the status_callback URL.',
        examples: ['get'],
      })
      .exactOptional(),
    voice_fallback_url: z
      .url()
      .meta({
        description:
          'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
        examples: ['https://fallback.example.com'],
      })
      .exactOptional(),
    voice_method: z
      .enum(['get', 'post'])
      .default('post')
      .meta({
        description:
          "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
        examples: ['get'],
      })
      .exactOptional(),
    voice_url: z
      .url()
      .meta({
        description: 'URL to which Telnyx will deliver your XML Translator webhooks.',
        examples: ['https://example.com'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateTexmlApplicationRequest' })

export type CreateTexmlApplicationRequest = z.infer<typeof CreateTexmlApplicationRequestSchema>

export const CreateVerificationRequestCallSchema = z
  .object({
    call_timeout_secs: z
      .int()
      .meta({
        description:
          "Must be less than the profile's default_verification_timeout_secs or timeout_secs, whichever is lesser.",
        examples: [30],
      })
      .exactOptional(),
    phone_number: z
      .string()
      .meta({ description: '+E164 formatted phone number.', examples: ['+13035551234'] }),
    timeout_secs: z
      .int()
      .meta({
        description: 'The number of seconds the verification code is valid for.',
        examples: [300],
      })
      .exactOptional(),
    verify_profile_id: z
      .uuid()
      .meta({
        description: 'The identifier of the associated Verify profile.',
        examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
      }),
  })
  .meta({ description: 'The request body when creating a verification.' })
  .meta({ ref: 'CreateVerificationRequestCall' })

export type CreateVerificationRequestCall = z.infer<typeof CreateVerificationRequestCallSchema>

export const CreateVerificationRequestFlashcallSchema = z
  .object({
    phone_number: z
      .string()
      .meta({ description: '+E164 formatted phone number.', examples: ['+13035551234'] }),
    timeout_secs: z
      .int()
      .meta({
        description: 'The number of seconds the verification code is valid for.',
        examples: [300],
      })
      .exactOptional(),
    verify_profile_id: z
      .uuid()
      .meta({
        description: 'The identifier of the associated Verify profile.',
        examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
      }),
  })
  .meta({ description: 'The request body when creating a verification.' })
  .meta({ ref: 'CreateVerificationRequestFlashcall' })

export type CreateVerificationRequestFlashcall = z.infer<
  typeof CreateVerificationRequestFlashcallSchema
>

export const CurrenciesSchema = z
  .enum(['USD', 'EUR', 'GBP', 'AUD', 'CAD'])
  .meta({ description: 'The supported currencies.', examples: ['USD'] })
  .meta({ ref: 'Currencies' })

export type Currencies = z.infer<typeof CurrenciesSchema>

export const CreateVerificationRequestPSD2Schema = z
  .object({
    amount: z.string().meta({ examples: ['99.99'] }),
    currency: CurrenciesSchema,
    payee: z.string().meta({ examples: ['Acme Corp Inc. LTD'] }),
    phone_number: z
      .string()
      .meta({ description: '+E164 formatted phone number.', examples: ['+13035551234'] }),
    timeout_secs: z
      .int()
      .meta({
        description: 'The number of seconds the verification code is valid for.',
        examples: [300],
      })
      .exactOptional(),
    verify_profile_id: z
      .uuid()
      .meta({
        description: 'The identifier of the associated Verify profile.',
        examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
      }),
  })
  .meta({ description: 'The request body when creating a verification.' })
  .meta({ ref: 'CreateVerificationRequestPSD2' })

export type CreateVerificationRequestPSD2 = z.infer<typeof CreateVerificationRequestPSD2Schema>

export const CreateVerificationRequestSMSSchema = z
  .object({
    phone_number: z
      .string()
      .meta({ description: '+E164 formatted phone number.', examples: ['+13035551234'] }),
    timeout_secs: z
      .int()
      .meta({
        description: 'The number of seconds the verification code is valid for.',
        examples: [300],
      })
      .exactOptional(),
    verify_profile_id: z
      .uuid()
      .meta({
        description: 'The identifier of the associated Verify profile.',
        examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
      }),
  })
  .meta({ description: 'The request body when creating a verification.' })
  .meta({ ref: 'CreateVerificationRequestSMS' })

export type CreateVerificationRequestSMS = z.infer<typeof CreateVerificationRequestSMSSchema>

export const CreateVerificationRequestWhatsappSchema = z
  .object({
    phone_number: z
      .string()
      .meta({ description: '+E164 formatted phone number.', examples: ['+13035551234'] }),
    timeout_secs: z
      .int()
      .meta({
        description: 'The number of seconds the verification code is valid for.',
        examples: [300],
      })
      .exactOptional(),
    verify_profile_id: z
      .uuid()
      .meta({
        description: 'The identifier of the associated Verify profile.',
        examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
      }),
  })
  .meta({ description: 'The request body when creating a verification.' })
  .meta({ ref: 'CreateVerificationRequestWhatsapp' })

export type CreateVerificationRequestWhatsapp = z.infer<
  typeof CreateVerificationRequestWhatsappSchema
>

export const VerificationRecordTypeSchema = z
  .literal('verification')
  .meta({ description: 'The possible verification record types.', examples: ['verification'] })
  .meta({ ref: 'VerificationRecordType' })

export type VerificationRecordType = z.infer<typeof VerificationRecordTypeSchema>

export const VerificationStatusSchema = z
  .enum([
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
  ])
  .meta({
    description: 'The possible statuses of the verification request.',
    examples: ['accepted'],
  })
  .meta({ ref: 'VerificationStatus' })

export type VerificationStatus = z.infer<typeof VerificationStatusSchema>

export const VerificationTypeSchema = z
  .enum([
    'sms_verification',
    'psd2_verification',
    'whatsapp_verification',
    'call_verification',
    'flashcall_verification',
  ])
  .meta({ description: 'The possible types of verification.', examples: ['sms_verification'] })
  .meta({ ref: 'VerificationType' })

export type VerificationType = z.infer<typeof VerificationTypeSchema>

export const VerificationSchema = z
  .object({
    call_timeout_secs: z
      .int()
      .meta({
        description:
          'This is the number of seconds before the call ends, if the verification makes a call. Note: this will override the `default_call_timeout_secs` on the Verify profile.',
        examples: [299],
      })
      .exactOptional(),
    created_at: z
      .string()
      .meta({ examples: ['2020-09-14T17:03:32.965812'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] })
      .exactOptional(),
    phone_number: z
      .string()
      .meta({ description: '+E164 formatted phone number.', examples: ['+13035551234'] })
      .exactOptional(),
    record_type: VerificationRecordTypeSchema.exactOptional(),
    status: VerificationStatusSchema.exactOptional(),
    timeout_secs: z
      .int()
      .meta({
        description:
          'This is the number of seconds before the code of the request is expired. Once this request has expired, the code will no longer verify the user. Note: this will override the `default_verification_timeout_secs` on the Verify profile.',
        examples: [300],
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({ examples: ['2020-09-14T17:03:32.965812'] })
      .exactOptional(),
    verification_type: VerificationTypeSchema.exactOptional(),
    verify_profile_id: z
      .uuid()
      .meta({
        description: 'The identifier of the associated Verify profile.',
        examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Verification' })

export type Verification = z.infer<typeof VerificationSchema>

export const CreateVerificationResponseSchema = z
  .object({ data: VerificationSchema })
  .meta({ ref: 'CreateVerificationResponse' })

export type CreateVerificationResponse = z.infer<typeof CreateVerificationResponseSchema>

export const CreateVerifyProfileCallRequestSchema = z
  .looseObject({
    default_call_timeout_secs: z
      .int()
      .default(45)
      .meta({ description: 'Must be less than default_verification_timeout_secs', examples: [30] })
      .exactOptional(),
    default_verification_timeout_secs: z
      .int()
      .meta({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      })
      .exactOptional(),
    speech_template: z
      .string()
      .meta({
        description:
          'Optionally sets a speech text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
        examples: ['Hello, this is the Acme Inc verification code you requested: {code}.'],
      })
      .exactOptional(),
  })
  .refine((val) => ['name'].every((key) => key in val))
  .meta({ ref: 'CreateVerifyProfileCallRequest' })

export type CreateVerifyProfileCallRequest = z.infer<typeof CreateVerifyProfileCallRequestSchema>

export const CreateVerifyProfileFlashcallRequestSchema = z
  .looseObject({
    default_verification_timeout_secs: z
      .int()
      .meta({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      })
      .exactOptional(),
  })
  .refine((val) => ['name'].every((key) => key in val))
  .meta({ ref: 'CreateVerifyProfileFlashcallRequest' })

export type CreateVerifyProfileFlashcallRequest = z.infer<
  typeof CreateVerifyProfileFlashcallRequestSchema
>

export const CreateVerifyProfilePSD2RequestSchema = z
  .object({
    default_verification_timeout_secs: z
      .int()
      .meta({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      })
      .exactOptional(),
  })
  .meta({ ref: 'CreateVerifyProfilePSD2Request' })

export type CreateVerifyProfilePSD2Request = z.infer<typeof CreateVerifyProfilePSD2RequestSchema>

export const CreateVerifyProfileSMSRequestSchema = z
  .object({
    default_verification_timeout_secs: z
      .int()
      .meta({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      })
      .exactOptional(),
    messaging_enabled: z
      .boolean()
      .meta({ description: 'Enables SMS text messaging for the Verify profile.', examples: [true] })
      .exactOptional(),
    messaging_template: z
      .string()
      .meta({
        description:
          'Optionally sets a messaging text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
        examples: ['Hello, this is the Acme Inc verification code you requested: {code}.'],
      })
      .exactOptional(),
    rcs_enabled: z
      .boolean()
      .meta({ description: 'Enables RCS messaging for the Verify profile.', examples: [true] })
      .exactOptional(),
    vsms_enabled: z
      .boolean()
      .meta({ description: 'Enables VSMS for the Verify profile.', examples: [true] })
      .exactOptional(),
  })
  .meta({ ref: 'CreateVerifyProfileSMSRequest' })

export type CreateVerifyProfileSMSRequest = z.infer<typeof CreateVerifyProfileSMSRequestSchema>

export const CreateVerifyProfileWhatsappRequestSchema = z
  .object({
    app_name: z
      .string()
      .meta({
        description:
          'The name that identifies the application requesting 2fa in the verification message.',
        examples: ['Example Secure App'],
      })
      .exactOptional(),
    default_verification_timeout_secs: z
      .int()
      .meta({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      })
      .exactOptional(),
  })
  .meta({ ref: 'CreateVerifyProfileWhatsappRequest' })

export type CreateVerifyProfileWhatsappRequest = z.infer<
  typeof CreateVerifyProfileWhatsappRequestSchema
>

export const DocumentSchema = z
  .object({
    caption: z
      .string()
      .meta({ description: 'Describes the specified media.', examples: ['My cool media!'] })
      .exactOptional(),
    filename: z
      .string()
      .meta({
        description: 'Describes the filename for the specific document.',
        examples: ['example.pdf'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The media object ID returned when the media is successfully uploaded to the media endpoint.',
        examples: ['f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68'],
      })
      .exactOptional(),
    link: z
      .string()
      .meta({
        description:
          'The protocol and URL of the media to be sent. Use only with HTTP/HTTPS URLs. Either id or link must be provided, not both.',
        examples: ['http://www.example.com/file'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'The media object containing a document reference',
    examples: [
      {
        caption: 'Very important document',
        filename: 'example.pdf',
        id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68',
      },
    ],
  })
  .meta({ ref: 'Document' })

export type Document = z.infer<typeof DocumentSchema>

export const LanguageSchema = z
  .object({
    code: z
      .string()
      .meta({
        description:
          'The code of the language or locale to use — Accepts both language and language_locale formats (e.g., en and en_US).',
      }),
    policy: z
      .enum(['fallback', 'deterministic'])
      .meta({ description: 'The language policy the message should follow' }),
  })
  .meta({ examples: [{ code: 'en', policy: 'deterministic' }] })
  .meta({ ref: 'Language' })

export type Language = z.infer<typeof LanguageSchema>

export const CurrencySchema = z
  .object({
    amount_1000: z.int32(),
    currency_code: z.string(),
    fallback_value: z.string().exactOptional(),
  })
  .meta({ description: '', examples: [{ amount_1000: 100990, currency_code: 'USD' }] })
  .meta({ ref: 'Currency' })

export type Currency = z.infer<typeof CurrencySchema>

export const DateTimeComponentSchema = z
  .object({
    day_of_month: z.int32().meta({ description: 'The day of month' }).exactOptional(),
    day_of_week: z
      .union([
        z.literal(1),
        z.literal(2),
        z.literal(3),
        z.literal(4),
        z.literal(5),
        z.literal(6),
        z.literal(7),
      ])
      .meta({
        description:
          'Both strings and numbers are accepted. If different from the value derived from the date (if specified), use the derived value.',
      })
      .exactOptional(),
    hour: z.int32().meta({ description: 'The hour' }).exactOptional(),
    minute: z.int32().meta({ description: 'The minute' }).exactOptional(),
    month: z.int32().meta({ description: 'The month' }).exactOptional(),
    year: z.int32().meta({ description: 'The year' }).exactOptional(),
  })
  .meta({
    description: 'Date/time by component',
    examples: [{ day_of_month: 25, day_of_week: 5, hour: 15, minute: 33, month: 2, year: 1977 }],
  })
  .meta({ ref: 'DateTimeComponent' })

export type DateTimeComponent = z.infer<typeof DateTimeComponentSchema>

export const DateTimeUnixEpochSchema = z
  .object({
    timestamp: z.int32().meta({ description: 'Epoch timestamp in seconds' }).exactOptional(),
  })
  .meta({ description: 'Date/time by Unix epoch', examples: [{ timestamp: 123456789 }] })
  .meta({ ref: 'DateTimeUnixEpoch' })

export type DateTimeUnixEpoch = z.infer<typeof DateTimeUnixEpochSchema>

export const DateTimeObjectSchema = z
  .object({
    component: DateTimeComponentSchema.exactOptional(),
    unix_epoch: DateTimeUnixEpochSchema.exactOptional(),
  })
  .meta({
    description:
      'The Whatsapp Business API Client will attempt to format the date/time based on a specified localization.',
    examples: [
      {
        component: { day_of_month: 25, day_of_week: 5, hour: 15, minute: 33, month: 2, year: 1977 },
      },
    ],
  })
  .meta({ ref: 'DateTimeObject' })

export type DateTimeObject = z.infer<typeof DateTimeObjectSchema>

export const LocalizableParamSchema = z
  .object({
    currency: CurrencySchema.exactOptional(),
    date_time: DateTimeObjectSchema.exactOptional(),
    default: z.string().meta({ description: 'Default text if localization fails' }),
  })
  .meta({ examples: [{ default: '<param value>' }] })
  .meta({ ref: 'LocalizableParam' })

export type LocalizableParam = z.infer<typeof LocalizableParamSchema>

export const HsmSchema = z
  .object({
    element_name: z
      .string()
      .meta({
        description: 'The element name that indicates which template to use within the namespace',
      }),
    language: LanguageSchema,
    localizable_params: z
      .array(LocalizableParamSchema)
      .meta({
        description: 'This field is an array of values to apply to variables in the template',
      }),
    namespace: z.string().meta({ description: 'The namespace that will be used' }),
  })
  .meta({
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
  })
  .meta({ ref: 'Hsm' })

export type Hsm = z.infer<typeof HsmSchema>

export const ImageSchema = z
  .object({
    caption: z
      .string()
      .meta({ description: 'Describes the specified media.', examples: ['My cool media!'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The media object ID returned when the media is successfully uploaded to the media endpoint.',
        examples: ['f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68'],
      })
      .exactOptional(),
    link: z
      .string()
      .meta({
        description:
          'The protocol and URL of the media to be sent. Use only with HTTP/HTTPS URLs. Either id or link must be provided, not both.',
        examples: ['http://www.example.com/file'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'The media object containing an image',
    examples: [{ caption: 'My cool media!', id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' }],
  })
  .meta({ ref: 'Image' })

export type Image = z.infer<typeof ImageSchema>

export const LocationSchema = z
  .object({
    address: z
      .string()
      .meta({ description: 'Address of the location. Only displayed if name is present.' }),
    latitude: z.string().meta({ description: 'Latitude of the location' }),
    longitude: z.string().meta({ description: 'Longitude of the location' }),
    name: z.string().meta({ description: 'Name of the location' }),
  })
  .meta({
    examples: [
      {
        address: "<Location's Address>",
        latitude: '<Latitude>',
        longitude: '<Longitude>',
        name: '<Location Name>',
      },
    ],
  })
  .meta({ ref: 'Location' })

export type Location = z.infer<typeof LocationSchema>

export const VideoSchema = z
  .object({
    caption: z
      .string()
      .meta({ description: 'Describes the specified media.', examples: ['My cool media!'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The media object ID returned when the media is successfully uploaded to the media endpoint.',
        examples: ['f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68'],
      })
      .exactOptional(),
    link: z
      .string()
      .meta({
        description:
          'The protocol and URL of the media to be sent. Use only with HTTP/HTTPS URLs. Either id or link must be provided, not both.',
        examples: ['http://www.example.com/file'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'The media object containing a video',
    examples: [{ caption: 'My cool media!', id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68' }],
  })
  .meta({ ref: 'Video' })

export type Video = z.infer<typeof VideoSchema>

export const TemplateParametersSchema = z
  .array(
    z
      .object({
        currency: CurrencySchema.exactOptional(),
        date_time: DateTimeObjectSchema.exactOptional(),
        document: DocumentSchema.exactOptional(),
        image: ImageSchema.exactOptional(),
        text: z.string().exactOptional(),
        type: z
          .enum(['text', 'currency', 'date_time', 'image', 'document', 'video'])
          .meta({ description: 'Describes the parameter type.' }),
        video: VideoSchema.exactOptional(),
      })
      .meta({ description: 'Array containing the content of the message.' }),
  )
  .meta({ ref: 'TemplateParameters' })

export type TemplateParameters = z.infer<typeof TemplateParametersSchema>

export const TemplateComponentsSchema = z
  .array(
    z
      .object({
        parameters: TemplateParametersSchema.exactOptional(),
        type: z
          .enum(['header', 'body', 'footer'])
          .meta({ description: 'Describes the component type.' }),
      })
      .meta({ description: '' }),
  )
  .meta({ ref: 'TemplateComponents' })

export type TemplateComponents = z.infer<typeof TemplateComponentsSchema>

export const TemplateSchema = z
  .object({
    components: TemplateComponentsSchema.exactOptional(),
    language: LanguageSchema,
    name: z.string().meta({ description: 'Name of the template.' }),
    namespace: z
      .string()
      .meta({
        description:
          'Namespace of the template. This must be the namespace associated with the WhatsApp business account that owns the phone number associated with the current WhatsApp Business API client or the message fails to send.',
      }),
  })
  .meta({ ref: 'Template' })

export type Template = z.infer<typeof TemplateSchema>

export const TextSchema = z
  .object({ body: z.string() })
  .meta({ examples: [{ body: '<Message Text>' }] })
  .meta({ ref: 'Text' })

export type Text = z.infer<typeof TextSchema>

export const MessageTypeSchema = z
  .enum([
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
  ])
  .default('text')
  .meta({ description: 'type of the message' })
  .meta({ ref: 'MessageType' })

export type MessageType = z.infer<typeof MessageTypeSchema>

export const CreateWhatsAppMessageRequestSchema = z
  .object({
    audio: AudioSchema.exactOptional(),
    contacts: z.array(ContactSchema).meta({ description: '' }).exactOptional(),
    document: DocumentSchema.exactOptional(),
    hsm: HsmSchema.exactOptional(),
    image: ImageSchema.exactOptional(),
    location: LocationSchema.exactOptional(),
    preview_url: z
      .boolean()
      .meta({
        description:
          'Specifying preview_url in the request is optional when not including a URL in your message.\nTo include a URL preview, set preview_url to true in the message body and make sure the URL begins with http:// or https://.',
      })
      .exactOptional(),
    template: TemplateSchema.exactOptional(),
    text: TextSchema.exactOptional(),
    to: z
      .string()
      .meta({ description: 'The WhatsApp ID (phone number) returned from contacts endpoint.' }),
    type: MessageTypeSchema.exactOptional(),
    video: VideoSchema.exactOptional(),
    whatsapp_user_id: z.string().meta({ description: "The sender's WhatsApp ID." }),
  })
  .meta({
    examples: [
      {
        preview_url: true,
        text: { body: 'Check out this site: http://www.telnyx.com' },
        to: '15125557878',
        type: 'text',
      },
    ],
  })
  .meta({ ref: 'CreateWhatsAppMessageRequest' })

export type CreateWhatsAppMessageRequest = z.infer<typeof CreateWhatsAppMessageRequestSchema>

export const CreatedAtSchema = z
  .string()
  .meta({
    description: 'ISO 8601 formatted date indicating when the resource was created.',
    examples: ['2020-02-02T22:25:27.521Z'],
  })
  .meta({ ref: 'CreatedAt' })

export type CreatedAt = z.infer<typeof CreatedAtSchema>

export const CredentialConnectionSchema = z
  .object({
    active: z.boolean().meta({ description: 'Defaults to true' }).exactOptional(),
    anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
    connection_name: z.string().exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO-8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    default_on_hold_comfort_noise_enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
      })
      .exactOptional(),
    dtmf_type: DtmfTypeSchema.exactOptional(),
    encode_contact_header_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
      })
      .exactOptional(),
    encrypted_media: EncryptedMediaSchema.exactOptional(),
    id: z
      .string()
      .meta({ description: 'Identifies the type of resource.', examples: ['1293384261075731499'] })
      .exactOptional(),
    inbound: CredentialInboundSchema.exactOptional(),
    onnet_t38_passthrough_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
      })
      .exactOptional(),
    outbound: CredentialOutboundSchema.exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
        examples: ['my123secure456password789'],
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['credential_connection'],
      })
      .exactOptional(),
    rtcp_settings: ConnectionRtcpSettingsSchema.exactOptional(),
    sip_uri_calling_preference: z
      .enum(['disabled', 'unrestricted', 'internal'])
      .meta({
        description:
          'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
        examples: ['disabled'],
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO-8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    user_name: z
      .string()
      .meta({
        description:
          'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
        examples: ['myusername123'],
      })
      .exactOptional(),
    webhook_api_version: z
      .enum(['1', '2'])
      .default('1')
      .meta({
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
      })
      .exactOptional(),
    webhook_event_failover_url: z
      .url()
      .nullable()
      .default('')
      .meta({
        description:
          "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
        examples: ['https://failover.example.com'],
      })
      .exactOptional(),
    webhook_event_url: z
      .url()
      .meta({
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        examples: ['https://example.com'],
      })
      .exactOptional(),
    webhook_timeout_secs: z
      .int()
      .min(0)
      .max(30)
      .nullable()
      .default(null)
      .meta({
        description: 'Specifies how many seconds to wait before timing out a webhook.',
        examples: [25],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CredentialConnection' })

export type CredentialConnection = z.infer<typeof CredentialConnectionSchema>

export const CsvDownloadSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Identifies the resource.',
        examples: ['42587e44-3a3e-46de-9255-0c9a7a1d1ec7'],
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['csv_download'],
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['pending', 'complete', 'failed', 'expired'])
      .default('pending')
      .meta({
        description:
          'Indicates the completion level of the CSV report. Only complete CSV download requests will be able to be retrieved.',
        examples: ['pending'],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The URL at which the CSV file can be retrieved.',
        examples: ['https://www.telnyx.com/sample/42587e44-3a3e-46de-9255-0c9a7a1d1ec7'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        id: '42587e44-3a3e-46de-9255-0c9a7a1d1ec7',
        record_type: 'csv_download',
        status: 'pending',
        url: 'https://www.telnyx.com/sample/42587e44-3a3e-46de-9255-0c9a7a1d1ec7',
      },
    ],
  })
  .meta({ ref: 'CsvDownload' })

export type CsvDownload = z.infer<typeof CsvDownloadSchema>

export const MessageDetailRecordSchema = z
  .object({
    carrier: z
      .string()
      .meta({
        description: 'Country-specific carrier used to send or receive the message',
        examples: ['T-Mobile USA'],
      })
      .exactOptional(),
    carrier_fee: z
      .string()
      .meta({
        description:
          'Fee charged by certain carriers in order to deliver certain message types. Telnyx passes this fee on to the customer according to our pricing table',
        examples: ['0.003'],
      })
      .exactOptional(),
    cld: z
      .string()
      .meta({
        description: 'The recipient of the message (to parameter in the Messaging API)',
        examples: ['+1555123456'],
      })
      .exactOptional(),
    cli: z
      .string()
      .meta({
        description:
          'The sender of the message (from parameter in the Messaging API). For Alphanumeric ID messages, this is the sender ID value',
        examples: ['+1555123456'],
      })
      .exactOptional(),
    completed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Message completion time', examples: ['2020-07-01T00:00:00Z'] })
      .exactOptional(),
    cost: z
      .string()
      .meta({
        description: 'Amount, in the user currency, for the Telnyx billing cost',
        examples: ['0.003'],
      })
      .exactOptional(),
    country_code: z
      .string()
      .meta({
        description:
          'Two-letter representation of the country of the cld property using the ISO 3166-1 alpha-2 format',
        examples: ['US'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Message creation time', examples: ['2020-07-01T00:00:00Z'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'Telnyx account currency used to describe monetary values, including billing cost',
        examples: ['USD'],
      })
      .exactOptional(),
    delivery_status: z
      .string()
      .meta({
        description: 'Final webhook delivery status',
        examples: ['success: webhook succeeded'],
      })
      .exactOptional(),
    delivery_status_failover_url: z
      .string()
      .meta({
        description:
          'Failover customer-provided URL which Telnyx posts delivery status webhooks to',
        examples: ['https://api.example.com/sms/telnyx/inbound'],
      })
      .exactOptional(),
    delivery_status_webhook_url: z
      .string()
      .meta({
        description: 'Primary customer-provided URL which Telnyx posts delivery status webhooks to',
        examples: ['https://api.example.com/sms/telnyx/inbound'],
      })
      .exactOptional(),
    direction: z
      .enum(['inbound', 'outbound'])
      .meta({
        description:
          "Logical direction of the message from the Telnyx customer's perspective. It's inbound when the Telnyx customer receives the message, or outbound otherwise",
        examples: ['outbound'],
      })
      .exactOptional(),
    errors: z
      .array(z.string().meta({ examples: ['40001'] }))
      .meta({ description: 'Telnyx API error codes returned by the Telnyx gateway' })
      .exactOptional(),
    fteu: z
      .boolean()
      .meta({
        description: 'Indicates whether this is a Free-To-End-User (FTEU) short code message',
        examples: [false],
      })
      .exactOptional(),
    mcc: z
      .string()
      .meta({
        description:
          'Mobile country code. Only available for certain products, such as Global Outbound-Only from Alphanumeric Sender ID',
        examples: ['204'],
      })
      .exactOptional(),
    message_type: z
      .enum(['SMS', 'MMS', 'RCS'])
      .meta({
        description:
          'Describes the Messaging service used to send the message. Available services are: Short Message Service (SMS), Multimedia Messaging Service (MMS), and Rich Communication Services (RCS)',
        examples: ['SMS'],
      })
      .exactOptional(),
    mnc: z
      .string()
      .meta({
        description:
          'Mobile network code. Only available for certain products, such as Global Outbound-Only from Alphanumeric Sender ID',
        examples: ['01'],
      })
      .exactOptional(),
    on_net: z
      .boolean()
      .meta({
        description: 'Indicates whether both sender and recipient numbers are Telnyx-managed',
        examples: [true],
      })
      .exactOptional(),
    parts: z
      .int()
      .meta({
        description:
          'Number of message parts. The message is broken down in multiple parts when its length surpasses the limit of 160 characters',
        examples: [2],
      })
      .exactOptional(),
    profile_id: z
      .string()
      .meta({
        description:
          'Unique identifier of the Messaging Profile used to send or receive the message',
        examples: ['30ef55db-c4a2-4c4a-9804-a68077973d07'],
      })
      .exactOptional(),
    profile_name: z
      .string()
      .meta({
        description: 'Name of the Messaging Profile used to send or receive the message',
        examples: ['My Messaging Profile'],
      })
      .exactOptional(),
    rate: z
      .string()
      .meta({
        description: 'Currency amount per billing unit used to calculate the Telnyx billing cost',
        examples: ['0.003'],
      })
      .exactOptional(),
    record_type: z
      .string()
      .default('message_detail_record')
      .meta({ description: 'Identifies the record schema', examples: ['message_detail_record'] }),
    sent_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time when the message was sent', examples: ['2020-07-01T00:00:00Z'] })
      .exactOptional(),
    source_country_code: z
      .string()
      .meta({
        description:
          'Two-letter representation of the country of the cli property using the ISO 3166-1 alpha-2 format',
        examples: ['US'],
      })
      .exactOptional(),
    status: z
      .enum([
        'gw_timeout',
        'delivered',
        'dlr_unconfirmed',
        'dlr_timeout',
        'received',
        'gw_reject',
        'failed',
      ])
      .meta({
        description: 'Final status of the message after the delivery attempt',
        examples: ['delivered'],
      })
      .exactOptional(),
    tags: z
      .string()
      .meta({
        description:
          'Comma-separated tags assigned to the Telnyx number associated with the message',
        examples: ['tag1,tag2,tag3'],
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Message updated time', examples: ['2020-07-01T00:00:00Z'] })
      .exactOptional(),
    user_id: z
      .string()
      .meta({
        description: 'Identifier of the Telnyx account who owns the message',
        examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'],
      })
      .exactOptional(),
    uuid: z
      .string()
      .meta({
        description: 'Unique identifier of the message',
        examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'MessageDetailRecord' })

export type MessageDetailRecord = z.infer<typeof MessageDetailRecordSchema>

export const DetailRecordSchema = z
  .xor([
    z.intersection(
      MessageDetailRecordSchema,
      z.object({ record_type: z.literal('MessageDetailRecord') }),
    ),
    z.intersection(
      ConferenceDetailRecordSchema,
      z.object({ record_type: z.literal('ConferenceDetailRecord') }),
    ),
    z.intersection(
      ConferenceParticipantDetailRecordSchema,
      z.object({ record_type: z.literal('ConferenceParticipantDetailRecord') }),
    ),
  ])
  .meta({
    description:
      'An object following one of the schemas published in https://developers.telnyx.com/docs/api/v2/detail-records',
  })
  .meta({ ref: 'DetailRecord' })

export type DetailRecord = z.infer<typeof DetailRecordSchema>

export const PaginationMetaSchema = z
  .object({
    page_number: z
      .int()
      .meta({ examples: [2] })
      .exactOptional(),
    page_size: z
      .int()
      .meta({ examples: [25] })
      .exactOptional(),
    total_pages: z
      .int()
      .meta({ examples: [3] })
      .exactOptional(),
    total_results: z
      .int()
      .meta({ examples: [55] })
      .exactOptional(),
  })
  .meta({ ref: 'PaginationMeta' })

export type PaginationMeta = z.infer<typeof PaginationMetaSchema>

export const DetailRecordsSearchResponseSchema = z
  .object({
    data: z.array(DetailRecordSchema).exactOptional(),
    meta: PaginationMetaSchema.exactOptional(),
  })
  .meta({ ref: 'DetailRecordsSearchResponse' })

export type DetailRecordsSearchResponse = z.infer<typeof DetailRecordsSearchResponseSchema>

export const DirectionSchema = z.enum(['INBOUND', 'OUTBOUND']).meta({ ref: 'Direction' })

export type Direction = z.infer<typeof DirectionSchema>

export const DocReqsRequirementTypeSchema = z
  .object({
    acceptance_criteria: z
      .object({
        locality_limit: z
          .string()
          .meta({
            description: 'Specifies geography-based acceptance criteria',
            examples: ['Issued by the same country that the phone number belongs to'],
            readOnly: false,
          })
          .exactOptional(),
        time_limit: z
          .string()
          .meta({
            description: 'Specifies time-based acceptance criteria',
            examples: ['Current and not expired'],
            readOnly: false,
          })
          .exactOptional(),
      })
      .meta({ description: 'Specifies objective criteria for acceptance' })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2021-04-09T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Describes the requirement type',
        examples: [
          'Proves the customer has a physical address in the same locality as the phone number',
        ],
        readOnly: false,
      })
      .exactOptional(),
    example: z
      .string()
      .meta({
        description: 'Provides one or more examples of acceptable documents',
        examples: ['Utility bill, internet bill, phone bill, or lease'],
        readOnly: false,
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the associated document',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'A short descriptive name for this requirement_type',
        examples: ['Proof of Address'],
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource',
        examples: ['requirement_type'],
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .enum(['document', 'address', 'textual'])
      .meta({
        description: 'Defines the type of this requirement type',
        examples: ['document'],
        readOnly: false,
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was last updated.',
        examples: ['2021-04-12T20:20:20.020Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'DocReqsRequirementType' })

export type DocReqsRequirementType = z.infer<typeof DocReqsRequirementTypeSchema>

export const DocReqsRequirementSchema = z
  .object({
    action: z
      .enum(['both', 'ordering', 'porting'])
      .meta({
        description: 'Indicates whether this requirement applies to ordering, porting, or both',
        examples: ['ordering'],
        readOnly: false,
      })
      .exactOptional(),
    country_code: z
      .string()
      .meta({
        description:
          'The 2-character (ISO 3166-1 alpha-2) country code where this requirement applies',
        examples: ['FR'],
        readOnly: false,
      })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2021-04-09T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the associated document',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      })
      .exactOptional(),
    locality: z
      .string()
      .meta({
        description: 'The locality where this requirement applies',
        examples: ['Nice'],
        readOnly: false,
      })
      .exactOptional(),
    phone_number_type: z
      .enum(['local', 'national', 'toll_free'])
      .meta({
        description:
          'Indicates the phone_number_type this requirement applies to. Leave blank if this requirement applies to all number_types.',
        examples: ['local'],
        readOnly: false,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['requirement'],
        readOnly: true,
      })
      .exactOptional(),
    requirements_types: z
      .array(DocReqsRequirementTypeSchema)
      .meta({
        description: 'Lists the requirement types necessary to fulfill this requirement',
        readOnly: true,
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was last updated.',
        examples: ['2021-04-12T20:20:20.020Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'DocReqsRequirement' })

export type DocReqsRequirement = z.infer<typeof DocReqsRequirementSchema>

export const DocReqsRequirementListSchema = z
  .array(DocReqsRequirementSchema)
  .meta({ ref: 'DocReqsRequirementList' })

export type DocReqsRequirementList = z.infer<typeof DocReqsRequirementListSchema>

export const DocReqsRequirementTypeListSchema = z
  .array(DocReqsRequirementTypeSchema)
  .meta({ ref: 'DocReqsRequirementTypeList' })

export type DocReqsRequirementTypeList = z.infer<typeof DocReqsRequirementTypeListSchema>

export const DocServiceRecordSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['sample_record_type'],
        readOnly: true,
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'DocServiceRecord' })

export type DocServiceRecord = z.infer<typeof DocServiceRecordSchema>

export const DocServiceDocumentSchema = z
  .intersection(
    DocServiceRecordSchema,
    z.object({
      content_type: z
        .string()
        .meta({
          description: "The document's content_type.",
          examples: ['application/pdf'],
          readOnly: true,
        })
        .exactOptional(),
      filename: z
        .string()
        .meta({ description: 'The filename of the document.', examples: ['test-document.pdf'] })
        .exactOptional(),
      record_type: z
        .string()
        .meta({
          description: 'Identifies the type of the resource.',
          examples: ['document'],
          readOnly: true,
        })
        .exactOptional(),
      sha256: z
        .string()
        .meta({
          description: "The document's SHA256 hash provided for optional verification purposes.",
          examples: ['08a96c641c3a74e44eb59afb61a24f2cb9f4d7188748e76ba4bb5edfa3cb7d1c'],
          readOnly: true,
        })
        .exactOptional(),
      size: z
        .object({
          amount: z
            .int()
            .meta({ description: 'The number of bytes', examples: [123456], readOnly: true })
            .exactOptional(),
          unit: z
            .string()
            .meta({ description: 'Identifies the unit', examples: ['bytes'], readOnly: true })
            .exactOptional(),
        })
        .meta({ description: "Indicates the document's filesize", readOnly: true })
        .exactOptional(),
      status: z
        .enum(['pending', 'verified', 'denied'])
        .meta({
          description: 'Indicates the current document reviewing status',
          examples: ['pending'],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'DocServiceDocument' })

export type DocServiceDocument = z.infer<typeof DocServiceDocumentSchema>

export const DocServiceDocumentLinkSchema = z
  .intersection(
    DocServiceRecordSchema,
    z.object({
      document_id: z
        .uuid()
        .meta({
          description: 'Identifies the associated document.',
          examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          readOnly: true,
        })
        .exactOptional(),
      linked_record_type: z
        .string()
        .meta({
          description: "The linked resource's record type.",
          examples: ['porting_order'],
          readOnly: true,
        })
        .exactOptional(),
      linked_resource_id: z
        .string()
        .meta({
          description: 'Identifies the linked resource.',
          examples: ['132091b4-442b-4a2a-b87f-61e707e46d54'],
          readOnly: true,
        })
        .exactOptional(),
      record_type: z
        .string()
        .meta({
          description: 'Identifies the type of the resource.',
          examples: ['document_link'],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'DocServiceDocumentLink' })

export type DocServiceDocumentLink = z.infer<typeof DocServiceDocumentLinkSchema>

export const DownlinkDataSchema = z
  .object({
    amount: z
      .number()
      .meta({ description: 'Downlink data', examples: [1] })
      .exactOptional(),
    unit: z
      .enum(['B', 'KB', 'MB'])
      .default('MB')
      .meta({ description: 'Transmission unit' })
      .exactOptional(),
  })
  .meta({ ref: 'DownlinkData' })

export type DownlinkData = z.infer<typeof DownlinkDataSchema>

export const EmergencySettingsSchema = z
  .object({
    emergency_address_id: z
      .string()
      .meta({ description: 'Identifies the address to be used with emergency services.' })
      .exactOptional(),
    emergency_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Allows you to enable or disable emergency services on the phone number. In order to enable emergency services, you must also set an emergency_address_id.',
      })
      .exactOptional(),
    emergency_status: z
      .enum(['disabled', 'active', 'provisioning', 'deprovisioning'])
      .default('disabled')
      .meta({ description: 'Represents the state of the number regarding emergency activation.' })
      .exactOptional(),
  })
  .meta({
    description: 'The emergency services settings for a phone number.',
    examples: [{ emergency_address_id: '1315261609962112019', emergency_enabled: true }],
  })
  .meta({ ref: 'EmergencySettings' })

export type EmergencySettings = z.infer<typeof EmergencySettingsSchema>

export const EnqueueRequestSchema = z
  .object({
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
    max_size: z
      .int()
      .default(100)
      .meta({
        description:
          "The maximum number of calls allowed in the queue at a given time. Can't be modified for an existing queue.",
        examples: [200],
      })
      .exactOptional(),
    max_wait_time_secs: z
      .int()
      .meta({
        description: 'The number of seconds after which the call will be removed from the queue.',
        examples: [600],
      })
      .exactOptional(),
    queue_name: z
      .string()
      .meta({
        description:
          "The name of the queue the call should be put in. If a queue with a given name doesn't exist yet it will be created.",
        examples: ['tier_1_support'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        max_size: 20,
        max_wait_time_secs: 600,
        queue: 'support',
      },
    ],
  })
  .meta({ ref: 'EnqueueRequest' })

export type EnqueueRequest = z.infer<typeof EnqueueRequestSchema>

export const ErrorSchema = z
  .object({
    code: z.string(),
    detail: z.string().exactOptional(),
    meta: z.object({}).exactOptional(),
    source: z
      .object({
        parameter: z
          .string()
          .meta({ description: 'Indicates which query parameter caused the error.' })
          .exactOptional(),
        pointer: z
          .string()
          .meta({ description: 'JSON pointer (RFC6901) to the offending entity.' })
          .exactOptional(),
      })
      .exactOptional(),
    title: z.string(),
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const ErrorSourceSchema = z
  .object({
    parameter: z
      .string()
      .meta({ description: 'Indicates which query parameter caused the error.' })
      .exactOptional(),
    pointer: z
      .string()
      .meta({ description: 'JSON pointer (RFC6901) to the offending entity.' })
      .exactOptional(),
  })
  .meta({ ref: 'ErrorSource' })

export type ErrorSource = z.infer<typeof ErrorSourceSchema>

export const ErrorsSchema = z
  .object({ errors: z.array(ErrorSchema).exactOptional() })
  .meta({ ref: 'Errors' })

export type Errors = z.infer<typeof ErrorsSchema>

export const MessageCostSchema = z
  .object({
    amount: z
      .number()
      .meta({ description: 'Final cost. Cost is calculated as rate * parts', examples: [0.1] })
      .exactOptional(),
    currency: CurrencySchema.exactOptional(),
  })
  .meta({ ref: 'MessageCost' })

export type MessageCost = z.infer<typeof MessageCostSchema>

export const PassThroughFeeSchema = z
  .object({
    amount: z
      .number()
      .meta({ description: 'Normalized carrier pass through fee', examples: [0.1] })
      .exactOptional(),
    currency: CurrencySchema.exactOptional(),
  })
  .meta({ ref: 'PassThroughFee' })

export type PassThroughFee = z.infer<typeof PassThroughFeeSchema>

export const ProductSchema = z
  .enum(['LONG_CODE', 'SHORT_CODE', 'SHORT_CODE_FTEU', 'TOLL_FREE', 'ALPHANUMERIC_ID', 'RCS'])
  .meta({ description: 'Used product', examples: ['LONG_CODE'] })
  .meta({ ref: 'Product' })

export type Product = z.infer<typeof ProductSchema>

export const MessageRateSchema = z
  .object({
    amount: z
      .number()
      .meta({ description: 'Rate applied to the message', examples: [0.1] })
      .exactOptional(),
    currency: CurrencySchema.exactOptional(),
  })
  .meta({ ref: 'MessageRate' })

export type MessageRate = z.infer<typeof MessageRateSchema>

export const MessageStatusSchema = z
  .enum([
    'GW_TIMEOUT',
    'DELIVERED',
    'DLR_UNCONFIRMED',
    'DLR_TIMEOUT',
    'RECEIVED',
    'GW_REJECT',
    'FAILED',
  ])
  .meta({ description: 'Message status', examples: ['DELIVERED'] })
  .meta({ ref: 'MessageStatus' })

export type MessageStatus = z.infer<typeof MessageStatusSchema>

export const ExternalMessageDetailRecordDtoSchema = z
  .object({
    cld: z
      .string()
      .meta({
        description: 'The destination number for a call, or the callee',
        examples: ['+1555123456'],
      })
      .exactOptional(),
    cli: z
      .string()
      .meta({
        description: 'The number associated with the person initiating the call, or the caller',
        examples: ['+1555123456'],
      })
      .exactOptional(),
    cost: MessageCostSchema.exactOptional(),
    country_iso: z
      .string()
      .meta({ description: 'Cld number ISO country code.', examples: ['US'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Message sent time', examples: ['2020-07-01T00:00:00-06:00'] })
      .exactOptional(),
    direction: DirectionSchema.exactOptional(),
    errors: z
      .object({ empty: z.boolean().exactOptional() })
      .meta({
        description: 'Error returned by the gateway in case sending of message failed.',
        examples: ['US'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Message id', examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] })
      .exactOptional(),
    mcc: z
      .string()
      .meta({ description: 'Mobile country code.', examples: ['204'] })
      .exactOptional(),
    message_type: MessageTypeSchema.exactOptional(),
    mnc: z
      .string()
      .meta({ description: 'Mobile network code.', examples: ['01'] })
      .exactOptional(),
    normalized_carrier: z
      .string()
      .meta({ description: 'Cld carrier.', examples: ['T-Mobile'] })
      .exactOptional(),
    outbound_profile_id: z
      .string()
      .meta({
        description:
          'Configured profile id. New profiles can be created and configured on Telnyx portal',
        examples: ['30ef55db-c4a2-4c4a-9804-a68077973d07'],
      })
      .exactOptional(),
    outbound_profile_name: z
      .string()
      .meta({
        description:
          'Configured profile name. New profiles can be created and configured on Telnyx portal',
        examples: ['configured-profile-name'],
      })
      .exactOptional(),
    parts: z
      .int()
      .meta({
        description:
          'Number of parts this message has. Max number of character is 160. If message contains more characters then that it will be broken down in multiple parts',
        examples: [2],
      })
      .exactOptional(),
    pass_through_fee: PassThroughFeeSchema.exactOptional(),
    product: ProductSchema.exactOptional(),
    rate: MessageRateSchema.exactOptional(),
    record_type: z
      .string()
      .default('message_detail_record')
      .meta({ examples: ['message_detail_record'] })
      .exactOptional(),
    status: MessageStatusSchema.exactOptional(),
    tags: z
      .string()
      .meta({ description: 'User tag.', examples: ['tag1'] })
      .exactOptional(),
  })
  .meta({ ref: 'ExternalMessageDetailRecordDto' })

export type ExternalMessageDetailRecordDto = z.infer<typeof ExternalMessageDetailRecordDtoSchema>

export const WirelessCostSchema = z
  .object({
    amount: z
      .string()
      .meta({ description: 'Final cost. Cost is calculated as rate * unit', examples: [0.1] })
      .exactOptional(),
    currency: z
      .enum(['AUD', 'CAD', 'EUR', 'GBP', 'USD'])
      .meta({ description: 'Currency of the rate and cost', examples: ['USD'] })
      .exactOptional(),
  })
  .meta({ ref: 'WirelessCost' })

export type WirelessCost = z.infer<typeof WirelessCostSchema>

export const WirelessRateSchema = z
  .object({
    amount: z
      .string()
      .meta({ description: 'Rate from which cost is calculated', examples: [0.1] })
      .exactOptional(),
    currency: z
      .enum(['AUD', 'CAD', 'EUR', 'GBP', 'USD'])
      .meta({ description: 'Currency of the rate and cost', examples: ['USD'] })
      .exactOptional(),
  })
  .meta({ ref: 'WirelessRate' })

export type WirelessRate = z.infer<typeof WirelessRateSchema>

export const UplinkDataSchema = z
  .object({
    amount: z
      .number()
      .meta({ description: 'Uplink data', examples: [1] })
      .exactOptional(),
    unit: z
      .enum(['B', 'KB', 'MB'])
      .default('MB')
      .meta({ description: 'Transmission unit' })
      .exactOptional(),
  })
  .meta({ ref: 'UplinkData' })

export type UplinkData = z.infer<typeof UplinkDataSchema>

export const ExternalWdrDetailRecordDtoSchema = z
  .object({
    cost: WirelessCostSchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Record created time', examples: ['2020-07-01T00:00:00-06:00'] })
      .exactOptional(),
    downlink_data: DownlinkDataSchema.exactOptional(),
    duration_seconds: z
      .number()
      .meta({ description: 'Session duration in seconds.', examples: [1] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'WDR id', examples: ['3ca7bd3d-7d82-4e07-9df4-009123068320'] })
      .exactOptional(),
    imsi: z
      .string()
      .meta({ description: 'International mobile subscriber identity', examples: ['123'] })
      .exactOptional(),
    mcc: z
      .string()
      .meta({ description: 'Mobile country code.', examples: ['204'] })
      .exactOptional(),
    mnc: z
      .string()
      .meta({ description: 'Mobile network code.', examples: ['01'] })
      .exactOptional(),
    phone_number: z
      .string()
      .meta({ description: 'Phone number', examples: ['+12345678910'] })
      .exactOptional(),
    rate: WirelessRateSchema.exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['wdr'] })
      .exactOptional(),
    sim_card_id: z
      .string()
      .meta({
        description: 'Sim card unique identifier',
        examples: ['877f80a6-e5b2-4687-9a04-88076265720f'],
      })
      .exactOptional(),
    sim_group_id: z
      .string()
      .meta({
        description: 'Sim group unique identifier',
        examples: ['f05a189f-7c46-4531-ac56-1460dc465a42'],
      })
      .exactOptional(),
    sim_group_name: z
      .string()
      .meta({ description: 'Defined sim group name', examples: ['sim name'] })
      .exactOptional(),
    uplink_data: UplinkDataSchema.exactOptional(),
  })
  .meta({ ref: 'ExternalWdrDetailRecordDto' })

export type ExternalWdrDetailRecordDto = z.infer<typeof ExternalWdrDetailRecordDtoSchema>

export const ExternalWdrGetDetailResponseSchema = z
  .object({
    data: z.array(ExternalWdrDetailRecordDtoSchema).exactOptional(),
    meta: PaginationMetaSchema.exactOptional(),
  })
  .meta({ ref: 'ExternalWdrGetDetailResponse' })

export type ExternalWdrGetDetailResponse = z.infer<typeof ExternalWdrGetDetailResponseSchema>

export const FaxSchema = z
  .object({
    connection_id: z
      .string()
      .meta({ description: 'The connection ID to send the fax with.', examples: ['234423'] })
      .exactOptional(),
    created_at: z
      .string()
      .meta({ description: 'ISO 8601 timestamp when resource was created' })
      .exactOptional(),
    direction: z
      .enum(['inbound', 'outbound'])
      .meta({ description: 'The direction of the fax.', examples: ['outbound'] })
      .exactOptional(),
    from: z
      .string()
      .meta({
        description: 'The phone number, in E.164 format, the fax will be sent from.',
        examples: ['+13125790015'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the fax.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    media_name: z
      .string()
      .meta({
        description: "The media_name of a file used for the fax's media.",
        examples: ['my_media_uploaded_to_media_storage_api'],
      })
      .exactOptional(),
    media_url: z
      .string()
      .meta({
        description:
          "The URL to the PDF used for the fax's media. If media_name was supplied, this is omitted.",
        examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
      })
      .exactOptional(),
    quality: z
      .string()
      .default('high')
      .meta({
        description: 'The quality of the fax. Can be normal, high, very_high',
        examples: ['high'],
      })
      .exactOptional(),
    record_type: z
      .literal('fax')
      .meta({ description: 'Identifies the type of the resource.', examples: ['fax'] })
      .exactOptional(),
    status: z
      .enum([
        'queued',
        'media.processed',
        'sending',
        'delivered',
        'failed',
        'initiated',
        'receiving',
        'media.processing',
        'received',
      ])
      .meta({ description: 'Status of the fax', examples: ['queued'] })
      .exactOptional(),
    store_media: z
      .boolean()
      .meta({ description: 'Should fax media be stored on temporary URL.' })
      .exactOptional(),
    stored_media_url: z
      .string()
      .meta({
        description:
          'If store_media was set to true, this is a link to temporary location. Link expires after 7 days.',
      })
      .exactOptional(),
    to: z
      .string()
      .meta({
        description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI',
        examples: ['+13127367276'],
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({ description: 'ISO 8601 timestamp when resource was updated' })
      .exactOptional(),
    webhook_failover_url: z
      .string()
      .meta({
        description:
          "Optional failover URL that will receive fax webhooks if webhook_url doesn't return a 2XX response",
      })
      .exactOptional(),
    webhook_url: z
      .string()
      .meta({ description: 'URL that will receive fax webhooks' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Fax' })

export type Fax = z.infer<typeof FaxSchema>

export const IntIdSchema = z
  .string()
  .meta({ description: 'Uniquely identifies the resource.', examples: ['1293384261075731499'] })
  .meta({ ref: 'IntId' })

export type IntId = z.infer<typeof IntIdSchema>

export const FaxApplicationSchema = z
  .object({
    active: ConnectionActiveSchema.exactOptional(),
    anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
    application_name: ApplicationNameSchema.exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    id: IntIdSchema.exactOptional(),
    inbound: z
      .object({
        channel_limit: z
          .int()
          .meta({
            description:
              'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
            examples: [10],
          })
          .exactOptional(),
        sip_subdomain: z
          .string()
          .meta({
            description:
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            examples: ['example'],
          })
          .exactOptional(),
        sip_subdomain_receive_settings: z
          .enum(['only_my_connections', 'from_anyone'])
          .default('from_anyone')
          .meta({
            description:
              'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
            examples: ['only_my_connections'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    outbound: z
      .object({
        channel_limit: z
          .int()
          .meta({
            description:
              'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
            examples: [10],
          })
          .exactOptional(),
        outbound_voice_profile_id: OutboundVoiceProfileIdSchema.exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ description: 'Identifies the type of the resource.', examples: ['fax_application'] })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    webhook_event_failover_url: WebhookEventFailoverUrlSchema.exactOptional(),
    webhook_event_url: WebhookEventUrlSchema.exactOptional(),
    webhook_timeout_secs: WebhookTimeoutSecsSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'FaxApplication' })

export type FaxApplication = z.infer<typeof FaxApplicationSchema>

export const FaxDeliveredSchema = z
  .object({
    event_type: z
      .literal('fax.delivered')
      .meta({ description: 'The type of event being delivered.', examples: ['fax.delivered'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_duration_secs: z
          .int()
          .meta({ description: 'The duration of the call in seconds.', examples: [25] })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'The ID of the connection that was used to send the fax.',
            examples: ['234423'],
          })
          .exactOptional(),
        direction: z
          .enum(['inbound', 'outbound'])
          .meta({ description: 'The direction of the fax.', examples: ['outbound'] })
          .exactOptional(),
        fax_id: z
          .uuid()
          .meta({
            description: 'Identifies the fax.',
            examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
          })
          .exactOptional(),
        from: z
          .string()
          .meta({
            description: 'The phone number, in E.164 format, the fax will be sent from.',
            examples: ['+13125790015'],
          })
          .exactOptional(),
        media_name: z
          .string()
          .meta({
            description:
              "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        original_media_url: z
          .string()
          .meta({
            description:
              "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
            examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
          })
          .exactOptional(),
        page_count: z
          .int()
          .meta({ description: 'Number of transferred pages', examples: [2] })
          .exactOptional(),
        status: z
          .literal('delivered')
          .meta({ description: 'The status of the fax.', examples: ['delivered'] })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI',
            examples: ['+13127367276'],
          })
          .exactOptional(),
        user_id: z
          .uuid()
          .meta({
            description: 'Identifier of the user to whom the fax belongs',
            examples: ['yfff7c54-4df3-4bca-a65a-3da1ecc777f0'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'FaxDelivered' })

export type FaxDelivered = z.infer<typeof FaxDeliveredSchema>

export const FaxFailedSchema = z
  .object({
    event_type: z
      .literal('fax.failed')
      .meta({ description: 'The type of event being delivered.', examples: ['fax.failed'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    payload: z
      .object({
        connection_id: z
          .string()
          .meta({
            description: 'The ID of the connection that was used to send the fax.',
            examples: ['234423'],
          })
          .exactOptional(),
        direction: z
          .enum(['inbound', 'outbound'])
          .meta({ description: 'The direction of the fax.', examples: ['outbound'] })
          .exactOptional(),
        failure_reason: z
          .literal('rejected')
          .meta({ description: 'Cause of the sending failure' })
          .exactOptional(),
        fax_id: z
          .uuid()
          .meta({
            description: 'Identifies the fax.',
            examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
          })
          .exactOptional(),
        from: z
          .string()
          .meta({
            description: 'The phone number, in E.164 format, the fax will be sent from.',
            examples: ['+13125790015'],
          })
          .exactOptional(),
        media_name: z
          .string()
          .meta({
            description:
              "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        original_media_url: z
          .string()
          .meta({
            description:
              "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
            examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
          })
          .exactOptional(),
        status: z
          .literal('failed')
          .meta({ description: 'The status of the fax.', examples: ['failed'] })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI',
            examples: ['+13127367276'],
          })
          .exactOptional(),
        user_id: z
          .uuid()
          .meta({
            description: 'Identifier of the user to whom the fax belongs',
            examples: ['yfff7c54-4df3-4bca-a65a-3da1ecc777f0'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'FaxFailed' })

export type FaxFailed = z.infer<typeof FaxFailedSchema>

export const FaxMediaProcessedSchema = z
  .object({
    event_type: z
      .literal('fax.media.processed')
      .meta({
        description: 'The type of event being delivered.',
        examples: ['fax.media.processed'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    payload: z
      .object({
        connection_id: z
          .string()
          .meta({
            description: 'The ID of the connection that was used to send the fax.',
            examples: ['234423'],
          })
          .exactOptional(),
        direction: z
          .enum(['inbound', 'outbound'])
          .meta({ description: 'The direction of the fax.', examples: ['outbound'] })
          .exactOptional(),
        fax_id: z
          .uuid()
          .meta({
            description: 'Identifies the fax.',
            examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
          })
          .exactOptional(),
        from: z
          .string()
          .meta({
            description: 'The phone number, in E.164 format, the fax will be sent from.',
            examples: ['+13125790015'],
          })
          .exactOptional(),
        media_name: z
          .string()
          .meta({
            description:
              "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        original_media_url: z
          .string()
          .meta({
            description:
              "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
            examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
          })
          .exactOptional(),
        status: z
          .literal('media.processed')
          .meta({ description: 'The status of the fax.', examples: ['media.processed'] })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI',
            examples: ['+13127367276'],
          })
          .exactOptional(),
        user_id: z
          .uuid()
          .meta({
            description: 'Identifier of the user to whom the fax belongs',
            examples: ['yfff7c54-4df3-4bca-a65a-3da1ecc777f0'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'FaxMediaProcessed' })

export type FaxMediaProcessed = z.infer<typeof FaxMediaProcessedSchema>

export const FaxQueuedSchema = z
  .object({
    event_type: z
      .literal('fax.queued')
      .meta({ description: 'The type of event being delivered.', examples: ['fax.queued'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    payload: z
      .object({
        connection_id: z
          .string()
          .meta({
            description: 'The ID of the connection that was used to send the fax.',
            examples: ['234423'],
          })
          .exactOptional(),
        direction: z
          .enum(['inbound', 'outbound'])
          .meta({ description: 'The direction of the fax.', examples: ['outbound'] })
          .exactOptional(),
        fax_id: z
          .uuid()
          .meta({
            description: 'Identifies the fax.',
            examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
          })
          .exactOptional(),
        from: z
          .string()
          .meta({
            description: 'The phone number, in E.164 format, the fax will be sent from.',
            examples: ['+13125790015'],
          })
          .exactOptional(),
        media_name: z
          .string()
          .meta({
            description:
              "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        original_media_url: z
          .string()
          .meta({
            description:
              "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
            examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
          })
          .exactOptional(),
        status: z
          .literal('queued')
          .meta({ description: 'The status of the fax.', examples: ['queued'] })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI',
            examples: ['+13127367276'],
          })
          .exactOptional(),
        user_id: z
          .uuid()
          .meta({
            description: 'Identifier of the user to whom the fax belongs',
            examples: ['yfff7c54-4df3-4bca-a65a-3da1ecc777f0'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'FaxQueued' })

export type FaxQueued = z.infer<typeof FaxQueuedSchema>

export const FaxSendingStartedSchema = z
  .object({
    event_type: z
      .literal('fax.sending.started')
      .meta({
        description: 'The type of event being delivered.',
        examples: ['fax.sending.started'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    payload: z
      .object({
        connection_id: z
          .string()
          .meta({
            description: 'The ID of the connection that was used to send the fax.',
            examples: ['234423'],
          })
          .exactOptional(),
        direction: z
          .enum(['inbound', 'outbound'])
          .meta({ description: 'The direction of the fax.', examples: ['outbound'] })
          .exactOptional(),
        fax_id: z
          .uuid()
          .meta({
            description: 'Identifies the fax.',
            examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
          })
          .exactOptional(),
        from: z
          .string()
          .meta({
            description: 'The phone number, in E.164 format, the fax will be sent from.',
            examples: ['+13125790015'],
          })
          .exactOptional(),
        media_name: z
          .string()
          .meta({
            description:
              "The media_name used for the fax's media. Must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization",
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        original_media_url: z
          .string()
          .meta({
            description:
              "The original URL to the PDF used for the fax's media. If media_name was supplied, this is omitted",
            examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
          })
          .exactOptional(),
        status: z
          .literal('sending')
          .meta({ description: 'The status of the fax.', examples: ['sending'] })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI',
            examples: ['+13127367276'],
          })
          .exactOptional(),
        user_id: z
          .uuid()
          .meta({
            description: 'Identifier of the user to whom the fax belongs',
            examples: ['yfff7c54-4df3-4bca-a65a-3da1ecc777f0'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'FaxSendingStarted' })

export type FaxSendingStarted = z.infer<typeof FaxSendingStartedSchema>

export const FilterSchema = z
  .object({
    billing_group: z
      .string()
      .meta({ examples: ['adfaa016-f921-4b6c-97bb-e4c1dad231c5'] })
      .exactOptional(),
    cld: z
      .string()
      .meta({ examples: ['+13129457420'] })
      .exactOptional(),
    cld_filter: z.enum(['contains', 'starts_with', 'ends_with']).exactOptional(),
    cli: z
      .string()
      .meta({ examples: ['+13129457420'] })
      .exactOptional(),
    cli_filter: z.enum(['contains', 'starts_with', 'ends_with']).exactOptional(),
    filter_type: z.enum(['and', 'or']).exactOptional(),
    tags_list: z
      .string()
      .meta({ examples: ['tag1'] })
      .exactOptional(),
  })
  .meta({ ref: 'Filter' })

export type Filter = z.infer<typeof FilterSchema>

export const FqdnSchema = z
  .object({
    connection_id: z
      .string()
      .meta({ description: 'ID of the FQDN connection to which this FQDN is attached.' })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    dns_record_type: z
      .string()
      .meta({
        description:
          "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
        examples: ['a'],
      })
      .exactOptional(),
    fqdn: z
      .string()
      .meta({ description: 'FQDN represented by this resource.', examples: ['example.com'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Identifies the resource.', examples: ['1293384261075731499'] })
      .exactOptional(),
    port: z
      .int()
      .default(5060)
      .meta({ description: 'Port to use when connecting to this FQDN.', examples: [5060] })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ description: 'Identifies the type of the resource.', examples: ['fqdn'] })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Fqdn' })

export type Fqdn = z.infer<typeof FqdnSchema>

export const FqdnConnectionSchema = z
  .object({
    active: z.boolean().meta({ description: 'Defaults to true' }).exactOptional(),
    anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
    connection_name: z.string(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    default_on_hold_comfort_noise_enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
      })
      .exactOptional(),
    dtmf_type: DtmfTypeSchema.exactOptional(),
    encode_contact_header_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
      })
      .exactOptional(),
    encrypted_media: EncryptedMediaSchema.exactOptional(),
    id: z
      .string()
      .meta({ description: 'Identifies the resource.', examples: ['1293384261075731499'] })
      .exactOptional(),
    inbound: InboundFqdnSchema.exactOptional(),
    onnet_t38_passthrough_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Enable on-net T38 if you prefer that the sender and receiver negotiate T38 directly when both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call according to each leg's settings.",
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ description: 'Identifies the type of the resource.', examples: ['fqdn_connection'] })
      .exactOptional(),
    rtcp_settings: ConnectionRtcpSettingsSchema.exactOptional(),
    transport_protocol: FqdnConnectionTransportProtocolSchema.exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    webhook_api_version: z
      .enum(['1', '2'])
      .default('1')
      .meta({
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
      })
      .exactOptional(),
    webhook_event_failover_url: z
      .url()
      .nullable()
      .default('')
      .meta({
        description:
          "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
        examples: ['https://failover.example.com'],
      })
      .exactOptional(),
    webhook_event_url: z
      .url()
      .meta({
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        examples: ['https://example.com'],
      })
      .exactOptional(),
    webhook_timeout_secs: z
      .int()
      .min(0)
      .max(30)
      .nullable()
      .default(null)
      .meta({
        description: 'Specifies how many seconds to wait before timing out a webhook.',
        examples: [25],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'FqdnConnection' })

export type FqdnConnection = z.infer<typeof FqdnConnectionSchema>

export const GatherUsingAudioRequestSchema = z
  .object({
    audio_url: z
      .string()
      .meta({
        description:
          'The URL of a file to be played back at the beginning of each prompt. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
        examples: ['http://example.com/message.wav'],
      })
      .exactOptional(),
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
    inter_digit_timeout_millis: z
      .int32()
      .default(5000)
      .meta({
        description: 'The number of milliseconds to wait for input between digits.',
        examples: [10000],
      })
      .exactOptional(),
    invalid_audio_url: z
      .string()
      .meta({
        description:
          "The URL of a file to play when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The URL can point to either a WAV or MP3 file. invalid_media_name and invalid_audio_url cannot be used together in one request.",
        examples: ['http://example.com/invalid.wav'],
      })
      .exactOptional(),
    invalid_media_name: z
      .string()
      .meta({
        description:
          "The media_name of a file to be played back when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.",
        examples: ['my_media_uploaded_to_media_storage_api'],
      })
      .exactOptional(),
    maximum_digits: z
      .int32()
      .default(128)
      .meta({
        description:
          'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
        examples: [10],
      })
      .exactOptional(),
    maximum_tries: z
      .int32()
      .default(3)
      .meta({
        description:
          'The maximum number of times the file should be played if there is no input from the user on the call.',
        examples: [3],
      })
      .exactOptional(),
    media_name: z
      .string()
      .meta({
        description:
          'The media_name of a file to be played back at the beginning of each prompt. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        examples: ['my_media_uploaded_to_media_storage_api'],
      })
      .exactOptional(),
    minimum_digits: z
      .int32()
      .default(1)
      .meta({
        description:
          'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
        examples: [1],
      })
      .exactOptional(),
    terminating_digit: z
      .string()
      .default('#')
      .meta({
        description:
          'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
        examples: ['#'],
      })
      .exactOptional(),
    timeout_millis: z
      .int32()
      .default(60000)
      .meta({
        description:
          'The number of milliseconds to wait for a DTMF response after file playback ends before a replaying the sound file.',
        examples: [60000],
      })
      .exactOptional(),
    valid_digits: z
      .string()
      .default('0123456789#*')
      .meta({ description: 'A list of all digits accepted as valid.', examples: ['123'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'GatherUsingAudioRequest' })

export type GatherUsingAudioRequest = z.infer<typeof GatherUsingAudioRequestSchema>

export const GatherUsingSpeakRequestSchema = z
  .object({
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
    inter_digit_timeout_millis: z
      .int32()
      .default(5000)
      .meta({
        description: 'The number of milliseconds to wait for input between digits.',
        examples: [10000],
      })
      .exactOptional(),
    invalid_payload: z
      .string()
      .meta({
        description:
          "The text or SSML to be converted into speech when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. There is a 5,000 character limit.",
        examples: ['Say this on the call'],
      })
      .exactOptional(),
    language: z
      .enum([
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
      ])
      .meta({ description: 'The language you want spoken.', examples: ['en-US'] }),
    maximum_digits: z
      .int32()
      .default(128)
      .meta({
        description:
          'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
        examples: [10],
      })
      .exactOptional(),
    maximum_tries: z
      .int32()
      .default(3)
      .meta({
        description:
          'The maximum number of times that a file should be played back if there is no input from the user on the call.',
        examples: [3],
      })
      .exactOptional(),
    minimum_digits: z
      .int32()
      .default(1)
      .meta({
        description:
          'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
        examples: [1],
      })
      .exactOptional(),
    payload: z
      .string()
      .meta({
        description:
          'The text or SSML to be converted into speech. There is a 5,000 character limit.',
        examples: ['Say this on the call'],
      }),
    payload_type: z
      .enum(['text', 'ssml'])
      .default('text')
      .meta({
        description:
          'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
        examples: ['ssml'],
      })
      .exactOptional(),
    service_level: z
      .enum(['basic', 'premium'])
      .default('premium')
      .meta({
        description:
          'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
        examples: ['premium'],
      })
      .exactOptional(),
    terminating_digit: z
      .string()
      .default('#')
      .meta({
        description:
          'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
        examples: ['#'],
      })
      .exactOptional(),
    timeout_millis: z
      .int32()
      .default(60000)
      .meta({
        description:
          'The number of milliseconds to wait for a DTMF response after speak ends before a replaying the sound file.',
        examples: [60000],
      })
      .exactOptional(),
    valid_digits: z
      .string()
      .default('0123456789#*')
      .meta({ description: 'A list of all digits accepted as valid.', examples: ['123'] })
      .exactOptional(),
    voice: z
      .enum(['male', 'female'])
      .meta({
        description: 'The gender of the voice used to speak back the text.',
        examples: ['female'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'GatherUsingSpeakRequest' })

export type GatherUsingSpeakRequest = z.infer<typeof GatherUsingSpeakRequestSchema>

export const HangupRequestSchema = z
  .object({
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  })
  .meta({ ref: 'HangupRequest' })

export type HangupRequest = z.infer<typeof HangupRequestSchema>

export const HostedNumberSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Identifies the type of resource.', readOnly: true })
      .exactOptional(),
    phone_number: z
      .string()
      .meta({ description: 'The messaging hosted phone number (+E.164 format)' })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['messaging_hosted_number'] })
      .exactOptional(),
    status: z.enum(['deleted', 'failed', 'pending', 'successful']).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'HostedNumber' })

export type HostedNumber = z.infer<typeof HostedNumberSchema>

export const ImmutableListStringSchema = z
  .object({ empty: z.boolean().exactOptional() })
  .meta({
    description: 'Error returned by the gateway in case sending of message failed.',
    examples: ['US'],
  })
  .meta({ ref: 'ImmutableListString' })

export type ImmutableListString = z.infer<typeof ImmutableListStringSchema>

export const ImmutableSetLongSchema = z
  .object({ empty: z.boolean().exactOptional() })
  .meta({ examples: ['[1234567890L, 9876543210L]'] })
  .meta({ ref: 'ImmutableSetLong' })

export type ImmutableSetLong = z.infer<typeof ImmutableSetLongSchema>

export const InboundIpSchema = z
  .object({
    ani_number_format: z
      .enum(['+E.164', 'E.164', '+E.164-national', 'E.164-national'])
      .default('E.164-national')
      .meta({
        description:
          "This setting allows you to set the format with which the caller's number (ANI) is sent for inbound phone calls.",
      })
      .exactOptional(),
    channel_limit: z
      .int()
      .meta({
        description:
          'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
        examples: [10],
      })
      .exactOptional(),
    codecs: z
      .array(z.string())
      .default(['G722', 'G711U', 'G711A', 'G729', 'OPUS', 'H.264'])
      .meta({
        description:
          'Defines the list of codecs that Telnyx will send for inbound calls to a specific number on your portal account, in priority order. This only works when the Connection the number is assigned to uses Media Handling mode: default. OPUS and H.264 codecs are available only when using TCP or TLS transport for SIP.',
      })
      .exactOptional(),
    default_primary_ip_id: z
      .string()
      .meta({
        description:
          'The default primary IP to use for the number. Only settable if the connection is\n              of IP authentication type. Value must be the ID of an authorized IP set on the connection.',
        examples: ['192.168.0.0'],
      })
      .exactOptional(),
    default_routing_method: z
      .enum(['sequential', 'round-robin'])
      .meta({
        description:
          'Default routing method to be used when a number is associated with the connection. Must be one of the routing method types or left blank, other values are not allowed.',
      })
      .exactOptional(),
    default_secondary_ip_id: z
      .string()
      .meta({
        description:
          'The default secondary IP to use for the number. Only settable if the connection is\n              of IP authentication type. Value must be the ID of an authorized IP set on the connection.',
        examples: ['192.168.0.0'],
      })
      .exactOptional(),
    default_tertiary_ip_id: z
      .string()
      .meta({
        description:
          'The default tertiary IP to use for the number. Only settable if the connection is\n              of IP authentication type. Value must be the ID of an authorized IP set on the connection.',
        examples: ['192.168.0.0'],
      })
      .exactOptional(),
    dnis_number_format: z
      .enum(['+e164', 'e164', 'national', 'sip_username'])
      .default('e164')
      .exactOptional(),
    generate_ringback_tone: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Generate ringback tone through 183 session progress message with early media.',
      })
      .exactOptional(),
    isup_headers_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When set, inbound phone calls will receive ISUP parameters via SIP headers. (Only when available and only when using TCP or TLS transport.)',
      })
      .exactOptional(),
    prack_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'Enable PRACK messages as defined in RFC3262.' })
      .exactOptional(),
    privacy_zone_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'By default, Telnyx does not send caller-id information when the caller has chosen to hide this information. When this option is enabled, Telnyx will send the SIP header Privacy:id plus the caller-id information so that the receiver side can choose when to hide it.',
      })
      .exactOptional(),
    sip_compact_headers_enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'Defaults to true.' })
      .exactOptional(),
    sip_region: z
      .enum(['US', 'Europe', 'Australia'])
      .default('US')
      .meta({
        description:
          'Selects which `sip_region` to receive inbound calls from. If null, the default region (US) will be used.',
      })
      .exactOptional(),
    sip_subdomain: z
      .string()
      .meta({
        description:
          'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
      })
      .exactOptional(),
    sip_subdomain_receive_settings: z
      .enum(['only_my_connections', 'from_anyone'])
      .meta({
        description:
          'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
      })
      .exactOptional(),
    timeout_1xx_secs: z
      .int()
      .min(1)
      .max(120)
      .default(3)
      .meta({ description: 'Time(sec) before aborting if connection is not made.' })
      .exactOptional(),
    timeout_2xx_secs: z
      .int()
      .default(90)
      .meta({ description: 'Time(sec) before aborting if call is unanswered (min: 1, max: 600).' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'InboundIp' })

export type InboundIp = z.infer<typeof InboundIpSchema>

export const InboundMessagePayloadSchema = z
  .object({
    cc: z
      .array(
        z.object({
          carrier: z.string().meta({ description: 'The carrier of the receiver.' }).exactOptional(),
          line_type: z
            .enum(['Wireline', 'Wireless', 'VoWiFi', 'VoIP', 'Pre-Paid Wireless', ''])
            .meta({ description: 'The line-type of the receiver.' })
            .exactOptional(),
          phone_number: z
            .string()
            .meta({
              description: 'Receiving address (+E.164 formatted phone number or short code).',
            })
            .exactOptional(),
          status: z
            .enum([
              'queued',
              'sending',
              'sent',
              'delivered',
              'sending_failed',
              'delivery_failed',
              'delivery_unconfirmed',
            ])
            .exactOptional(),
        }),
      )
      .exactOptional(),
    completed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Not used for inbound messages.' })
      .exactOptional(),
    cost: z
      .object({
        amount: z
          .string()
          .meta({ description: 'The amount deducted from your account.' })
          .exactOptional(),
        currency: z
          .string()
          .meta({ description: 'The ISO 4217 currency identifier.' })
          .exactOptional(),
      })
      .nullable()
      .exactOptional(),
    direction: z
      .literal('inbound')
      .meta({
        description:
          'The direction of the message. Inbound messages are sent to you whereas outbound messages are sent from you.',
        examples: ['inbound'],
      })
      .exactOptional(),
    encoding: z
      .string()
      .meta({ description: 'Encoding scheme used for the message body.' })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({
        description:
          'These errors may point at addressees when referring to unsuccessful/unconfirmed delivery statuses.',
      })
      .exactOptional(),
    from: z
      .object({
        carrier: z.string().meta({ description: 'The carrier of the sender.' }).exactOptional(),
        line_type: z
          .enum(['Wireline', 'Wireless', 'VoWiFi', 'VoIP', 'Pre-Paid Wireless', ''])
          .meta({ description: 'The line-type of the sender.' })
          .exactOptional(),
        phone_number: z
          .string()
          .meta({
            description:
              'Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short code).',
          })
          .exactOptional(),
        status: z.enum(['received', 'delivered']).exactOptional(),
      })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Identifies the type of resource.' }).exactOptional(),
    media: z
      .array(
        z.object({
          content_type: z
            .string()
            .meta({ description: 'The MIME type of the requested media.' })
            .exactOptional(),
          hash_sha256: z
            .string()
            .length(32)
            .meta({ description: 'The SHA256 hash of the requested media.' })
            .exactOptional(),
          size: z.int().meta({ description: 'The size of the requested media.' }).exactOptional(),
          url: z
            .url()
            .meta({ description: 'The url of the media requested to be sent.' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    messaging_profile_id: z
      .string()
      .meta({ description: 'Unique identifier for a messaging profile.' })
      .exactOptional(),
    parts: z
      .int()
      .min(1)
      .max(10)
      .meta({ description: "Number of parts into which the message's body must be split." })
      .exactOptional(),
    received_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the message request was received.',
      })
      .exactOptional(),
    record_type: z
      .literal('message')
      .meta({ description: 'Identifies the type of the resource.', examples: ['message'] })
      .exactOptional(),
    sent_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Not used for inbound messages.' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'Tags associated with the resource.' })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description: 'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
      })
      .exactOptional(),
    to: z
      .array(
        z.object({
          carrier: z.string().meta({ description: 'The carrier of the receiver.' }).exactOptional(),
          line_type: z
            .enum(['Wireline', 'Wireless', 'VoWiFi', 'VoIP', 'Pre-Paid Wireless', ''])
            .meta({ description: 'The line-type of the receiver.' })
            .exactOptional(),
          phone_number: z
            .string()
            .meta({
              description: 'Receiving address (+E.164 formatted phone number or short code).',
            })
            .exactOptional(),
          status: z
            .enum([
              'queued',
              'sending',
              'sent',
              'delivered',
              'sending_failed',
              'delivery_failed',
              'delivery_unconfirmed',
              'webhook_delivered',
            ])
            .exactOptional(),
        }),
      )
      .exactOptional(),
    type: z
      .enum(['SMS', 'MMS'])
      .meta({ description: "The type of message. This value can be either 'sms' or 'mms'." })
      .exactOptional(),
    valid_until: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Not used for inbound messages.' })
      .exactOptional(),
    webhook_failover_url: z
      .url()
      .nullable()
      .meta({
        description:
          'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
      })
      .exactOptional(),
    webhook_url: z
      .url()
      .nullable()
      .meta({ description: 'The URL where webhooks related to this message will be sent.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'InboundMessagePayload' })

export type InboundMessagePayload = z.infer<typeof InboundMessagePayloadSchema>

export const InboundMessageSchema = z
  .object({
    event_type: z
      .literal('message.received')
      .meta({ description: 'The type of event being delivered.', examples: ['message.received'] })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Identifies the type of resource.' }).exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO 8601 formatted date indicating when the resource was created.' })
      .exactOptional(),
    payload: InboundMessagePayloadSchema.exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'InboundMessage' })

export type InboundMessage = z.infer<typeof InboundMessageSchema>

export const InboundMessageEventSchema = z
  .object({ data: InboundMessageSchema.exactOptional() })
  .meta({ ref: 'InboundMessageEvent' })

export type InboundMessageEvent = z.infer<typeof InboundMessageEventSchema>

export const InventoryCoverageSchema = z
  .object({
    count: z
      .int()
      .meta({ examples: [3] })
      .exactOptional(),
    coverage_type: z
      .enum(['number', 'block'])
      .meta({ examples: ['number'] })
      .exactOptional(),
    group: z
      .string()
      .meta({ examples: ['318'] })
      .exactOptional(),
    group_type: z
      .string()
      .meta({ examples: ['npa'] })
      .exactOptional(),
    number_range: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    number_type: z
      .enum(['did', 'toll-free'])
      .meta({ examples: ['did'] })
      .exactOptional(),
    phone_number_type: z
      .enum(['local', 'toll_free', 'national', 'landline', 'shared_cost', 'mobile'])
      .meta({ examples: ['local'] })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['inventory_coverage_group'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'InventoryCoverage' })

export type InventoryCoverage = z.infer<typeof InventoryCoverageSchema>

export const InventoryCoverageMetadataSchema = z
  .object({
    total_results: z
      .int()
      .meta({ examples: [25] })
      .exactOptional(),
  })
  .meta({ examples: [{ total_results: 25 }] })
  .meta({ ref: 'InventoryCoverageMetadata' })

export type InventoryCoverageMetadata = z.infer<typeof InventoryCoverageMetadataSchema>

export const IpSchema = z
  .object({
    connection_id: z
      .string()
      .meta({ description: 'ID of the IP Connection to which this IP should be attached.' })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Identifies the type of resource.', examples: ['1293384261075731499'] })
      .exactOptional(),
    ip_address: z
      .string()
      .meta({ description: 'IP adddress represented by this resource.', examples: ['192.168.0.0'] })
      .exactOptional(),
    port: z
      .int()
      .default(5060)
      .meta({ description: 'Port to use when connecting to this IP.', examples: [5060] })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ description: 'Identifies the type of the resource.', examples: ['ip'] })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Ip' })

export type Ip = z.infer<typeof IpSchema>

export const IpConnectionSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'Defaults to true', examples: [true] })
      .exactOptional(),
    anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
    connection_name: z
      .string()
      .meta({ examples: ['string'] })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    default_on_hold_comfort_noise_enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        examples: [true],
      })
      .exactOptional(),
    dtmf_type: DtmfTypeSchema.exactOptional(),
    encode_contact_header_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        examples: [true],
      })
      .exactOptional(),
    encrypted_media: EncryptedMediaSchema.exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      })
      .exactOptional(),
    inbound: InboundIpSchema.exactOptional(),
    onnet_t38_passthrough_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        examples: [false],
      })
      .exactOptional(),
    outbound: OutboundIpSchema.exactOptional(),
    record_type: z
      .string()
      .meta({ description: 'Identifies the type of the resource.', examples: ['ip_connection'] })
      .exactOptional(),
    rtcp_settings: ConnectionRtcpSettingsSchema.exactOptional(),
    transport_protocol: z
      .enum(['UDP', 'TCP', 'TLS'])
      .default('UDP')
      .meta({
        description:
          'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
        examples: ['UDP'],
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    webhook_api_version: z
      .enum(['1', '2'])
      .default('1')
      .meta({
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
      })
      .exactOptional(),
    webhook_event_failover_url: z
      .url()
      .nullable()
      .default('')
      .meta({
        description:
          "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
        examples: ['https://failover.example.com'],
      })
      .exactOptional(),
    webhook_event_url: z
      .url()
      .meta({
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        examples: ['https://example.com'],
      })
      .exactOptional(),
    webhook_timeout_secs: z
      .int()
      .min(0)
      .max(30)
      .nullable()
      .default(null)
      .meta({
        description: 'Specifies how many seconds to wait before timing out a webhook.',
        examples: [25],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'IpConnection' })

export type IpConnection = z.infer<typeof IpConnectionSchema>

export const JoinConferenceRequestSchema = z
  .object({
    beep_enabled: z
      .enum(['always', 'never', 'on_enter', 'on_exit'])
      .meta({
        description:
          'Whether a beep sound should be played when the participant joins and/or leaves the conference. Can be used to override the conference-level setting.',
        examples: ['on_exit'],
      })
      .exactOptional(),
    call_control_id: z
      .string()
      .meta({
        description: 'Unique identifier and token for controlling the call',
        examples: [
          'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
        ],
      }),
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
    end_conference_on_exit: z
      .boolean()
      .meta({
        description:
          'Whether the conference should end and all remaining participants be hung up after the participant leaves the conference. Defaults to "false".',
        examples: [true],
      })
      .exactOptional(),
    hold: z
      .boolean()
      .meta({
        description:
          'Whether the participant should be put on hold immediately after joining the conference. Defaults to "false".',
        examples: [true],
      })
      .exactOptional(),
    hold_audio_url: z
      .string()
      .meta({
        description:
          'The URL of a file to be played to the participant when they are put on hold after joining the conference. hold_media_name and hold_audio_url cannot be used together in one request. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
        examples: ['http://example.com/message.wav'],
      })
      .exactOptional(),
    hold_media_name: z
      .string()
      .meta({
        description:
          'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
        examples: ['my_media_uploaded_to_media_storage_api'],
      })
      .exactOptional(),
    mute: z
      .boolean()
      .meta({
        description:
          'Whether the participant should be muted immediately after joining the conference. Defaults to "false".',
        examples: [true],
      })
      .exactOptional(),
    soft_end_conference_on_exit: z
      .boolean()
      .meta({
        description:
          'Whether the conference should end after the participant leaves the conference. NOTE this doesn\'t hang up the other participants. Defaults to "false".',
        examples: [true],
      })
      .exactOptional(),
    start_conference_on_enter: z
      .boolean()
      .meta({
        description:
          'Whether the conference should be started after the participant joins the conference. Defaults to "false".',
        examples: [true],
      })
      .exactOptional(),
    supervisor_role: z
      .enum(['barge', 'monitor', 'none', 'whisper'])
      .meta({
        description:
          'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
        examples: ['whisper'],
      })
      .exactOptional(),
    whisper_call_control_ids: z
      .array(z.string())
      .meta({
        description:
          'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
        examples: [
          [
            'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
            'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
          ],
        ],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'JoinConferenceRequest' })

export type JoinConferenceRequest = z.infer<typeof JoinConferenceRequestSchema>

export const LeaveConferenceRequestSchema = z
  .object({
    beep_enabled: z
      .enum(['always', 'never', 'on_enter', 'on_exit'])
      .meta({
        description:
          'Whether a beep sound should be played when the participant leaves the conference. Can be used to override the conference-level setting.',
        examples: ['on_exit'],
      })
      .exactOptional(),
    call_control_id: z
      .string()
      .meta({
        description: 'Unique identifier and token for controlling the call',
        examples: ['f91269aa-61d1-417f-97b3-10e020e8bc47'],
      }),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [{ beep_enabled: 'never', call_control_id: 'c46e06d7-b78f-4b13-96b6-c576af9640ff' }],
  })
  .meta({ ref: 'LeaveConferenceRequest' })

export type LeaveConferenceRequest = z.infer<typeof LeaveConferenceRequestSchema>

export const LeaveQueueRequestSchema = z
  .object({
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  })
  .meta({ ref: 'LeaveQueueRequest' })

export type LeaveQueueRequest = z.infer<typeof LeaveQueueRequestSchema>

export const LedgerBillingGroupReportSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO 8601 formatted date indicating when the resource was created.' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Identifies the type of resource.' }).exactOptional(),
    organization_id: z
      .uuid()
      .meta({ description: 'Uniquely identifies the organization that owns the resource.' })
      .exactOptional(),
    record_type: z
      .literal('ledger_billing_group_report')
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['ledger_billing_group_report'],
      })
      .exactOptional(),
    report_url: z
      .string()
      .nullable()
      .meta({
        description: 'External url of the ledger billing group report, if the status is complete',
      })
      .exactOptional(),
    status: z
      .enum(['pending', 'complete', 'failed', 'deleted'])
      .meta({ description: 'Status of the ledger billing group report' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO 8601 formatted date indicating when the resource was updated.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'LedgerBillingGroupReport' })

export type LedgerBillingGroupReport = z.infer<typeof LedgerBillingGroupReportSchema>

export const MetaSchema = z
  .object({
    page_number: z
      .int()
      .meta({ examples: [2] })
      .exactOptional(),
    page_size: z
      .int()
      .meta({ examples: [25] })
      .exactOptional(),
    total_pages: z
      .int()
      .meta({ examples: [3] })
      .exactOptional(),
    total_results: z
      .int()
      .meta({ examples: [55] })
      .exactOptional(),
  })
  .meta({ ref: 'Meta' })

export type Meta = z.infer<typeof MetaSchema>

export const ListVerificationsResponseSchema = z
  .object({ data: z.array(VerificationSchema), meta: MetaSchema })
  .meta({ ref: 'ListVerificationsResponse' })

export type ListVerificationsResponse = z.infer<typeof ListVerificationsResponseSchema>

export const VerifyProfileCallResponseSchema = z
  .object({
    default_call_timeout_secs: z
      .int()
      .default(45)
      .meta({ description: 'Must be less than default_verification_timeout_secs', examples: [30] })
      .exactOptional(),
    default_verification_timeout_secs: z
      .int()
      .meta({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      })
      .exactOptional(),
    speech_template: z
      .string()
      .meta({
        description:
          'Optionally sets a speech text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
        examples: ['Hello, this is the Acme Inc verification code you requested: {code}.'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'VerifyProfileCallResponse' })

export type VerifyProfileCallResponse = z.infer<typeof VerifyProfileCallResponseSchema>

export const VerifyProfileFlashcallResponseSchema = z
  .object({
    default_verification_timeout_secs: z
      .int()
      .meta({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      })
      .exactOptional(),
  })
  .meta({ ref: 'VerifyProfileFlashcallResponse' })

export type VerifyProfileFlashcallResponse = z.infer<typeof VerifyProfileFlashcallResponseSchema>

export const VerifyProfilePSD2ResponseSchema = z
  .object({
    default_verification_timeout_secs: z
      .int()
      .meta({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      })
      .exactOptional(),
  })
  .meta({ ref: 'VerifyProfilePSD2Response' })

export type VerifyProfilePSD2Response = z.infer<typeof VerifyProfilePSD2ResponseSchema>

export const VerificationProfileRecordTypeSchema = z
  .literal('verification_profile')
  .meta({
    description: 'The possible verification profile record types.',
    examples: ['verification_profile'],
  })
  .meta({ ref: 'VerificationProfileRecordType' })

export type VerificationProfileRecordType = z.infer<typeof VerificationProfileRecordTypeSchema>

export const VerifyProfileSMSResponseSchema = z
  .object({
    default_verification_timeout_secs: z
      .int()
      .meta({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      })
      .exactOptional(),
    messaging_enabled: z
      .boolean()
      .meta({ description: 'Enables SMS text messaging for the Verify profile.', examples: [true] })
      .exactOptional(),
    messaging_template: z
      .string()
      .meta({
        description:
          'Optionally sets a messaging text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
        examples: ['Hello, this is the Acme Inc verification code you requested: {code}.'],
      })
      .exactOptional(),
    rcs_enabled: z
      .boolean()
      .meta({ description: 'Enables RCS messaging for the Verify profile.', examples: [true] })
      .exactOptional(),
    vsms_enabled: z
      .boolean()
      .meta({ description: 'Enables VSMS for the Verify profile.', examples: [true] })
      .exactOptional(),
  })
  .meta({ ref: 'VerifyProfileSMSResponse' })

export type VerifyProfileSMSResponse = z.infer<typeof VerifyProfileSMSResponseSchema>

export const VerifyProfileWhatsappResponseSchema = z
  .object({
    app_name: z
      .string()
      .meta({
        description:
          'The name that identifies the application requesting 2fa in the verification message.',
        examples: ['Example Secure App'],
      })
      .exactOptional(),
    default_verification_timeout_secs: z
      .int()
      .meta({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      })
      .exactOptional(),
  })
  .meta({ ref: 'VerifyProfileWhatsappResponse' })

export type VerifyProfileWhatsappResponse = z.infer<typeof VerifyProfileWhatsappResponseSchema>

export const VerifyProfileResponseSchema = z
  .object({
    call: VerifyProfileCallResponseSchema.exactOptional(),
    created_at: z
      .string()
      .meta({ examples: ['2020-09-14T17:03:32.965812'] })
      .exactOptional(),
    flashcall: VerifyProfileFlashcallResponseSchema.exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] })
      .exactOptional(),
    language: z
      .string()
      .meta({ examples: ['en-US'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Test Profile'] })
      .exactOptional(),
    psd2: VerifyProfilePSD2ResponseSchema.exactOptional(),
    record_type: VerificationProfileRecordTypeSchema.exactOptional(),
    sms: VerifyProfileSMSResponseSchema.exactOptional(),
    updated_at: z
      .string()
      .meta({ examples: ['2020-09-14T17:03:32.965812'] })
      .exactOptional(),
    webhook_failover_url: z
      .string()
      .meta({ examples: ['http://example.com/webhook/failover'] })
      .exactOptional(),
    webhook_url: z
      .string()
      .meta({ examples: ['http://example.com/webhook'] })
      .exactOptional(),
    whatsapp: VerifyProfileWhatsappResponseSchema.exactOptional(),
  })
  .meta({ ref: 'VerifyProfileResponse' })

export type VerifyProfileResponse = z.infer<typeof VerifyProfileResponseSchema>

export const ListVerifyProfilesResponseSchema = z
  .object({ data: z.array(VerifyProfileResponseSchema), meta: MetaSchema })
  .meta({ description: 'A paginated list of Verify profiles' })
  .meta({ ref: 'ListVerifyProfilesResponse' })

export type ListVerifyProfilesResponse = z.infer<typeof ListVerifyProfilesResponseSchema>

export const ManagedAccountBalanceSchema = z
  .object({
    available_credit: z
      .string()
      .meta({
        description: 'Available amount to spend (balance + credit limit)',
        examples: ['400.00'],
      })
      .exactOptional(),
    balance: z
      .string()
      .meta({ description: "The account's current balance.", examples: ['300.00'] })
      .exactOptional(),
    credit_limit: z
      .string()
      .meta({ description: "The account's credit limit.", examples: ['100.00'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'The ISO 4217 currency identifier.', examples: ['USD'] })
      .exactOptional(),
    record_type: z
      .literal('balance')
      .meta({ description: 'Identifies the type of the resource.', examples: ['balance'] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        available_credit: '400.00',
        balance: '300.00',
        credit_limit: '100.00',
        currency: 'USD',
        record_type: 'balance',
      },
    ],
  })
  .meta({ ref: 'ManagedAccountBalance' })

export type ManagedAccountBalance = z.infer<typeof ManagedAccountBalanceSchema>

export const ManagedAccountSchema = z
  .object({
    api_key: z
      .string()
      .meta({
        description: "The managed account's V2 API access key",
        examples: ['KEY0174227C1D16D1B180A8FF742AD37F70_1bA4vlJKHpZcJGaSXaadFu'],
      }),
    api_token: z
      .string()
      .meta({
        description: "The managed account's V1 API token",
        examples: ['x6oexQNHTs-fZ7-QsDMOeg'],
      }),
    api_user: z
      .string()
      .meta({
        description: "The manager account's email, which serves as the V1 API user identifier",
        examples: ['managed_account@example.com'],
      }),
    balance: ManagedAccountBalanceSchema.exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    email: z
      .email()
      .meta({ description: "The managed account's email.", examples: ['user@example.com'] }),
    id: z
      .uuid()
      .meta({
        description: 'Uniquely identifies the managed account.',
        examples: ['f65ceda4-6522-4ad6-aede-98de83385123'],
      }),
    manager_account_id: z
      .string()
      .meta({
        description: 'The ID of the manager account associated with the managed account.',
        examples: ['f65ceda4-6522-4ad6-aede-98de83385123'],
      }),
    organization_name: z
      .string()
      .meta({
        description: 'The organization the managed account is associated with.',
        examples: ['Example Company LLC'],
      })
      .exactOptional(),
    record_type: z
      .literal('managed_account')
      .meta({ description: 'Identifies the type of the resource.', examples: ['managed_account'] }),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
  })
  .meta({ ref: 'ManagedAccount' })

export type ManagedAccount = z.infer<typeof ManagedAccountSchema>

export const MarkMessageAsReadRequestBodySchema = z
  .object({
    status: z.string().default('read'),
    whatsapp_user_id: z
      .string()
      .meta({ description: "The user's WhatsApp ID.", examples: ['15125551212'] }),
  })
  .meta({ examples: [{ status: 'read', whatsapp_user_id: '15125551212' }] })
  .meta({ ref: 'MarkMessageAsReadRequestBody' })

export type MarkMessageAsReadRequestBody = z.infer<typeof MarkMessageAsReadRequestBodySchema>

export const MdrDetailReportResponseSchema = z
  .object({
    connections: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
      .exactOptional(),
    directions: z.array(z.enum(['INBOUND', 'OUTBOUND'])).exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
      .exactOptional(),
    filters: z.array(FilterSchema).exactOptional(),
    id: z.uuid().meta({ description: 'Identifies the resource' }).exactOptional(),
    profiles: z
      .string()
      .meta({ examples: ['My profile'] })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['mdr_report'] })
      .exactOptional(),
    record_types: z.array(z.enum(['INCOMPLETE', 'COMPLETED', 'ERRORS'])).exactOptional(),
    report_name: z
      .string()
      .meta({ examples: ['report_name_8hvb45Gu'] })
      .exactOptional(),
    report_url: z
      .string()
      .meta({ examples: ['http://portal.telnyx.com/downloads/report_name_8hvb45Gu.csv'] })
      .exactOptional(),
    start_date: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
      .exactOptional(),
    status: z.enum(['PENDING', 'COMPLETE', 'FAILED', 'EXPIRED']).exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
      .exactOptional(),
  })
  .meta({ ref: 'MdrDetailReportResponse' })

export type MdrDetailReportResponse = z.infer<typeof MdrDetailReportResponseSchema>

export const MdrDeleteDetailReportResponseSchema = z
  .object({ data: MdrDetailReportResponseSchema.exactOptional() })
  .meta({ ref: 'MdrDeleteDetailReportResponse' })

export type MdrDeleteDetailReportResponse = z.infer<typeof MdrDeleteDetailReportResponseSchema>

export const MdrUsageRecordSchema = z
  .object({
    carrier_passthrough_fee: z
      .string()
      .meta({ examples: ['0'] })
      .exactOptional(),
    connection: z
      .string()
      .meta({ examples: ['all'] })
      .exactOptional(),
    cost: z
      .string()
      .meta({ examples: ['0'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ examples: ['USD'] })
      .exactOptional(),
    delivered: z
      .string()
      .meta({ examples: ['0'] })
      .exactOptional(),
    direction: z
      .string()
      .meta({ examples: ['outbound'] })
      .exactOptional(),
    message_type: z
      .string()
      .meta({ examples: ['SMS'] })
      .exactOptional(),
    parts: z
      .string()
      .meta({ examples: ['0'] })
      .exactOptional(),
    product: z
      .string()
      .meta({ examples: ['outbound'] })
      .exactOptional(),
    profile_id: z
      .string()
      .meta({ examples: ['All'] })
      .exactOptional(),
    received: z
      .string()
      .meta({ examples: ['0'] })
      .exactOptional(),
    sent: z
      .string()
      .meta({ examples: ['0'] })
      .exactOptional(),
    tags: z
      .string()
      .meta({ examples: ['All'] })
      .exactOptional(),
    tn_type: z
      .string()
      .meta({ examples: ['TF'] })
      .exactOptional(),
  })
  .meta({ ref: 'MdrUsageRecord' })

export type MdrUsageRecord = z.infer<typeof MdrUsageRecordSchema>

export const MdrUsageReportResponseSchema = z
  .object({
    aggregation_type: z.enum(['NO_AGGREGATION', 'PROFILE', 'TAGS']).exactOptional(),
    connections: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
      .exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Identifies the resource' }).exactOptional(),
    profiles: z
      .string()
      .meta({ examples: ['My profile'] })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['mdr_usage_report'] })
      .exactOptional(),
    report_url: z
      .string()
      .meta({ examples: ['http://portal.telnyx.com/downloads/report_name_8hvb45Gu.csv'] })
      .exactOptional(),
    result: z.array(MdrUsageRecordSchema).exactOptional(),
    start_date: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
      .exactOptional(),
    status: z.enum(['PENDING', 'COMPLETE', 'FAILED', 'EXPIRED']).exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
      .exactOptional(),
  })
  .meta({ ref: 'MdrUsageReportResponse' })

export type MdrUsageReportResponse = z.infer<typeof MdrUsageReportResponseSchema>

export const MdrDeleteUsageReportsResponseSchema = z
  .object({ data: MdrUsageReportResponseSchema.exactOptional() })
  .meta({ ref: 'MdrDeleteUsageReportsResponse' })

export type MdrDeleteUsageReportsResponse = z.infer<typeof MdrDeleteUsageReportsResponseSchema>

export const MdrDetailResponseSchema = z
  .object({
    cld: z
      .string()
      .meta({
        description: 'The destination number for a call, or the callee',
        examples: ['+1555123456'],
      })
      .exactOptional(),
    cli: z
      .string()
      .meta({
        description: 'The number associated with the person initiating the call, or the caller',
        examples: ['+1555123456'],
      })
      .exactOptional(),
    cost: z
      .string()
      .meta({ description: 'Final cost. Cost is calculated as rate * parts', examples: ['0.1'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Message sent time', examples: ['2020-07-01T00:00:00-06:00'] })
      .exactOptional(),
    currency: z
      .enum(['AUD', 'CAD', 'EUR', 'GBP', 'USD'])
      .meta({ description: 'Currency of the rate and cost', examples: ['USD'] })
      .exactOptional(),
    direction: z
      .string()
      .meta({ description: 'Direction of message - inbound or outbound.', examples: ['outbound'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Id of message detail record',
        examples: ['99b637f3-07fd-45ac-b9ca-b87208c24650'],
      })
      .exactOptional(),
    message_type: z
      .enum(['SMS', 'MMS'])
      .meta({ description: 'Type of message', examples: ['SMS'] })
      .exactOptional(),
    parts: z
      .number()
      .meta({
        description:
          'Number of parts this message has. Max number of character is 160. If message contains more characters then that it will be broken down in multiple parts',
        examples: [2],
      })
      .exactOptional(),
    profile_name: z
      .string()
      .meta({
        description:
          'Configured profile name. New profiles can be created and configured on Telnyx portal',
        examples: ['configured-profile-name'],
      })
      .exactOptional(),
    rate: z
      .string()
      .meta({ description: 'Rate applied to the message', examples: ['0.05'] })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['mdr_report'] })
      .exactOptional(),
    status: z
      .enum([
        'GW_TIMEOUT',
        'DELIVERED',
        'DLR_UNCONFIRMED',
        'DLR_TIMEOUT',
        'RECEIVED',
        'GW_REJECT',
        'FAILED',
      ])
      .meta({ description: 'Message status', examples: ['DELIVERED'] })
      .exactOptional(),
  })
  .meta({ ref: 'MdrDetailResponse' })

export type MdrDetailResponse = z.infer<typeof MdrDetailResponseSchema>

export const MdrGetDetailReportByIdResponseSchema = z
  .object({ data: MdrDetailReportResponseSchema.exactOptional() })
  .meta({ ref: 'MdrGetDetailReportByIdResponse' })

export type MdrGetDetailReportByIdResponse = z.infer<typeof MdrGetDetailReportByIdResponseSchema>

export const MdrGetDetailReportResponseSchema = z
  .object({
    data: z.array(MdrDetailReportResponseSchema).exactOptional(),
    meta: PaginationMetaSchema.exactOptional(),
  })
  .meta({ ref: 'MdrGetDetailReportResponse' })

export type MdrGetDetailReportResponse = z.infer<typeof MdrGetDetailReportResponseSchema>

export const MdrGetDetailResponseSchema = z
  .object({
    data: z.array(MdrDetailResponseSchema).exactOptional(),
    meta: PaginationMetaSchema.exactOptional(),
  })
  .meta({ ref: 'MdrGetDetailResponse' })

export type MdrGetDetailResponse = z.infer<typeof MdrGetDetailResponseSchema>

export const MdrGetSyncUsageReportResponseSchema = z
  .object({ data: MdrUsageReportResponseSchema.exactOptional() })
  .meta({ ref: 'MdrGetSyncUsageReportResponse' })

export type MdrGetSyncUsageReportResponse = z.infer<typeof MdrGetSyncUsageReportResponseSchema>

export const MdrGetUsageReportsByIdResponseSchema = z
  .object({ data: MdrUsageReportResponseSchema.exactOptional() })
  .meta({ ref: 'MdrGetUsageReportsByIdResponse' })

export type MdrGetUsageReportsByIdResponse = z.infer<typeof MdrGetUsageReportsByIdResponseSchema>

export const MdrGetUsageReportsResponseSchema = z
  .object({
    data: z.array(MdrUsageReportResponseSchema).exactOptional(),
    meta: PaginationMetaSchema.exactOptional(),
  })
  .meta({ ref: 'MdrGetUsageReportsResponse' })

export type MdrGetUsageReportsResponse = z.infer<typeof MdrGetUsageReportsResponseSchema>

export const MessageBodySchema = z
  .object({
    message_body: z
      .string()
      .meta({
        description: 'Text of the message. This is available only for last 7 days',
        examples: ['This is message text'],
      })
      .exactOptional(),
    record_type: z
      .string()
      .default('message_body')
      .meta({ examples: ['message_body'] })
      .exactOptional(),
  })
  .meta({ ref: 'MessageBody' })

export type MessageBody = z.infer<typeof MessageBodySchema>

export const MdrMessageBodyResponseSchema = z
  .object({ data: MessageBodySchema.exactOptional() })
  .meta({ ref: 'MdrMessageBodyResponse' })

export type MdrMessageBodyResponse = z.infer<typeof MdrMessageBodyResponseSchema>

export const MdrPostDetailReportRequestSchema = z
  .object({
    connections: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .exactOptional(),
    directions: z.array(z.enum(['INBOUND', 'OUTBOUND'])).exactOptional(),
    end_date: z.iso.datetime({ offset: true }).meta({ examples: ['2020-07-01T00:00:00-06:00'] }),
    filters: z.array(FilterSchema).exactOptional(),
    include_message_body: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    profiles: z
      .string()
      .meta({ examples: ['My profile'] })
      .exactOptional(),
    record_types: z.array(z.enum(['INCOMPLETE', 'COMPLETED', 'ERRORS'])).exactOptional(),
    report_name: z.string().exactOptional(),
    start_date: z.iso.datetime({ offset: true }).meta({ examples: ['2020-07-01T00:00:00-06:00'] }),
  })
  .meta({ ref: 'MdrPostDetailReportRequest' })

export type MdrPostDetailReportRequest = z.infer<typeof MdrPostDetailReportRequestSchema>

export const MdrPostDetailReportResponseSchema = z
  .object({ data: MdrDetailReportResponseSchema.exactOptional() })
  .meta({ ref: 'MdrPostDetailReportResponse' })

export type MdrPostDetailReportResponse = z.infer<typeof MdrPostDetailReportResponseSchema>

export const MdrPostUsageReportRequestSchema = z
  .object({
    aggregation_type: z.enum(['NO_AGGREGATION', 'PROFILE', 'TAGS']),
    end_date: z.iso.datetime({ offset: true }).meta({ examples: ['2020-07-01T00:00:00-06:00'] }),
    profiles: z
      .string()
      .meta({ examples: ['My profile'] })
      .exactOptional(),
    start_date: z.iso.datetime({ offset: true }).meta({ examples: ['2020-07-01T00:00:00-06:00'] }),
  })
  .meta({ ref: 'MdrPostUsageReportRequest' })

export type MdrPostUsageReportRequest = z.infer<typeof MdrPostUsageReportRequestSchema>

export const MdrPostUsageReportsResponseSchema = z
  .object({ data: MdrUsageReportResponseSchema.exactOptional() })
  .meta({ ref: 'MdrPostUsageReportsResponse' })

export type MdrPostUsageReportsResponse = z.infer<typeof MdrPostUsageReportsResponseSchema>

export const MediaFeaturesSchema = z
  .object({
    accept_any_rtp_packets_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When enabled, Telnyx will accept RTP packets from any customer-side IP address and port, not just those to which Telnyx is sending RTP.',
      })
      .exactOptional(),
    media_handling_mode: z
      .enum(['default', 'proxy'])
      .default('default')
      .meta({
        description:
          'Controls how media is handled for the phone number. default: media routed through Telnyx with transcode support. proxy: media routed through Telnyx with no transcode support.',
      })
      .exactOptional(),
    rtp_auto_adjust_enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'When RTP Auto-Adjust is enabled, the destination RTP address port will be automatically changed to match the source of the incoming RTP packets.',
      })
      .exactOptional(),
    t38_fax_gateway_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Controls whether Telnyx will accept a T.38 re-INVITE for this phone number. Note that Telnyx will not send a T.38 re-INVITE; this option only controls whether one will be accepted.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The media features settings for a phone number.',
    examples: [
      {
        accept_any_rtp_packets_enabled: true,
        media_handling_mode: 'default',
        rtp_auto_adjust_enabled: true,
        t38_fax_gateway_enabled: true,
      },
    ],
  })
  .meta({ ref: 'MediaFeatures' })

export type MediaFeatures = z.infer<typeof MediaFeaturesSchema>

export const MediaRequestBodySchema = z
  .object({
    media_content_type: z.string().meta({ description: 'The content-type of the uplaoded media.' }),
    upload_file: z.file().meta({ description: 'The media to store with WhatsApp.' }),
    whatsapp_user_id: z.string().meta({ description: "The user's WhatsApp ID." }),
  })
  .meta({ description: '' })
  .meta({ ref: 'MediaRequestBody' })

export type MediaRequestBody = z.infer<typeof MediaRequestBodySchema>

export const MediaResourceSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date of when the media resource was created',
        examples: ['2019-01-23T18:10:02.574Z'],
      })
      .exactOptional(),
    expires_at: z
      .string()
      .meta({
        description:
          'ISO 8601 formatted date of when the media resource will expire and be deleted.',
        examples: ['2020-01-23T18:10:02.574Z'],
      })
      .exactOptional(),
    media_name: z
      .string()
      .meta({ description: 'Uniquely identifies a media resource.' })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date of when the media resource was last updated',
        examples: ['2019-01-23T18:10:02.574Z'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        created_at: '2019-01-23T18:10:02.574Z',
        expires_at: '2020-01-23T18:10:02.574Z',
        media_name: 'f5586561-8ff0-4291-a0ac-84fe544797bd',
        updated_at: '2019-01-23T18:10:02.574Z',
      },
    ],
  })
  .meta({ ref: 'MediaResource' })

export type MediaResource = z.infer<typeof MediaResourceSchema>

export const MessageSchema = z
  .object({
    id: z.string().exactOptional(),
    record_type: z
      .literal('whatsapp_message_id')
      .meta({ description: 'Identifies the type of the resource.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description: '',
    examples: [{ id: 'gBEGkYiEB1VXAglK1ZEqA1YKPrU', record_type: 'whatsapp_message_id' }],
  })
  .meta({ ref: 'Message' })

export type Message = z.infer<typeof MessageSchema>

export const MessagingFeatureSetSchema = z
  .object({
    domestic_two_way: z
      .boolean()
      .meta({
        description: 'Send messages to and receive messages from numbers in the same country.',
      }),
    international_inbound: z
      .boolean()
      .meta({ description: 'Receive messages from numbers in other countries.' }),
    international_outbound: z
      .boolean()
      .meta({ description: 'Send messages to numbers in other countries.' }),
  })
  .nullable()
  .meta({
    description:
      'The set of features available for a specific messaging use case (SMS or MMS). Features\ncan vary depending on the characteristics the phone number, as well as its current\nproduct configuration.\n',
    examples: [
      { domestic_two_way: true, international_inbound: false, international_outbound: true },
    ],
  })
  .meta({ ref: 'MessagingFeatureSet' })

export type MessagingFeatureSet = z.infer<typeof MessagingFeatureSetSchema>

export const MessagingHostedNumberOrderSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Resource unique identifier.', readOnly: true })
      .exactOptional(),
    messaging_profile_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Automatically associate the number with this messaging profile ID when the order is complete.',
      })
      .exactOptional(),
    phone_numbers: z.array(HostedNumberSchema).exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['messaging_hosted_number_order'],
        readOnly: true,
      })
      .exactOptional(),
    status: z.enum(['failed', 'pending', 'successful']).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'MessagingHostedNumberOrder' })

export type MessagingHostedNumberOrder = z.infer<typeof MessagingHostedNumberOrderSchema>

export const MessagingProfileSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Specifies whether the messaging profile is enabled or not.' })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ description: 'Identifies the type of resource.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'A user friendly name for the messaging profile.' })
      .exactOptional(),
    number_pool_settings: NumberPoolSettingsSchema.exactOptional(),
    record_type: z
      .literal('messaging_profile')
      .meta({ description: 'Identifies the type of the resource.', readOnly: true })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      })
      .exactOptional(),
    url_shortener_settings: UrlShortenerSettingsSchema.exactOptional(),
    v1_secret: z
      .string()
      .meta({ description: 'Secret used to authenticate with v1 endpoints.' })
      .exactOptional(),
    webhook_api_version: z
      .enum(['1', '2', '2010-04-01'])
      .meta({
        description:
          'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
      })
      .exactOptional(),
    webhook_failover_url: z
      .url()
      .nullable()
      .meta({
        description:
          'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
      })
      .exactOptional(),
    webhook_url: z
      .url()
      .nullable()
      .meta({
        description: 'The URL where webhooks related to this messaging profile will be sent.',
      })
      .exactOptional(),
    whitelisted_destinations: z
      .array(
        z
          .string()
          .regex(/^[A-Z]{2}$/)
          .meta({ description: 'ISO 3166-1 alpha-2 country code.' }),
      )
      .nullable()
      .meta({
        description:
          'Destinations to which the messaging profile is allowed to send. If set to `null`, all destinations will be allowed. Setting a value of `["*"]` has the equivalent effect. The elements in the list must be valid ISO 3166-1 alpha-2 country codes.',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'MessagingProfile' })

export type MessagingProfile = z.infer<typeof MessagingProfileSchema>

export const MessagingProfileMessageTypeMetricsSchema = z
  .object({
    delivered: z
      .number()
      .meta({
        description: 'The number of outbound messages successfully delivered.',
        readOnly: true,
      })
      .exactOptional(),
    label: z.string().meta({ description: 'The metric type.', readOnly: true }).exactOptional(),
    outbound_error_ratio: z
      .number()
      .meta({
        description: 'The ratio of outbound messages sent that resulted in errors.',
        readOnly: true,
      })
      .exactOptional(),
    received: z
      .number()
      .meta({ description: 'The number of inbound messages received.', readOnly: true })
      .exactOptional(),
    sent: z
      .number()
      .meta({ description: 'The number of outbound messages sent.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    examples: [{ delivered: 990, errors: 0.01, label: 'longcode', received: 750, sent: 1000 }],
  })
  .meta({ ref: 'MessagingProfileMessageTypeMetrics' })

export type MessagingProfileMessageTypeMetrics = z.infer<
  typeof MessagingProfileMessageTypeMetricsSchema
>

export const MessagingProfileDetailedMetricSchema = z
  .object({
    metrics: z.array(MessagingProfileMessageTypeMetricsSchema).exactOptional(),
    timestamp: z
      .string()
      .meta({
        description: 'The timestamp of the aggregated data.',
        examples: ['2019-01-23T18:10:02.574Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'MessagingProfileDetailedMetric' })

export type MessagingProfileDetailedMetric = z.infer<typeof MessagingProfileDetailedMetricSchema>

export const MessagingProfileHighLevelMetricsSchema = z
  .object({
    inbound: z
      .object({
        received: z
          .number()
          .meta({ description: 'The number of inbound messages received.', readOnly: true })
          .exactOptional(),
      })
      .exactOptional(),
    messaging_profile_id: z
      .uuid()
      .meta({ description: 'Identifies the type of resource.', readOnly: true })
      .exactOptional(),
    outbound: z
      .object({
        delivered: z
          .number()
          .meta({
            description: 'The number of outbound messages successfully delivered.',
            readOnly: true,
          })
          .exactOptional(),
        error_ratio: z
          .number()
          .meta({
            description: 'The ratio of messages sent that resulted in errors.',
            readOnly: true,
          })
          .exactOptional(),
        sent: z
          .number()
          .meta({ description: 'The number of outbound messages sent.', readOnly: true })
          .exactOptional(),
      })
      .exactOptional(),
    phone_numbers: z
      .number()
      .meta({
        description: 'The number of phone numbers associated with the messaging profile.',
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .literal('messaging_profile_metrics')
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['messaging_profile_metrics'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        inbound: { received: 850 },
        messaging_profile_id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        outbound: { delivered: 990, errors: 0.01, sent: 1000 },
        phone_numbers: 250,
        record_type: 'messaging_profile_metrics',
      },
    ],
  })
  .meta({ ref: 'MessagingProfileHighLevelMetrics' })

export type MessagingProfileHighLevelMetrics = z.infer<
  typeof MessagingProfileHighLevelMetricsSchema
>

export const MessagingProfileDetailedMetricsSchema = z
  .object({
    detailed: z.array(MessagingProfileDetailedMetricSchema).exactOptional(),
    overview: MessagingProfileHighLevelMetricsSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'MessagingProfileDetailedMetrics' })

export type MessagingProfileDetailedMetrics = z.infer<typeof MessagingProfileDetailedMetricsSchema>

export const MessagingUrlDomainSchema = z
  .object({
    id: z.string().exactOptional(),
    record_type: z.string().exactOptional(),
    url_domain: z.string().exactOptional(),
    use_case: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        id: '464bd54e-a328-4b11-a131-28e6793cb6f2',
        record_type: 'messaging_url_domain',
        url_domain: 'http://example.com',
        use_case: 'test',
      },
    ],
  })
  .meta({ ref: 'MessagingUrlDomain' })

export type MessagingUrlDomain = z.infer<typeof MessagingUrlDomainSchema>

export const MetadataSchema = z
  .object({
    page_number: z
      .number()
      .meta({
        description: 'Current Page based on pagination settings (included when defaults are used.)',
        examples: [3],
      })
      .exactOptional(),
    page_size: z
      .number()
      .meta({
        description:
          'Number of results to return per page based on pagination settings (included when defaults are used.)',
        examples: [1],
      })
      .exactOptional(),
    total_pages: z
      .number()
      .meta({ description: 'Total number of pages based on pagination settings', examples: [13] })
      .exactOptional(),
    total_results: z
      .number()
      .meta({ description: 'Total number of results', examples: [13] })
      .exactOptional(),
  })
  .meta({ ref: 'Metadata' })

export type Metadata = z.infer<typeof MetadataSchema>

export const MobileOperatorNetworkSchema = z
  .object({
    country_code: z
      .string()
      .meta({
        description: 'The mobile operator two-character (ISO 3166-1 alpha-2) origin country code.',
        examples: ['US'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      })
      .exactOptional(),
    mcc: z
      .string()
      .meta({
        description:
          "MCC stands for Mobile Country Code. It's a three decimal digit that identifies a country.<br/><br/>\nThis code is commonly seen joined with a Mobile Network Code (MNC) in a tuple that allows identifying a carrier known as PLMN (Public Land Mobile Network) code.",
        examples: ['310'],
      })
      .exactOptional(),
    mnc: z
      .string()
      .meta({
        description:
          "MNC stands for Mobile Network Code. It's a two to three decimal digits that identify a network.<br/><br/>\n This code is commonly seen joined with a Mobile Country Code (MCC) in a tuple that allows identifying a carrier known as PLMN (Public Land Mobile Network) code.",
        examples: ['410'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The operator network name.', examples: ['AT&T Mobility (USACG)'] })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['mobile_operator_network'],
        readOnly: true,
      })
      .exactOptional(),
    tadig: z
      .string()
      .meta({
        description:
          'TADIG stands for Transferred Account Data Interchange Group. The TADIG code is a unique identifier for network operators in GSM mobile networks.',
        examples: ['USACG'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'MobileOperatorNetwork' })

export type MobileOperatorNetwork = z.infer<typeof MobileOperatorNetworkSchema>

export const MobileOperatorNetworkPreferencesRequestSchema = z
  .object({
    mobile_operator_network_id: z
      .uuid()
      .meta({
        description: 'The mobile operator network resource identification UUID.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      })
      .exactOptional(),
    priority: z
      .int()
      .meta({
        description:
          'It determines what is the priority of a specific operator network that should be assumed by a SIM card when connecting to a network. The highest priority is 0, the second highest is 1 and so on.',
        examples: [0],
      })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'MobileOperatorNetworkPreferencesRequest' })

export type MobileOperatorNetworkPreferencesRequest = z.infer<
  typeof MobileOperatorNetworkPreferencesRequestSchema
>

export const MobileOperatorNetworksPreferencesRequestSchema = z
  .array(MobileOperatorNetworkPreferencesRequestSchema)
  .meta({
    description:
      'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
  })
  .meta({ ref: 'MobileOperatorNetworksPreferencesRequest' })

export type MobileOperatorNetworksPreferencesRequest = z.infer<
  typeof MobileOperatorNetworksPreferencesRequestSchema
>

export const MoneySchema = z
  .object({
    amount: z
      .string()
      .meta({ examples: ['0.06'] })
      .exactOptional(),
    currency: z.enum(['AUD', 'CAD', 'EUR', 'GBP', 'USD']).exactOptional(),
  })
  .meta({ ref: 'Money' })

export type Money = z.infer<typeof MoneySchema>

export const NewBillingGroupSchema = z
  .object({
    name: z.string().meta({ description: 'A name for the billing group' }).exactOptional(),
  })
  .meta({ examples: [{ name: 'string' }] })
  .meta({ ref: 'NewBillingGroup' })

export type NewBillingGroup = z.infer<typeof NewBillingGroupSchema>

export const NewLedgerBillingGroupReportSchema = z
  .object({
    month: z
      .int()
      .meta({ description: 'Month of the ledger billing group report', examples: [10] })
      .exactOptional(),
    year: z
      .int()
      .meta({ description: 'Year of the ledger billing group report', examples: [2019] })
      .exactOptional(),
  })
  .meta({ examples: [{ month: 10, year: 2019 }] })
  .meta({ ref: 'NewLedgerBillingGroupReport' })

export type NewLedgerBillingGroupReport = z.infer<typeof NewLedgerBillingGroupReportSchema>

export const NotificationChannelSchema = z
  .object({
    channel_destination: z
      .string()
      .meta({
        description: 'The destination associated with the channel type.',
        examples: ['+13125550000'],
      })
      .exactOptional(),
    channel_type_id: z
      .enum(['sms', 'voice', 'email', 'webhook'])
      .meta({ description: 'A Channel Type ID' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2019-10-15T10:07:15.527Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'A UUID.',
        examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'],
        readOnly: true,
      })
      .exactOptional(),
    notification_profile_id: z
      .string()
      .meta({
        description: 'A UUID reference to the associated Notification Profile.',
        examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'],
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2019-10-15T10:07:15.527Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A Notification Channel' })
  .meta({ ref: 'NotificationChannel' })

export type NotificationChannel = z.infer<typeof NotificationChannelSchema>

export const NotificationEventSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2019-10-15T10:07:15.527Z'],
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'A UUID.',
        examples: ['d5c395cd-9864-4609-b5e2-3f9fd4ce201a'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'A human readable name.', examples: ['Emergency Number Dialed'] })
      .exactOptional(),
    notification_category: z
      .string()
      .meta({ examples: ['Calls'] })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2019-10-15T10:07:15.527Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'An object representing the available notifications.' })
  .meta({ ref: 'NotificationEvent' })

export type NotificationEvent = z.infer<typeof NotificationEventSchema>

export const NotificationEventConditionSchema = z
  .object({
    allow_multiple_channels: z
      .boolean()
      .meta({
        description:
          'Dictates whether a notification channel id needs to be provided when creating a notficiation setting.',
        examples: [false],
      })
      .exactOptional(),
    associated_record_type: z
      .enum(['account', 'phone_number'])
      .meta({ examples: ['phone_number'] })
      .exactOptional(),
    asynchronous: z
      .boolean()
      .meta({
        description: 'Dictates whether a notification setting will take effect immediately.',
        examples: [true],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2019-10-15T10:07:15.527Z'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ examples: ['When emergency number dialed from phone number X'] })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'A UUID.',
        examples: ['70c7c5cb-dce2-4124-accb-870d39dbe852'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['from phone number'] })
      .exactOptional(),
    notification_event_id: z
      .string()
      .meta({ examples: ['d5c395cd-9864-4609-b5e2-3f9fd4ce201a'] })
      .exactOptional(),
    parameters: z
      .array(
        z.object({
          data_type: z
            .string()
            .meta({ examples: ['string'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['phone_number'] })
            .exactOptional(),
          optional: z
            .boolean()
            .meta({ examples: [false] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    supported_channels: z
      .array(z.string())
      .meta({
        description: 'Dictates the supported notification channel types that can be emitted.',
        examples: [['webhook', 'sms', 'email', 'voice']],
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2019-10-15T10:07:15.527Z'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'NotificationEventCondition' })

export type NotificationEventCondition = z.infer<typeof NotificationEventConditionSchema>

export const NotificationProfileSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2019-10-15T10:07:15.527Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'A UUID.',
        examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'],
        readOnly: true,
      })
      .exactOptional(),
    name: z.string().meta({ description: 'A human readable name.' }).exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2019-10-15T10:07:15.527Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A Collection of Notification Channels' })
  .meta({ ref: 'NotificationProfile' })

export type NotificationProfile = z.infer<typeof NotificationProfileSchema>

export const NotificationSettingSchema = z
  .object({
    associated_record_type: z
      .string()
      .meta({ examples: ['phone_number'], readOnly: true })
      .exactOptional(),
    associated_record_type_value: z
      .string()
      .meta({ examples: ['+13125550000'], readOnly: true })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2019-10-15T10:07:15.527Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'A UUID.',
        examples: ['8eb5b5f9-5893-423c-9f15-b487713d44d4'],
        readOnly: true,
      })
      .exactOptional(),
    notification_channel_id: z
      .string()
      .meta({
        description: 'A UUID reference to the associated Notification Channel.',
        examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'],
      })
      .exactOptional(),
    notification_event_condition_id: z
      .string()
      .meta({
        description: 'A UUID reference to the associated Notification Event Condition.',
        examples: ['70c7c5cb-dce2-4124-accb-870d39dbe852'],
      })
      .exactOptional(),
    notification_profile_id: z
      .string()
      .meta({
        description: 'A UUID reference to the associated Notification Profile.',
        examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'],
      })
      .exactOptional(),
    parameters: z
      .array(
        z.object({
          name: z
            .string()
            .meta({ examples: ['phone_number'] })
            .exactOptional(),
          value: z
            .string()
            .meta({ examples: ['+13125550000'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    status: z
      .enum([
        'enabled',
        'enable-received',
        'enable-pending',
        'enable-submtited',
        'delete-received',
        'delete-pending',
        'delete-submitted',
        'deleted',
      ])
      .meta({
        description: 'Most preferences apply immediately; however, other may needs to propagate.',
        examples: ['enable-received'],
        readOnly: true,
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        examples: ['2019-10-15T10:07:15.527Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NotificationSetting' })

export type NotificationSetting = z.infer<typeof NotificationSettingSchema>

export const NumberBlockOrderSchema = z
  .object({
    connection_id: z
      .string()
      .meta({
        description:
          'Identifies the connection associated to all numbers in the phone number block.',
        examples: ['346789098765567'],
      })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'An ISO 8901 datetime string denoting when the number order was created.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
    customer_reference: z
      .string()
      .meta({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true })
      .exactOptional(),
    messaging_profile_id: z
      .string()
      .meta({
        description:
          'Identifies the messaging profile associated to all numbers in the phone number block.',
        examples: ['abc85f64-5717-4562-b3fc-2c9600'],
      })
      .exactOptional(),
    phone_numbers_count: z
      .int()
      .meta({
        description: 'The count of phone numbers in the number order.',
        examples: [1],
        readOnly: true,
      })
      .exactOptional(),
    range: z
      .int()
      .meta({ description: 'The phone number range included in the block.', examples: [10] })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['number_block_order'], readOnly: true })
      .exactOptional(),
    requirements_met: z
      .boolean()
      .meta({
        description: 'True if all requirements are met for every phone number, false otherwise.',
        examples: [true],
        readOnly: true,
      })
      .exactOptional(),
    starting_number: z
      .string()
      .meta({ description: 'Starting phone number block', examples: ['+19705555000'] })
      .exactOptional(),
    status: z
      .enum(['pending', 'success', 'failure'])
      .meta({ description: 'The status of the order.', examples: ['success'], readOnly: true })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'An ISO 8901 datetime string for when the number order was updated.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'NumberBlockOrder' })

export type NumberBlockOrder = z.infer<typeof NumberBlockOrderSchema>

export const NumberHealthMetricsSchema = z
  .object({
    inbound_outbound_ratio: z
      .float32()
      .meta({ description: 'The ratio of messages received to the number of messages sent.' }),
    message_count: z
      .int()
      .meta({ description: 'The number of messages analyzed for the health metrics.' }),
    spam_ratio: z
      .float32()
      .meta({
        description: 'The ratio of messages blocked for spam to the number of messages attempted.',
      }),
    success_ratio: z
      .float32()
      .meta({
        description:
          'The ratio of messages sucessfully delivered to the number of messages attempted.',
      }),
  })
  .meta({
    description:
      "High level health metrics about the number and it's messaging sending patterns.\n",
    examples: [{ inbound_outbound_ratio: 1, message_count: 10, spam_ratio: 10, success_ratio: 2 }],
  })
  .meta({ ref: 'NumberHealthMetrics' })

export type NumberHealthMetrics = z.infer<typeof NumberHealthMetricsSchema>

export const PortabilitySchema = z
  .object({
    altspid: z
      .string()
      .meta({
        description:
          'Alternative SPID (Service Provider ID). Often used when a carrier is using a number from another carrier',
        examples: ['073H'],
      })
      .exactOptional(),
    altspid_carrier_name: z
      .string()
      .meta({ description: 'Alternative service provider name', examples: ['Telnyx/4'] })
      .exactOptional(),
    altspid_carrier_type: z
      .string()
      .meta({ description: 'Alternative service provider type', examples: ['3'] })
      .exactOptional(),
    city: z
      .string()
      .meta({
        description:
          'City name extracted from the locality in the Local Exchange Routing Guide (LERG) database',
        examples: ['WAUKEGAN'],
      })
      .exactOptional(),
    line_type: z
      .string()
      .meta({ description: 'Type of number', examples: ['voip'] })
      .exactOptional(),
    lrn: z
      .string()
      .meta({
        description: 'Local Routing Number, if assigned to the requested phone number',
        examples: ['2245701999'],
      })
      .exactOptional(),
    ocn: z
      .string()
      .meta({
        description:
          'Operating Company Name (OCN) as per the Local Exchange Routing Guide (LERG) database',
        examples: ['073H'],
      })
      .exactOptional(),
    ported_date: z
      .string()
      .meta({
        description: 'ISO-formatted date when the requested phone number has been ported',
        examples: ['2017-10-20'],
      })
      .exactOptional(),
    ported_status: z
      .enum(['Y', 'N', ''])
      .meta({
        description: 'Indicates whether or not the requested phone number has been ported',
        examples: ['Y'],
      })
      .exactOptional(),
    spid: z
      .string()
      .meta({ description: 'SPID (Service Provider ID)', examples: ['073H'] })
      .exactOptional(),
    spid_carrier_name: z
      .string()
      .meta({ description: 'Service provider name', examples: ['Telnyx/4'] })
      .exactOptional(),
    spid_carrier_type: z
      .string()
      .meta({ description: 'Service provider type', examples: ['3'] })
      .exactOptional(),
    state: z
      .string()
      .meta({ examples: ['Illinois'] })
      .exactOptional(),
  })
  .meta({ ref: 'Portability' })

export type Portability = z.infer<typeof PortabilitySchema>

export const NumberLookupRecordSchema = z
  .object({
    caller_name: CallerNameSchema.exactOptional(),
    carrier: CarrierSchema.exactOptional(),
    country_code: z
      .string()
      .meta({
        description: 'Region code that matches the specific country calling code',
        examples: ['US'],
      })
      .exactOptional(),
    fraud: z
      .string()
      .meta({ description: 'Unused', examples: [null] })
      .exactOptional(),
    national_format: z
      .string()
      .meta({
        description:
          'Hyphen-separated national number, preceded by the national destination code (NDC), with a 0 prefix, if an NDC is found',
        examples: ['(0312) 945-7420'],
      })
      .exactOptional(),
    phone_number: z
      .string()
      .meta({ description: 'E164-formatted phone number', examples: ['+13129457420'] })
      .exactOptional(),
    portability: PortabilitySchema.exactOptional(),
    record_type: z
      .string()
      .meta({ description: 'Identifies the type of record', examples: ['number_lookup'] })
      .exactOptional(),
  })
  .meta({ ref: 'NumberLookupRecord' })

export type NumberLookupRecord = z.infer<typeof NumberLookupRecordSchema>

export const NumberOrderSchema = z
  .object({
    billing_group_id: z
      .string()
      .meta({
        description: 'Identifies the messaging profile associated with the phone number.',
        examples: ['abc85f64-5717-4562-b3fc-2c9600'],
      })
      .exactOptional(),
    connection_id: z
      .string()
      .meta({
        description: 'Identifies the connection associated with this phone number.',
        examples: ['346789098765567'],
      })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'An ISO 8901 datetime string denoting when the number order was created.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
    customer_reference: z
      .string()
      .meta({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true })
      .exactOptional(),
    messaging_profile_id: z
      .string()
      .meta({
        description: 'Identifies the messaging profile associated with the phone number.',
        examples: ['abc85f64-5717-4562-b3fc-2c9600'],
      })
      .exactOptional(),
    phone_numbers_count: z
      .int()
      .meta({
        description: 'The count of phone numbers in the number order.',
        examples: [1],
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['number_order'], readOnly: true })
      .exactOptional(),
    requirements_met: z
      .boolean()
      .meta({
        description: 'True if all requirements are met for every phone number, false otherwise.',
        examples: [true],
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['pending', 'success', 'failure'])
      .meta({ description: 'The status of the order.', readOnly: true })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'An ISO 8901 datetime string for when the number order was updated.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NumberOrder' })

export type NumberOrder = z.infer<typeof NumberOrderSchema>

export const NumberOrderBlockEventSchema = z
  .object({ data: NumberBlockOrderSchema.exactOptional() })
  .meta({ ref: 'NumberOrderBlockEvent' })

export type NumberOrderBlockEvent = z.infer<typeof NumberOrderBlockEventSchema>

export const NumberOrderDocumentSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description:
          'An ISO 8901 datetime string denoting when the number order document was uploaded.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
    customer_reference: z
      .string()
      .meta({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      })
      .exactOptional(),
    file_id: z
      .string()
      .meta({
        description: 'The id of the file to associate as a number order document.',
        examples: ['1e3c5822-0362-4702-8e46-5a129f0d3976'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['387d1e31-a218-4375-8151-103f2d5e2d2c'], readOnly: true })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['number_order_document'], readOnly: true })
      .exactOptional(),
    requirement_type: z
      .enum(['address_proof', 'identification', 'reg_form'])
      .meta({ readOnly: true })
      .exactOptional(),
    requirements_id: z
      .string()
      .meta({
        description: 'Unique id for a requirement.',
        examples: ['36aaf27d-986b-493c-bd1b-de16af2e4292'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'NumberOrderDocument' })

export type NumberOrderDocument = z.infer<typeof NumberOrderDocumentSchema>

export const NumberOrderPhoneNumberSchema = z
  .object({
    country_code: z
      .string()
      .meta({ examples: ['US'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['dc8e4d67-33a0-4cbb-af74-7b58f05bd494'], readOnly: true })
      .exactOptional(),
    order_request_id: z
      .uuid()
      .meta({ examples: ['dc8e4d67-33a0-4cbb-af74-7b58f05bd495'] })
      .exactOptional(),
    phone_number: z
      .string()
      .meta({ examples: ['+19705555098'] })
      .exactOptional(),
    phone_number_type: z
      .enum(['local', 'toll-free', 'mobile', 'national', 'shared-cost'])
      .meta({ examples: ['local'] })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['number_order_phone_number'], readOnly: true })
      .exactOptional(),
    regulatory_requirements: z.array(PhoneNumberRegulatoryRequirementSchema).exactOptional(),
    requirements_met: z
      .boolean()
      .meta({
        description: 'True if all requirements are met for a phone number, false otherwise.',
        examples: [true],
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['pending', 'success', 'failure'])
      .meta({ description: 'The status of the phone number in the order.', readOnly: true })
      .exactOptional(),
    sub_number_order_id: z
      .uuid()
      .meta({ examples: ['dc8e4d67-33a0-4cbb-af74-7b58f05bd496'] })
      .exactOptional(),
  })
  .meta({ ref: 'NumberOrderPhoneNumber' })

export type NumberOrderPhoneNumber = z.infer<typeof NumberOrderPhoneNumberSchema>

export const NumberOrderWithPhoneNumbersSchema = z
  .intersection(
    NumberOrderSchema,
    z.object({ phone_numbers: z.array(PhoneNumberSchema).exactOptional() }),
  )
  .meta({ ref: 'NumberOrderWithPhoneNumbers' })

export type NumberOrderWithPhoneNumbers = z.infer<typeof NumberOrderWithPhoneNumbersSchema>

export const NumberOrderedSchema = z
  .object({
    event_type: z
      .string()
      .meta({
        description: 'The type of event being delivered.',
        examples: ['number_order.complete'],
      })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Identifies the type of resource.' }).exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO 8601 formatted date indicating when the resource was created.' })
      .exactOptional(),
    payload: NumberOrderSchema.exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({ ref: 'NumberOrdered' })

export type NumberOrdered = z.infer<typeof NumberOrderedSchema>

export const NumberOrderedEventSchema = z
  .object({ data: NumberOrderedSchema.exactOptional() })
  .meta({ ref: 'NumberOrderedEvent' })

export type NumberOrderedEvent = z.infer<typeof NumberOrderedEventSchema>

export const NumberReservationSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description:
          'An ISO 8901 datetime string denoting when the numbers reservation was created.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
    customer_reference: z
      .string()
      .meta({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true })
      .exactOptional(),
    phone_numbers: z.array(ReservedPhoneNumberSchema).exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['number_reservation'], readOnly: true })
      .exactOptional(),
    status: z
      .enum(['pending', 'success', 'failure'])
      .meta({ description: 'The status of the entire reservation.', readOnly: true })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'An ISO 8901 datetime string for when the number reservation was updated.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'NumberReservation' })

export type NumberReservation = z.infer<typeof NumberReservationSchema>

export const OutboundMessagePayloadSchema = z
  .object({
    completed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO 8601 formatted date indicating when the message was finalized.' })
      .exactOptional(),
    cost: z
      .object({
        amount: z
          .string()
          .meta({ description: 'The amount deducted from your account.' })
          .exactOptional(),
        currency: z
          .string()
          .meta({ description: 'The ISO 4217 currency identifier.' })
          .exactOptional(),
      })
      .nullable()
      .exactOptional(),
    direction: z
      .literal('outbound')
      .meta({
        description:
          'The direction of the message. Inbound messages are sent to you whereas outbound messages are sent from you.',
        examples: ['outbound'],
      })
      .exactOptional(),
    encoding: z
      .string()
      .meta({ description: 'Encoding scheme used for the message body.' })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({
        description:
          'These errors may point at addressees when referring to unsuccessful/unconfirmed delivery statuses.',
      })
      .exactOptional(),
    from: z
      .object({
        carrier: z.string().meta({ description: 'The carrier of the receiver.' }).exactOptional(),
        line_type: z
          .enum(['Wireline', 'Wireless', 'VoWiFi', 'VoIP', 'Pre-Paid Wireless', ''])
          .meta({ description: 'The line-type of the receiver.' })
          .exactOptional(),
        phone_number: z
          .string()
          .meta({
            description:
              'Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short code).',
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Identifies the type of resource.' }).exactOptional(),
    media: z
      .array(
        z.object({
          content_type: z
            .string()
            .nullable()
            .meta({ description: 'The MIME type of the requested media.' })
            .exactOptional(),
          sha256: z
            .string()
            .nullable()
            .meta({ description: 'The SHA256 hash of the requested media.' })
            .exactOptional(),
          size: z
            .int()
            .nullable()
            .meta({ description: 'The size of the requested media.' })
            .exactOptional(),
          url: z
            .url()
            .meta({ description: 'The url of the media requested to be sent.' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    messaging_profile_id: z
      .string()
      .meta({ description: 'Unique identifier for a messaging profile.' })
      .exactOptional(),
    organization_id: z
      .uuid()
      .meta({ description: 'The id of the organization the messaging profile belongs to.' })
      .exactOptional(),
    parts: z
      .int()
      .min(1)
      .max(10)
      .meta({ description: "Number of parts into which the message's body must be split." })
      .exactOptional(),
    received_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the message request was received.',
      })
      .exactOptional(),
    record_type: z
      .literal('message')
      .meta({ description: 'Identifies the type of the resource.', examples: ['message'] })
      .exactOptional(),
    sent_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO 8601 formatted date indicating when the message was sent.' })
      .exactOptional(),
    subject: z
      .string()
      .nullable()
      .meta({ description: 'Subject of multimedia message' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'Tags associated with the resource.' })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description: 'Message body (i.e., content) as a non-empty string.\n\n**Required for SMS**',
      })
      .exactOptional(),
    to: z
      .array(
        z.object({
          carrier: z.string().meta({ description: 'The carrier of the receiver.' }).exactOptional(),
          line_type: z
            .enum(['Wireline', 'Wireless', 'VoWiFi', 'VoIP', 'Pre-Paid Wireless', ''])
            .meta({ description: 'The line-type of the receiver.' })
            .exactOptional(),
          phone_number: z
            .string()
            .meta({
              description: 'Receiving address (+E.164 formatted phone number or short code).',
            })
            .exactOptional(),
          status: z
            .enum([
              'queued',
              'sending',
              'sent',
              'expired',
              'sending_failed',
              'delivery_unconfirmed',
              'delivered',
              'delivery_failed',
            ])
            .meta({ description: 'The delivery status of the message.' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    type: z.enum(['SMS', 'MMS']).meta({ description: 'The type of message.' }).exactOptional(),
    valid_until: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          "Message must be out of the queue by this time or else it will be discarded and marked as 'sending_failed'. Once the message moves out of the queue, this field will be nulled",
      })
      .exactOptional(),
    webhook_failover_url: z
      .url()
      .nullable()
      .meta({
        description:
          'The failover URL where webhooks related to this message will be sent if sending to the primary URL fails.',
      })
      .exactOptional(),
    webhook_url: z
      .url()
      .nullable()
      .meta({ description: 'The URL where webhooks related to this message will be sent.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'OutboundMessagePayload' })

export type OutboundMessagePayload = z.infer<typeof OutboundMessagePayloadSchema>

export const OutboundMessageSchema = z
  .object({
    event_type: z
      .enum(['message.sent', 'message.finalized'])
      .meta({ description: 'The type of event being delivered.', examples: ['message.sent'] })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Identifies the type of resource.' }).exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO 8601 formatted date indicating when the resource was created.' })
      .exactOptional(),
    payload: OutboundMessagePayloadSchema.exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'OutboundMessage' })

export type OutboundMessage = z.infer<typeof OutboundMessageSchema>

export const OutboundMessageEventSchema = z
  .object({
    data: OutboundMessageSchema.exactOptional(),
    meta: z
      .object({
        attempt: z
          .int()
          .meta({ description: 'Number of attempts to deliver the webhook event.', examples: [1] })
          .exactOptional(),
        delivered_to: z
          .url()
          .meta({
            description: 'The webhook URL the event was delivered to.',
            examples: ['https://www.example.com/hooks'],
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'OutboundMessageEvent' })

export type OutboundMessageEvent = z.infer<typeof OutboundMessageEventSchema>

export const OutboundVoiceProfileSchema = z
  .object({
    billing_group_id: z
      .uuid()
      .nullable()
      .default(null)
      .meta({
        description:
          'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      })
      .exactOptional(),
    call_recording: OutboundCallRecordingSchema.exactOptional(),
    concurrent_call_limit: z
      .int()
      .nullable()
      .meta({
        description: 'Must be no more than your global concurrent call limit. Null means no limit.',
        examples: [10],
      })
      .exactOptional(),
    connections_count: z
      .int()
      .meta({
        description: 'Amount of connections associated with this outbound voice profile.',
        examples: [12],
      })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    daily_spend_limit: z
      .string()
      .meta({
        description:
          'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
        examples: ['100.00'],
      })
      .exactOptional(),
    daily_spend_limit_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
        examples: [true],
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
        examples: [true],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Identifies the resource.', examples: ['1293384261075731499'] })
      .exactOptional(),
    max_destination_rate: z
      .number()
      .meta({
        description:
          'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
      })
      .exactOptional(),
    name: z
      .string()
      .min(3)
      .meta({
        description: 'A user-supplied name to help with organization.',
        examples: ['office'],
      }),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['outbound_voice_profile'],
      })
      .exactOptional(),
    service_plan: ServicePlanSchema.exactOptional(),
    tags: z
      .array(z.string())
      .meta({ examples: [['office-profile']] })
      .exactOptional(),
    traffic_type: TrafficTypeSchema.exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    usage_payment_method: UsagePaymentMethodSchema.exactOptional(),
    whitelisted_destinations: z
      .array(z.string())
      .default(['US', 'CA'])
      .meta({
        description:
          'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
        examples: [['US', 'BR', 'AU']],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'OutboundVoiceProfile' })

export type OutboundVoiceProfile = z.infer<typeof OutboundVoiceProfileSchema>

export const PaginationMetaSimpleSchema = z
  .object({
    page_number: z
      .int()
      .meta({ examples: [2] })
      .exactOptional(),
    page_size: z
      .int()
      .meta({ examples: [25] })
      .exactOptional(),
    total_pages: z
      .int()
      .meta({ examples: [3] })
      .exactOptional(),
    total_results: z
      .int()
      .meta({ examples: [55] })
      .exactOptional(),
  })
  .meta({ ref: 'PaginationMetaSimple' })

export type PaginationMetaSimple = z.infer<typeof PaginationMetaSimpleSchema>

export const ParticipantSchema = z
  .object({
    call_control_id: z
      .string()
      .meta({
        description: 'Call Control ID associated with the partiipant of the conference',
        examples: [
          'v2:v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ',
        ],
      }),
    call_leg_id: z
      .string()
      .meta({
        description: 'Uniquely identifies the call leg associated with the participant',
        examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
      }),
    conference: z
      .object({
        id: z
          .string()
          .meta({
            description: 'Uniquely identifies the conference',
            examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the conference', examples: ['All hands meeting'] })
          .exactOptional(),
      })
      .meta({ description: 'Info about the conference that the participant is in' }),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date of when the participant was created',
        examples: ['2019-01-23T18:10:02.574Z'],
      }),
    end_conference_on_exit: z
      .boolean()
      .meta({
        description:
          'Whether the conference will end and all remaining participants be hung up after the participant leaves the conference.',
        examples: [true],
      }),
    id: z
      .string()
      .meta({
        description: 'Uniquely identifies the participant',
        examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
      }),
    muted: z.boolean().meta({ description: 'Whether the participant is muted.', examples: [true] }),
    on_hold: z
      .boolean()
      .meta({ description: 'Whether the participant is put on_hold.', examples: [true] }),
    record_type: z.literal('participant').meta({ examples: ['participant'] }),
    soft_end_conference_on_exit: z
      .boolean()
      .meta({
        description: 'Whether the conference will end after the participant leaves the conference.',
        examples: [true],
      }),
    status: z
      .enum(['joining', 'joined', 'left'])
      .meta({
        description:
          'The status of the participant with respect to the lifecycle within the conference',
        examples: ['joining'],
      }),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date of when the participant was last updated',
        examples: ['2019-01-23T18:10:02.574Z'],
      }),
    whisper_call_control_ids: z
      .array(z.string())
      .meta({
        description: 'Array of unique call_control_ids the participant can whisper to..',
        examples: [
          [
            'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
            'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
          ],
        ],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'Participant' })

export type Participant = z.infer<typeof ParticipantSchema>

export const PauseRecordingRequestSchema = z
  .object({
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'PauseRecordingRequest' })

export type PauseRecordingRequest = z.infer<typeof PauseRecordingRequestSchema>

export const PhoneNumberBlocksJobFailedOperationSchema = z
  .object({
    errors: z.array(ErrorSchema).exactOptional(),
    id: z.string().meta({ description: "The phone number's ID" }).exactOptional(),
    phone_number: z
      .e164()
      .meta({ description: 'The phone number in e164 format.' })
      .exactOptional(),
  })
  .meta({ ref: 'PhoneNumberBlocksJobFailedOperation' })

export type PhoneNumberBlocksJobFailedOperation = z.infer<
  typeof PhoneNumberBlocksJobFailedOperationSchema
>

export const PhoneNumberBlocksJobSuccessfulOperationSchema = z
  .object({
    id: z.string().meta({ description: "The phone number's ID" }).exactOptional(),
    phone_number: z
      .e164()
      .meta({ description: 'The phone number in e164 format.' })
      .exactOptional(),
  })
  .meta({ ref: 'PhoneNumberBlocksJobSuccessfulOperation' })

export type PhoneNumberBlocksJobSuccessfulOperation = z.infer<
  typeof PhoneNumberBlocksJobSuccessfulOperationSchema
>

export const PhoneNumberBlocksJobSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      })
      .exactOptional(),
    etc: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'ISO 8601 formatted date indicating when the estimated time of completion of the background job.',
        readOnly: true,
      })
      .exactOptional(),
    failed_operations: z
      .array(PhoneNumberBlocksJobFailedOperationSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the resource.',
        examples: ['42587e44-3a3e-46de-9255-0c9a7a1d1ec7'],
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['phone_number_block_job'],
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['pending', 'in_progress', 'completed', 'failed'])
      .default('pending')
      .meta({
        description: 'Indicates the completion status of the background operation.',
        examples: ['pending'],
        readOnly: true,
      })
      .exactOptional(),
    successful_operations: z
      .array(
        PhoneNumberBlocksJobSuccessfulOperationSchema.meta({
          description: 'The phone numbers successfully updated.',
        }),
      )
      .meta({ readOnly: true })
      .exactOptional(),
    type: z
      .literal('delete_phone_number_block')
      .meta({
        description: 'Identifies the type of the background job.',
        examples: ['delete_phone_number_block'],
        readOnly: true,
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'PhoneNumberBlocksJob' })

export type PhoneNumberBlocksJob = z.infer<typeof PhoneNumberBlocksJobSchema>

export const PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema = z
  .object({ phone_number_block_id: z.string() })
  .meta({ examples: [{ phone_number_block_id: 'f3946371-7199-4261-9c3d-81a0d7935146' }] })
  .meta({ ref: 'PhoneNumberBlocksJobDeletePhoneNumberBlockRequest' })

export type PhoneNumberBlocksJobDeletePhoneNumberBlockRequest = z.infer<
  typeof PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema
>

export const PhoneNumberDeletedDetailedSchema = z
  .object({
    billing_group_id: z
      .string()
      .meta({ description: 'Identifies the billing group associated with the phone number.' })
      .exactOptional(),
    call_forwarding_enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Indicates if call forwarding will be enabled for this number if forwards_to and forwarding_type are filled in. Defaults to true for backwards compatibility with APIV1 use of numbers endpoints.',
        readOnly: true,
      })
      .exactOptional(),
    call_recording_enabled: z
      .boolean()
      .meta({
        description: 'Indicates whether call recording is enabled for this number.',
        readOnly: true,
      })
      .exactOptional(),
    caller_id_name_enabled: z
      .boolean()
      .meta({
        description: 'Indicates whether caller ID is enabled for this number.',
        readOnly: true,
      })
      .exactOptional(),
    cnam_listing_enabled: z
      .boolean()
      .meta({
        description: 'Indicates whether a CNAM listing is enabled for this number.',
        readOnly: true,
      })
      .exactOptional(),
    connection_id: z
      .string()
      .meta({ description: 'Identifies the connection associated with the phone number.' })
      .exactOptional(),
    connection_name: z
      .string()
      .meta({
        description:
          'The user-assigned name of the connection to be associated with this phone number.',
        readOnly: true,
      })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description:
          'ISO 8601 formatted date indicating when the time it took to activate after the purchase.',
        readOnly: true,
      })
      .exactOptional(),
    customer_reference: z
      .string()
      .meta({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      })
      .exactOptional(),
    emergency_address_id: z
      .string()
      .meta({
        description: 'Identifies the emergency address associated with the phone number.',
        readOnly: true,
      })
      .exactOptional(),
    emergency_enabled: z
      .boolean()
      .meta({
        description: 'Indicates whether emergency services are enabled for this number.',
        readOnly: true,
      })
      .exactOptional(),
    external_pin: z
      .string()
      .meta({
        description:
          'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, Telnyx will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
      })
      .exactOptional(),
    id: IntIdSchema.exactOptional(),
    messaging_profile_id: z
      .string()
      .meta({ description: 'Identifies the messaging profile associated with the phone number.' })
      .exactOptional(),
    messaging_profile_name: z
      .string()
      .meta({
        description: 'The name of the messaging profile associated with the phone number.',
        examples: ['regional-customers'],
      })
      .exactOptional(),
    number_level_routing: z
      .enum(['enabled', 'disabled'])
      .default('enabled')
      .meta({
        description:
          'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
      })
      .exactOptional(),
    phone_number: z
      .string()
      .meta({
        description: 'The +E.164-formatted phone number associated with this record.',
        readOnly: true,
      })
      .exactOptional(),
    phone_number_type: z
      .enum(['longcode', 'tollfree'])
      .meta({ description: "The phone number's type.", readOnly: true })
      .exactOptional(),
    purchased_at: z
      .string()
      .meta({
        description:
          'ISO 8601 formatted date indicating the time the request was made to purchase the number.',
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['phone_number'],
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum([
        'purchase-pending',
        'purchase-failed',
        'port-pending',
        'port-failed',
        'active',
        'deleted',
        'emergency-only',
        'ported-out',
        'port-out-pending',
      ])
      .meta({ description: "The phone number's current status.", readOnly: true })
      .exactOptional(),
    t38_fax_gateway_enabled: z
      .boolean()
      .meta({
        description: 'Indicates whether T38 Fax Gateway for inbound calls to this number.',
        readOnly: true,
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'A list of user-assigned tags to help manage the phone number.' })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'PhoneNumberDeletedDetailed' })

export type PhoneNumberDeletedDetailed = z.infer<typeof PhoneNumberDeletedDetailedSchema>

export const PhoneNumberDetailedSchema = z
  .object({
    billing_group_id: z
      .string()
      .meta({ description: 'Identifies the billing group associated with the phone number.' })
      .exactOptional(),
    call_forwarding_enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Indicates if call forwarding will be enabled for this number if forwards_to and forwarding_type are filled in. Defaults to true for backwards compatibility with APIV1 use of numbers endpoints.',
        readOnly: true,
      })
      .exactOptional(),
    call_recording_enabled: z
      .boolean()
      .meta({
        description: 'Indicates whether call recording is enabled for this number.',
        readOnly: true,
      })
      .exactOptional(),
    caller_id_name_enabled: z
      .boolean()
      .meta({
        description: 'Indicates whether caller ID is enabled for this number.',
        readOnly: true,
      })
      .exactOptional(),
    cnam_listing_enabled: z
      .boolean()
      .meta({
        description: 'Indicates whether a CNAM listing is enabled for this number.',
        readOnly: true,
      })
      .exactOptional(),
    connection_id: z
      .string()
      .meta({ description: 'Identifies the connection associated with the phone number.' })
      .exactOptional(),
    connection_name: z
      .string()
      .meta({
        description:
          'The user-assigned name of the connection to be associated with this phone number.',
        readOnly: true,
      })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      })
      .exactOptional(),
    customer_reference: z
      .string()
      .meta({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      })
      .exactOptional(),
    emergency_address_id: z
      .string()
      .meta({
        description: 'Identifies the emergency address associated with the phone number.',
        readOnly: true,
      })
      .exactOptional(),
    emergency_enabled: z
      .boolean()
      .meta({
        description: 'Indicates whether emergency services are enabled for this number.',
        readOnly: true,
      })
      .exactOptional(),
    external_pin: z
      .string()
      .meta({
        description:
          'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, Telnyx will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
      })
      .exactOptional(),
    id: IntIdSchema.exactOptional(),
    messaging_profile_id: z
      .string()
      .meta({ description: 'Identifies the messaging profile associated with the phone number.' })
      .exactOptional(),
    messaging_profile_name: z
      .string()
      .meta({
        description: 'The name of the messaging profile associated with the phone number.',
        examples: ['regional-customers'],
      })
      .exactOptional(),
    number_level_routing: z
      .enum(['enabled', 'disabled'])
      .default('enabled')
      .meta({
        description:
          'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
      })
      .exactOptional(),
    phone_number: z
      .string()
      .meta({
        description: 'The +E.164-formatted phone number associated with this record.',
        readOnly: true,
      })
      .exactOptional(),
    phone_number_type: z
      .enum(['longcode', 'tollfree'])
      .meta({ description: "The phone number's type.", readOnly: true })
      .exactOptional(),
    purchased_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was purchased.',
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['phone_number'],
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum([
        'purchase-pending',
        'purchase-failed',
        'port-pending',
        'port-failed',
        'active',
        'deleted',
        'emergency-only',
        'ported-out',
        'port-out-pending',
      ])
      .meta({ description: "The phone number's current status.", readOnly: true })
      .exactOptional(),
    t38_fax_gateway_enabled: z
      .boolean()
      .meta({
        description: 'Indicates whether T38 Fax Gateway for inbound calls to this number.',
        readOnly: true,
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'A list of user-assigned tags to help manage the phone number.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'PhoneNumberDetailed' })

export type PhoneNumberDetailed = z.infer<typeof PhoneNumberDetailedSchema>

export const PhoneNumberEnableEmergencyRequestSchema = z
  .object({
    emergency_address_id: z
      .string()
      .meta({ description: 'Identifies the address to be used with emergency services.' }),
    emergency_enabled: z
      .boolean()
      .meta({ description: 'Indicates whether to enable emergency services on this number.' }),
  })
  .meta({ examples: [{ emergency_address_id: '53829456729313', emergency_enabled: true }] })
  .meta({ ref: 'PhoneNumberEnableEmergencyRequest' })

export type PhoneNumberEnableEmergencyRequest = z.infer<
  typeof PhoneNumberEnableEmergencyRequestSchema
>

export const PhoneNumberWithMessagingSettingsSchema = z
  .object({
    country_code: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .meta({ description: 'ISO 3166-1 alpha-2 country code.', examples: ['US'], readOnly: true })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      })
      .exactOptional(),
    eligible_messaging_products: z
      .array(z.string())
      .meta({
        description: 'The messaging products that this number can be registered to use',
        readOnly: true,
      })
      .exactOptional(),
    features: z
      .object({
        mms: MessagingFeatureSetSchema.exactOptional(),
        sms: MessagingFeatureSetSchema.exactOptional(),
      })
      .meta({ readOnly: true })
      .exactOptional(),
    health: NumberHealthMetricsSchema.exactOptional(),
    id: z
      .string()
      .meta({ description: 'Identifies the type of resource.', readOnly: true })
      .exactOptional(),
    messaging_product: z
      .string()
      .meta({
        description: 'The messaging product that the number is registered to use',
        examples: ['P2P'],
      })
      .exactOptional(),
    messaging_profile_id: z
      .string()
      .nullable()
      .meta({ description: 'Unique identifier for a messaging profile.' })
      .exactOptional(),
    phone_number: z
      .e164()
      .meta({ description: '+E.164 formatted phone number.', readOnly: true })
      .exactOptional(),
    record_type: z
      .enum(['messaging_phone_number', 'messaging_settings'])
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['messaging_settings'],
        readOnly: true,
      })
      .exactOptional(),
    traffic_type: z
      .string()
      .meta({
        description:
          'The messaging traffic or use case for which the number is currently configured.',
        examples: ['P2P'],
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .enum(['long-code', 'toll-free', 'short-code', 'longcode', 'tollfree', 'shortcode'])
      .meta({ description: 'The type of the phone number', readOnly: true })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'PhoneNumberWithMessagingSettings' })

export type PhoneNumberWithMessagingSettings = z.infer<
  typeof PhoneNumberWithMessagingSettingsSchema
>

export const PhoneNumberWithVoiceSettingsSchema = z
  .object({
    call_forwarding: CallForwardingSchema.exactOptional(),
    call_recording: CallRecordingSchema.exactOptional(),
    cnam_listing: CnamListingSchema.exactOptional(),
    connection_id: z
      .string()
      .meta({
        description: 'Identifies the connection associated with this phone number.',
        examples: ['1d0e6cb8-8668-462e-94c6-49ae0f0ed48b'],
      })
      .exactOptional(),
    customer_reference: z
      .string()
      .meta({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      })
      .exactOptional(),
    emergency: EmergencySettingsSchema.exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['1293384261075731499'],
        readOnly: true,
      })
      .exactOptional(),
    media_features: MediaFeaturesSchema.exactOptional(),
    phone_number: z
      .string()
      .meta({
        description: 'The phone number in +E164 format.',
        examples: ['+13035551234'],
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['voice_settings'],
        readOnly: true,
      })
      .exactOptional(),
    tech_prefix_enabled: z
      .boolean()
      .default(false)
      .meta({
        description: 'Controls whether a tech prefix is enabled for this phone number.',
        examples: [false],
      })
      .exactOptional(),
    translated_number: z
      .string()
      .default('')
      .meta({
        description:
          'This field allows you to rewrite the destination number of an inbound call before the call is routed to you. The value of this field may be any alphanumeric value, and the value will replace the number originally dialed.',
        examples: ['+13035559999'],
      })
      .exactOptional(),
    usage_payment_method: z
      .enum(['pay-per-minute', 'channel'])
      .default('pay-per-minute')
      .meta({
        description:
          'Controls whether a number is billed per minute or uses your concurrent channels.',
        examples: ['pay-per-minute'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'PhoneNumberWithVoiceSettings' })

export type PhoneNumberWithVoiceSettings = z.infer<typeof PhoneNumberWithVoiceSettingsSchema>

export const PhoneNumbersBulkUpdateErrorSchema = z
  .object({
    errors: z.array(ErrorSchema).exactOptional(),
    phone_number: z
      .e164()
      .meta({ description: 'The phone number in e164 format.' })
      .exactOptional(),
  })
  .meta({ ref: 'PhoneNumbersBulkUpdateError' })

export type PhoneNumbersBulkUpdateError = z.infer<typeof PhoneNumbersBulkUpdateErrorSchema>

export const PhoneNumbersJobFailedOperationSchema = z
  .object({
    errors: z.array(ErrorSchema).exactOptional(),
    id: z.string().meta({ description: "The phone number's ID" }).exactOptional(),
    phone_number: z
      .e164()
      .meta({ description: 'The phone number in e164 format.' })
      .exactOptional(),
  })
  .meta({ ref: 'PhoneNumbersJobFailedOperation' })

export type PhoneNumbersJobFailedOperation = z.infer<typeof PhoneNumbersJobFailedOperationSchema>

export const PhoneNumbersJobPendingOperationSchema = z
  .object({
    id: z.string().meta({ description: "The phone number's ID" }).exactOptional(),
    phone_number: z
      .e164()
      .meta({ description: 'The phone number in e164 format.' })
      .exactOptional(),
  })
  .meta({ ref: 'PhoneNumbersJobPendingOperation' })

export type PhoneNumbersJobPendingOperation = z.infer<typeof PhoneNumbersJobPendingOperationSchema>

export const PhoneNumbersJobSuccessfulOperationSchema = z
  .object({
    id: z.string().meta({ description: "The phone number's ID" }).exactOptional(),
    phone_number: z
      .e164()
      .meta({ description: 'The phone number in e164 format.' })
      .exactOptional(),
  })
  .meta({ ref: 'PhoneNumbersJobSuccessfulOperation' })

export type PhoneNumbersJobSuccessfulOperation = z.infer<
  typeof PhoneNumbersJobSuccessfulOperationSchema
>

export const PhoneNumbersJobSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      })
      .exactOptional(),
    etc: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'ISO 8601 formatted date indicating when the estimated time of completion of the background job.',
        readOnly: true,
      })
      .exactOptional(),
    failed_operations: z
      .array(PhoneNumbersJobFailedOperationSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the resource.',
        examples: ['42587e44-3a3e-46de-9255-0c9a7a1d1ec7'],
        readOnly: true,
      })
      .exactOptional(),
    pending_operations: z
      .array(
        PhoneNumbersJobPendingOperationSchema.meta({
          description:
            'The phone numbers pending confirmation on update results. Entries in this list are transient, and will be moved to either successful_operations or failed_operations once the processing is done.',
        }),
      )
      .meta({ readOnly: true })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['phone_numbers_job'],
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['pending', 'in_progress', 'completed', 'failed', 'expired'])
      .default('pending')
      .meta({
        description: 'Indicates the completion status of the background update.',
        examples: ['pending'],
        readOnly: true,
      })
      .exactOptional(),
    successful_operations: z
      .array(
        PhoneNumbersJobSuccessfulOperationSchema.meta({
          description: 'The phone numbers successfully updated.',
        }),
      )
      .meta({ readOnly: true })
      .exactOptional(),
    type: z
      .enum(['update_emergency_settings', 'delete_phone_numbers', 'update_phone_numbers'])
      .meta({
        description: 'Identifies the type of the background job.',
        examples: ['update_emergency_settings'],
        readOnly: true,
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'PhoneNumbersJob' })

export type PhoneNumbersJob = z.infer<typeof PhoneNumbersJobSchema>

export const PhoneNumbersJobDeletePhoneNumbersRequestSchema = z
  .object({
    phone_numbers: z.array(
      z.string().meta({ description: 'The phone numbers or IDs to be updated.' }),
    ),
  })
  .meta({ examples: [{ phone_numbers: ['+19705555098', '+19715555098', '32873127836'] }] })
  .meta({ ref: 'PhoneNumbersJobDeletePhoneNumbersRequest' })

export type PhoneNumbersJobDeletePhoneNumbersRequest = z.infer<
  typeof PhoneNumbersJobDeletePhoneNumbersRequestSchema
>

export const PhoneNumbersJobUpdateEmergencySettingsRequestSchema = z
  .object({
    emergency_address_id: z
      .string()
      .meta({ description: 'Identifies the address to be used with emergency services.' }),
    emergency_enabled: z
      .boolean()
      .meta({ description: 'Indicates whether to enable emergency services on this number.' }),
    phone_numbers: z.array(
      z.string().meta({ description: 'The phone numbers or IDs to be updated.' }),
    ),
  })
  .meta({
    examples: [
      {
        emergency_address_id: '53829456729313',
        emergency_enabled: true,
        phone_numbers: ['+19705555098', '+19715555098', '32873127836'],
      },
    ],
  })
  .meta({ ref: 'PhoneNumbersJobUpdateEmergencySettingsRequest' })

export type PhoneNumbersJobUpdateEmergencySettingsRequest = z.infer<
  typeof PhoneNumbersJobUpdateEmergencySettingsRequestSchema
>

export const PhoneNumbersJobUpdatePhoneNumbersRequestSchema = z
  .object({
    billing_group_id: z
      .string()
      .meta({ description: 'Identifies the billing group associated with the phone number.' })
      .exactOptional(),
    connection_id: z
      .string()
      .meta({ description: 'Identifies the connection associated with the phone number.' })
      .exactOptional(),
    customer_reference: z
      .string()
      .meta({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      })
      .exactOptional(),
    external_pin: z
      .string()
      .meta({
        description:
          'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, we will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
      })
      .exactOptional(),
    phone_numbers: z
      .array(z.string())
      .meta({
        description: 'Array of phone number ids and/or phone numbers in E164 format to update',
      }),
    tags: z
      .array(z.string())
      .meta({ description: 'A list of user-assigned tags to help organize phone numbers.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'PhoneNumbersJobUpdatePhoneNumbersRequest' })

export type PhoneNumbersJobUpdatePhoneNumbersRequest = z.infer<
  typeof PhoneNumbersJobUpdatePhoneNumbersRequestSchema
>

export const PlayAudioUrlRequestSchema = z
  .object({
    audio_url: z
      .string()
      .meta({
        description:
          'The URL of a file to be played back on the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
        examples: ['http://example.com/message.wav'],
      })
      .exactOptional(),
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
    loop: LoopcountSchema.default(1)
      .meta({
        description:
          'The number of times the audio file should be played. If supplied, the value must be an integer between 1 and 100, or the special string `infinity` for an endless loop.',
        examples: ['infinity'],
      })
      .exactOptional(),
    media_name: z
      .string()
      .meta({
        description:
          'The media_name of a file to be played back on the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        examples: ['my_media_uploaded_to_media_storage_api'],
      })
      .exactOptional(),
    overlay: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When enabled, audio will be mixed on top of any other audio that is actively being played back. Note that `overlay: true` will only work if there is another audio file already being played on the call.',
        examples: [true],
      })
      .exactOptional(),
    stop: z
      .string()
      .default('all')
      .meta({
        description:
          'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
        examples: ['current'],
      })
      .exactOptional(),
    target_legs: z
      .string()
      .default('self')
      .meta({
        description:
          'Specifies the leg or legs on which audio will be played. If supplied, the value must be either `self`, `opposite` or `both`.',
        examples: ['self'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'PlayAudioUrlRequest' })

export type PlayAudioUrlRequest = z.infer<typeof PlayAudioUrlRequestSchema>

export const PlaybackStopRequestSchema = z
  .object({
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
    stop: z
      .string()
      .default('all')
      .meta({
        description:
          'Use `current` to stop only the current audio or `all` to stop all audios in the queue.',
        examples: ['current'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        stop: 'all',
      },
    ],
  })
  .meta({ ref: 'PlaybackStopRequest' })

export type PlaybackStopRequest = z.infer<typeof PlaybackStopRequestSchema>

export const PortabilityCheckDetailsSchema = z
  .object({
    fast_portable: z
      .boolean()
      .meta({
        description: 'Indicates whether this phone number is FastPort eligible',
        examples: [true],
        readOnly: true,
      })
      .exactOptional(),
    not_portable_reason: z
      .string()
      .meta({
        description:
          'If this phone number is not portable, explains why. Empty string if the number is portable.',
        examples: ['No coverage'],
        readOnly: true,
      })
      .exactOptional(),
    phone_number: z
      .string()
      .meta({
        description: 'The +E.164 formatted phone number this result is about',
        examples: ['+13125550123'],
        readOnly: true,
      })
      .exactOptional(),
    portable: z
      .boolean()
      .meta({
        description: 'Indicates whether this phone number is portable',
        examples: [true],
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['portability_check_result'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'PortabilityCheckDetails' })

export type PortabilityCheckDetails = z.infer<typeof PortabilityCheckDetailsSchema>

export const PortabilityStatusSchema = z
  .enum(['pending', 'confirmed', 'provisional'])
  .meta({
    description:
      'Specifies whether Telnyx is able to confirm portability this number in the United States & Canada. International phone numbers are provisional by default.',
    examples: ['confirmed'],
  })
  .meta({ ref: 'PortabilityStatus' })

export type PortabilityStatus = z.infer<typeof PortabilityStatusSchema>

export const PortingOrderEndUserAdminSchema = z
  .object({
    account_number: z
      .string()
      .meta({
        description: "The authorized person's account number with the current service provider",
        examples: ['123abc'],
      })
      .exactOptional(),
    auth_person_name: z
      .string()
      .meta({
        description: 'Name of person authorizing the porting order',
        examples: ['Porter McPortersen II'],
      })
      .exactOptional(),
    billing_phone_number: z
      .string()
      .meta({
        description: 'Billing phone number associated with these phone numbers',
        examples: [13035551234],
      })
      .exactOptional(),
    business_identifier: z
      .string()
      .meta({
        description:
          'European business identification number. Applicable only in the European Union',
        examples: ['abc123'],
      })
      .exactOptional(),
    entity_name: z
      .string()
      .meta({
        description: 'Person Name or Company name requesting the port',
        examples: ['Porter McPortersen'],
      })
      .exactOptional(),
    pin_passcode: z
      .string()
      .meta({
        description:
          'PIN/passcode possibly required by the old service provider for extra verification',
        examples: [1234],
      })
      .exactOptional(),
    tax_identifier: z
      .string()
      .meta({
        description: 'European tax identification number. Applicable only in the European Union',
        examples: ['1234abcd'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'PortingOrderEndUserAdmin' })

export type PortingOrderEndUserAdmin = z.infer<typeof PortingOrderEndUserAdminSchema>

export const PortingOrderEndUserLocationSchema = z
  .object({
    administrative_area: z
      .string()
      .meta({ description: 'State, province, or similar of billing address', examples: ['IL'] })
      .exactOptional(),
    country_code: z
      .string()
      .meta({ description: 'ISO3166-1 alpha-2 country code of billing address', examples: ['US'] })
      .exactOptional(),
    extended_address: z
      .string()
      .meta({ description: 'Second line of billing address', examples: ['Suite 504'] })
      .exactOptional(),
    locality: z
      .string()
      .meta({ description: 'City or municipality of billing address', examples: ['Chicago'] })
      .exactOptional(),
    postal_code: z
      .string()
      .meta({ description: 'Postal Code of billing address', examples: [60654] })
      .exactOptional(),
    street_address: z
      .string()
      .meta({ description: 'First line of billing address', examples: ['311 W. Superior St'] })
      .exactOptional(),
  })
  .meta({ ref: 'PortingOrderEndUserLocation' })

export type PortingOrderEndUserLocation = z.infer<typeof PortingOrderEndUserLocationSchema>

export const PortingEndUserSchema = z
  .object({
    admin: PortingOrderEndUserAdminSchema.exactOptional(),
    location: PortingOrderEndUserLocationSchema.exactOptional(),
  })
  .meta({ ref: 'PortingEndUser' })

export type PortingEndUser = z.infer<typeof PortingEndUserSchema>

export const PortingOrderActivationSettingsSchema = z
  .object({
    activation_status: ActivationStatusSchema.exactOptional(),
    fast_port_eligible: z
      .boolean()
      .meta({
        description: 'Indicates whether this porting order is eligible for FastPort',
        examples: [true],
        readOnly: true,
      })
      .exactOptional(),
    foc_datetime_actual: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted Date/Time of the FOC date',
        examples: ['2021-03-19T10:07:15.527Z'],
      })
      .exactOptional(),
    foc_datetime_requested: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted Date/Time requested for the FOC date',
        examples: ['2021-03-19T10:07:15.527Z'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'PortingOrderActivationSettings' })

export type PortingOrderActivationSettings = z.infer<typeof PortingOrderActivationSettingsSchema>

export const RemainingNumbersActionSchema = z
  .enum(['keep', 'disconnect'])
  .meta({
    description:
      "Remaining numbers can be either kept with their current service provider or disconnected. 'new_billing_telephone_number' is required when 'remaining_numbers_action' is 'keep'.",
    examples: ['disconnect'],
  })
  .meta({ ref: 'RemainingNumbersAction' })

export type RemainingNumbersAction = z.infer<typeof RemainingNumbersActionSchema>

export const PortingOrderTypeSchema = z
  .enum(['full', 'partial'])
  .meta({
    description:
      "A port can be either 'full' or 'partial'. When type is 'full' the other attributes should be omitted.",
    examples: ['full'],
  })
  .meta({ ref: 'PortingOrderType' })

export type PortingOrderType = z.infer<typeof PortingOrderTypeSchema>

export const PortingOrderMiscSchema = z
  .object({
    new_billing_phone_number: z
      .string()
      .meta({
        description:
          'New billing phone number for the remaining numbers. Used in case the current billing phone number is being ported to Telnyx. This will be set on your account with your current service provider and should be one of the numbers remaining on that account.',
      })
      .exactOptional(),
    remaining_numbers_action: RemainingNumbersActionSchema.exactOptional(),
    type: PortingOrderTypeSchema.exactOptional(),
  })
  .meta({ ref: 'PortingOrderMisc' })

export type PortingOrderMisc = z.infer<typeof PortingOrderMiscSchema>

export const PortingOrderPhoneNumberConfigurationSchema = z
  .object({
    connection_id: z
      .string()
      .meta({
        description: 'identifies the connection to set on the numbers when ported',
        examples: ['f1486bae-f067-460c-ad43-73a92848f902'],
      })
      .exactOptional(),
    emergency_address_id: z
      .string()
      .meta({
        description: 'identifies the emergency address to set on the numbers when ported',
        examples: ['f1486bae-f067-460c-ad43-73a92848f902'],
      })
      .exactOptional(),
    messaging_profile_id: z
      .string()
      .meta({
        description: 'identifies the messaging profile to set on the numbers when ported',
        examples: ['f1486bae-f067-460c-ad43-73a92848f901'],
      })
      .exactOptional(),
    tags: z
      .array(z.string().meta({ description: 'Tag to set on the numbers when ported' }))
      .meta({ examples: [['abc', '123']] })
      .exactOptional(),
  })
  .meta({ ref: 'PortingOrderPhoneNumberConfiguration' })

export type PortingOrderPhoneNumberConfiguration = z.infer<
  typeof PortingOrderPhoneNumberConfigurationSchema
>

export const PortingOrderRequirementSchema = z
  .object({
    field_type: z
      .literal('document')
      .meta({ description: 'Type of value expected on field_value field', examples: ['document'] })
      .exactOptional(),
    field_value: z
      .string()
      .meta({
        description: 'identifies the document that satisfies this requirement',
        examples: ['9787fb5f-cbe5-4de4-b765-3303774ee9fe'],
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['porting_requirement'],
      })
      .exactOptional(),
    requirement_type_id: z
      .string()
      .meta({
        description: 'Identifies the requirement type that meets this requirement',
        examples: ['59b0762a-b274-4f76-ac32-4d5cf0272e66'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'PortingOrderRequirement' })

export type PortingOrderRequirement = z.infer<typeof PortingOrderRequirementSchema>

export const PortingOrdersExceptionTypeSchema = z
  .object({
    code: z
      .enum([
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
      ])
      .meta({ description: 'Identifier of an exception type', examples: ['ENTITY_NAME_MISMATCH'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Description of an exception type',
        examples: ['Entity name does not match that on the CSR'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'PortingOrdersExceptionType' })

export type PortingOrdersExceptionType = z.infer<typeof PortingOrdersExceptionTypeSchema>

export const PortingOrderStatusSchema = z
  .object({
    details: z
      .array(PortingOrdersExceptionTypeSchema)
      .meta({ description: "A list of 0 or more details about this porting order's status" })
      .exactOptional(),
    value: z
      .enum([
        'draft',
        'in-process',
        'submitted',
        'exception',
        'foc-date-confirmed',
        'ported',
        'canceled',
        'cancel-pending',
      ])
      .meta({ description: 'The current status of the porting order', examples: ['ported'] })
      .exactOptional(),
  })
  .meta({ description: 'Porting order status' })
  .meta({ ref: 'PortingOrderStatus' })

export type PortingOrderStatus = z.infer<typeof PortingOrderStatusSchema>

export const PortingOrderUserFeedbackSchema = z
  .object({
    user_comment: z
      .string()
      .meta({
        description: 'A comment related to the customer rating.',
        examples: ['I loved my experience porting numbers with Telnyx'],
      })
      .exactOptional(),
    user_rating: z
      .int()
      .meta({
        description:
          'Once an order is ported, cancellation is requested or the request is canceled, the user may rate their experience',
        examples: [5],
      })
      .exactOptional(),
  })
  .meta({ ref: 'PortingOrderUserFeedback' })

export type PortingOrderUserFeedback = z.infer<typeof PortingOrderUserFeedbackSchema>

export const PortingOrderSchema = z
  .object({
    activation_settings: PortingOrderActivationSettingsSchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2021-03-19T10:07:15.527Z'],
        readOnly: true,
      })
      .exactOptional(),
    end_user: PortingEndUserSchema.exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Uniquely identifies this porting order',
        examples: ['f1486bae-f067-460c-ad43-73a92848f902'],
        readOnly: true,
      })
      .exactOptional(),
    misc: PortingOrderMiscSchema.exactOptional(),
    old_service_provider_ocn: z
      .string()
      .meta({
        description: 'Identifies the old service provider',
        examples: ['Unreal Communications'],
        readOnly: true,
      })
      .exactOptional(),
    phone_number_configuration: PortingOrderPhoneNumberConfigurationSchema.exactOptional(),
    porting_phone_numbers_count: z
      .int()
      .meta({
        description: 'Count of phone numbers associated with this porting order',
        examples: [1],
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['porting_order'],
        readOnly: true,
      })
      .exactOptional(),
    requirements: z
      .array(PortingOrderRequirementSchema)
      .meta({ description: 'List of documentation requirements for porting numbers.' })
      .exactOptional(),
    status: PortingOrderStatusSchema.exactOptional(),
    support_key: z
      .string()
      .meta({
        description:
          'A key to reference this porting order when contacting Telnyx customer support',
        examples: ['123abc'],
        readOnly: true,
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2021-03-19T10:07:15.527Z'],
        readOnly: true,
      })
      .exactOptional(),
    user_feedback: PortingOrderUserFeedbackSchema.exactOptional(),
    user_reference: z
      .string()
      .meta({
        description: 'A customer-specified reference number for customer bookkeeping purposes',
        examples: ['Acct 123abc'],
      })
      .exactOptional(),
    webhook_url: z
      .url()
      .meta({ examples: ['https://example.com/porting_webhooks'] })
      .exactOptional(),
  })
  .meta({ ref: 'PortingOrder' })

export type PortingOrder = z.infer<typeof PortingOrderSchema>

export const PortingOrdersActivationJobSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2021-03-19T10:07:15.527Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Uniquely identifies this activation job',
        examples: ['f1486bae-f067-460c-ad43-73a92848f902'],
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['porting_activation_job'],
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['created', 'in-process', 'completed', 'failed'])
      .meta({ description: 'Specifies the status of this activation job' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2021-03-19T10:07:15.527Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'PortingOrdersActivationJob' })

export type PortingOrdersActivationJob = z.infer<typeof PortingOrdersActivationJobSchema>

export const PortingOrdersCommentSchema = z
  .object({
    body: z
      .string()
      .meta({ description: 'Body of comment', examples: ['Great experience so far'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        examples: ['2021-03-19T10:07:15.527Z'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['f1486bae-f067-460c-ad43-73a92848f902'] })
      .exactOptional(),
    porting_order_id: z
      .uuid()
      .meta({ examples: ['f1486bae-f067-460c-ad43-73a92848f902'] })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ description: 'Identifies the type of the resource.', examples: ['porting_comment'] })
      .exactOptional(),
    user_type: z
      .enum(['admin', 'user', 'system'])
      .meta({
        description:
          'Indicates whether this comment was created by a Telnyx Admin, user, or system',
        examples: ['user'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'PortingOrdersComment' })

export type PortingOrdersComment = z.infer<typeof PortingOrdersCommentSchema>

export const PortoutCommentSchema = z
  .object({
    body: z.string().meta({ description: 'Comment body', examples: ['This is a comment'] }),
    created_at: z
      .string()
      .meta({
        description: 'Comment creation timestamp in ISO 8601 format',
        examples: ['2018-02-02T22:25:27.521Z'],
      }),
    id: z.string().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
    portout_id: z
      .string()
      .meta({
        description: 'Identifies the associated port request',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['portout'],
        readOnly: true,
      })
      .exactOptional(),
    user_id: z
      .string()
      .meta({
        description:
          'Identifies the user who created the comment. Will be null if created by Telnyx Admin',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'PortoutComment' })

export type PortoutComment = z.infer<typeof PortoutCommentSchema>

export const PortoutDetailsSchema = z
  .object({
    carrier_name: z
      .string()
      .meta({ description: 'Carrier the number will be ported out to', examples: ['test'] })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date of when the portout was created',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    foc_date: z
      .string()
      .meta({
        description: 'ISO 8601 formatted Date/Time of the FOC date',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] })
      .exactOptional(),
    phone_numbers: z
      .array(z.string().meta({ description: 'E164 formatted phone number' }))
      .meta({
        description: 'Phone numbers associated with this portout',
        examples: [['+35312345678']],
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['portout'],
        readOnly: true,
      })
      .exactOptional(),
    requested_foc_date: z
      .string()
      .meta({
        description: 'ISO 8601 formatted Date/Time of the user requested FOC date',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    spid: z
      .string()
      .meta({
        description: 'New service provider spid',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    status: z
      .enum(['pending', 'authorized', 'ported', 'rejected', 'rejected-pending', 'canceled'])
      .meta({ description: 'Status of portout request', examples: ['rejected'] })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date of when the portout was last updated',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'PortoutDetails' })

export type PortoutDetails = z.infer<typeof PortoutDetailsSchema>

export const PrivateWirelessGatewayStatusSchema = z
  .object({
    error_code: z
      .string()
      .meta({
        description:
          'This attribute is an <a href="https://developers.telnyx.com/docs/api/v2/overview#errors">error code</a> related to the failure reason.',
        examples: [null],
        readOnly: true,
      })
      .exactOptional(),
    error_description: z
      .string()
      .meta({
        description:
          'This attribute provides a human-readable explanation of why a failure happened.',
        examples: [null],
        readOnly: true,
      })
      .exactOptional(),
    value: z
      .enum(['provisioning', 'provisioned', 'failed', 'decommissioning'])
      .default('provisioning')
      .meta({
        description:
          'The current status or failure details of the Private Wireless Gateway. <ul>\n <li><code>provisioning</code> - the Private Wireless Gateway is being provisioned.</li>\n <li><code>provisioned</code> - the Private Wireless Gateway was provisioned and able to receive connections.</li>\n <li><code>failed</code> - the provisioning had failed for a reason and it requires an intervention.</li>\n <li><code>decommissioning</code> - the Private Wireless Gateway is being removed from the network.</li>\n </ul>\n Transitioning between the provisioning and provisioned states may take some time.',
        examples: ['provisioned'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The current status or failure details of the Private Wireless Gateway.' })
  .meta({ ref: 'PrivateWirelessGatewayStatus' })

export type PrivateWirelessGatewayStatus = z.infer<typeof PrivateWirelessGatewayStatusSchema>

export const PrivateWirelessGatewaySchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      })
      .exactOptional(),
    ip_range: z
      .string()
      .meta({
        description:
          'IP block used to assign IPs to the SIM cards in the Private Wireless Gateway.',
        examples: ['100.64.1.0/24'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The private wireless gateway name.',
        examples: ['My private wireless gateway'],
      })
      .exactOptional(),
    network_id: z
      .uuid()
      .meta({
        description: 'The identification of the related network resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['private_wireless_gateway'], readOnly: true })
      .exactOptional(),
    region_code: z
      .string()
      .default('ashburn-va')
      .meta({
        description: 'The geographical region where the Private Wireless Gateway is deployed to.',
        examples: ['ashburn-va'],
      })
      .exactOptional(),
    status: PrivateWirelessGatewayStatusSchema.exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'PrivateWirelessGateway' })

export type PrivateWirelessGateway = z.infer<typeof PrivateWirelessGatewaySchema>

export const PrivateWirelessGatewayRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'The private wireless gateway name.',
        examples: ['My private wireless gateway'],
      })
      .exactOptional(),
    network_id: z
      .uuid()
      .meta({
        description: 'The identification of the related network resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      { name: 'My private wireless gateway', network_id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' },
    ],
  })
  .meta({ ref: 'PrivateWirelessGatewayRequest' })

export type PrivateWirelessGatewayRequest = z.infer<typeof PrivateWirelessGatewayRequestSchema>

export const QueueSchema = z
  .object({
    average_wait_time_secs: z
      .int()
      .meta({
        description:
          'The average time that the calls currently in the queue have spent waiting, given in seconds.',
        examples: [175],
      }),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date of when the queue was created',
        examples: ['2019-01-23T18:10:02.574Z'],
      }),
    current_size: z
      .int()
      .meta({ description: 'The number of calls currently in the queue', examples: [20] }),
    id: z
      .string()
      .meta({
        description: 'Uniquely identifies the queue',
        examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
      }),
    max_size: z
      .int()
      .meta({ description: 'The maximum number of calls allowed in the queue', examples: [50] }),
    name: z.string().meta({ description: 'Name of the queue', examples: ['support'] }),
    record_type: z.literal('queue').meta({ examples: ['queue'] }),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date of when the queue was last updated',
        examples: ['2019-01-23T18:10:02.574Z'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'Queue' })

export type Queue = z.infer<typeof QueueSchema>

export const QueueCallSchema = z
  .looseObject({
    call_control_id: z
      .string()
      .meta({
        description: 'Unique identifier and token for controlling the call.',
        examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
      }),
    call_leg_id: z
      .string()
      .meta({
        description: 'ID that is unique to the call and can be used to correlate webhook events',
        examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
      }),
    call_session_id: z
      .string()
      .meta({
        description:
          'ID that is unique to the call session and can be used to correlate webhook events',
        examples: ['428c31b6-7af4-4bcb-b68e-5013ef9657c1'],
      }),
    connection_id: z
      .string()
      .meta({
        description: 'Telnyx connection ID used in the call.',
        examples: ['7267xxxxxxxxxxxxxx'],
      }),
    enqueued_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date of when the call was put in the queue',
        examples: ['2019-01-23T18:10:02.574Z'],
      }),
    from: z
      .string()
      .meta({ description: 'Number or SIP URI placing the call.', examples: ['+35319605860'] }),
    queue_id: z
      .string()
      .meta({
        description: 'Unique identifier of the queue the call is in.',
        examples: ['ae1626cc-6f42-11ea-becd-02420a0f8b69'],
      }),
    queue_position: z
      .int()
      .meta({ description: 'Current position of the call in the queue', examples: [3] }),
    record_type: z.literal('queue_call').meta({ examples: ['queue_call'] }),
    to: z
      .string()
      .meta({
        description: 'Destination number or SIP URI of the call.',
        examples: ['+13129457420'],
      }),
    wait_time_secs: z
      .int()
      .meta({
        description: 'The time the call has been waiting in the queue, given in seconds',
        examples: [272],
      }),
  })
  .refine((val) => ['is_alive'].every((key) => key in val))
  .meta({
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
  })
  .meta({ ref: 'QueueCall' })

export type QueueCall = z.infer<typeof QueueCallSchema>

export const ReadCommentSchema = z
  .intersection(
    CommentSchema,
    z.object({
      read_at: z
        .string()
        .meta({
          description: 'An ISO 8901 datetime string for when the comment was read.',
          examples: ['2018-01-01T00:00:00.000000Z'],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ReadComment' })

export type ReadComment = z.infer<typeof ReadCommentSchema>

export const RecordingSchema = z
  .object({
    call_leg_id: z
      .string()
      .meta({
        description: 'If a call recording, uniquely identifies the recorded call leg',
        examples: ['11111111-5717-4562-b3fc-2c963f66afa6'],
      })
      .exactOptional(),
    call_session_id: z
      .string()
      .meta({
        description: 'If a call recording, uniquely identifies the recorded call session',
        examples: ['22222222-5717-4562-b3fc-2c963f66afa6'],
      })
      .exactOptional(),
    channels: z
      .enum(['single', 'dual'])
      .meta({
        description:
          'When `dual`, final audio file has the first leg on channel A, and the rest on channel B.',
        examples: ['single'],
      }),
    conference_id: z
      .string()
      .meta({
        description: 'If a conference recording, uniquely identifies the recorded conference',
        examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
      })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date of when the recording was created',
        examples: ['2019-01-23T18:10:02.574Z'],
      }),
    download_urls: z
      .object({
        mp3: z
          .string()
          .meta({ description: 'Link to download the recording in mp3 format' })
          .exactOptional(),
        wav: z
          .string()
          .meta({ description: 'Link to download the recording in wav format' })
          .exactOptional(),
      })
      .meta({ description: 'The links to download the recording files' }),
    duration_millis: z
      .int32()
      .meta({ description: 'The duration of the recording in milliseconds', examples: [60000] }),
    id: z
      .string()
      .meta({
        description: 'Uniquely identifies the recording',
        examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
      }),
    record_type: z.literal('recording').meta({ examples: ['recording'] }),
    recording_ended_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date of when the recording ended',
        examples: ['2019-01-23T18:10:02.574Z'],
      }),
    recording_started_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date of when the recording started',
        examples: ['2019-01-23T18:10:02.574Z'],
      }),
    source: z
      .enum(['conference', 'call'])
      .meta({
        description: 'The kind of event that led to this recording being created',
        examples: ['conference'],
      }),
    status: z
      .literal('completed')
      .meta({
        description:
          'The status of the recording. Only resources for `completed` recordings are currently supported',
        examples: ['completed'],
      }),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date of when the recording was last updated',
        examples: ['2019-01-23T18:10:02.574Z'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'Recording' })

export type Recording = z.infer<typeof RecordingSchema>

export const ReferRequestSchema = z
  .object({
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
    custom_headers: z
      .array(CustomSipHeaderSchema)
      .meta({
        description: 'Custom headers to be added to the SIP INVITE.',
        examples: [
          [
            { name: 'head_1', value: 'val_1' },
            { name: 'head_2', value: 'val_2' },
          ],
        ],
      })
      .exactOptional(),
    sip_address: z
      .string()
      .meta({
        description: 'The SIP URI to which the call will be referred to.',
        examples: ['sip:username@sip.non-telnyx-address.com'],
      }),
    sip_auth_password: z
      .string()
      .meta({ description: 'SIP Authentication password used for SIP challenges.' })
      .exactOptional(),
    sip_auth_username: z
      .string()
      .meta({ description: 'SIP Authentication username used for SIP challenges.' })
      .exactOptional(),
  })
  .meta({ examples: [{ sip_address: 'sip:username@sip.non-telnyx-address.com' }] })
  .meta({ ref: 'ReferRequest' })

export type ReferRequest = z.infer<typeof ReferRequestSchema>

export const RefreshRoomClientTokenRequestSchema = z
  .object({
    refresh_token: z
      .jwt()
      .meta({
        examples: [
          'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
        ],
      }),
    token_ttl_secs: z
      .int()
      .min(10)
      .max(3600)
      .default(600)
      .meta({
        description:
          "The time to live in seconds of the Client Token, after that time the Client Token is invalid and can't be used to join a Room.",
        examples: [600],
      })
      .exactOptional(),
  })
  .meta({ ref: 'RefreshRoomClientTokenRequest' })

export type RefreshRoomClientTokenRequest = z.infer<typeof RefreshRoomClientTokenRequestSchema>

export const RejectRequestSchema = z
  .object({
    cause: z
      .enum(['CALL_REJECTED', 'USER_BUSY'])
      .meta({ description: 'Cause for call rejection.', examples: ['USER_BUSY'] }),
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        cause: 'USER_BUSY',
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  })
  .meta({ ref: 'RejectRequest' })

export type RejectRequest = z.infer<typeof RejectRequestSchema>

export const ReplacedLinkClickSchema = z
  .object({
    message_id: z
      .uuid()
      .meta({ description: 'The message ID associated with the clicked link.' })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ description: 'Identifies the type of the resource.', examples: ['link_clicked'] })
      .exactOptional(),
    time_clicked: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the message request was received.',
      })
      .exactOptional(),
    to: z
      .string()
      .meta({
        description:
          'Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short code).',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The original link that was sent in the message.',
        examples: ['link_clicked'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        message_id: '7ee4241c-f127-47e5-9c34-3aac291f8058',
        record_type: 'link_clicked',
        time_clicked: '2019-04-01T14:45:45.450Z',
        to: '18445550001',
        url: 'https://telnyx.com',
      },
    ],
  })
  .meta({ ref: 'ReplacedLinkClick' })

export type ReplacedLinkClick = z.infer<typeof ReplacedLinkClickSchema>

export const ReplacedLinkClickEventSchema = z
  .object({ data: ReplacedLinkClickSchema.exactOptional() })
  .meta({ ref: 'ReplacedLinkClickEvent' })

export type ReplacedLinkClickEvent = z.infer<typeof ReplacedLinkClickEventSchema>

export const ResumeRecordingRequestSchema = z
  .object({
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'ResumeRecordingRequest' })

export type ResumeRecordingRequest = z.infer<typeof ResumeRecordingRequestSchema>

export const RetrieveVerificationResponseSchema = z
  .object({ data: VerificationSchema })
  .meta({ ref: 'RetrieveVerificationResponse' })

export type RetrieveVerificationResponse = z.infer<typeof RetrieveVerificationResponseSchema>

export const RoomParticipantSchema = z
  .object({
    context: z
      .string()
      .meta({
        description: 'Context provided to the given participant through the client SDK',
        examples: ['Alice'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the room participant.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    joined_at: z
      .string()
      .meta({
        description: 'ISO 8601 timestamp when the participant joined the session.',
        examples: ['2021-03-26T17:51:59.588408Z'],
      })
      .exactOptional(),
    left_at: z
      .string()
      .meta({
        description: 'ISO 8601 timestamp when the participant left the session.',
        examples: ['2021-03-26T17:51:59.588408Z'],
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['room_participant'], readOnly: true })
      .exactOptional(),
    session_id: z
      .uuid()
      .meta({
        description: 'Identify the room session that participant is part of.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777b0'],
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 timestamp when the participant was updated.',
        examples: ['2021-03-26T17:51:59.588408Z'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'RoomParticipant' })

export type RoomParticipant = z.infer<typeof RoomParticipantSchema>

export const RoomSessionSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'Shows if the room session is active or not.', examples: [false] })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 timestamp when the room session was created.',
        examples: ['2021-03-26T17:51:59.588408Z'],
      })
      .exactOptional(),
    ended_at: z
      .string()
      .meta({
        description: 'ISO 8601 timestamp when the room session has ended.',
        examples: ['2021-03-26T17:51:59.588408Z'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the room session.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    participants: z.array(RoomParticipantSchema).exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['room_session'], readOnly: true })
      .exactOptional(),
    room_id: z
      .uuid()
      .meta({
        description: 'Identify the room hosting that room session.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777b0'],
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 timestamp when the room session was updated.',
        examples: ['2021-03-26T17:51:59.588408Z'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'RoomSession' })

export type RoomSession = z.infer<typeof RoomSessionSchema>

export const RoomSchema = z
  .object({
    active_session_id: z
      .uuid()
      .meta({
        description: 'The identifier of the active room session if any.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 timestamp when the room was created.',
        examples: ['2021-03-26T17:51:59.588408Z'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the room.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    max_participants: z
      .int()
      .meta({ description: 'Maximum participants allowed in the room.', examples: [50] })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['room'], readOnly: true })
      .exactOptional(),
    sessions: z.array(RoomSessionSchema).exactOptional(),
    unique_name: z
      .string()
      .meta({
        description: 'The unique (within the Telnyx account scope) name of the room.',
        examples: ['My room'],
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 timestamp when the room was updated.',
        examples: ['2021-03-26T17:51:59.588408Z'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Room' })

export type Room = z.infer<typeof RoomSchema>

export const SIMCardSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
    iccid: z
      .string()
      .meta({
        description:
          "The ICCID is the identifier of the specific SIM card/chip. Each SIM is internationally identified by its integrated circuit card identifier (ICCID). ICCIDs are stored in the SIM card's memory and are also engraved or printed on the SIM card body during a process called personalization.\n",
        examples: ['89310410106543789301'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      })
      .exactOptional(),
    imsi: z
      .string()
      .meta({
        description:
          'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
        examples: [81932214823362980],
        readOnly: true,
      })
      .exactOptional(),
    ipv4: z
      .string()
      .meta({
        description:
          "The SIM's address in the currently connected network. This IPv4 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
        examples: ['192.168.0.0'],
        readOnly: true,
      })
      .exactOptional(),
    ipv6: z
      .string()
      .meta({
        description:
          "The SIM's address in the currently connected network. This IPv6 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
        examples: ['2001:cdba:0000:0000:0000:0000:3257:9652'],
        readOnly: true,
      })
      .exactOptional(),
    msisdn: z
      .string()
      .meta({
        description:
          "Mobile Station International Subscriber Directory Number (MSISDN) is a number used to identify a mobile phone number internationally. <br/>\nMSISDN is defined by the E.164 numbering plan. It includes a country code and a National Destination Code which identifies the subscriber's operator.\n",
        examples: ['+13109976224'],
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['sim_card'], readOnly: true })
      .exactOptional(),
    sim_card_group_id: z
      .uuid()
      .meta({
        description:
          "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      })
      .exactOptional(),
    status: z
      .enum(['registering', 'enabling', 'enabled', 'disabling', 'disabled', 'data_limit_exceeded'])
      .meta({
        description:
          'The current status of the SIM card. It will be one of the following: <br/>\n<ul>\n <li><code>registering</code> - the card is being registered</li>\n <li><code>enabling</code> - the card is being enabled</li>\n <li><code>enabled</code> - the card is enabled and ready for use</li>\n <li><code>disabling</code> - the card is being disabled</li>\n <li><code>disabled</code> - the card has been disabled and cannot be used</li>\n <li><code>data_limit_exceeded</code> - the card has exceeded its data consumption limit</li>\n</ul>\nTransitioning between the enabled and disabled states may take a period of time.\n',
        examples: ['enabled'],
        readOnly: true,
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description: 'Searchable tags associated with the SIM card',
        examples: [['personal', 'customers', 'active-customers']],
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'SIMCard' })

export type SIMCard = z.infer<typeof SIMCardSchema>

export const SIMCardGroupSchema = z
  .object({
    consumed_data: ConsumedDataSchema.exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
    data_limit: z
      .int()
      .meta({
        description: 'Upper limit on the amount of data the SIM cards, within the group, can use.',
        examples: [2048],
      })
      .exactOptional(),
    default: z
      .boolean()
      .meta({
        description:
          'Indicates whether the SIM card group is the users default group.<br/>The default group is created for the user and can not be removed.',
        examples: [true],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'A user friendly name for the SIM card group.',
        examples: ['My Test Group'],
      })
      .exactOptional(),
    private_wireless_gateway_id: z
      .uuid()
      .meta({
        description: 'The identification of the related Private Wireless Gateway resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['sim_card_group'],
        readOnly: true,
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'SIMCardGroup' })

export type SIMCardGroup = z.infer<typeof SIMCardGroupSchema>

export const SIMCardGroupActionSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['sim_card_group_action'], readOnly: true })
      .exactOptional(),
    settings: z
      .object({
        private_wireless_gateway_id: z
          .uuid()
          .meta({
            description: 'The identification of the related Private Wireless Gateway resource.',
            examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          })
          .exactOptional(),
      })
      .meta({ description: 'A JSON object representation of the action params.' })
      .exactOptional(),
    sim_card_group_id: z
      .uuid()
      .meta({
        description: 'The SIM card group identification.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      })
      .exactOptional(),
    status: z
      .enum(['in-progress', 'completed', 'failed'])
      .meta({ examples: ['in-progress'] })
      .exactOptional(),
    type: z
      .enum(['set_private_wireless_gateway', 'remove_private_wireless_gateway'])
      .meta({
        description: 'Represents the type of the operation requested.',
        examples: ['set_private_wireless_gateway'],
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This object represents a SIM card group action request. It allows tracking the current status of an operation that impacts the SIM card group and SIM card in it.',
  })
  .meta({ ref: 'SIMCardGroupAction' })

export type SIMCardGroupAction = z.infer<typeof SIMCardGroupActionSchema>

export const SIMCardGroupCreateSchema = z
  .object({
    data_limit: z
      .int()
      .meta({
        description: 'Upper limit on the amount of data the SIM cards, within the group, can use.',
        examples: [2048],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'A user friendly name for the SIM card group.',
        examples: ['My Test Group'],
      }),
  })
  .meta({ ref: 'SIMCardGroupCreate' })

export type SIMCardGroupCreate = z.infer<typeof SIMCardGroupCreateSchema>

export const SIMCardGroupPatchSchema = z
  .object({
    data_limit: z
      .int()
      .meta({
        description: 'Upper limit on the amount of data the SIM cards, within the group, can use.',
        examples: [2048],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'A user friendly name for the SIM card group.',
        examples: ['My Test Group'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'SIMCardGroupPatch' })

export type SIMCardGroupPatch = z.infer<typeof SIMCardGroupPatchSchema>

export const SIMCardNetworkPreferenceSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
    mobile_operator_networks_preferences:
      MobileOperatorNetworksPreferencesResponseSchema.exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['sim_card_network_preferences'], readOnly: true })
      .exactOptional(),
    sim_card_id: z
      .uuid()
      .meta({ examples: ['6b14e151-8493-4fa1-8664-1cc4e6d14158'] })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'SIMCardNetworkPreference' })

export type SIMCardNetworkPreference = z.infer<typeof SIMCardNetworkPreferenceSchema>

export const SIMCardNetworkPreferenceWithOTAUpdatesSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
    mobile_operator_networks_preferences:
      MobileOperatorNetworksPreferencesResponseSchema.exactOptional(),
    ota_updates: z.array(CompleteOTAUpdateSchema).exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['sim_card_network_preferences'], readOnly: true })
      .exactOptional(),
    sim_card_id: z
      .uuid()
      .meta({ examples: ['6b14e151-8493-4fa1-8664-1cc4e6d14158'] })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'SIMCardNetworkPreferenceWithOTAUpdates' })

export type SIMCardNetworkPreferenceWithOTAUpdates = z.infer<
  typeof SIMCardNetworkPreferenceWithOTAUpdatesSchema
>

export const SIMCardOrderSchema = z
  .object({
    cost: z
      .object({
        amount: z
          .string()
          .meta({ description: 'A string representing the cost amount.', examples: ['2.32'] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ description: 'Filter by ISO 4217 currency string.', examples: ['USD'] })
          .exactOptional(),
      })
      .meta({
        description: 'An object representing the total cost of the order.',
        examples: [{ amount: '2.52', currency: 'USD' }],
      })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was last created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      })
      .exactOptional(),
    order_address: z
      .object({
        administrative_area: z
          .string()
          .meta({
            description: 'State or province where the address is located.',
            examples: ['IL'],
          })
          .exactOptional(),
        country_code: z
          .string()
          .meta({
            description:
              'The mobile operator two-character (ISO 3166-1 alpha-2) origin country code.',
            examples: ['US'],
          })
          .exactOptional(),
        extended_address: z
          .string()
          .meta({
            description: 'Supplemental field for address information.',
            examples: ['Suite 504'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Uniquely identifies the address for the order.',
            examples: ['1293384261075731499'],
          })
          .exactOptional(),
        locality: z
          .string()
          .meta({
            description: 'The name of the city where the address is located.',
            examples: ['Chicago'],
          })
          .exactOptional(),
        postal_code: z
          .string()
          .meta({ description: 'Postal code for the address.', examples: ['60654'] })
          .exactOptional(),
        street_address: z
          .string()
          .meta({
            description: 'The name of the street where the address is located.',
            examples: ['311 W Superior St'],
          })
          .exactOptional(),
      })
      .meta({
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
      })
      .exactOptional(),
    quantity: z
      .int()
      .min(1)
      .meta({
        description: 'The amount of SIM cards requested in the SIM card order.',
        examples: [21],
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['sim_card_order'],
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['pending', 'processing', 'ready_to_ship', 'shipped', 'delivered'])
      .meta({
        description:
          'The current status of the SIM Card order.<ul> <li><code>pending</code> - the order is waiting to be processed.</li> <li><code>processing</code> - the order is currently being processed.</li> <li><code>ready_to_ship</code> - the order is ready to be shipped to the specified <b>address</b>.</li> <li><code>shipped</code> - the order was shipped and is on its way to be delivered to the specified <b>address</b>.</li> <li><code>delivered</code> - the order was delivered to the specified <b>address</b>.</li> </ul>',
        examples: ['pending'],
      })
      .exactOptional(),
    tracking_url: z
      .url()
      .meta({
        description: 'The URL used to get tracking information about the order.',
        examples: ['http://www.example.com/'],
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was last updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'SIMCardOrder' })

export type SIMCardOrder = z.infer<typeof SIMCardOrderSchema>

export const SIMCardOrderPreviewSchema = z
  .object({
    quantity: z
      .int()
      .meta({
        description: 'The amount of SIM cards requested in the SIM card order.',
        examples: [21],
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['sim_card_order_preview'],
        readOnly: true,
      })
      .exactOptional(),
    shipping_cost: z
      .object({
        amount: z
          .string()
          .meta({ description: 'A string representing the cost amount.', examples: ['2.32'] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ description: 'ISO 4217 currency string.', examples: ['USD'] })
          .exactOptional(),
      })
      .exactOptional(),
    sim_cards_cost: z
      .object({
        amount: z
          .string()
          .meta({ description: 'A string representing the cost amount.', examples: ['2.32'] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ description: 'ISO 4217 currency string.', examples: ['USD'] })
          .exactOptional(),
      })
      .exactOptional(),
    total_cost: z
      .object({
        amount: z
          .string()
          .meta({ description: 'A string representing the cost amount.', examples: ['2.32'] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ description: 'ISO 4217 currency string.', examples: ['USD'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'SIMCardOrderPreview' })

export type SIMCardOrderPreview = z.infer<typeof SIMCardOrderPreviewSchema>

export const SIMCardPublicIPStatusSchema = z
  .object({
    error_code: z
      .string()
      .meta({
        description:
          'This attribute is an <a href="https://developers.telnyx.com/docs/api/v2/overview#errors">error code</a> related to the failure reason.',
        examples: [null],
        readOnly: true,
      })
      .exactOptional(),
    error_description: z
      .string()
      .meta({
        description:
          'This attribute provides a human-readable explanation of why a failure happened.',
        examples: [null],
        readOnly: true,
      })
      .exactOptional(),
    value: z
      .enum(['provisioning', 'provisioned', 'failed', 'decommissioning'])
      .default('provisioning')
      .meta({
        description:
          "The current status or failure details of the SIM card's public IP. <ul>\n <li><code>provisioning</code> - the IP is being provisioned.</li>\n <li><code>provisioned</code> - the IP was provisioned and the SIM is reachable on the public internet.</li>\n <li><code>failed</code> - the provisioning had failed for a reason and it requires an intervention.</li>\n <li><code>decommissioning</code> - the public IP is being removed from the SIM card.</li>\n </ul>\n Transitioning between the provisioning and provisioned states may take some time.",
        examples: ['provisioned'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: "The current status or failure details of the SIM card's public IP." })
  .meta({ ref: 'SIMCardPublicIPStatus' })

export type SIMCardPublicIPStatus = z.infer<typeof SIMCardPublicIPStatusSchema>

export const SIMCardPublicIPSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
    ip: z
      .string()
      .meta({
        description:
          'The provisioned IP address. This attribute will only be available when underlying resource status is in a "provisioned" status.',
        examples: ['192.168.0.0'],
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['sim_card_public_ip'], readOnly: true })
      .exactOptional(),
    sim_card_id: z
      .uuid()
      .meta({ examples: ['6b14e151-8493-4fa1-8664-1cc4e6d14158'] })
      .exactOptional(),
    status: SIMCardPublicIPStatusSchema.exactOptional(),
    type: z
      .literal('ipv4')
      .default('ipv4')
      .meta({ examples: ['ipv4'], readOnly: true })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'SIMCardPublicIP' })

export type SIMCardPublicIP = z.infer<typeof SIMCardPublicIPSchema>

export const SIMCardRegistrationSchema = z
  .object({
    registration_codes: z
      .array(z.string())
      .meta({ examples: [['0000000001', '0000000002', '0000000003']] }),
    sim_card_group_id: z
      .uuid()
      .meta({
        description:
          "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      })
      .exactOptional(),
    status: z
      .enum(['enabled', 'disabled', 'standby'])
      .default('enabled')
      .meta({
        description: 'Status on which the SIM card will be set after being successful registered.',
        examples: ['standby'],
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description: 'Searchable tags associated with the SIM card',
        examples: [['personal', 'customers', 'active-customers']],
      })
      .exactOptional(),
  })
  .meta({ ref: 'SIMCardRegistration' })

export type SIMCardRegistration = z.infer<typeof SIMCardRegistrationSchema>

export const SIMCardRegistrationCodeValidationSchema = z
  .object({
    invalid_detail: z
      .string()
      .nullable()
      .meta({
        description: 'The validation message',
        examples: ['This code has already been used.'],
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['sim_card_registration_code_validation'] })
      .exactOptional(),
    registration_code: z
      .string()
      .meta({ description: 'The 10-digit SIM card registration code', examples: [123456789] })
      .exactOptional(),
    valid: z
      .boolean()
      .meta({
        description: 'The attribute that denotes whether the code is valid or not',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ ref: 'SIMCardRegistrationCodeValidation' })

export type SIMCardRegistrationCodeValidation = z.infer<
  typeof SIMCardRegistrationCodeValidationSchema
>

export const SIMCardRegistrationCodeValidationsSchema = z
  .object({ data: z.array(SIMCardRegistrationCodeValidationSchema).exactOptional() })
  .meta({ ref: 'SIMCardRegistrationCodeValidations' })

export type SIMCardRegistrationCodeValidations = z.infer<
  typeof SIMCardRegistrationCodeValidationsSchema
>

export const SendDTMFRequestSchema = z
  .object({
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
    digits: z
      .string()
      .meta({
        description:
          'DTMF digits to send. Valid digits are 0-9, A-D, *, and #. Pauses can be added using w (0.5s) and W (1s).',
        examples: ['1www2WABCDw9'],
      }),
    duration_millis: z
      .int32()
      .default(250)
      .meta({
        description:
          'Specifies for how many milliseconds each digit will be played in the audio stream. Ranges from 100 to 500ms',
        examples: [500],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        digits: '1www2WABCDw9',
        duration_millis: 500,
      },
    ],
  })
  .meta({ ref: 'SendDTMFRequest' })

export type SendDTMFRequest = z.infer<typeof SendDTMFRequestSchema>

export const SendFaxMultipartRequestSchema = z
  .object({
    connection_id: z
      .string()
      .meta({ description: 'The connection ID to send the fax with.', examples: ['234423'] }),
    contents: z
      .file()
      .meta({ description: 'The file you want to upload. The maximum allowed size is 20 MB.' }),
    from: z
      .string()
      .meta({
        description: 'The phone number, in E.164 format, the fax will be sent from.',
        examples: ['+13125790015'],
      }),
    quality: z
      .string()
      .default('high')
      .meta({
        description: 'The quality of the fax. Can be normal, high, very_high.',
        examples: ['high'],
      })
      .exactOptional(),
    store_media: z
      .boolean()
      .default(false)
      .meta({ description: 'Should fax media be stored on temporary URL.' })
      .exactOptional(),
    to: z
      .string()
      .meta({
        description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI.',
        examples: ['+13127367276'],
      }),
  })
  .meta({ ref: 'SendFaxMultipartRequest' })

export type SendFaxMultipartRequest = z.infer<typeof SendFaxMultipartRequestSchema>

export const SendFaxRequestSchema = z
  .object({
    connection_id: z
      .string()
      .meta({ description: 'The connection ID to send the fax with.', examples: ['234423'] }),
    from: z
      .string()
      .meta({
        description: 'The phone number, in E.164 format, the fax will be sent from.',
        examples: ['+13125790015'],
      }),
    media_name: z
      .string()
      .meta({
        description:
          "The media_name of a file to be used for the fax's media. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. media_url and media_name can't be submitted together.",
        examples: ['my_media_uploaded_to_media_storage_api'],
      })
      .exactOptional(),
    media_url: z
      .string()
      .meta({
        description:
          "The URL to the PDF used for the fax's media. media_url and media_name can't be submitted together.",
        examples: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
      })
      .exactOptional(),
    quality: z
      .string()
      .default('high')
      .meta({
        description: 'The quality of the fax. Can be normal, high, very_high.',
        examples: ['high'],
      })
      .exactOptional(),
    store_media: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Should fax media be stored on temporary URL. It does not support media_name, they can't be submitted together.",
      })
      .exactOptional(),
    to: z
      .string()
      .meta({
        description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI.',
        examples: ['+13127367276'],
      }),
  })
  .meta({ ref: 'SendFaxRequest' })

export type SendFaxRequest = z.infer<typeof SendFaxRequestSchema>

export const ShortCodeSchema = z
  .object({
    country_code: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .meta({ description: 'ISO 3166-1 alpha-2 country code.', examples: ['US'], readOnly: true })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ description: 'Identifies the type of resource.', readOnly: true })
      .exactOptional(),
    messaging_profile_id: z
      .string()
      .nullable()
      .meta({ description: 'Unique identifier for a messaging profile.' }),
    record_type: z
      .literal('short_code')
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['short_code'],
        readOnly: true,
      })
      .exactOptional(),
    short_code: z
      .string()
      .meta({ description: 'Short digit sequence used to address messages.', readOnly: true })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ShortCode' })

export type ShortCode = z.infer<typeof ShortCodeSchema>

export const SimCardOrderCreateSchema = z
  .object({
    address_id: z
      .string()
      .meta({
        description: 'Uniquely identifies the address for the order.',
        examples: ['1293384261075731499'],
      }),
    quantity: z
      .int()
      .min(1)
      .meta({ description: 'The amount of SIM cards to order.', examples: [23] }),
  })
  .meta({ ref: 'SimCardOrderCreate' })

export type SimCardOrderCreate = z.infer<typeof SimCardOrderCreateSchema>

export const SimpleSIMCardSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
    iccid: z
      .string()
      .meta({
        description:
          "The ICCID is the identifier of the specific SIM card/chip. Each SIM is internationally identified by its integrated circuit card identifier (ICCID). ICCIDs are stored in the SIM card's memory and are also engraved or printed on the SIM card body during a process called personalization.\n",
        examples: ['89310410106543789301'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      })
      .exactOptional(),
    imsi: z
      .string()
      .meta({
        description:
          'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
        examples: [81932214823362980],
        readOnly: true,
      })
      .exactOptional(),
    msisdn: z
      .string()
      .meta({
        description:
          "Mobile Station International Subscriber Directory Number (MSISDN) is a number used to identify a mobile phone number internationally. <br/>\nMSISDN is defined by the E.164 numbering plan. It includes a country code and a National Destination Code which identifies the subscriber's operator.\n",
        examples: ['+13109976224'],
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['sim_card'], readOnly: true })
      .exactOptional(),
    sim_card_group_id: z
      .uuid()
      .meta({
        description:
          "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      })
      .exactOptional(),
    status: z
      .enum(['registering', 'enabling', 'enabled', 'disabling', 'disabled', 'data_limit_exceeded'])
      .meta({
        description:
          'The current status of the SIM card. It will be one of the following: <br/>\n<ul>\n <li><code>registering</code> - the card is being registered</li>\n <li><code>enabling</code> - the card is being enabled</li>\n <li><code>enabled</code> - the card is enabled and ready for use</li>\n <li><code>disabling</code> - the card is being disabled</li>\n <li><code>disabled</code> - the card has been disabled and cannot be used</li>\n <li><code>data_limit_exceeded</code> - the card has exceeded its data consumption limit</li>\n</ul>\nTransitioning between the enabled and disabled states may take a period of time.\n',
        examples: ['enabled'],
        readOnly: true,
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description: 'Searchable tags associated with the SIM card',
        examples: [['personal', 'customers', 'active-customers']],
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'SimpleSIMCard' })

export type SimpleSIMCard = z.infer<typeof SimpleSIMCardSchema>

export const SimplifiedOTAUpdateSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['ota_update'], readOnly: true })
      .exactOptional(),
    sim_card_id: z
      .uuid()
      .meta({
        description: 'The identification UUID of the related SIM card resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      })
      .exactOptional(),
    status: z
      .enum(['in-progress', 'completed', 'failed'])
      .meta({ examples: ['in-progress'] })
      .exactOptional(),
    type: z
      .literal('sim_card_network_preferences')
      .meta({
        description:
          'Represents the type of the operation requested. This will relate directly to the source of the request.',
        examples: ['sim_card_network_preferences'],
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This object represents an Over the Air (OTA) update request. It allows tracking the current status of a operation that apply settings in a particular SIM card. <br/><br/>',
  })
  .meta({ ref: 'SimplifiedOTAUpdate' })

export type SimplifiedOTAUpdate = z.infer<typeof SimplifiedOTAUpdateSchema>

export const SpeakRequestSchema = z
  .object({
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
    language: z
      .enum([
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
      ])
      .meta({ description: 'The language you want spoken.', examples: ['en-US'] }),
    payload: z
      .string()
      .meta({
        description:
          'The text or SSML to be converted into speech. There is a 5,000 character limit.',
        examples: ['Say this on the call'],
      }),
    payload_type: z
      .enum(['text', 'ssml'])
      .default('text')
      .meta({
        description:
          'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
        examples: ['ssml'],
      })
      .exactOptional(),
    service_level: z
      .enum(['basic', 'premium'])
      .default('premium')
      .meta({
        description:
          'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
        examples: ['premium'],
      })
      .exactOptional(),
    stop: z
      .string()
      .meta({
        description:
          'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
        examples: ['current'],
      })
      .exactOptional(),
    voice: z
      .enum(['male', 'female'])
      .meta({
        description: 'The gender of the voice used to speak back the text.',
        examples: ['female'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'SpeakRequest' })

export type SpeakRequest = z.infer<typeof SpeakRequestSchema>

export const StartForkingRequestSchema = z
  .object({
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
    rx: z
      .string()
      .meta({
        description:
          "The network target, <udp:ip_address:port>, where the call's incoming RTP media packets should be forwarded.",
        examples: ['192.0.2.1:9000'],
      })
      .exactOptional(),
    stream_type: z
      .enum(['raw', 'decrypted'])
      .default('raw')
      .meta({
        description:
          'Optionally specify a media type to stream. If `decrpyted` selected, Telnyx will decrypt incoming SIP media before forking to the target. `rx` and `tx` are required fields if `decrypted` selected.',
        examples: ['decrypted'],
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description:
          "The network target, <udp:ip_address:port>, where the call's RTP media packets should be forwarded. Both incoming and outgoing media packets will be delivered to the specified target, and information about the stream will be included in the encapsulation protocol header, including the direction (0 = inbound; 1 = outbound), leg (0 = A-leg; 1 = B-leg), and call_leg_id.",
        examples: ['udp:192.0.2.1:9000'],
      })
      .exactOptional(),
    tx: z
      .string()
      .meta({
        description:
          "The network target, <udp:ip_address:port>, where the call's outgoing RTP media packets should be forwarded.",
        examples: ['192.0.2.1:9001'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        rx: '192.0.2.1:9000',
        target: 'udp:192.0.2.1:9000',
        tx: '192.0.2.1:9001',
      },
    ],
  })
  .meta({ ref: 'StartForkingRequest' })

export type StartForkingRequest = z.infer<typeof StartForkingRequestSchema>

export const StartRecordingRequestSchema = z
  .object({
    channels: z
      .enum(['single', 'dual'])
      .meta({
        description:
          'When `dual`, final audio file will be stereo recorded with the first leg on channel A, and the rest on channel B.',
        examples: ['single'],
      }),
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
    format: z
      .enum(['wav', 'mp3'])
      .meta({
        description:
          'The audio file format used when storing the call recording. Can be either `mp3` or `wav`.',
        examples: ['mp3'],
      }),
    max_length: z
      .int32()
      .default(0)
      .meta({
        description:
          'Defines the maximum length for the recording in seconds. Minimum value is 0. Maximum value is 14400. Default is 0 (infinite)',
        examples: [100],
      })
      .exactOptional(),
    play_beep: z
      .boolean()
      .meta({
        description: 'If enabled, a beep sound will be played at the start of a recording.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'StartRecordingRequest' })

export type StartRecordingRequest = z.infer<typeof StartRecordingRequestSchema>

export const StopForkingRequestSchema = z
  .object({
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  })
  .meta({ ref: 'StopForkingRequest' })

export type StopForkingRequest = z.infer<typeof StopForkingRequestSchema>

export const StopGatherRequestSchema = z
  .object({
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  })
  .meta({ ref: 'StopGatherRequest' })

export type StopGatherRequest = z.infer<typeof StopGatherRequestSchema>

export const StopRecordingRequestSchema = z
  .object({
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  })
  .meta({ ref: 'StopRecordingRequest' })

export type StopRecordingRequest = z.infer<typeof StopRecordingRequestSchema>

export const SubNumberOrderSchema = z
  .object({
    country_code: z
      .string()
      .meta({ examples: ['US'], readOnly: true })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'An ISO 8901 datetime string denoting when the number order was created.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true })
      .exactOptional(),
    order_request_id: z
      .uuid()
      .meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c293'], readOnly: true })
      .exactOptional(),
    phone_number_type: z
      .enum(['local', 'toll-free', 'mobile', 'national', 'shared-cost'])
      .meta({ examples: ['local'] })
      .exactOptional(),
    phone_numbers_count: z
      .int()
      .meta({
        description: 'The count of phone numbers in the number order.',
        examples: [1],
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['sub_number_order'], readOnly: true })
      .exactOptional(),
    regulatory_requirements: z.array(SubNumberOrderRegulatoryRequirementSchema).exactOptional(),
    requirements_met: z
      .boolean()
      .meta({
        description: 'True if all requirements are met for every phone number, false otherwise.',
        examples: [true],
        readOnly: true,
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'An ISO 8901 datetime string for when the number order was updated.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
    user_id: z
      .uuid()
      .meta({ examples: ['d70873cd-7c98-401a-81b6-b1ae08246995'] })
      .exactOptional(),
  })
  .meta({ ref: 'SubNumberOrder' })

export type SubNumberOrder = z.infer<typeof SubNumberOrderSchema>

export const TelephonyCredentialSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description: 'ISO-8601 formatted date indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    expired: z.boolean().meta({ description: 'Defaults to false' }).exactOptional(),
    expires_at: z
      .string()
      .meta({
        description: 'ISO-8601 formatted date indicating when the resource will expire.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Identifies the resource.',
        examples: ['c215ade3-0d39-418e-94be-c5f780760199'],
      })
      .exactOptional(),
    name: z.string().exactOptional(),
    record_type: z
      .string()
      .meta({ description: 'Identifies the type of the resource.', examples: ['credential'] })
      .exactOptional(),
    resource_id: z
      .string()
      .meta({
        description: 'Identifies the resource this credential is associated with.',
        examples: ['connection:1234567890'],
      })
      .exactOptional(),
    sip_password: z
      .string()
      .meta({
        description: 'The randomly generated SIP password for the credential.',
        examples: ['a92dbcfb60184a8cb330b0acb2f7617b'],
      })
      .exactOptional(),
    sip_username: z
      .string()
      .meta({
        description: 'The randomly generated SIP username for the credential.',
        examples: ['gencrednCvHU5IYpSBPPsXI2iQsDX'],
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO-8601 formatted date indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'TelephonyCredential' })

export type TelephonyCredential = z.infer<typeof TelephonyCredentialSchema>

export const TelephonyCredentialCreateRequestSchema = z
  .object({
    connection_id: z
      .string()
      .meta({
        description: 'Identifies the Credential Connection this credential is associated with.',
        examples: ['1234567890'],
      }),
    expires_at: z
      .string()
      .meta({
        description: 'ISO-8601 formatted date indicating when the credential will expire.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    name: z.string().exactOptional(),
    tag: z
      .string()
      .meta({
        description:
          'Tags a credential to filter for bulk operations. A single tag can hold at maximum 1000 credentials.',
        examples: ['some_tag'],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ connection_id: '1234567890', name: 'My-new-credential' }] })
  .meta({ ref: 'TelephonyCredentialCreateRequest' })

export type TelephonyCredentialCreateRequest = z.infer<
  typeof TelephonyCredentialCreateRequestSchema
>

export const TelephonyCredentialUpdateRequestSchema = z
  .object({
    connection_id: z
      .string()
      .meta({
        description: 'Identifies the Credential Connection this credential is associated with.',
        examples: ['987654321'],
      })
      .exactOptional(),
    expires_at: z
      .string()
      .meta({
        description: 'ISO-8601 formatted date indicating when the credential will expire.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    name: z.string().exactOptional(),
    tag: z
      .string()
      .meta({
        description:
          'Tags a credential to filter for bulk operations. A single tag can hold at maximum 1000 credentials.',
        examples: ['some_tag'],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ connection_id: '987654321', name: 'My-new-updated-credential' }] })
  .meta({ ref: 'TelephonyCredentialUpdateRequest' })

export type TelephonyCredentialUpdateRequest = z.infer<
  typeof TelephonyCredentialUpdateRequestSchema
>

export const UpdatedAtSchema = z
  .string()
  .meta({
    description: 'ISO 8601 formatted date indicating when the resource was updated.',
    examples: ['2020-02-03T22:25:27.521Z'],
  })
  .meta({ ref: 'UpdatedAt' })

export type UpdatedAt = z.infer<typeof UpdatedAtSchema>

export const TexmlApplicationSchema = z
  .object({
    active: ConnectionActiveSchema.exactOptional(),
    anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
    created_at: CreatedAtSchema.exactOptional(),
    dtmf_type: DtmfTypeSchema.exactOptional(),
    first_command_timeout: FirstCommandTimeoutSchema.exactOptional(),
    first_command_timeout_secs: FirstCommandTimeoutSecsSchema.exactOptional(),
    friendly_name: ApplicationNameSchema.exactOptional(),
    id: IntIdSchema.exactOptional(),
    inbound: z
      .object({
        channel_limit: z
          .int()
          .meta({
            description:
              'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
            examples: [10],
          })
          .exactOptional(),
        sip_subdomain: z
          .string()
          .meta({
            description:
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            examples: ['example'],
          })
          .exactOptional(),
        sip_subdomain_receive_settings: z
          .enum(['only_my_connections', 'from_anyone'])
          .default('from_anyone')
          .meta({
            description:
              'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
            examples: ['only_my_connections'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    outbound: z
      .object({
        channel_limit: z
          .int()
          .meta({
            description:
              'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
            examples: [10],
          })
          .exactOptional(),
        outbound_voice_profile_id: OutboundVoiceProfileIdSchema.exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['texml_application'],
      })
      .exactOptional(),
    status_callback: z
      .url()
      .meta({
        description:
          'URL for Telnyx to send requests to containing information about call progress events.',
        examples: ['https://example.com'],
      })
      .exactOptional(),
    status_callback_method: z
      .enum(['get', 'post'])
      .default('post')
      .meta({
        description:
          'HTTP request method Telnyx should use when requesting the status_callback URL.',
        examples: ['get'],
      })
      .exactOptional(),
    updated_at: UpdatedAtSchema.exactOptional(),
    voice_fallback_url: z
      .url()
      .meta({
        description:
          'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
        examples: ['https://fallback.example.com'],
      })
      .exactOptional(),
    voice_method: z
      .enum(['get', 'post'])
      .default('post')
      .meta({
        description:
          "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
        examples: ['get'],
      })
      .exactOptional(),
    voice_url: z
      .url()
      .meta({
        description: 'URL to which Telnyx will deliver your XML Translator webhooks.',
        examples: ['https://example.com'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'TexmlApplication' })

export type TexmlApplication = z.infer<typeof TexmlApplicationSchema>

export const TranscriptionSchema = z
  .object({
    event_type: z
      .literal('call.transcription')
      .meta({ description: 'The type of event being delivered.', examples: ['call.transcription'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the type of resource.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    occurred_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 datetime of when the event occurred.',
        examples: ['2018-02-02T22:25:27.521992Z'],
      })
      .exactOptional(),
    payload: z
      .object({
        call_control_id: z
          .string()
          .meta({
            description: 'Unique identifier and token for controlling the call.',
            examples: ['v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQ'],
          })
          .exactOptional(),
        call_leg_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call and can be used to correlate webhook events.',
            examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'],
          })
          .exactOptional(),
        call_session_id: z
          .string()
          .meta({
            description:
              'ID that is unique to the call session and can be used to correlate webhook events.',
            examples: ['428c31b6-abf3-3bc1-b7f4-5013ef9657c1'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Telnyx connection ID used in the call.',
            examples: ['7267xxxxxxxxxxxxxx'],
          })
          .exactOptional(),
        transcription_data: z
          .object({
            confidence: z
              .number()
              .meta({ description: 'Speech recognition confidence level.', examples: [0.977219] })
              .exactOptional(),
            transcript: z
              .string()
              .meta({ description: 'Recognized text.', examples: ['hello this is a test speech'] })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    record_type: z
      .literal('event')
      .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Transcription' })

export type Transcription = z.infer<typeof TranscriptionSchema>

export const TranscriptionEventSchema = z
  .object({ data: TranscriptionSchema.exactOptional() })
  .meta({ ref: 'TranscriptionEvent' })

export type TranscriptionEvent = z.infer<typeof TranscriptionEventSchema>

export const TranscriptionStartRequestSchema = z
  .object({
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
    language: z
      .enum(['de', 'en', 'es', 'fr', 'it', 'pl'])
      .default('en')
      .meta({ description: 'Language to use for speech recognition', examples: ['en'] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
        language: 'en',
      },
    ],
  })
  .meta({ ref: 'TranscriptionStartRequest' })

export type TranscriptionStartRequest = z.infer<typeof TranscriptionStartRequestSchema>

export const TranscriptionStopRequestSchema = z
  .object({
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d',
        command_id: '891510ac-f3e4-11e8-af5b-de00688a4901',
      },
    ],
  })
  .meta({ ref: 'TranscriptionStopRequest' })

export type TranscriptionStopRequest = z.infer<typeof TranscriptionStopRequestSchema>

export const TransferCallRequestSchema = z
  .object({
    answering_machine_detection: z
      .enum(['detect', 'detect_beep', 'detect_words', 'greeting_end', 'disabled'])
      .default('disabled')
      .meta({
        description:
          "Enables Answering Machine Detection. When a call is answered, Telnyx runs real-time detection to determine if it was picked up by a human or a machine and sends an `call.machine.detection.ended` webhook with the analysis result. If 'greeting_end' or 'detect_words' is used and a 'machine' is detected, you will receive another 'call.machine.greeting.ended' webhook when the answering machine greeting ends with a beep or silence. If `detect_beep` is used, you will only receive 'call.machine.greeting.ended' if a beep is detected.",
      })
      .exactOptional(),
    answering_machine_detection_config: z
      .object({
        after_greeting_silence_millis: z
          .int32()
          .default(800)
          .meta({
            description:
              'Silence duration threshold after a greeting message or voice for it be considered human.',
            examples: [1000],
          })
          .exactOptional(),
        between_words_silence_millis: z
          .int32()
          .default(50)
          .meta({ description: 'Maximum threshold for silence between words.', examples: [100] })
          .exactOptional(),
        greeting_duration_millis: z
          .int32()
          .default(3500)
          .meta({
            description:
              'Maximum threshold of a human greeting. If greeting longer than this value, considered machine.',
            examples: [1500],
          })
          .exactOptional(),
        greeting_silence_duration_millis: z
          .int32()
          .default(1500)
          .meta({
            description:
              'If machine already detected, maximum threshold for silence between words. If exceeded, the greeting is considered ended.',
            examples: [2000],
          })
          .exactOptional(),
        greeting_total_analysis_time_millis: z
          .int32()
          .default(5000)
          .meta({
            description:
              'If machine already detected, maximum timeout threshold to determine the end of the machine greeting.',
            examples: [7500],
          })
          .exactOptional(),
        initial_silence_millis: z
          .int32()
          .default(3500)
          .meta({
            description:
              'If initial silence duration is greater than this value, consider it a machine.',
            examples: [1800],
          })
          .exactOptional(),
        maximum_number_of_words: z
          .int32()
          .default(5)
          .meta({
            description:
              'If number of detected words is greater than this value, consder it a machine.',
            examples: [3],
          })
          .exactOptional(),
        maximum_word_length_millis: z
          .int32()
          .default(3500)
          .meta({
            description:
              'If a single word lasts longer than this threshold, consider it a machine.',
            examples: [2000],
          })
          .exactOptional(),
        silence_threshold: z
          .int32()
          .default(256)
          .meta({ description: 'Minimum noise threshold for any analysis.', examples: [512] })
          .exactOptional(),
        total_analysis_time_millis: z
          .int32()
          .default(3500)
          .meta({
            description: 'Maximum timeout threshold for overall detection.',
            examples: [5000],
          })
          .exactOptional(),
      })
      .meta({
        description:
          "Optional configuration parameters to modify 'answering_machine_detection' performance.",
      })
      .exactOptional(),
    audio_url: z
      .string()
      .meta({
        description:
          'The URL of a file to be played back when the transfer destination answers before bridging the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
        examples: ['http://example.com/message.wav'],
      })
      .exactOptional(),
    client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
    custom_headers: z
      .array(CustomSipHeaderSchema)
      .meta({
        description: 'Custom headers to be added to the SIP INVITE.',
        examples: [
          [
            { name: 'head_1', value: 'val_1' },
            { name: 'head_2', value: 'val_2' },
          ],
        ],
      })
      .exactOptional(),
    from: z
      .string()
      .meta({
        description:
          'The `from` number to be used as the caller id presented to the destination (`to` number). The number should be in +E164 format. This attribute will default to the `from` number of the original call if omitted.',
        examples: ['+18005550101'],
      })
      .exactOptional(),
    from_display_name: z
      .string()
      .meta({
        description:
          'The `from_display_name` string to be used as the caller id name (SIP From Display Name) presented to the destination (`to` number). The string should have a maximum of 128 characters, containing only letters, numbers, spaces, and -_~!.+ special characters. If ommited, the display name will be the same as the number in the `from` field.',
        examples: ['Company Name'],
      })
      .exactOptional(),
    media_name: z
      .string()
      .meta({
        description:
          'The media_name of a file to be played back when the transfer destination answers before bridging the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        examples: ['my_media_uploaded_to_media_storage_api'],
      })
      .exactOptional(),
    sip_auth_password: z
      .string()
      .meta({
        description: 'SIP Authentication password used for SIP challenges.',
        examples: ['password'],
      })
      .exactOptional(),
    sip_auth_username: z
      .string()
      .meta({
        description: 'SIP Authentication username used for SIP challenges.',
        examples: ['username'],
      })
      .exactOptional(),
    target_leg_client_state: z
      .string()
      .meta({
        description:
          'Use this field to add state to every subsequent webhook for the new leg. It must be a valid Base-64 encoded string.',
        examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
      })
      .exactOptional(),
    time_limit_secs: z
      .int32()
      .default(14400)
      .meta({
        description:
          'Sets the maximum duration of a Call Control Leg in seconds. If the time limit is reached, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `time_limit` will be sent. For example, by setting a time limit of 120 seconds, a Call Leg will be automatically terminated two minutes after being answered. The default time limit is 14400 seconds or 4 hours and this is also the maximum allowed call length.',
        examples: [600],
      })
      .exactOptional(),
    timeout_secs: z
      .int32()
      .default(30)
      .meta({
        description:
          'The number of seconds that Telnyx will wait for the call to be answered by the destination to which it is being transferred. If the timeout is reached before an answer is received, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `timeout` will be sent. Minimum value is 5 seconds. Maximum value is 120 seconds.',
        examples: [60],
      })
      .exactOptional(),
    to: z
      .string()
      .meta({
        description: 'The DID or SIP URI to dial out and bridge to the given call.',
        examples: ['+18005550100 or sip:username@sip.telnyx.com'],
      }),
    webhook_url: z
      .string()
      .meta({
        description:
          'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
        examples: ['https://www.example.com/server-b/'],
      })
      .exactOptional(),
    webhook_url_method: z
      .enum(['POST', 'GET'])
      .default('POST')
      .meta({ description: 'HTTP request type used for `webhook_url`.', examples: ['GET'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'TransferCallRequest' })

export type TransferCallRequest = z.infer<typeof TransferCallRequestSchema>

export const UnprocessableEntityErrorSchema = z
  .object({
    code: z.string(),
    detail: z.string().exactOptional(),
    meta: z.object({}).exactOptional(),
    source: z
      .object({
        parameter: z
          .string()
          .meta({ description: 'Indicates which query parameter caused the error.' })
          .exactOptional(),
        pointer: z
          .string()
          .meta({ description: 'JSON pointer (RFC6901) to the offending entity.' })
          .exactOptional(),
      })
      .exactOptional(),
    title: z.string(),
  })
  .meta({ ref: 'UnprocessableEntityError' })

export type UnprocessableEntityError = z.infer<typeof UnprocessableEntityErrorSchema>

export const UpdateAuthenticationProviderRequestSchema = z
  .object({
    active: ActiveSchema.exactOptional(),
    name: Name2Schema.exactOptional(),
    settings: SettingsSchema.exactOptional(),
    settings_url: SettingsUrlSchema.exactOptional(),
    short_name: ShortNameSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'UpdateAuthenticationProviderRequest' })

export type UpdateAuthenticationProviderRequest = z.infer<
  typeof UpdateAuthenticationProviderRequestSchema
>

export const UpdateBillingGroupSchema = z
  .object({
    name: z.string().meta({ description: 'A name for the billing group' }).exactOptional(),
  })
  .meta({ examples: [{ name: 'string' }] })
  .meta({ ref: 'UpdateBillingGroup' })

export type UpdateBillingGroup = z.infer<typeof UpdateBillingGroupSchema>

export const UpdateCallControlApplicationRequestSchema = z
  .object({
    active: z
      .boolean()
      .default(true)
      .meta({ description: 'Specifies whether the connection can be used.' })
      .exactOptional(),
    anchorsite_override: z
      .enum(['"Latency"', '"Chicago, IL"', '"Ashburn, VA"', '"San Jose, CA"'])
      .default('"Latency"')
      .meta({
        description:
          "<code>Latency</code> directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
        examples: ['"Amsterdam, Netherlands"'],
      })
      .exactOptional(),
    application_name: z
      .string()
      .meta({
        description: 'A user-assigned name to help manage the application.',
        examples: ['call-router'],
      }),
    dtmf_type: z
      .enum(['RFC 2833', 'Inband', 'SIP INFO'])
      .default('RFC 2833')
      .meta({
        description:
          'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
        examples: ['Inband'],
      })
      .exactOptional(),
    first_command_timeout: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
        examples: [true],
      })
      .exactOptional(),
    first_command_timeout_secs: z
      .int()
      .default(30)
      .meta({
        description: 'Specifies how many seconds to wait before timing out a dial command.',
        examples: [10],
      })
      .exactOptional(),
    inbound: CallControlApplicationInboundSchema.exactOptional(),
    outbound: CallControlApplicationOutboundSchema.exactOptional(),
    webhook_api_version: z
      .enum(['1', '2'])
      .default('1')
      .meta({
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
      })
      .exactOptional(),
    webhook_event_failover_url: z
      .url()
      .nullable()
      .default('')
      .meta({
        description:
          "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
        examples: ['https://failover.example.com'],
      })
      .exactOptional(),
    webhook_event_url: z
      .url()
      .meta({
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        examples: ['https://example.com'],
      }),
    webhook_timeout_secs: z
      .int()
      .min(0)
      .max(30)
      .nullable()
      .default(null)
      .meta({
        description: 'Specifies how many seconds to wait before timing out a webhook.',
        examples: [25],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'UpdateCallControlApplicationRequest' })

export type UpdateCallControlApplicationRequest = z.infer<
  typeof UpdateCallControlApplicationRequestSchema
>

export const UpdateConferenceRequestSchema = z
  .object({
    call_control_id: z
      .string()
      .meta({
        description: 'Unique identifier and token for controlling the call',
        examples: [
          'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
        ],
      }),
    command_id: z
      .string()
      .meta({
        description:
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
      })
      .exactOptional(),
    supervisor_role: z
      .enum(['barge', 'monitor', 'none', 'whisper'])
      .meta({
        description:
          'Sets the participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
        examples: ['whisper'],
      }),
    whisper_call_control_ids: z
      .array(z.string())
      .meta({
        description:
          'Array of unique call_control_ids the supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
        examples: [
          [
            'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
            'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
          ],
        ],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'UpdateConferenceRequest' })

export type UpdateConferenceRequest = z.infer<typeof UpdateConferenceRequestSchema>

export const UpdateCredentialConnectionRequestSchema = z
  .object({
    active: z.boolean().meta({ description: 'Defaults to true' }).exactOptional(),
    anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
    connection_name: z.string().exactOptional(),
    default_on_hold_comfort_noise_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
      })
      .exactOptional(),
    dtmf_type: DtmfTypeSchema.exactOptional(),
    encode_contact_header_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
      })
      .exactOptional(),
    encrypted_media: EncryptedMediaSchema.exactOptional(),
    inbound: CredentialInboundSchema.exactOptional(),
    onnet_t38_passthrough_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
      })
      .exactOptional(),
    outbound: CredentialOutboundSchema.exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
        examples: ['my123secure456password789'],
      })
      .exactOptional(),
    rtcp_settings: ConnectionRtcpSettingsSchema.exactOptional(),
    sip_uri_calling_preference: z
      .enum(['disabled', 'unrestricted', 'internal'])
      .default('disabled')
      .meta({
        description:
          'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
      })
      .exactOptional(),
    user_name: z
      .string()
      .meta({
        description:
          'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
        examples: ['myusername123'],
      })
      .exactOptional(),
    webhook_api_version: z
      .enum(['1', '2'])
      .default('1')
      .meta({
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
      })
      .exactOptional(),
    webhook_event_failover_url: z
      .url()
      .nullable()
      .default('')
      .meta({
        description:
          "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
        examples: ['https://failover.example.com'],
      })
      .exactOptional(),
    webhook_event_url: z
      .url()
      .meta({
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        examples: ['https://example.com'],
      })
      .exactOptional(),
    webhook_timeout_secs: z
      .int()
      .min(0)
      .max(30)
      .nullable()
      .default(null)
      .meta({
        description: 'Specifies how many seconds to wait before timing out a webhook.',
        examples: [25],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'UpdateCredentialConnectionRequest' })

export type UpdateCredentialConnectionRequest = z.infer<
  typeof UpdateCredentialConnectionRequestSchema
>

export const UpdateFaxApplicationRequestSchema = z
  .object({
    active: ConnectionActiveSchema.exactOptional(),
    anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
    application_name: ApplicationNameSchema,
    inbound: z
      .object({
        channel_limit: z
          .int()
          .meta({
            description:
              'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
            examples: [10],
          })
          .exactOptional(),
        sip_subdomain: z
          .string()
          .meta({
            description:
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            examples: ['example'],
          })
          .exactOptional(),
        sip_subdomain_receive_settings: z
          .enum(['only_my_connections', 'from_anyone'])
          .default('from_anyone')
          .meta({
            description:
              'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
            examples: ['only_my_connections'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    outbound: z
      .object({
        channel_limit: z
          .int()
          .meta({
            description:
              'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
            examples: [10],
          })
          .exactOptional(),
        outbound_voice_profile_id: OutboundVoiceProfileIdSchema.exactOptional(),
      })
      .exactOptional(),
    webhook_event_failover_url: WebhookEventFailoverUrlSchema.exactOptional(),
    webhook_event_url: WebhookEventUrlSchema,
    webhook_timeout_secs: WebhookTimeoutSecsSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'UpdateFaxApplicationRequest' })

export type UpdateFaxApplicationRequest = z.infer<typeof UpdateFaxApplicationRequestSchema>

export const UpdateFqdnConnectionRequestSchema = z
  .object({
    active: z.boolean().meta({ description: 'Defaults to true' }).exactOptional(),
    anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
    connection_name: z.string().exactOptional(),
    default_on_hold_comfort_noise_enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
      })
      .exactOptional(),
    dtmf_type: DtmfTypeSchema.exactOptional(),
    encode_contact_header_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
      })
      .exactOptional(),
    encrypted_media: EncryptedMediaSchema.exactOptional(),
    inbound: InboundFqdnSchema.exactOptional(),
    onnet_t38_passthrough_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Enable on-net T38 if you prefer that the sender and receiver negotiate T38 directly when both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call according to each leg's settings.",
      })
      .exactOptional(),
    rtcp_settings: ConnectionRtcpSettingsSchema.exactOptional(),
    transport_protocol: FqdnConnectionTransportProtocolSchema.exactOptional(),
    webhook_api_version: z
      .enum(['1', '2'])
      .default('1')
      .meta({
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
      })
      .exactOptional(),
    webhook_event_failover_url: z
      .url()
      .nullable()
      .default('')
      .meta({
        description:
          "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
        examples: ['https://failover.example.com'],
      })
      .exactOptional(),
    webhook_event_url: z
      .url()
      .meta({
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        examples: ['https://example.com'],
      })
      .exactOptional(),
    webhook_timeout_secs: z
      .int()
      .min(0)
      .max(30)
      .nullable()
      .default(null)
      .meta({
        description: 'Specifies how many seconds to wait before timing out a webhook.',
        examples: [25],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'UpdateFqdnConnectionRequest' })

export type UpdateFqdnConnectionRequest = z.infer<typeof UpdateFqdnConnectionRequestSchema>

export const UpdateFqdnRequestSchema = z
  .object({
    connection_id: z
      .string()
      .meta({ description: 'ID of the FQDN connection to which this IP should be attached.' })
      .exactOptional(),
    dns_record_type: z
      .string()
      .meta({
        description:
          "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
        examples: ['a'],
      })
      .exactOptional(),
    fqdn: z
      .string()
      .meta({ description: 'FQDN represented by this resource.', examples: ['example.com'] })
      .exactOptional(),
    port: z
      .int()
      .nullable()
      .default(5060)
      .meta({ description: 'Port to use when connecting to this FQDN.', examples: [5060] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        connection_id: '1516447646313612565',
        dns_record_type: 'a',
        fqdn: 'example.com',
        port: 8080,
      },
    ],
  })
  .meta({ ref: 'UpdateFqdnRequest' })

export type UpdateFqdnRequest = z.infer<typeof UpdateFqdnRequestSchema>

export const UpdateIpConnectionRequestSchema = z
  .object({
    active: z.boolean().meta({ description: 'Defaults to true' }).exactOptional(),
    anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
    connection_name: z.string().exactOptional(),
    default_on_hold_comfort_noise_enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
      })
      .exactOptional(),
    dtmf_type: DtmfTypeSchema.exactOptional(),
    encode_contact_header_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
      })
      .exactOptional(),
    encrypted_media: EncryptedMediaSchema.exactOptional(),
    inbound: InboundIpSchema.exactOptional(),
    onnet_t38_passthrough_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
      })
      .exactOptional(),
    outbound: OutboundIpSchema.exactOptional(),
    rtcp_settings: ConnectionRtcpSettingsSchema.exactOptional(),
    transport_protocol: z
      .enum(['UDP', 'TCP', 'TLS'])
      .default('UDP')
      .meta({
        description:
          'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
      })
      .exactOptional(),
    webhook_api_version: z
      .enum(['1', '2'])
      .default('1')
      .meta({
        description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
        examples: ['1'],
      })
      .exactOptional(),
    webhook_event_failover_url: z
      .url()
      .nullable()
      .default('')
      .meta({
        description:
          "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
        examples: ['https://failover.example.com'],
      })
      .exactOptional(),
    webhook_event_url: z
      .url()
      .meta({
        description:
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        examples: ['https://example.com'],
      })
      .exactOptional(),
    webhook_timeout_secs: z
      .int()
      .min(0)
      .max(30)
      .nullable()
      .default(null)
      .meta({
        description: 'Specifies how many seconds to wait before timing out a webhook.',
        examples: [25],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'UpdateIpConnectionRequest' })

export type UpdateIpConnectionRequest = z.infer<typeof UpdateIpConnectionRequestSchema>

export const UpdateIpRequestSchema = z
  .object({
    connection_id: z
      .string()
      .meta({ description: 'ID of the IP Connection to which this IP should be attached.' })
      .exactOptional(),
    ip_address: z
      .string()
      .meta({
        description: 'IP adddress represented by this resource.',
        examples: ['192.168.0.0'],
      }),
    port: z
      .int()
      .default(5060)
      .meta({ description: 'Port to use when connecting to this IP.', examples: [5060] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        connection_id: '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
        ip_address: '192.168.0.0',
        port: 5060,
      },
    ],
  })
  .meta({ ref: 'UpdateIpRequest' })

export type UpdateIpRequest = z.infer<typeof UpdateIpRequestSchema>

export const UpdateMediaMultipartRequestSchema = z
  .object({
    media: z
      .file()
      .meta({ description: 'The file you want to upload. The maximum allowed size is 20 MB.' })
      .exactOptional(),
    ttl_secs: z
      .int()
      .meta({
        description:
          'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
        examples: [86400],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ media: 'string($binary)', ttl_secs: 86400 }] })
  .meta({ ref: 'UpdateMediaMultipartRequest' })

export type UpdateMediaMultipartRequest = z.infer<typeof UpdateMediaMultipartRequestSchema>

export const UpdateMediaRequestSchema = z
  .object({
    media_url: z
      .string()
      .meta({
        description:
          'The URL where the media to be stored in Telnyx network is currently hosted. The maximum allowed size is 20 MB.',
        examples: ['http://www.example.com/audio.mp3'],
      })
      .exactOptional(),
    ttl_secs: z
      .int()
      .meta({
        description:
          'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
        examples: [86400],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ media_url: 'http://www.example.com/audio.mp3', ttl_secs: 86400 }] })
  .meta({ ref: 'UpdateMediaRequest' })

export type UpdateMediaRequest = z.infer<typeof UpdateMediaRequestSchema>

export const UpdateMessagingProfileRequestSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was created.',
        readOnly: true,
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Specifies whether the messaging profile is enabled or not.' })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ description: 'Identifies the type of resource.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'A user friendly name for the messaging profile.' })
      .exactOptional(),
    number_pool_settings: NumberPoolSettingsSchema.exactOptional(),
    record_type: z
      .literal('messaging_profile')
      .meta({ description: 'Identifies the type of the resource.', readOnly: true })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 formatted date indicating when the resource was updated.',
        readOnly: true,
      })
      .exactOptional(),
    url_shortener_settings: UrlShortenerSettingsSchema.exactOptional(),
    v1_secret: z
      .string()
      .meta({ description: 'Secret used to authenticate with v1 endpoints.' })
      .exactOptional(),
    webhook_api_version: z
      .enum(['1', '2', '2010-04-01'])
      .meta({
        description:
          'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
      })
      .exactOptional(),
    webhook_failover_url: z
      .url()
      .nullable()
      .meta({
        description:
          'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
      })
      .exactOptional(),
    webhook_url: z
      .url()
      .nullable()
      .meta({
        description: 'The URL where webhooks related to this messaging profile will be sent.',
      })
      .exactOptional(),
    whitelisted_destinations: z
      .array(
        z
          .string()
          .regex(/^[A-Z]{2}$/)
          .meta({ description: 'ISO 3166-1 alpha-2 country code.' }),
      )
      .nullable()
      .meta({
        description:
          'Destinations to which the messaging profile is allowed to send. If set to `null`, all destinations will be allowed. Setting a value of `["*"]` has the equivalent effect. The elements in the list must be valid ISO 3166-1 alpha-2 country codes.',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'UpdateMessagingProfileRequest' })

export type UpdateMessagingProfileRequest = z.infer<typeof UpdateMessagingProfileRequestSchema>

export const UpdateNumberOrderDocumentRequestSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description:
          'An ISO 8901 datetime string denoting when the number order document was uploaded.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
    customer_reference: z
      .string()
      .meta({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      })
      .exactOptional(),
    file_id: z
      .string()
      .meta({
        description: 'The id of the file to associate as a number order document.',
        examples: ['1e3c5822-0362-4702-8e46-5a129f0d3976'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['387d1e31-a218-4375-8151-103f2d5e2d2c'], readOnly: true })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['number_order_document'], readOnly: true })
      .exactOptional(),
    requirement_type: z
      .enum(['address_proof', 'identification', 'reg_form'])
      .meta({ readOnly: true })
      .exactOptional(),
    requirements_id: z
      .string()
      .meta({
        description: 'Unique id for a requirement.',
        examples: ['36aaf27d-986b-493c-bd1b-de16af2e4292'],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'UpdateNumberOrderDocumentRequest' })

export type UpdateNumberOrderDocumentRequest = z.infer<
  typeof UpdateNumberOrderDocumentRequestSchema
>

export const UpdateRegulatoryRequirementSchema = z
  .object({
    field_value: z
      .string()
      .meta({
        description:
          'The value of the requirement, this could be an id to a resource or a string value.',
        examples: ['45f45a04-b4be-4592-95b1-9306b9db2b21'],
      })
      .exactOptional(),
    requirement_id: z
      .uuid()
      .meta({
        description: 'Unique id for a requirement.',
        examples: ['8ffb3622-7c6b-4ccc-b65f-7a3dc0099576'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateRegulatoryRequirement' })

export type UpdateRegulatoryRequirement = z.infer<typeof UpdateRegulatoryRequirementSchema>

export const UpdateNumberOrderPhoneNumberRequestSchema = z
  .object({ regulatory_requirements: z.array(UpdateRegulatoryRequirementSchema).exactOptional() })
  .meta({ ref: 'UpdateNumberOrderPhoneNumberRequest' })

export type UpdateNumberOrderPhoneNumberRequest = z.infer<
  typeof UpdateNumberOrderPhoneNumberRequestSchema
>

export const UpdateNumberOrderRequestSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description: 'An ISO 8901 datetime string denoting when the number order was created.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
    customer_reference: z
      .string()
      .meta({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true })
      .exactOptional(),
    phone_numbers: z.array(PhoneNumberSchema).meta({ writeOnly: true }).exactOptional(),
    phone_numbers_count: z
      .int()
      .meta({
        description: 'The count of phone numbers in the number order.',
        examples: [1],
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['number_order'], readOnly: true })
      .exactOptional(),
    requirements_met: z
      .boolean()
      .meta({
        description: 'True if all requirements are met for every phone number, false otherwise.',
        examples: [true],
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['pending', 'success', 'failure'])
      .meta({ description: 'The status of the order.', readOnly: true })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'An ISO 8901 datetime string for when the number order was updated.',
        examples: ['2018-01-01T00:00:00.000000Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'UpdateNumberOrderRequest' })

export type UpdateNumberOrderRequest = z.infer<typeof UpdateNumberOrderRequestSchema>

export const UpdateOutboundVoiceProfileRequestSchema = z
  .object({
    billing_group_id: z
      .uuid()
      .nullable()
      .default(null)
      .meta({
        description:
          'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      })
      .exactOptional(),
    call_recording: OutboundCallRecordingSchema.exactOptional(),
    concurrent_call_limit: z
      .int()
      .nullable()
      .meta({
        description: 'Must be no more than your global concurrent call limit. Null means no limit.',
        examples: [10],
      })
      .exactOptional(),
    daily_spend_limit: z
      .string()
      .meta({
        description:
          'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
        examples: ['100.00'],
      })
      .exactOptional(),
    daily_spend_limit_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
        examples: [true],
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
        examples: [true],
      })
      .exactOptional(),
    max_destination_rate: z
      .number()
      .meta({
        description:
          'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
      })
      .exactOptional(),
    name: z
      .string()
      .min(3)
      .meta({
        description: 'A user-supplied name to help with organization.',
        examples: ['office'],
      }),
    service_plan: ServicePlanSchema.exactOptional(),
    tags: z
      .array(z.string())
      .meta({ examples: [['office-profile']] })
      .exactOptional(),
    traffic_type: TrafficTypeSchema.exactOptional(),
    usage_payment_method: UsagePaymentMethodSchema.exactOptional(),
    whitelisted_destinations: z
      .array(z.string())
      .default(['US', 'CA'])
      .meta({
        description:
          'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
        examples: [['US', 'BR', 'AU']],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'UpdateOutboundVoiceProfileRequest' })

export type UpdateOutboundVoiceProfileRequest = z.infer<
  typeof UpdateOutboundVoiceProfileRequestSchema
>

export const UpdatePhoneNumberMessagingSettingsRequestSchema = z
  .object({
    messaging_product: z
      .string()
      .meta({
        description: 'The requested messaging product the number should be on',
        examples: ['P2P'],
      })
      .exactOptional(),
    messaging_profile_id: z
      .string()
      .meta({ description: 'Unique identifier for a messaging profile.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      { messaging_product: 'P2P', messaging_profile_id: 'dd50eba1-a0c0-4563-9925-b25e842a7cb6' },
    ],
  })
  .meta({ ref: 'UpdatePhoneNumberMessagingSettingsRequest' })

export type UpdatePhoneNumberMessagingSettingsRequest = z.infer<
  typeof UpdatePhoneNumberMessagingSettingsRequestSchema
>

export const UpdatePhoneNumberRequestSchema = z
  .object({
    billing_group_id: z
      .string()
      .meta({ description: 'Identifies the billing group associated with the phone number.' })
      .exactOptional(),
    connection_id: z
      .string()
      .meta({ description: 'Identifies the connection associated with the phone number.' })
      .exactOptional(),
    customer_reference: z
      .string()
      .meta({
        description: 'A customer reference string for customer look ups.',
        examples: ['MY REF 001'],
      })
      .exactOptional(),
    external_pin: z
      .string()
      .meta({
        description:
          'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, we will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Identifies the type of resource.', readOnly: true })
      .exactOptional(),
    number_level_routing: z
      .enum(['enabled', 'disabled'])
      .default('enabled')
      .meta({
        description:
          'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'A list of user-assigned tags to help organize phone numbers.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'UpdatePhoneNumberRequest' })

export type UpdatePhoneNumberRequest = z.infer<typeof UpdatePhoneNumberRequestSchema>

export const UpdatePhoneNumberVoiceSettingsRequestSchema = z
  .object({
    call_forwarding: CallForwardingSchema.exactOptional(),
    call_recording: CallRecordingSchema.exactOptional(),
    cnam_listing: CnamListingSchema.exactOptional(),
    media_features: MediaFeaturesSchema.exactOptional(),
    tech_prefix_enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'Controls whether a tech prefix is enabled for this phone number.' })
      .exactOptional(),
    translated_number: z
      .string()
      .meta({
        description:
          'This field allows you to rewrite the destination number of an inbound call before the call is routed to you. The value of this field may be any alphanumeric value, and the value will replace the number originally dialed.',
      })
      .exactOptional(),
    usage_payment_method: z
      .enum(['pay-per-minute', 'channel'])
      .default('pay-per-minute')
      .meta({
        description:
          'Controls whether a number is billed per minute or uses your concurrent channels.',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'UpdatePhoneNumberVoiceSettingsRequest' })

export type UpdatePhoneNumberVoiceSettingsRequest = z.infer<
  typeof UpdatePhoneNumberVoiceSettingsRequestSchema
>

export const UpdatePortingOrderRequirementSchema = z
  .object({
    field_value: z
      .string()
      .meta({
        description: 'identifies the document that satisfies this requirement',
        examples: ['9787fb5f-cbe5-4de4-b765-3303774ee9fe'],
      }),
    requirement_type_id: z
      .string()
      .meta({
        description: 'Identifies the requirement type that meets this requirement',
        examples: ['59b0762a-b274-4f76-ac32-4d5cf0272e66'],
      }),
  })
  .meta({ ref: 'UpdatePortingOrderRequirement' })

export type UpdatePortingOrderRequirement = z.infer<typeof UpdatePortingOrderRequirementSchema>

export const UpdatePortingOrderSchema = z
  .object({
    activation_settings: z
      .object({
        foc_datetime_requested: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 formatted Date/Time requested for the FOC date',
            examples: ['2021-03-19T10:07:15.527Z'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    customer_reference: z.string().exactOptional(),
    end_user: PortingEndUserSchema.exactOptional(),
    misc: PortingOrderMiscSchema.exactOptional(),
    phone_number_configuration: PortingOrderPhoneNumberConfigurationSchema.exactOptional(),
    requirements: z
      .array(UpdatePortingOrderRequirementSchema)
      .meta({ description: 'List of requirements for porting numbers.' })
      .exactOptional(),
    user_feedback: PortingOrderUserFeedbackSchema.exactOptional(),
    webhook_url: z.url().exactOptional(),
  })
  .meta({ ref: 'UpdatePortingOrder' })

export type UpdatePortingOrder = z.infer<typeof UpdatePortingOrderSchema>

export const UpdateShortCodeRequestSchema = z
  .object({
    messaging_profile_id: z
      .string()
      .meta({ description: 'Unique identifier for a messaging profile.' }),
  })
  .meta({ examples: [{ messaging_profile_id: 'abc85f64-5717-4562-b3fc-2c9600000000' }] })
  .meta({ ref: 'UpdateShortCodeRequest' })

export type UpdateShortCodeRequest = z.infer<typeof UpdateShortCodeRequestSchema>

export const UpdateSubNumberOrderRequestSchema = z
  .object({ regulatory_requirements: z.array(UpdateRegulatoryRequirementSchema).exactOptional() })
  .meta({ ref: 'UpdateSubNumberOrderRequest' })

export type UpdateSubNumberOrderRequest = z.infer<typeof UpdateSubNumberOrderRequestSchema>

export const UpdateTexmlApplicationRequestSchema = z
  .object({
    active: ConnectionActiveSchema.exactOptional(),
    anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
    dtmf_type: DtmfTypeSchema.exactOptional(),
    first_command_timeout: FirstCommandTimeoutSchema.exactOptional(),
    first_command_timeout_secs: FirstCommandTimeoutSecsSchema.exactOptional(),
    friendly_name: ApplicationNameSchema,
    inbound: z
      .object({
        channel_limit: z
          .int()
          .meta({
            description:
              'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
            examples: [10],
          })
          .exactOptional(),
        sip_subdomain: z
          .string()
          .meta({
            description:
              'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
            examples: ['example'],
          })
          .exactOptional(),
        sip_subdomain_receive_settings: z
          .enum(['only_my_connections', 'from_anyone'])
          .default('from_anyone')
          .meta({
            description:
              'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
            examples: ['only_my_connections'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    outbound: z
      .object({
        channel_limit: z
          .int()
          .meta({
            description:
              'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
            examples: [10],
          })
          .exactOptional(),
        outbound_voice_profile_id: OutboundVoiceProfileIdSchema.exactOptional(),
      })
      .exactOptional(),
    status_callback: z
      .url()
      .meta({
        description:
          'URL for Telnyx to send requests to containing information about call progress events.',
        examples: ['https://example.com'],
      })
      .exactOptional(),
    status_callback_method: z
      .enum(['get', 'post'])
      .default('post')
      .meta({
        description:
          'HTTP request method Telnyx should use when requesting the status_callback URL.',
        examples: ['get'],
      })
      .exactOptional(),
    voice_fallback_url: z
      .url()
      .meta({
        description:
          'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
        examples: ['https://fallback.example.com'],
      })
      .exactOptional(),
    voice_method: z
      .enum(['get', 'post'])
      .default('post')
      .meta({
        description:
          "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
        examples: ['get'],
      })
      .exactOptional(),
    voice_url: z
      .url()
      .meta({
        description: 'URL to which Telnyx will deliver your XML Translator webhooks.',
        examples: ['https://example.com'],
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'UpdateTexmlApplicationRequest' })

export type UpdateTexmlApplicationRequest = z.infer<typeof UpdateTexmlApplicationRequestSchema>

export const UpdateUserRequestSchema = z
  .object({
    webhook_url: z
      .string()
      .meta({
        description: 'The desired URL to set for your WhatsApp webhook endpoint.',
        examples: ['https://mywebhook.com/example/endpoint'],
      }),
  })
  .meta({ ref: 'UpdateUserRequest' })

export type UpdateUserRequest = z.infer<typeof UpdateUserRequestSchema>

export const UpdateVerifyProfileCallRequestSchema = z
  .object({
    default_call_timeout_secs: z
      .int()
      .default(45)
      .meta({ description: 'Must be less than default_verification_timeout_secs', examples: [30] })
      .exactOptional(),
    default_verification_timeout_secs: z
      .int()
      .meta({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      })
      .exactOptional(),
    speech_template: z
      .string()
      .meta({
        description:
          'Optionally sets a speech text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
        examples: ['Hello, this is the Acme Inc verification code you requested: {code}.'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateVerifyProfileCallRequest' })

export type UpdateVerifyProfileCallRequest = z.infer<typeof UpdateVerifyProfileCallRequestSchema>

export const UpdateVerifyProfileFlashcallRequestSchema = z
  .object({
    default_verification_timeout_secs: z
      .int()
      .meta({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateVerifyProfileFlashcallRequest' })

export type UpdateVerifyProfileFlashcallRequest = z.infer<
  typeof UpdateVerifyProfileFlashcallRequestSchema
>

export const UpdateVerifyProfilePSD2RequestSchema = z
  .object({
    default_verification_timeout_secs: z
      .int()
      .meta({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateVerifyProfilePSD2Request' })

export type UpdateVerifyProfilePSD2Request = z.infer<typeof UpdateVerifyProfilePSD2RequestSchema>

export const UpdateVerifyProfileSMSRequestSchema = z
  .object({
    default_verification_timeout_secs: z
      .int()
      .meta({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      })
      .exactOptional(),
    messaging_enabled: z
      .boolean()
      .meta({ description: 'Enables SMS text messaging for the Verify profile.', examples: [true] })
      .exactOptional(),
    messaging_template: z
      .string()
      .meta({
        description:
          'Optionally sets a messaging text template when sending the verification code. Uses `{code}` to template in the actual verification code.',
        examples: ['Hello, this is the Acme Inc verification code you requested: {code}.'],
      })
      .exactOptional(),
    rcs_enabled: z
      .boolean()
      .meta({ description: 'Enables RCS messaging for the Verify profile.', examples: [true] })
      .exactOptional(),
    vsms_enabled: z
      .boolean()
      .meta({ description: 'Enables VSMS for the Verify profile.', examples: [true] })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateVerifyProfileSMSRequest' })

export type UpdateVerifyProfileSMSRequest = z.infer<typeof UpdateVerifyProfileSMSRequestSchema>

export const UpdateVerifyProfileWhatsappRequestSchema = z
  .object({
    app_name: z
      .string()
      .meta({
        description:
          'The name that identifies the application requesting 2fa in the verification message.',
        examples: ['Example Secure App'],
      })
      .exactOptional(),
    default_verification_timeout_secs: z
      .int()
      .meta({
        description:
          'For every request that is initiated via this Verify profile, this sets the number of seconds before a verification request code expires. Once the verification request expires, the user cannot use the code to verify their identity.',
        examples: [300],
      })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateVerifyProfileWhatsappRequest' })

export type UpdateVerifyProfileWhatsappRequest = z.infer<
  typeof UpdateVerifyProfileWhatsappRequestSchema
>

export const UploadFileMessagingHostedNumberOrderRequestSchema = z
  .object({
    bill: z
      .file()
      .meta({
        description:
          "Must be the last month's bill with proof of ownership of all of the numbers in the order in PDF format.",
      })
      .exactOptional(),
    loa: z
      .file()
      .meta({ description: 'Must be a signed LOA for the numbers in the order in PDF format.' })
      .exactOptional(),
  })
  .meta({ examples: [{ bill: 'bill example', loa: 'example loa' }] })
  .meta({ ref: 'UploadFileMessagingHostedNumberOrderRequest' })

export type UploadFileMessagingHostedNumberOrderRequest = z.infer<
  typeof UploadFileMessagingHostedNumberOrderRequestSchema
>

export const UploadMediaSchema = z
  .object({
    id: z.string().exactOptional(),
    record_type: z
      .literal('whatsapp_media_id')
      .meta({ description: 'Identifies the type of the resource.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description: '',
    examples: [{ id: 'f043afd0-f0ae-4b9c-ab3d-696fb4c8cd68', record_type: 'whatsapp_media_id' }],
  })
  .meta({ ref: 'UploadMedia' })

export type UploadMedia = z.infer<typeof UploadMediaSchema>

export const UploadMediaMultipartRequestSchema = z
  .object({
    media: z
      .file()
      .meta({ description: 'The file you want to upload. The maximum allowed size is 20 MB.' }),
    media_name: z
      .string()
      .meta({ description: 'The unique identifier of a file.', examples: ['my_file'] })
      .exactOptional(),
    ttl_secs: z
      .int()
      .meta({
        description:
          'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
        examples: [86400],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ media: 'string($binary)', media_name: 'my-file', ttl_secs: 86400 }] })
  .meta({ ref: 'UploadMediaMultipartRequest' })

export type UploadMediaMultipartRequest = z.infer<typeof UploadMediaMultipartRequestSchema>

export const UploadMediaRequestSchema = z
  .object({
    media_name: z
      .string()
      .meta({ description: 'The unique identifier of a file.', examples: ['my_file'] })
      .exactOptional(),
    media_url: z
      .string()
      .meta({
        description:
          'The URL where the media to be stored in Telnyx network is currently hosted. The maximum allowed size is 20 MB.',
        examples: ['http://www.example.com/audio.mp3'],
      }),
    ttl_secs: z
      .int()
      .meta({
        description:
          'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
        examples: [86400],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      { media_name: 'my-file', media_url: 'http://www.example.com/audio.mp3', ttl_secs: 86400 },
    ],
  })
  .meta({ ref: 'UploadMediaRequest' })

export type UploadMediaRequest = z.infer<typeof UploadMediaRequestSchema>

export const UserBalanceSchema = z
  .object({
    available_credit: z
      .string()
      .meta({
        description: 'Available amount to spend (balance + credit limit)',
        examples: ['400.00'],
      })
      .exactOptional(),
    balance: z
      .string()
      .meta({ description: "The account's current balance.", examples: ['300.00'] })
      .exactOptional(),
    credit_limit: z
      .string()
      .meta({ description: "The account's credit limit.", examples: ['100.00'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'The ISO 4217 currency identifier.', examples: ['USD'] })
      .exactOptional(),
    record_type: z
      .literal('balance')
      .meta({ description: 'Identifies the type of the resource.', examples: ['balance'] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        available_credit: '400.00',
        balance: '300.00',
        credit_limit: '100.00',
        currency: 'USD',
        record_type: 'balance',
      },
    ],
  })
  .meta({ ref: 'UserBalance' })

export type UserBalance = z.infer<typeof UserBalanceSchema>

export const ValidateAddressSchema = z
  .object({
    administrative_area: AdministrativeAreaSchema.exactOptional(),
    country_code: CountryCodeSchema.exactOptional(),
    extended_address: ExtendedAddressSchema.exactOptional(),
    locality: LocalitySchema.exactOptional(),
    postal_code: PostalCodeSchema.exactOptional(),
    street_address: StreetAddressSchema.exactOptional(),
  })
  .meta({ ref: 'ValidateAddress' })

export type ValidateAddress = z.infer<typeof ValidateAddressSchema>

export const ValidateAddressRequestSchema = z
  .object({
    administrative_area: AdministrativeAreaSchema.exactOptional(),
    country_code: CountryCodeSchema,
    extended_address: ExtendedAddressSchema.exactOptional(),
    locality: LocalitySchema.exactOptional(),
    postal_code: PostalCodeSchema,
    street_address: StreetAddressSchema,
  })
  .meta({ ref: 'ValidateAddressRequest' })

export type ValidateAddressRequest = z.infer<typeof ValidateAddressRequestSchema>

export const ValidateAddressResultSchema = z
  .object({
    errors: z.array(ErrorSchema).exactOptional(),
    record_type: z
      .string()
      .meta({
        description: 'Identifies the type of the resource.',
        examples: ['address_validation'],
      })
      .exactOptional(),
    result: z
      .enum(['valid', 'invalid'])
      .meta({
        description: 'Indicates whether an address is valid or invalid.',
        examples: ['valid'],
      }),
    suggested: ValidateAddressSchema.meta({
      description: 'Provides normalized address when available.',
    }),
  })
  .meta({ ref: 'ValidateAddressResult' })

export type ValidateAddressResult = z.infer<typeof ValidateAddressResultSchema>

export const VerifyProfileResponseDataWrapperSchema = z
  .object({ data: VerifyProfileResponseSchema.exactOptional() })
  .meta({ ref: 'VerifyProfileResponseDataWrapper' })

export type VerifyProfileResponseDataWrapper = z.infer<
  typeof VerifyProfileResponseDataWrapperSchema
>

export const VerifyVerificationCodeRequestSchema = z
  .object({
    code: z
      .string()
      .meta({
        description: 'This is the code the user submits for verification.',
        examples: ['17686'],
      }),
  })
  .meta({ ref: 'VerifyVerificationCodeRequest' })

export type VerifyVerificationCodeRequest = z.infer<typeof VerifyVerificationCodeRequestSchema>

export const VerifyVerificationCodeResponseSchema = z
  .object({
    data: z.object({
      phone_number: z
        .string()
        .meta({ description: '+E164 formatted phone number.', examples: ['+13035551234'] }),
      response_code: z
        .enum(['accepted', 'rejected'])
        .meta({
          description: 'Identifies if the verification code has been accepted or rejected.',
          examples: ['accepted'],
        }),
    }),
  })
  .meta({ ref: 'VerifyVerificationCodeResponse' })

export type VerifyVerificationCodeResponse = z.infer<typeof VerifyVerificationCodeResponseSchema>

export const WdrReportSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was created.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
    end_time: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating the end time.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Identifies the resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['detail_records_report'], readOnly: true })
      .exactOptional(),
    report_url: z
      .string()
      .meta({
        description: 'The URL where the report content, when generated, will be published to.',
        examples: ['http://example.com'],
      })
      .exactOptional(),
    start_time: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating the start time.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    status: z
      .enum(['pending', 'complete', 'failed', 'deleted'])
      .meta({
        description: 'Indicates the status of the report, which is updated asynchronously.',
        examples: ['pending'],
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'WdrReport' })

export type WdrReport = z.infer<typeof WdrReportSchema>

export const WdrReportRequestSchema = z
  .object({
    end_time: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating the end time.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
    start_time: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating the start time.',
        examples: ['2018-02-02T22:25:27.521Z'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [{ end_time: '2018-02-02T22:25:27.521Z', start_time: '2018-02-02T22:25:27.521Z' }],
  })
  .meta({ ref: 'WdrReportRequest' })

export type WdrReportRequest = z.infer<typeof WdrReportRequestSchema>

export const WebhookApiVersionSchema = z
  .enum(['1', '2'])
  .default('1')
  .meta({
    description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
    examples: ['1'],
  })
  .meta({ ref: 'WebhookApiVersion' })

export type WebhookApiVersion = z.infer<typeof WebhookApiVersionSchema>

export const WhatsAppDetailRecordReportSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2020-05-01T00:00:00-06:00'] })
      .exactOptional(),
    download_link: z
      .string()
      .meta({ examples: ['https://portal-cdrs-usage.s3.amazonaws.com'] })
      .exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2020-05-01T00:00:00-06:00'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ examples: ['ab76c3b6-80cd-11eb-9439-0242ac130002'] })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['whatsapp_detail_record_report'] })
      .exactOptional(),
    start_date: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2020-05-01T00:00:00-06:00'] })
      .exactOptional(),
    status: z.enum(['PENDING', 'COMPLETE', 'FAILED', 'EXPIRED']).exactOptional(),
  })
  .meta({ ref: 'WhatsAppDetailRecordReport' })

export type WhatsAppDetailRecordReport = z.infer<typeof WhatsAppDetailRecordReportSchema>

export const WhatsAppDetailReportResponseSchema = z
  .object({ data: WhatsAppDetailRecordReportSchema.exactOptional() })
  .meta({ ref: 'WhatsAppDetailReportResponse' })

export type WhatsAppDetailReportResponse = z.infer<typeof WhatsAppDetailReportResponseSchema>

export const WhatsAppGetAllDetailReportResponseSchema = z
  .object({
    data: z.array(WhatsAppDetailRecordReportSchema).exactOptional(),
    meta: PaginationMetaSchema.exactOptional(),
  })
  .meta({ ref: 'WhatsAppGetAllDetailReportResponse' })

export type WhatsAppGetAllDetailReportResponse = z.infer<
  typeof WhatsAppGetAllDetailReportResponseSchema
>

export const WhatsAppReportsReqSchema = z
  .object({
    end_date: z.iso.datetime({ offset: true }).meta({ examples: ['2021-05-01T00:00:00-06:00'] }),
    start_date: z.iso.datetime({ offset: true }).meta({ examples: ['2021-05-01T00:00:00-06:00'] }),
  })
  .meta({ ref: 'WhatsAppReportsReq' })

export type WhatsAppReportsReq = z.infer<typeof WhatsAppReportsReqSchema>

export const WhatsAppUsageAggregationSchema = z
  .object({
    cost: MoneySchema.exactOptional(),
    count: z
      .string()
      .meta({ examples: ['3'] })
      .exactOptional(),
    direction: z
      .string()
      .meta({ examples: ['inbound'] })
      .exactOptional(),
    message_type: z
      .string()
      .meta({ examples: ['template'] })
      .exactOptional(),
    recipient_country_code: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['whatsapp_usage_aggregation'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['delivered'] })
      .exactOptional(),
    telnyx_fee: MoneySchema.exactOptional(),
    whatsapp_fee: MoneySchema.exactOptional(),
  })
  .meta({ ref: 'WhatsAppUsageAggregation' })

export type WhatsAppUsageAggregation = z.infer<typeof WhatsAppUsageAggregationSchema>

export const WhatsAppUsageAggregationsResponseContainerSchema = z
  .object({ data: z.array(WhatsAppUsageAggregationSchema).exactOptional() })
  .meta({ ref: 'WhatsAppUsageAggregationsResponseContainer' })

export type WhatsAppUsageAggregationsResponseContainer = z.infer<
  typeof WhatsAppUsageAggregationsResponseContainerSchema
>

export const WhatsAppUserSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The WhatsApp User ID, usually a phone number.',
        examples: ['15125551212'],
      })
      .exactOptional(),
    record_type: z
      .literal('whatsapp_user')
      .meta({ description: 'Identifies the type of the resource.', readOnly: true })
      .exactOptional(),
    webhook_url: z
      .string()
      .meta({
        description: 'The URL that WhatsApp webhooks are sent to.',
        examples: ['https://mywebhook.com/example/endpoint'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'The WhatsApp user object',
    examples: [
      {
        id: '15125551212',
        record_type: 'whatsapp_user',
        webhook_url: 'https://mywebhook.com/example/endpoint',
      },
    ],
  })
  .meta({ ref: 'WhatsAppUser' })

export type WhatsAppUser = z.infer<typeof WhatsAppUserSchema>

export const WirelessConnectivityLogSchema = z
  .object({
    apn: z
      .string()
      .meta({
        description:
          'The Access Point Name (APN) identifies the packet data network that a mobile data user wants to communicate with.',
        examples: ['data00.telnyx'],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .int()
      .meta({
        description: 'Uniquely identifies the session.',
        examples: [137509451],
        readOnly: true,
      })
      .exactOptional(),
    imei: z
      .string()
      .meta({
        description:
          'The International Mobile Equipment Identity (or IMEI) is a number, usually unique, that identifies the device currently being used connect to the network.',
        examples: ['490154203237518'],
        readOnly: true,
      })
      .exactOptional(),
    imsi: z
      .string()
      .meta({
        description:
          'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
        examples: [81932214823362980],
        readOnly: true,
      })
      .exactOptional(),
    ipv4: z
      .string()
      .meta({
        description:
          "The SIM's address in the currently connected network. This IPv4 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
        examples: ['192.168.0.0'],
        readOnly: true,
      })
      .exactOptional(),
    ipv6: z
      .string()
      .meta({
        description:
          "The SIM's address in the currently connected network. This IPv6 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
        examples: ['2001:cdba:0000:0000:0000:0000:3257:9652'],
        readOnly: true,
      })
      .exactOptional(),
    log_type: z
      .enum(['registration', 'data'])
      .meta({
        description:
          "The type of the session, 'registration' being the initial authentication session and 'data' the actual data transfer sessions.",
        examples: ['registration'],
        readOnly: true,
      })
      .exactOptional(),
    mobile_country_code: z
      .string()
      .meta({
        description:
          "It's a three decimal digit that identifies a country.<br/><br/>\nThis code is commonly seen joined with a Mobile Network Code (MNC) in a tuple that allows identifying a carrier known as PLMN (Public Land Mobile Network) code.",
        examples: ['310'],
        readOnly: true,
      })
      .exactOptional(),
    mobile_network_code: z
      .string()
      .meta({
        description:
          "It's a two to three decimal digits that identify a network.<br/><br/>\n This code is commonly seen joined with a Mobile Country Code (MCC) in a tuple that allows identifying a carrier known as PLMN (Public Land Mobile Network) code.",
        examples: ['410'],
        readOnly: true,
      })
      .exactOptional(),
    radio_access_technology: z
      .string()
      .meta({
        description: 'The radio technology the SIM card used during the session.',
        examples: ['LTE'],
        readOnly: true,
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ examples: ['wireless_connectivity_log'], readOnly: true })
      .exactOptional(),
    sim_card_id: z
      .uuid()
      .meta({
        description: 'The identification UUID of the related SIM card resource.',
        examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
      })
      .exactOptional(),
    start_time: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the session started.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .string()
      .meta({
        description: 'The state of the SIM card after when the session happened.',
        examples: ['provisioned'],
        readOnly: true,
      })
      .exactOptional(),
    stop_time: z
      .string()
      .meta({
        description: 'ISO 8601 formatted date-time indicating when the session ended.',
        examples: ['2018-02-02T22:25:27.521Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This object represents a wireless connectivity session log that happened through a SIM card. It aids in finding out potential problems when the SIM is not able to attach properly.',
  })
  .meta({ ref: 'WirelessConnectivityLog' })

export type WirelessConnectivityLog = z.infer<typeof WirelessConnectivityLogSchema>

export const Error2Schema = z
  .object({
    code: z.string().exactOptional(),
    detail: z.string().exactOptional(),
    title: z.string().exactOptional(),
  })
  .meta({ ref: 'error' })

export type Error2 = z.infer<typeof Error2Schema>

export const HttpHeadersSchema = z
  .array(z.string().meta({ examples: ['Header-Name: header value'] }))
  .meta({ description: 'List of headers, limited to 10kB.' })
  .meta({ ref: 'http_headers' })

export type HttpHeaders = z.infer<typeof HttpHeadersSchema>

export const HttpSchema = z
  .object({
    request: z
      .object({
        headers: HttpHeadersSchema.exactOptional(),
        url: z
          .string()
          .meta({ examples: ['https://example.com/webhooks'] })
          .exactOptional(),
      })
      .meta({ description: 'Request details.' })
      .exactOptional(),
    response: z
      .object({
        body: z
          .string()
          .meta({ description: 'Raw response body, limited to 10kB.' })
          .exactOptional(),
        headers: HttpHeadersSchema.exactOptional(),
        status: z
          .int()
          .meta({ examples: [200] })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Response details, optional.' })
      .exactOptional(),
  })
  .meta({ description: 'HTTP request and response information.' })
  .meta({ ref: 'http' })

export type Http = z.infer<typeof HttpSchema>

export const AttemptSchema = z
  .object({
    errors: z.array(Error2Schema).meta({ description: 'Webhook delivery errors.' }).exactOptional(),
    finished_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO 8601 timestamp indicating when the attempt has finished.' })
      .exactOptional(),
    http: HttpSchema.exactOptional(),
    started_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO 8601 timestamp indicating when the attempt was initiated.' })
      .exactOptional(),
    status: z.enum(['delivered', 'failed']).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'attempt' })

export type Attempt = z.infer<typeof AttemptSchema>

export const WebhookDeliverySchema = z
  .object({
    attempts: z
      .array(AttemptSchema)
      .meta({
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
      })
      .exactOptional(),
    finished_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'ISO 8601 timestamp indicating when the last webhook response has been received.',
        examples: ['2020-08-10T14:00:05.595Z'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'Uniquely identifies the webhook_delivery record.',
        examples: ['f5586561-8ff0-4291-a0ac-84fe544797bd'],
      })
      .exactOptional(),
    record_type: z
      .string()
      .meta({ description: 'Identifies the type of the resource.', examples: ['webhook_delivery'] })
      .exactOptional(),
    started_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 timestamp indicating when the first request attempt was initiated.',
        examples: ['2020-08-10T14:00:00.000Z'],
      })
      .exactOptional(),
    status: z
      .enum(['delivered', 'failed'])
      .meta({
        description:
          "Delivery status: 'delivered' when successfuly delivered or 'failed' if all attempts have failed.",
      })
      .exactOptional(),
    user_id: z
      .uuid()
      .meta({
        description: 'Uniquely identifies the user that owns the webhook_delivery record.',
        examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
      })
      .exactOptional(),
    webhook: z
      .object({
        event_type: z
          .literal('webhook.command')
          .meta({
            description: 'The type of event being delivered.',
            examples: ['webhook.command'],
          })
          .exactOptional(),
        id: z
          .uuid()
          .meta({
            description: 'Identifies the type of resource.',
            examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'],
          })
          .exactOptional(),
        occurred_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 datetime of when the event occurred.',
            examples: ['2018-02-02T22:25:27.521992Z'],
          })
          .exactOptional(),
        payload: z.object({}).exactOptional(),
        record_type: z
          .literal('event')
          .meta({ description: 'Identifies the type of the resource.', examples: ['event'] })
          .exactOptional(),
      })
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({ description: 'Record of all attempts to deliver a webhook.' })
  .meta({ ref: 'webhook_delivery' })

export type WebhookDelivery = z.infer<typeof WebhookDeliverySchema>

export const AssociatedRecordTypeParamsSchema = resolver(
  z.enum(['account', 'phone_number']).meta({ examples: ['phone_number'] }),
)
export const BillingGroupIdParamsSchema = resolver(z.uuid())
export const CallControlIdParamsSchema = resolver(z.string())
export const ChannelTypeIdParamsSchema = resolver(
  z.enum(['webhook', 'sms', 'email', 'voice']).meta({ examples: ['webhook'] }),
)
export const DocReqsActionFilterParamsSchema = resolver(
  z.enum(['ordering', 'porting']).meta({ examples: ['porting'] }),
)
export const DocReqsCountryFilterParamsSchema = resolver(z.string().meta({ examples: ['US'] }))
export const DocReqsPhoneNumberTypeFilterParamsSchema = resolver(
  z.enum(['local', 'national', 'toll-free']).meta({ examples: ['local'] }),
)
export const DocReqsRequirementIdParamsSchema = resolver(z.uuid())
export const DocReqsRequirementTypeIdParamsSchema = resolver(z.uuid())
export const DocReqsRequirementTypeNameFilterParamsSchema = resolver(
  z.string().meta({ examples: ['utility bill'] }),
)
export const DocReqsRequirementTypesSortParamsSchema = resolver(
  z.enum(['created_at', 'name', 'updated_at']).meta({ examples: ['country_code'] }),
)
export const DocReqsRequirementsSortParamsSchema = resolver(
  z
    .enum(['action', 'country_code', 'locality', 'phone_number_type'])
    .meta({ examples: ['country_code'] }),
)
export const DocServiceDocumentIdFilterParamsSchema = resolver(
  z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
)
export const FilterAddressBookParamsSchema = resolver(z.string().default('null'))
export const FilterAddressByAdministrativeAreaParamsSchema = resolver(
  z.string().meta({ examples: ['IL'] }),
)
export const FilterAddressByCountryCodeParamsSchema = resolver(
  z.string().meta({ examples: ['US'] }),
)
export const FilterAddressByExtendedAddressParamsSchema = resolver(
  z.string().meta({ examples: ['Suite 504'] }),
)
export const FilterAddressByIdParamsSchema = resolver(
  z.string().meta({ examples: ['1293384261075731499'] }),
)
export const FilterAddressByLocalityParamsSchema = resolver(
  z.string().meta({ examples: ['Chicago'] }),
)
export const FilterAddressByPostalCodeParamsSchema = resolver(
  z.string().meta({ examples: ['60654'] }),
)
export const FilterAddressByStreetAddressParamsSchema = resolver(
  z.string().meta({ examples: ['311 W Superior St'] }),
)
export const FilterApplicationNameParamsSchema = resolver(z.string().default('null'))
export const FilterBasicStatusLifecycleParamsSchema = resolver(
  z.enum(['in-progress', 'completed', 'failed']).meta({ examples: ['in-progress'] }),
)
export const FilterByActivationStatusParamsSchema = resolver(ActivationStatusSchema)
export const FilterByPhoneNumberParamsSchema = resolver(z.string())
export const FilterByPortabilityStatusParamsSchema = resolver(PortabilityStatusSchema)
export const FilterByPortingOrderIDParamsSchema = resolver(z.uuid())
export const FilterByPortingOrderStatusParamsSchema = resolver(PortingOrderStatusSchema)
export const FilterCallEventStatusParamsSchema = resolver(
  z.enum(['delivered', 'failed']).meta({ examples: ['delivered'] }),
)
export const FilterCallEventTimestampEqualToParamsSchema = resolver(
  z.string().meta({ examples: ['2019-03-29T11:10:00Z'] }),
)
export const FilterCallEventTimestampGreaterThanParamsSchema = resolver(
  z.string().meta({ examples: ['2019-03-29T11:10:00Z'] }),
)
export const FilterCallEventTimestampGreaterThanOrEqualToParamsSchema = resolver(
  z.string().meta({ examples: ['2019-03-29T11:10:00Z'] }),
)
export const FilterCallEventTimestampLessThanParamsSchema = resolver(
  z.string().meta({ examples: ['2019-03-29T11:10:00Z'] }),
)
export const FilterCallEventTimestampLessThanOrEqualToParamsSchema = resolver(
  z.string().meta({ examples: ['2019-03-29T11:10:00Z'] }),
)
export const FilterCallEventTypeParamsSchema = resolver(
  z.enum(['command', 'webhook']).meta({ examples: ['webhook'] }),
)
export const FilterCallLegIdParamsSchema = resolver(z.uuid())
export const FilterCallSessionIdParamsSchema = resolver(z.uuid())
export const FilterConferenceNameParamsSchema = resolver(z.string())
export const FilterConnectionNameParamsSchema = resolver(z.string())
export const FilterCostByAmountParamsSchema = resolver(z.string().meta({ examples: ['2.53'] }))
export const FilterCostByCurrencyParamsSchema = resolver(z.string().meta({ examples: ['USD'] }))
export const FilterCreatedAtParamsSchema = resolver(
  z.string().meta({ examples: ['2018-02-02T22:25:27.521Z'] }),
)
export const FilterCustomerReferenceContainsParamsSchema = resolver(z.string())
export const FilterCustomerReferenceEqualsParamsSchema = resolver(z.string())
export const FilterEmailContainsParamsSchema = resolver(z.string().default('null'))
export const FilterEmailEqParamsSchema = resolver(z.string().default('null'))
export const FilterInnerOutboundVoiceProfileIdParamsSchema = resolver(
  z.string().meta({ examples: ['1293384261075731499'] }),
)
export const FilterNameParamsSchema = resolver(z.string())
export const FilterOutboundVoiceProfileIdParamsSchema = resolver(
  z.string().meta({ examples: ['1293384261075731499'] }),
)
export const FilterQuantityParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .meta({ examples: [21] }),
)
export const FilterQuantityLessThanParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .meta({ examples: [21] }),
)
export const FilterResourceIdParamsSchema = resolver(z.string())
export const FilterSIMCardGroupIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9'] }),
)
export const FilterSipUsernameParamsSchema = resolver(z.string())
export const FilterStatusParamsSchema = resolver(z.string())
export const FilterStreetAddressParamsSchema = resolver(z.string().default('null'))
export const FilterUpdatedAtParamsSchema = resolver(
  z.string().meta({ examples: ['2018-02-02T22:25:27.521Z'] }),
)
export const FilterUsedAsEmergencyParamsSchema = resolver(z.string().default('null'))
export const FqdnIdParamsSchema = resolver(z.string().meta({ examples: ['1517907029795014409'] }))
export const IdParamsSchema = resolver(z.uuid())
export const IncludeOTAUpdatesParamsSchema = resolver(
  z
    .stringbool()
    .default(false)
    .meta({ examples: [true] }),
)
export const IncludeSIMCardGroupParamsSchema = resolver(
  z
    .stringbool()
    .default(false)
    .meta({ examples: [true] }),
)
export const IntIdParamsSchema = resolver(z.string().meta({ examples: ['1293384261075731499'] }))
export const IpIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
)
export const LedgerBillingGroupReportIdParamsSchema = resolver(z.uuid())
export const LinkedRecordTypeFilterParamsSchema = resolver(
  z.string().meta({ examples: ['porting_order'] }),
)
export const LinkedResourceIdFilterParamsSchema = resolver(
  z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
)
export const MediaNameParamsSchema = resolver(z.string())
export const MessagingProfileIdParamsSchema = resolver(z.uuid())
export const MessagingProfileMetricParamsSchema = resolver(z.uuid())
export const MessagingProfileMetricTimeFrameParamsSchema = resolver(
  z.enum(['1h', '3h', '24h', '3d', '7d', '30d']).default('24h'),
)
export const NameFilterParamsSchema = resolver(z.string().meta({ examples: ['office-profile'] }))
export const NotificationChannelIdParamsSchema = resolver(
  z.string().meta({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] }),
)
export const NotificationEventConditionIdParamsSchema = resolver(
  z.string().meta({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] }),
)
export const NotificationProfileIdParamsSchema = resolver(
  z.string().meta({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] }),
)
export const NumberLookupTypeParamsSchema = resolver(z.enum(['carrier', 'caller-name']))
export const OptionalTagParamsSchema = resolver(z.string())
export const PageNumberParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1),
    )
    .default(1),
)
export const PageSizeParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(250),
    )
    .default(20),
)
export const PathCommentIDParamsSchema = resolver(z.string())
export const PathPhoneNumberParamsSchema = resolver(z.string())
export const PathPortingOrderIDParamsSchema = resolver(z.uuid())
export const PathPortingOrdersActivationJobIDParamsSchema = resolver(z.uuid())
export const PhoneNumberParamsSchema = resolver(z.string().meta({ examples: ['+18665552368'] }))
export const QueryIncludePhoneNumbersParamsSchema = resolver(z.stringbool().default(true))
export const RequiredTagParamsSchema = resolver(z.string())
export const ResourceIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
)
export const SIMCardIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
)
export const ShortCodeIdParamsSchema = resolver(z.uuid())
export const SortParamsSchema = resolver(
  z
    .enum(['created_at', 'email'])
    .default('created_at')
    .meta({ examples: ['email'] }),
)
export const SortAddressParamsSchema = resolver(
  z
    .enum(['created_at', 'first_name', 'last_name', 'business_name', 'street_address'])
    .default('created_at')
    .meta({ examples: ['street_address'] }),
)
export const SortAuthenticationProviderParamsSchema = resolver(
  z
    .enum([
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
    ])
    .default('-created_at')
    .meta({ examples: ['name'] }),
)
export const SortConnectionParamsSchema = resolver(
  z
    .enum(['created_at', 'connection_name', 'active'])
    .default('created_at')
    .meta({ examples: ['connection_name'] }),
)
export const SortOutboundVoiceProfileParamsSchema = resolver(
  z
    .enum([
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
    ])
    .default('-created_at')
    .meta({ examples: ['name'] }),
)
export const StatusParamsSchema = resolver(
  z
    .enum([
      'enabled',
      'enable-received',
      'enable-pending',
      'enable-submtited',
      'delete-received',
      'delete-pending',
      'delete-submitted',
      'deleted',
    ])
    .meta({ examples: ['enable-received'] }),
)
export const IdParamsSchema = resolver(z.string().meta({ examples: ['1293384261075731499'] }))

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }
export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const AddressResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: AddressSchema.exactOptional() })) },
  },
  description: 'Successful response',
}
export const AuthenticationProviderResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: AuthenticationProviderSchema.exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const BulkCredentialResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z
            .object({
              credentials: z
                .int()
                .meta({ description: 'Amount of credentials affected', examples: [0] })
                .exactOptional(),
            })
            .exactOptional(),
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
        z.object({
          data: z
            .array(SIMCardNetworkPreferenceWithOTAUpdatesSchema)
            .meta({ description: 'Multi requested SIM cards network preferences.' })
            .exactOptional(),
          errors: z.array(ErrorSchema).exactOptional(),
        }),
      ),
    },
  },
  description: '',
}
export const BulkUploadDocServiceDocumentsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: z.array(DocServiceDocumentSchema).exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const CallControlApplicationResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: CallControlApplicationSchema.exactOptional() })),
    },
  },
  description: 'Successful response with details about a call control application.',
}
export const CallControlCommandResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
    },
  },
  description: 'Successful response upon making a call control command.',
}
export const CheckContactResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: z.array(CheckContactSchema).exactOptional() })),
    },
  },
  description: 'Successful response with details about WhatsApp contact(s).',
}
export const CommentResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({ data: z.intersection(CommentSchema, z.object({})).exactOptional() }),
      ),
    },
  },
  description: 'A Comment Response',
}
export const ConferenceCommandResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: ConferenceCommandResultSchema.exactOptional() })),
    },
  },
  description: 'Successful response upon making a conference command.',
}
export const ConferenceResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: ConferenceSchema.exactOptional() })) },
  },
  description: 'Successful response with details about a conference.',
}
export const ConnectionResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: ConnectionSchema.exactOptional() })) },
  },
  description: 'Successful response with details about a connection.',
}
export const CreateBillingGroupResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: BillingGroupSchema.exactOptional() })),
    },
  },
  description: 'Expected billing group response to a valid request',
}
export const CreateLedgerBillingGroupReportResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: LedgerBillingGroupReportSchema.exactOptional() })),
    },
  },
  description: 'Expected ledger billing group report response to a valid request',
}
export const CreatePrivateWirelessGatewayResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: PrivateWirelessGatewaySchema.exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const CreateRoomClientTokenResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z
            .object({
              refresh_token: z
                .jwt()
                .meta({
                  examples: [
                    'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
                  ],
                })
                .exactOptional(),
              refresh_token_expires_at: z
                .string()
                .meta({
                  description: 'ISO 8601 timestamp when the refresh token expires.',
                  examples: ['2021-03-26T17:51:59Z'],
                })
                .exactOptional(),
              token: z
                .jwt()
                .meta({
                  examples: [
                    'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
                  ],
                })
                .exactOptional(),
              token_expires_at: z
                .string()
                .meta({
                  description: 'ISO 8601 timestamp when the token expires.',
                  examples: ['2021-03-26T17:51:59Z'],
                })
                .exactOptional(),
            })
            .meta({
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
            })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'Create room client token response.',
}
export const CreateRoomResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: RoomSchema.exactOptional() })) },
  },
  description: 'Create room response.',
}
export const CreateSimCardGroupResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: SIMCardGroupSchema.exactOptional() })),
    },
  },
  description: 'Successful Response',
}
export const CreateSimCardOrderResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: SIMCardOrderSchema.exactOptional() })),
    },
  },
  description: 'Successful Response',
}
export const CreateWdrReportResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: WdrReportSchema.exactOptional() })) },
  },
  description: 'Successful response',
}
export const CredentialConnectionResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: CredentialConnectionSchema.exactOptional() })),
    },
  },
  description: 'Successful response with details about a credential connection.',
}
export const CsvDownloadResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: z.array(CsvDownloadSchema).exactOptional() })),
    },
  },
  description: 'Successful response with details about a CSV download.',
}
export const DELETESIMCardNetworkPreferenceResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({ data: SIMCardNetworkPreferenceWithOTAUpdatesSchema.exactOptional() }),
      ),
    },
  },
  description:
    "A successful network preferences deletion response. <br/><br/>\nThe delete won't be done right away - this is an asynchronous operation. The request will return the resource with an in-progress OTA update resource (in the ota_updates node) representing the delete operation. Similarly to the PUT API, the resource will only be deleted when the OTA updated is successfully completed.",
}
export const DecommissionedSIMCardPublicIPResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: SIMCardPublicIPSchema.exactOptional() })),
    },
  },
  description:
    'A successful and synchronous decommission of a public IP. This response happens when no further processing is required. Therefore, a new public IP can be requested right away.',
}
export const DeleteBillingGroupResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: BillingGroupSchema.exactOptional() })),
    },
  },
  description: 'Expected billing group response to a valid request',
}
export const DeletePhoneNumberResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: PhoneNumberDeletedDetailedSchema.exactOptional() })),
    },
  },
  description: 'Successful response with details about a phone number.',
}
export const DeletePrivateWirelessGatewayResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: PrivateWirelessGatewaySchema.exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const DeleteSimCardGroupResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: SIMCardGroupSchema.exactOptional() })),
    },
  },
  description: 'Successful Response',
}
export const DeleteSimCardResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: SIMCardSchema.exactOptional() })) },
  },
  description: 'Successful response',
}
export const DeleteWdrReportResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: WdrReportSchema.exactOptional() })) },
  },
  description: 'Successful response',
}
export const DocReqsListRequirementTypesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: DocReqsRequirementTypeListSchema.exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const DocReqsRequirementResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: DocReqsRequirementSchema.exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const DocReqsRequirementTypeResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: DocReqsRequirementTypeSchema.exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const DocServiceDocumentResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: DocServiceDocumentSchema.exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const DownloadDocServiceDocumentResponseResponse = {
  content: { '*': { schema: resolver(z.file()) } },
  description: 'Successful response',
}
export const DownloadLOATemplateResponse = {
  content: { 'application/pdf': { schema: resolver(z.file()) } },
  description: 'Successful response',
}
export const FaxApplicationResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: FaxApplicationSchema.exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const ForbiddenResponse = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Forbidden',
}
export const FqdnConnectionResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: FqdnConnectionSchema.exactOptional() })),
    },
  },
  description: 'Successful response with details about an FQDN connection.',
}
export const FqdnResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: FqdnSchema.exactOptional() })) },
  },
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
        z.object({
          data: z.array(AddressSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllAuthenticationProviderResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(AuthenticationProviderSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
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
        z.object({
          data: z.array(FaxApplicationSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllPrivateWirelessGatewaysResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(PrivateWirelessGatewaySchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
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
        z.object({
          data: z.array(SIMCardGroupSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllSimCardOrdersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(SIMCardOrderSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const GetAllTelephonyCredentialResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(TelephonyCredentialSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with multiple credentials',
}
export const GetAllTexmlApplicationsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(TexmlApplicationSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const GetFaxResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: FaxSchema.exactOptional() })) },
  },
  description: 'Get fax response',
}
export const GetPrivateWirelessGatewayResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: PrivateWirelessGatewaySchema.exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const GetRoomParticipantResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: RoomParticipantSchema.exactOptional() })),
    },
  },
  description: 'Get room participant response.',
}
export const GetRoomResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: RoomSchema.exactOptional() })) },
  },
  description: 'Get room response.',
}
export const GetRoomSessionResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: RoomSessionSchema.exactOptional() })) },
  },
  description: 'Get room session response.',
}
export const GetSimCardGroupResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: SIMCardGroupSchema.exactOptional() })),
    },
  },
  description: 'Successful Response',
}
export const GetSimCardOrderResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: SIMCardOrderSchema.exactOptional() })),
    },
  },
  description: 'Successful Response',
}
export const GetSimCardResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: SIMCardSchema.exactOptional() })) },
  },
  description: 'Successful response',
}
export const GetWdrReportResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: WdrReportSchema.exactOptional() })) },
  },
  description: 'Successful response',
}
export const GetWdrReportsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: z.array(WdrReportSchema).exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const InventoryCoverageResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(InventoryCoverageSchema).exactOptional(),
          meta: InventoryCoverageMetadataSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of inventory coverage levels',
}
export const IpConnectionResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: IpConnectionSchema.exactOptional() })),
    },
  },
  description: 'Successful response with details about an IP connection.',
}
export const IpResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: IpSchema.exactOptional() })) },
  },
  description: 'Successful response with details about an IP.',
}
export const ListAvailablePhoneNumbersBlockResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(AvailablePhoneNumberBlockSchema).exactOptional(),
          meta: AvailablePhoneNumbersMetadataSchema.exactOptional(),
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
        z.object({
          data: z.array(AvailablePhoneNumberSchema).exactOptional(),
          meta: AvailablePhoneNumbersMetadataSchema.exactOptional(),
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
        z.object({
          data: z.array(BillingGroupSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'A paginated array of billing groups',
}
export const ListCallControlApplicationsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(CallControlApplicationSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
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
        z.object({
          data: z.array(CallEventSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of call events.',
}
export const ListConferencesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(ConferenceSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of conferences.',
}
export const ListConnectionsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(ConnectionSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of connections.',
}
export const ListCredentialConnectionsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(CredentialConnectionSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of credential connections.',
}
export const ListCsvDownloadsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(CsvDownloadSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of CSV downloads.',
}
export const ListDocServiceDocumentLinksResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(DocServiceDocumentLinkSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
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
        z.object({
          data: z.array(DocServiceDocumentSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListFaxesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(FaxSchema).exactOptional(),
          meta: z
            .object({})
            .meta({
              examples: [{ page_number: 2, page_size: 1, total_pages: 3, total_results: 3 }],
            })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'List faxes response',
}
export const ListFqdnConnectionsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(FqdnConnectionSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of FQDN connections.',
}
export const ListFqdnsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(FqdnSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of FQDN connections.',
}
export const ListIpConnectionsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(IpConnectionSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of IP connections.',
}
export const ListIpsResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: z.array(IpSchema).exactOptional() })) },
  },
  description: 'Successful response with a list of IPs.',
}
export const ListManagedAccountsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(ManagedAccountSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of managed accounts.',
}
export const ListMediaResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(MediaResourceSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'A response with a list of media resources',
}
export const ListMessagingHostedNumberOrdersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(MessagingHostedNumberOrderSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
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
        z.object({
          data: z.array(MessagingProfileHighLevelMetricsSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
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
        z.object({
          data: z.array(PhoneNumberWithMessagingSettingsSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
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
        z.object({
          data: z.array(ShortCodeSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of messaging profile short codes.',
}
export const ListMessagingProfilesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(MessagingProfileSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of messaging profiles.',
}
export const ListMessagingUrlDomainsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(MessagingUrlDomainSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with details about a messaging URL domain.',
}
export const ListNumberBlockOrdersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(NumberBlockOrderSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of number block orders.',
}
export const ListNumberOrderDocumentsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(NumberOrderDocumentSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of number order documents.',
}
export const ListNumberOrderPhoneNumbersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(NumberOrderPhoneNumberSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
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
        z.object({
          data: z.array(NumberOrderSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of number orders.',
}
export const ListNumberReservationsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(NumberReservationSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of number reservations.',
}
export const ListOutboundVoiceProfilesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(OutboundVoiceProfileSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListParticipantsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(ParticipantSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of conference participants.',
}
export const ListPhoneNumberBlocksJobsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(PhoneNumberBlocksJobSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of phone number blocks background jobs.',
}
export const ListPhoneNumbersResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(PhoneNumberSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListPhoneNumbersJobsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(PhoneNumbersJobSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of phone numbers background jobs.',
}
export const ListPhoneNumbersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(PhoneNumberDetailedSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of phone numbers.',
}
export const ListPhoneNumbersWithMessagingSettingsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(PhoneNumberWithMessagingSettingsSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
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
        z.object({
          data: z.array(PhoneNumberWithVoiceSettingsSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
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
        z.object({
          data: z.array(PortingOrderSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListPortingOrderWithoutPaginationResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: z.array(PortingOrderSchema).exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const ListPortingOrdersActivationJobsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(PortingOrdersActivationJobSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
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
        z.object({
          data: z.array(PortingOrdersCommentSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListPortingOrdersExceptionTypesResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({ data: z.array(PortingOrdersExceptionTypeSchema).exactOptional() }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListPortoutCommentsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(PortoutCommentSchema).exactOptional(),
          meta: MetadataSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Portout Comments',
}
export const ListPortoutResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(PortoutDetailsSchema).exactOptional(),
          meta: MetadataSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Portout Response',
}
export const ListQueueCallsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(QueueCallSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of calls in a queue.',
}
export const ListRecordingsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(RecordingSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of recordings.',
}
export const ListRequirementsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: DocReqsRequirementListSchema.exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const ListRoomParticipantsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(RoomParticipantSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'List room participants response.',
}
export const ListRoomSessionsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(RoomSessionSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'List room sessions response.',
}
export const ListRoomsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(RoomSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'List rooms response.',
}
export const ListShortCodesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(ShortCodeSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of short codes.',
}
export const ListSubNumberOrdersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(SubNumberOrderSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response with a list of sub number orders.',
}
export const ListTagsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z
            .array(
              z.object({
                amount: z
                  .int()
                  .meta({ examples: [1] })
                  .exactOptional(),
                tag: z
                  .string()
                  .meta({ examples: ['a_tag'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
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
        z.object({
          data: z.array(WebhookDeliverySchema).exactOptional(),
          meta: PaginationMetaSimpleSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'A paginated array of webhook_delivery attempts',
}
export const ManagedAccountResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: ManagedAccountSchema.exactOptional() })),
    },
  },
  description: 'Successful response with information about a single managed account.',
}
export const MediaDownloadResponseResponse = {
  content: { '*/*': { schema: resolver(z.file()) } },
  description: 'A response describing a media resource',
}
export const MediaResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: MediaResourceSchema.exactOptional() })),
    },
  },
  description: 'A response describing a media resource',
}
export const MessageResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: OutboundMessagePayloadSchema.exactOptional() })),
    },
  },
  description: 'Successful response with details about a message.',
}
export const MessagingHostedNumberOrderResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: MessagingHostedNumberOrderSchema.exactOptional() })),
    },
  },
  description: 'Successful response with details about a messaging hosted number order.',
}
export const MessagingHostedNumberResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: HostedNumberSchema.exactOptional() })),
    },
  },
  description: 'Successful response with details about a messaging hosted number.',
}
export const MessagingProfileResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: MessagingProfileSchema.exactOptional() })),
    },
  },
  description: 'Successful response with details about a messaging profile.',
}
export const NotFoundResponseResponse = { description: 'Conference does not exist' }
export const NumberBlockOrderResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: NumberBlockOrderSchema.exactOptional() })),
    },
  },
  description: 'Successful response with details about a number block order.',
}
export const NumberLookupResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: NumberLookupRecordSchema.exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const NumberOrderDocumentResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: NumberOrderDocumentSchema.exactOptional() })),
    },
  },
  description: 'Successful response with details about a number order document.',
}
export const NumberOrderPhoneNumberResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: NumberOrderPhoneNumberSchema.exactOptional() })),
    },
  },
  description: 'Successful response with details about a number order phone number.',
}
export const NumberOrderResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: NumberOrderWithPhoneNumbersSchema.exactOptional() })),
    },
  },
  description: 'Successful response with details about a number order.',
}
export const NumberReservationResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: NumberReservationSchema.exactOptional() })),
    },
  },
  description: 'Successful response with details about a number reservation.',
}
export const OTAUpdateResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: CompleteOTAUpdateSchema.exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const OutboundVoiceProfileResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: OutboundVoiceProfileSchema.exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const PUTSIMCardNetworkPreferenceResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({ data: SIMCardNetworkPreferenceWithOTAUpdatesSchema.exactOptional() }),
      ),
    },
  },
  description:
    "A successful network preferences definition response. <br/><br/>\nThe sent mobile_operator_networks_preferences parameter won't be applied to the main resource right away - this is an asynchronous operation. While interacting with this API, you will face the following scenarios:\n\n  * The first request for this API will return an empty mobile_operator_networks_preferences with an in-progress OTA update resource in the ota_updates node containing the exact sent parameters to indicate the operation progress. The value will be applied to the principal object when the OTA update finishes its processing, thus indicating the SIM card network preference current state. \n  * The subsequent requests will contain the current state, that is what's applied to the SIM card settings, and return the related OTA update in the ota_updates node.\n  \nThe returned OTA updated (present in the ota_updates node) will, by default, be the resource related to the operation, not all of them.",
}
export const PhoneNumberResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: PhoneNumberDetailedSchema.exactOptional() })),
    },
  },
  description: 'Successful response with details about a phone number.',
}
export const PhoneNumberWithMessagingSettingsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: PhoneNumberWithMessagingSettingsSchema.exactOptional() })),
    },
  },
  description: 'Successful response with details about a phone number including voice settings.',
}
export const PhoneNumberWithVoiceSettingsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: PhoneNumberWithVoiceSettingsSchema.exactOptional() })),
    },
  },
  description: 'Successful response with details about a phone number including voice settings.',
}
export const PortabilityCheckResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: z.array(PortabilityCheckDetailsSchema).exactOptional() })),
    },
  },
  description: 'PortabilityCheck Response',
}
export const PortoutCommentResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: PortoutCommentSchema.exactOptional() })),
    },
  },
  description: 'Portout Comment Response',
}
export const PortoutResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: PortoutDetailsSchema.exactOptional() })),
    },
  },
  description: 'Portout Response',
}
export const QueueCallResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: QueueCallSchema.exactOptional() })) },
  },
  description: 'Successful response with details about a call in a queue.',
}
export const QueueResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: QueueSchema.exactOptional() })) },
  },
  description: 'Successful response with details about a queue.',
}
export const ReadCommentResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({ data: z.intersection(ReadCommentSchema, z.object({})).exactOptional() }),
      ),
    },
  },
  description: 'A Comment Response',
}
export const ReceivedSIMCardPublicIPResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: SIMCardPublicIPSchema.exactOptional() })),
    },
  },
  description:
    "A successful response on an asynchronous operation. The content in this response represents the current status of the public IP. But, it'll change during the operation processing.",
}
export const RecordingResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: RecordingSchema.exactOptional() })) },
  },
  description: 'Successful response with details about a recording.',
}
export const RefreshFaxResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z
          .object({
            result: z
              .string()
              .meta({ examples: ['ok'] })
              .exactOptional(),
          })
          .meta({ examples: [{ data: { result: 'ok' } }] }),
      ),
    },
  },
  description: 'Refresh fax response',
}
export const RefreshRoomClientTokenResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z
            .object({
              token: z
                .jwt()
                .meta({
                  examples: [
                    'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
                  ],
                })
                .exactOptional(),
              token_expires_at: z
                .string()
                .meta({
                  description: 'ISO 8601 timestamp when the token expires.',
                  examples: ['2021-03-26T17:51:59Z'],
                })
                .exactOptional(),
            })
            .meta({
              examples: [
                {
                  token:
                    'eyJhbGciOiJFZDI1NTE5IiwidHlwIjoiSldUIn0.eyJhdWQiOiJ0ZWxueXhfYWNjZXNzX3Rva2VuIiwiZXhwIjoxNjE5MDk0Mjk1LCJncmFudHMiOlt7ImFjdGlvbnMiOlsiam9pbiJdLCJyZXNvdXJjZXMiOlsidGVsbnl4OnZpZGVvOnJvb21zOjllMmEwY2JlLWNlNjYtNDExZS1hMWFjLTQ2OGYwYjEwM2M5YSJdLCJzdWJqZWN0cyI6WyJ0ZWxueXg6dXNlcnM6NzgyYjJjYmUtODQ2Ni00ZTNmLWE0ZDMtOTc4MWViNTc3ZTUwIl19XSwiZ3JhbnRzX3ZlcnNpb24iOiIxLjAuMCIsImlhdCI6MTYxOTA5MzY5NSwiaXNzIjoidGVsbnl4X2FjY2Vzc190b2tlbiIsImp0aSI6IjllNjIyOTA2LTc1ZTctNDBiNi1iOTAwLTc1NGIxZjNlZDMyZiIsIm5iZiI6MTYxOTA5MzY5NCwic3ViIjoibnVsbCIsInR5cCI6ImFjY2VzcyJ9.1JGK9PyHkTtoP_iMu-8TzXH_fhmnsDtZZOAJLDzLW6DDtAb80wZ93l1VH5yNx5tFqwIFG0t48dRiBKWlW-nzDA',
                  token_expires_at: '2021-04-22T12:24:55Z',
                },
              ],
            })
            .exactOptional(),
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
        z.object({
          data: z
            .array(SimpleSIMCardSchema)
            .meta({ description: 'Successfully registered SIM cards.' })
            .exactOptional(),
          errors: z.array(ErrorSchema).exactOptional(),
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
  content: {
    'application/json': {
      schema: resolver(z.object({ data: BillingGroupSchema.exactOptional() })),
    },
  },
  description: 'Expected billing group response to a valid request',
}
export const RetrieveCallStatusResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: CallSchema.exactOptional() })) },
  },
  description: 'Successful response with details about a call status.',
}
export const RetrieveLedgerBillingGroupReportResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: LedgerBillingGroupReportSchema.exactOptional() })),
    },
  },
  description: 'Expected ledger billing group report response to a valid request',
}
export const RetrieveMessagingProfileMetricsResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: MessagingProfileDetailedMetricsSchema.exactOptional() })),
    },
  },
  description: "Successful response with details about a messaging profile's metrics.",
}
export const RetrievePortoutResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: PortoutDetailsSchema.exactOptional() })),
    },
  },
  description: 'Expected portout response to a valid request',
}
export const SIMCardGroupActionResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: SIMCardGroupActionSchema.exactOptional() })),
    },
  },
  description: 'Successful Response',
}
export const SIMCardNetworkPreferenceResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: SIMCardNetworkPreferenceSchema.exactOptional() })),
    },
  },
  description: 'A successful network preferences definition response.',
}
export const SIMCardNetworkPreferenceWithOTAUpdatesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({ data: SIMCardNetworkPreferenceWithOTAUpdatesSchema.exactOptional() }),
      ),
    },
  },
  description: 'A successful network preferences definition response.',
}
export const SIMCardOrdersPreviewResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: SIMCardOrderPreviewSchema.exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const SIMCardPublicIPResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: SIMCardPublicIPSchema.exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const SearchMobileOperatorNetworksResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(MobileOperatorNetworkSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const SearchOTAUpdateResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(SimplifiedOTAUpdateSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const SearchSimCardsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(SimpleSIMCardSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const SendFaxResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: FaxSchema.exactOptional() })) },
  },
  description: 'Send fax response',
}
export const ShortCodeResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: ShortCodeSchema.exactOptional() })) },
  },
  description: 'Successful response with details about a short code.',
}
export const ShowPhoneNumberResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: PhoneNumberSchema.exactOptional(),
          meta: z
            .object({
              porting_order_url: z
                .url()
                .meta({
                  description: 'Link to list porting order',
                  examples: ['/porting_orders/a700d03c-4062-4091-8189-1b75216cf7a2'],
                })
                .exactOptional(),
            })
            .exactOptional(),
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
        z.object({
          data: PortingOrderSchema.exactOptional(),
          meta: z
            .object({
              phone_numbers_url: z
                .string()
                .meta({
                  description: 'Link to list all phone numbers',
                  examples: [
                    '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
                  ],
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const ShowPortingOrdersActivationJobResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: PortingOrdersActivationJobSchema.exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const ShowPortingOrdersCommentResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: PortingOrdersCommentSchema.exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const SimCardGroupActionCollectionResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(SIMCardGroupActionSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Successful response',
}
export const SimpleSimCardResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: SimpleSIMCardSchema.exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const SubNumberOrderResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: SubNumberOrderSchema.exactOptional() })),
    },
  },
  description: 'Successful response with details about a sub number order.',
}
export const TelephonyCredentialResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: TelephonyCredentialSchema.exactOptional() })),
    },
  },
  description: 'Successful response with details about a credential',
}
export const TexmlApplicationResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: TexmlApplicationSchema.exactOptional() })),
    },
  },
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
      schema: resolver(
        z.object({ errors: z.array(UnprocessableEntityErrorSchema).exactOptional() }),
      ),
    },
  },
  description: "Unprocessable entity. Check the 'detail' field in response for details.",
}
export const UpdateBillingGroupResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: BillingGroupSchema.exactOptional() })),
    },
  },
  description: 'Expected billing group response to a valid request',
}
export const UpdatePortoutResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: PortoutDetailsSchema.exactOptional() })),
    },
  },
  description: 'Expected portout response to a valid request',
}
export const UpdateSimCardGroupResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: SIMCardGroupSchema.exactOptional() })),
    },
  },
  description: 'Successful Response',
}
export const UpdateSimCardResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: SIMCardSchema.exactOptional() })) },
  },
  description: 'Successful response',
}
export const UploadMediaResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: z.array(UploadMediaSchema).exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const UploadedMediaResponseResponse = {
  content: { '*': { schema: resolver(z.file()) } },
  description: 'Successful response',
}
export const UserBalanceResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: UserBalanceSchema.exactOptional() })) },
  },
  description: 'Retrieve user balance details',
}
export const ValidateAddressResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: ValidateAddressResultSchema.exactOptional() })),
    },
  },
  description: 'Action response',
}
export const WhatsAppMessageResponseResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ data: MessageSchema.exactOptional() })) },
  },
  description: 'Successful response',
}
export const WhatsAppUserResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ data: WhatsAppUserSchema.exactOptional() })),
    },
  },
  description: 'Successful response',
}
export const WirelessConnectivityLogCollectionResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          data: z.array(WirelessConnectivityLogSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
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
        z.object({
          data: z.array(CommentSchema).exactOptional(),
          meta: PaginationMetaSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'An array of Comment Responses',
}
