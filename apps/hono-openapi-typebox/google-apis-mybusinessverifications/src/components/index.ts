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

export const AddressVerificationDataSchema = Type.Object(
  {
    address: Type.Optional(PostalAddressSchema),
    business: Type.Optional(Type.String({ description: "Merchant's business name." })),
    expectedDeliveryDaysRegion: Type.Optional(
      Type.Integer({
        description:
          "Expected number of days it takes to deliver a postcard to the address's region.",
      }),
    ),
  },
  {
    ref: 'AddressVerificationData',
    description: 'Display data for verifications through postcard.',
  },
)

export type AddressVerificationData = Static<typeof AddressVerificationDataSchema>

export const CompleteVerificationRequestSchema = Type.Object(
  {
    pin: Type.Optional(
      Type.String({
        description: 'Required. PIN code received by the merchant to complete the verification.',
      }),
    ),
  },
  {
    ref: 'CompleteVerificationRequest',
    description: 'Request message for Verifications.CompleteVerificationAction.',
  },
)

export type CompleteVerificationRequest = Static<typeof CompleteVerificationRequestSchema>

export const VerificationSchema = Type.Object(
  {
    announcement: Type.Optional(
      Type.String({
        description: 'Optional. Response announcement set only if the method is VETTED_PARTNER.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'The timestamp when the verification is requested.' }),
    ),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERIFICATION_METHOD_UNSPECIFIED'),
          Type.Literal('ADDRESS'),
          Type.Literal('EMAIL'),
          Type.Literal('PHONE_CALL'),
          Type.Literal('SMS'),
          Type.Literal('AUTO'),
          Type.Literal('VETTED_PARTNER'),
        ],
        { description: 'The method of the verification.' },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'Resource name of the verification.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('COMPLETED'),
          Type.Literal('FAILED'),
        ],
        { description: 'The state of the verification.' },
      ),
    ),
  },
  {
    ref: 'Verification',
    description: 'A verification represents a verification attempt on a location.',
  },
)

export type Verification = Static<typeof VerificationSchema>

export const CompleteVerificationResponseSchema = Type.Object(
  { verification: Type.Optional(VerificationSchema) },
  {
    ref: 'CompleteVerificationResponse',
    description: 'Response message for Verifications.CompleteVerificationAction.',
  },
)

export type CompleteVerificationResponse = Static<typeof CompleteVerificationResponseSchema>

export const ComplyWithGuidelinesSchema = Type.Object(
  {
    recommendationReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('RECOMMENDATION_REASON_UNSPECIFIED'),
          Type.Literal('BUSINESS_LOCATION_SUSPENDED'),
          Type.Literal('BUSINESS_LOCATION_DISABLED'),
        ],
        {
          description:
            'The reason why the location is being recommended to comply with guidelines.',
        },
      ),
    ),
  },
  {
    ref: 'ComplyWithGuidelines',
    description:
      'Indicates that the location fails to comply with our [guidelines](https://support.google.com/business/answer/3038177).',
  },
)

export type ComplyWithGuidelines = Static<typeof ComplyWithGuidelinesSchema>

export const EmailVerificationDataSchema = Type.Object(
  {
    domain: Type.Optional(
      Type.String({
        description: 'Domain name in the email address. e.g. "gmail.com" in foo@gmail.com',
      }),
    ),
    isUserNameEditable: Type.Optional(
      Type.Boolean({ description: 'Whether client is allowed to provide a different user name.' }),
    ),
    user: Type.Optional(
      Type.String({ description: 'User name in the email address. e.g. "foo" in foo@gmail.com' }),
    ),
  },
  { ref: 'EmailVerificationData', description: 'Display data for verifications through email.' },
)

export type EmailVerificationData = Static<typeof EmailVerificationDataSchema>

export const ServiceBusinessContextSchema = Type.Object(
  { address: Type.Optional(PostalAddressSchema) },
  {
    ref: 'ServiceBusinessContext',
    description: 'Additional data for service business verification.',
  },
)

export type ServiceBusinessContext = Static<typeof ServiceBusinessContextSchema>

export const FetchVerificationOptionsRequestSchema = Type.Object(
  {
    context: Type.Optional(ServiceBusinessContextSchema),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Required. The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
      }),
    ),
  },
  {
    ref: 'FetchVerificationOptionsRequest',
    description: 'Request message for Verifications.FetchVerificationOptions.',
  },
)

export type FetchVerificationOptionsRequest = Static<typeof FetchVerificationOptionsRequestSchema>

export const VerificationOptionSchema = Type.Object(
  {
    addressData: Type.Optional(AddressVerificationDataSchema),
    announcement: Type.Optional(
      Type.String({ description: 'Set only if the method is VETTED_PARTNER.' }),
    ),
    emailData: Type.Optional(EmailVerificationDataSchema),
    phoneNumber: Type.Optional(
      Type.String({
        description:
          'Set only if the method is PHONE_CALL or SMS. Phone number that the PIN will be sent to.',
      }),
    ),
    verificationMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERIFICATION_METHOD_UNSPECIFIED'),
          Type.Literal('ADDRESS'),
          Type.Literal('EMAIL'),
          Type.Literal('PHONE_CALL'),
          Type.Literal('SMS'),
          Type.Literal('AUTO'),
          Type.Literal('VETTED_PARTNER'),
        ],
        { description: 'Method to verify the location.' },
      ),
    ),
  },
  {
    ref: 'VerificationOption',
    description:
      'The verification option represents how to verify the location (indicated by verification method) and where the verification will be sent to (indicated by display data).',
  },
)

export type VerificationOption = Static<typeof VerificationOptionSchema>

export const FetchVerificationOptionsResponseSchema = Type.Object(
  {
    options: Type.Optional(
      Type.Array(VerificationOptionSchema, { description: 'The available verification options.' }),
    ),
  },
  {
    ref: 'FetchVerificationOptionsResponse',
    description: 'Response message for Verifications.FetchVerificationOptions.',
  },
)

export type FetchVerificationOptionsResponse = Static<typeof FetchVerificationOptionsResponseSchema>

export const LocationSchema = Type.Object(
  {
    address: Type.Optional(PostalAddressSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
      }),
    ),
    primaryCategoryId: Type.Optional(
      Type.String({
        description:
          'Required. Id of the category that best describes the core business this location engages in. e.g. gcid:bakery.',
      }),
    ),
    primaryPhone: Type.Optional(
      Type.String({
        description:
          'Optional. A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
      }),
    ),
    websiteUri: Type.Optional(
      Type.String({
        description:
          'Optional. A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
      }),
    ),
  },
  {
    ref: 'Location',
    description:
      'A subset of location info. See the [help center article] (https://support.google.com/business/answer/3038177) for a detailed description of these fields, or the [category endpoint](/my-business/reference/rest/v4/categories) for a list of valid business categories.',
  },
)

export type Location = Static<typeof LocationSchema>

export const GenerateVerificationTokenRequestSchema = Type.Object(
  { location: Type.Optional(LocationSchema) },
  {
    ref: 'GenerateVerificationTokenRequest',
    description: 'Request message for Verifications.GenerateVerificationToken.',
  },
)

export type GenerateVerificationTokenRequest = Static<typeof GenerateVerificationTokenRequestSchema>

export const VerificationTokenSchema = Type.Object(
  { tokenString: Type.Optional(Type.String({ description: 'The token string.' })) },
  {
    ref: 'VerificationToken',
    description:
      'Token generated by a vetted [partner](https://support.google.com/business/answer/7674102).',
  },
)

export type VerificationToken = Static<typeof VerificationTokenSchema>

export const GenerateVerificationTokenResponseSchema = Type.Object(
  { token: Type.Optional(VerificationTokenSchema) },
  {
    ref: 'GenerateVerificationTokenResponse',
    description: 'Response message for Verifications.GenerateVerificationToken.',
  },
)

export type GenerateVerificationTokenResponse = Static<
  typeof GenerateVerificationTokenResponseSchema
>

export const ListVerificationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the number of verifications exceeded the requested page size, this field will be populated with a token to fetch the next page of verification on a subsequent call. If there are no more attributes, this field will not be present in the response.',
      }),
    ),
    verifications: Type.Optional(
      Type.Array(VerificationSchema, { description: 'List of the verifications.' }),
    ),
  },
  {
    ref: 'ListVerificationsResponse',
    description: 'Response message for Verifications.ListVerifications.',
  },
)

export type ListVerificationsResponse = Static<typeof ListVerificationsResponseSchema>

export const ResolveOwnershipConflictSchema = Type.Object(
  {},
  {
    ref: 'ResolveOwnershipConflict',
    description:
      'Indicates that the location duplicates another location that is in good standing.',
  },
)

export type ResolveOwnershipConflict = Static<typeof ResolveOwnershipConflictSchema>

export const VerifySchema = Type.Object(
  {
    hasPendingVerification: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether a verification process has already started, and can be completed by the location.',
      }),
    ),
  },
  {
    ref: 'Verify',
    description:
      'Indicates that the location requires verification. Contains information about the current verification actions performed on the location.',
  },
)

export type Verify = Static<typeof VerifySchema>

export const VerifyLocationRequestSchema = Type.Object(
  {
    context: Type.Optional(ServiceBusinessContextSchema),
    emailAddress: Type.Optional(
      Type.String({
        description:
          'Optional. The input for EMAIL method. Email address where the PIN should be sent to. An email address is accepted only if it is one of the addresses provided by FetchVerificationOptions. If the EmailVerificationData has is_user_name_editable set to true, the client may specify a different user name (local-part) but must match the domain name.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. The BCP 47 language code representing the language that is to be used for the verification process.',
      }),
    ),
    mailerContact: Type.Optional(
      Type.String({
        description:
          'Optional. The input for ADDRESS method. Contact name the mail should be sent to.',
      }),
    ),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERIFICATION_METHOD_UNSPECIFIED'),
          Type.Literal('ADDRESS'),
          Type.Literal('EMAIL'),
          Type.Literal('PHONE_CALL'),
          Type.Literal('SMS'),
          Type.Literal('AUTO'),
          Type.Literal('VETTED_PARTNER'),
        ],
        { description: 'Required. Verification method.' },
      ),
    ),
    phoneNumber: Type.Optional(
      Type.String({
        description:
          'Optional. The input for PHONE_CALL/SMS method The phone number that should be called or be sent SMS to. It must be one of the phone numbers in the eligible options.',
      }),
    ),
    token: Type.Optional(VerificationTokenSchema),
  },
  {
    ref: 'VerifyLocationRequest',
    description: 'Request message for Verifications.VerifyLocation.',
  },
)

export type VerifyLocationRequest = Static<typeof VerifyLocationRequestSchema>

export const VerifyLocationResponseSchema = Type.Object(
  { verification: Type.Optional(VerificationSchema) },
  {
    ref: 'VerifyLocationResponse',
    description: 'Response message for Verifications.VerifyLocation.',
  },
)

export type VerifyLocationResponse = Static<typeof VerifyLocationResponseSchema>

export const WaitForVoiceOfMerchantSchema = Type.Object(
  {},
  {
    ref: 'WaitForVoiceOfMerchant',
    description: 'Indicates that the location will gain voice of merchant after passing review.',
  },
)

export type WaitForVoiceOfMerchant = Static<typeof WaitForVoiceOfMerchantSchema>

export const VoiceOfMerchantStateSchema = Type.Object(
  {
    complyWithGuidelines: Type.Optional(ComplyWithGuidelinesSchema),
    hasBusinessAuthority: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the location has the authority (ownership) over the business on Google. If true, another location cannot take over and become the dominant listing on Maps. However, edits will not become live unless Voice of Merchant is gained (i.e. has_voice_of_merchant is true).',
      }),
    ),
    hasVoiceOfMerchant: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the location is in good standing and has control over the business on Google. Any edits made to the location will propagate to Maps after passing the review phase.',
      }),
    ),
    resolveOwnershipConflict: Type.Optional(ResolveOwnershipConflictSchema),
    verify: Type.Optional(VerifySchema),
    waitForVoiceOfMerchant: Type.Optional(WaitForVoiceOfMerchantSchema),
  },
  {
    ref: 'VoiceOfMerchantState',
    description: 'Response message for VoiceOfMerchant.GetVoiceOfMerchantState.',
  },
)

export type VoiceOfMerchantState = Static<typeof VoiceOfMerchantStateSchema>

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
