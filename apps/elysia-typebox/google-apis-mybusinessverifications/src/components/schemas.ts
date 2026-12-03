import { t } from 'elysia'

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

export const AddressVerificationDataSchema = t.Object(
  {
    address: t.Optional(PostalAddressSchema),
    business: t.Optional(t.String({ description: "Merchant's business name." })),
    expectedDeliveryDaysRegion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Expected number of days it takes to deliver a postcard to the address's region.",
      }),
    ),
  },
  { description: 'Display data for verifications through postcard.' },
)

export const CompleteVerificationRequestSchema = t.Object(
  {
    pin: t.Optional(
      t.String({
        description: 'Required. PIN code received by the merchant to complete the verification.',
      }),
    ),
  },
  { description: 'Request message for Verifications.CompleteVerificationAction.' },
)

export const VerificationSchema = t.Object(
  {
    announcement: t.Optional(
      t.String({
        description: 'Optional. Response announcement set only if the method is VETTED_PARTNER.',
      }),
    ),
    createTime: t.Optional(
      t.String({ description: 'The timestamp when the verification is requested.' }),
    ),
    method: t.Optional(
      t.UnionEnum(
        [
          'VERIFICATION_METHOD_UNSPECIFIED',
          'ADDRESS',
          'EMAIL',
          'PHONE_CALL',
          'SMS',
          'AUTO',
          'VETTED_PARTNER',
        ],
        { description: 'The method of the verification.', default: undefined },
      ),
    ),
    name: t.Optional(t.String({ description: 'Resource name of the verification.' })),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PENDING', 'COMPLETED', 'FAILED'], {
        description: 'The state of the verification.',
        default: undefined,
      }),
    ),
  },
  { description: 'A verification represents a verification attempt on a location.' },
)

export const CompleteVerificationResponseSchema = t.Object(
  { verification: t.Optional(VerificationSchema) },
  { description: 'Response message for Verifications.CompleteVerificationAction.' },
)

export const ComplyWithGuidelinesSchema = t.Object(
  {
    recommendationReason: t.Optional(
      t.UnionEnum(
        [
          'RECOMMENDATION_REASON_UNSPECIFIED',
          'BUSINESS_LOCATION_SUSPENDED',
          'BUSINESS_LOCATION_DISABLED',
        ],
        {
          description:
            'The reason why the location is being recommended to comply with guidelines.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Indicates that the location fails to comply with our [guidelines](https://support.google.com/business/answer/3038177).',
  },
)

export const EmailVerificationDataSchema = t.Object(
  {
    domain: t.Optional(
      t.String({
        description: 'Domain name in the email address. e.g. "gmail.com" in foo@gmail.com',
      }),
    ),
    isUserNameEditable: t.Optional(
      t.Boolean({ description: 'Whether client is allowed to provide a different user name.' }),
    ),
    user: t.Optional(
      t.String({ description: 'User name in the email address. e.g. "foo" in foo@gmail.com' }),
    ),
  },
  { description: 'Display data for verifications through email.' },
)

export const ServiceBusinessContextSchema = t.Object(
  { address: t.Optional(PostalAddressSchema) },
  { description: 'Additional data for service business verification.' },
)

export const FetchVerificationOptionsRequestSchema = t.Object(
  {
    context: t.Optional(ServiceBusinessContextSchema),
    languageCode: t.Optional(
      t.String({
        description:
          'Required. The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
      }),
    ),
  },
  { description: 'Request message for Verifications.FetchVerificationOptions.' },
)

export const VerificationOptionSchema = t.Object(
  {
    addressData: t.Optional(AddressVerificationDataSchema),
    announcement: t.Optional(
      t.String({ description: 'Set only if the method is VETTED_PARTNER.' }),
    ),
    emailData: t.Optional(EmailVerificationDataSchema),
    phoneNumber: t.Optional(
      t.String({
        description:
          'Set only if the method is PHONE_CALL or SMS. Phone number that the PIN will be sent to.',
      }),
    ),
    verificationMethod: t.Optional(
      t.UnionEnum(
        [
          'VERIFICATION_METHOD_UNSPECIFIED',
          'ADDRESS',
          'EMAIL',
          'PHONE_CALL',
          'SMS',
          'AUTO',
          'VETTED_PARTNER',
        ],
        { description: 'Method to verify the location.', default: undefined },
      ),
    ),
  },
  {
    description:
      'The verification option represents how to verify the location (indicated by verification method) and where the verification will be sent to (indicated by display data).',
  },
)

export const FetchVerificationOptionsResponseSchema = t.Object(
  {
    options: t.Optional(
      t.Array(VerificationOptionSchema, { description: 'The available verification options.' }),
    ),
  },
  { description: 'Response message for Verifications.FetchVerificationOptions.' },
)

export const LocationSchema = t.Object(
  {
    address: t.Optional(PostalAddressSchema),
    name: t.Optional(
      t.String({
        description:
          'Required. Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
      }),
    ),
    primaryCategoryId: t.Optional(
      t.String({
        description:
          'Required. Id of the category that best describes the core business this location engages in. e.g. gcid:bakery.',
      }),
    ),
    primaryPhone: t.Optional(
      t.String({
        description:
          'Optional. A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
      }),
    ),
    websiteUri: t.Optional(
      t.String({
        description:
          'Optional. A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
      }),
    ),
  },
  {
    description:
      'A subset of location info. See the [help center article] (https://support.google.com/business/answer/3038177) for a detailed description of these fields, or the [category endpoint](/my-business/reference/rest/v4/categories) for a list of valid business categories.',
  },
)

export const GenerateVerificationTokenRequestSchema = t.Object(
  { location: t.Optional(LocationSchema) },
  { description: 'Request message for Verifications.GenerateVerificationToken.' },
)

export const VerificationTokenSchema = t.Object(
  { tokenString: t.Optional(t.String({ description: 'The token string.' })) },
  {
    description:
      'Token generated by a vetted [partner](https://support.google.com/business/answer/7674102).',
  },
)

export const GenerateVerificationTokenResponseSchema = t.Object(
  { token: t.Optional(VerificationTokenSchema) },
  { description: 'Response message for Verifications.GenerateVerificationToken.' },
)

export const ListVerificationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the number of verifications exceeded the requested page size, this field will be populated with a token to fetch the next page of verification on a subsequent call. If there are no more attributes, this field will not be present in the response.',
      }),
    ),
    verifications: t.Optional(
      t.Array(VerificationSchema, { description: 'List of the verifications.' }),
    ),
  },
  { description: 'Response message for Verifications.ListVerifications.' },
)

export const ResolveOwnershipConflictSchema = t.Object(
  {},
  {
    description:
      'Indicates that the location duplicates another location that is in good standing.',
  },
)

export const VerifySchema = t.Object(
  {
    hasPendingVerification: t.Optional(
      t.Boolean({
        description:
          'Indicates whether a verification process has already started, and can be completed by the location.',
      }),
    ),
  },
  {
    description:
      'Indicates that the location requires verification. Contains information about the current verification actions performed on the location.',
  },
)

export const VerifyLocationRequestSchema = t.Object(
  {
    context: t.Optional(ServiceBusinessContextSchema),
    emailAddress: t.Optional(
      t.String({
        description:
          'Optional. The input for EMAIL method. Email address where the PIN should be sent to. An email address is accepted only if it is one of the addresses provided by FetchVerificationOptions. If the EmailVerificationData has is_user_name_editable set to true, the client may specify a different user name (local-part) but must match the domain name.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Optional. The BCP 47 language code representing the language that is to be used for the verification process.',
      }),
    ),
    mailerContact: t.Optional(
      t.String({
        description:
          'Optional. The input for ADDRESS method. Contact name the mail should be sent to.',
      }),
    ),
    method: t.Optional(
      t.UnionEnum(
        [
          'VERIFICATION_METHOD_UNSPECIFIED',
          'ADDRESS',
          'EMAIL',
          'PHONE_CALL',
          'SMS',
          'AUTO',
          'VETTED_PARTNER',
        ],
        { description: 'Required. Verification method.', default: undefined },
      ),
    ),
    phoneNumber: t.Optional(
      t.String({
        description:
          'Optional. The input for PHONE_CALL/SMS method The phone number that should be called or be sent SMS to. It must be one of the phone numbers in the eligible options.',
      }),
    ),
    token: t.Optional(VerificationTokenSchema),
  },
  { description: 'Request message for Verifications.VerifyLocation.' },
)

export const VerifyLocationResponseSchema = t.Object(
  { verification: t.Optional(VerificationSchema) },
  { description: 'Response message for Verifications.VerifyLocation.' },
)

export const WaitForVoiceOfMerchantSchema = t.Object(
  {},
  { description: 'Indicates that the location will gain voice of merchant after passing review.' },
)

export const VoiceOfMerchantStateSchema = t.Object(
  {
    complyWithGuidelines: t.Optional(ComplyWithGuidelinesSchema),
    hasBusinessAuthority: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the location has the authority (ownership) over the business on Google. If true, another location cannot take over and become the dominant listing on Maps. However, edits will not become live unless Voice of Merchant is gained (i.e. has_voice_of_merchant is true).',
      }),
    ),
    hasVoiceOfMerchant: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the location is in good standing and has control over the business on Google. Any edits made to the location will propagate to Maps after passing the review phase.',
      }),
    ),
    resolveOwnershipConflict: t.Optional(ResolveOwnershipConflictSchema),
    verify: t.Optional(VerifySchema),
    waitForVoiceOfMerchant: t.Optional(WaitForVoiceOfMerchantSchema),
  },
  { description: 'Response message for VoiceOfMerchant.GetVoiceOfMerchantState.' },
)
