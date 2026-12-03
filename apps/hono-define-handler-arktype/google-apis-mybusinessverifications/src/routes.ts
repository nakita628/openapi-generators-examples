import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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

export const AddressVerificationDataSchema = type({
  'address?': PostalAddressSchema.describe('Address that a postcard can be sent to.'),
  'business?': type('string').describe("Merchant's business name."),
  'expectedDeliveryDaysRegion?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe("Expected number of days it takes to deliver a postcard to the address's region."),
}).describe('Display data for verifications through postcard.')

export type AddressVerificationData = typeof AddressVerificationDataSchema.infer

export const CompleteVerificationRequestSchema = type({
  'pin?': type('string').describe(
    'Required. PIN code received by the merchant to complete the verification.',
  ),
}).describe('Request message for Verifications.CompleteVerificationAction.')

export type CompleteVerificationRequest = typeof CompleteVerificationRequestSchema.infer

export const VerificationSchema = type({
  'announcement?': type('string').describe(
    'Optional. Response announcement set only if the method is VETTED_PARTNER.',
  ),
  'createTime?': type('string').describe('The timestamp when the verification is requested.'),
  'method?': type(
    "'VERIFICATION_METHOD_UNSPECIFIED' | 'ADDRESS' | 'EMAIL' | 'PHONE_CALL' | 'SMS' | 'AUTO' | 'VETTED_PARTNER'",
  ).describe('The method of the verification.'),
  'name?': type('string').describe('Resource name of the verification.'),
  'state?': type("'STATE_UNSPECIFIED' | 'PENDING' | 'COMPLETED' | 'FAILED'").describe(
    'The state of the verification.',
  ),
}).describe('A verification represents a verification attempt on a location.')

export type Verification = typeof VerificationSchema.infer

export const CompleteVerificationResponseSchema = type({
  'verification?': VerificationSchema.describe('The completed verification.'),
}).describe('Response message for Verifications.CompleteVerificationAction.')

export type CompleteVerificationResponse = typeof CompleteVerificationResponseSchema.infer

export const ComplyWithGuidelinesSchema = type({
  'recommendationReason?': type(
    "'RECOMMENDATION_REASON_UNSPECIFIED' | 'BUSINESS_LOCATION_SUSPENDED' | 'BUSINESS_LOCATION_DISABLED'",
  ).describe('The reason why the location is being recommended to comply with guidelines.'),
}).describe(
  'Indicates that the location fails to comply with our [guidelines](https://support.google.com/business/answer/3038177).',
)

export type ComplyWithGuidelines = typeof ComplyWithGuidelinesSchema.infer

export const EmailVerificationDataSchema = type({
  'domain?': type('string').describe(
    'Domain name in the email address. e.g. "gmail.com" in foo@gmail.com',
  ),
  'isUserNameEditable?': type('boolean').describe(
    'Whether client is allowed to provide a different user name.',
  ),
  'user?': type('string').describe('User name in the email address. e.g. "foo" in foo@gmail.com'),
}).describe('Display data for verifications through email.')

export type EmailVerificationData = typeof EmailVerificationDataSchema.infer

export const ServiceBusinessContextSchema = type({
  'address?': PostalAddressSchema.describe(
    'The verification address of the location. It is used to either enable more verification options or send a postcard.',
  ),
}).describe('Additional data for service business verification.')

export type ServiceBusinessContext = typeof ServiceBusinessContextSchema.infer

export const FetchVerificationOptionsRequestSchema = type({
  'context?': ServiceBusinessContextSchema.describe(
    'Optional. Extra context information for the verification of service businesses. Can only be applied to the locations whose business type is CUSTOMER_LOCATION_ONLY. Specifying an accurate address could enable more options. INVALID_ARGUMENT will be thrown if it is set for other business types of locations.',
  ),
  'languageCode?': type('string').describe(
    'Required. The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
  ),
}).describe('Request message for Verifications.FetchVerificationOptions.')

export type FetchVerificationOptionsRequest = typeof FetchVerificationOptionsRequestSchema.infer

export const VerificationOptionSchema = type({
  'addressData?': AddressVerificationDataSchema.describe('Set only if the method is MAIL.'),
  'announcement?': type('string').describe('Set only if the method is VETTED_PARTNER.'),
  'emailData?': EmailVerificationDataSchema.describe('Set only if the method is EMAIL.'),
  'phoneNumber?': type('string').describe(
    'Set only if the method is PHONE_CALL or SMS. Phone number that the PIN will be sent to.',
  ),
  'verificationMethod?': type(
    "'VERIFICATION_METHOD_UNSPECIFIED' | 'ADDRESS' | 'EMAIL' | 'PHONE_CALL' | 'SMS' | 'AUTO' | 'VETTED_PARTNER'",
  ).describe('Method to verify the location.'),
}).describe(
  'The verification option represents how to verify the location (indicated by verification method) and where the verification will be sent to (indicated by display data).',
)

export type VerificationOption = typeof VerificationOptionSchema.infer

export const FetchVerificationOptionsResponseSchema = type({
  'options?': type(VerificationOptionSchema)
    .array()
    .describe('The available verification options.'),
}).describe('Response message for Verifications.FetchVerificationOptions.')

export type FetchVerificationOptionsResponse = typeof FetchVerificationOptionsResponseSchema.infer

export const LocationSchema = type({
  'address?': PostalAddressSchema.describe(
    'Required. A precise, accurate address to describe your business location. PO boxes or mailboxes located at remote locations are not acceptable. At this time, you can specify a maximum of five `address_lines` values in the address.',
  ),
  'name?': type('string').describe(
    'Required. Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
  ),
  'primaryCategoryId?': type('string').describe(
    'Required. Id of the category that best describes the core business this location engages in. e.g. gcid:bakery.',
  ),
  'primaryPhone?': type('string').describe(
    'Optional. A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
  ),
  'websiteUri?': type('string').describe(
    'Optional. A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
  ),
}).describe(
  'A subset of location info. See the [help center article] (https://support.google.com/business/answer/3038177) for a detailed description of these fields, or the [category endpoint](/my-business/reference/rest/v4/categories) for a list of valid business categories.',
)

export type Location = typeof LocationSchema.infer

export const GenerateVerificationTokenRequestSchema = type({
  'location?': LocationSchema.describe(
    "Required. The target location. Note: The location information should exactly match the target Location, otherwise the generated verification token won't be able to verify the target Location.",
  ),
}).describe('Request message for Verifications.GenerateVerificationToken.')

export type GenerateVerificationTokenRequest = typeof GenerateVerificationTokenRequestSchema.infer

export const VerificationTokenSchema = type({
  'tokenString?': type('string').describe('The token string.'),
}).describe(
  'Token generated by a vetted [partner](https://support.google.com/business/answer/7674102).',
)

export type VerificationToken = typeof VerificationTokenSchema.infer

export const GenerateVerificationTokenResponseSchema = type({
  'token?': VerificationTokenSchema.describe('The generated token to verify the location.'),
}).describe('Response message for Verifications.GenerateVerificationToken.')

export type GenerateVerificationTokenResponse = typeof GenerateVerificationTokenResponseSchema.infer

export const ListVerificationsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'If the number of verifications exceeded the requested page size, this field will be populated with a token to fetch the next page of verification on a subsequent call. If there are no more attributes, this field will not be present in the response.',
  ),
  'verifications?': type(VerificationSchema).array().describe('List of the verifications.'),
}).describe('Response message for Verifications.ListVerifications.')

export type ListVerificationsResponse = typeof ListVerificationsResponseSchema.infer

export const ResolveOwnershipConflictSchema = type({}).describe(
  'Indicates that the location duplicates another location that is in good standing.',
)

export type ResolveOwnershipConflict = typeof ResolveOwnershipConflictSchema.infer

export const VerifySchema = type({
  'hasPendingVerification?': type('boolean').describe(
    'Indicates whether a verification process has already started, and can be completed by the location.',
  ),
}).describe(
  'Indicates that the location requires verification. Contains information about the current verification actions performed on the location.',
)

export type Verify = typeof VerifySchema.infer

export const VerifyLocationRequestSchema = type({
  'context?': ServiceBusinessContextSchema.describe(
    'Optional. Extra context information for the verification of service businesses. It is only required for the locations whose business type is CUSTOMER_LOCATION_ONLY. For ADDRESS verification, the address will be used to send out postcard. For other methods, it should be the same as the one that is passed to GetVerificationOptions. INVALID_ARGUMENT will be thrown if it is set for other types of business locations.',
  ),
  'emailAddress?': type('string').describe(
    'Optional. The input for EMAIL method. Email address where the PIN should be sent to. An email address is accepted only if it is one of the addresses provided by FetchVerificationOptions. If the EmailVerificationData has is_user_name_editable set to true, the client may specify a different user name (local-part) but must match the domain name.',
  ),
  'languageCode?': type('string').describe(
    'Optional. The BCP 47 language code representing the language that is to be used for the verification process.',
  ),
  'mailerContact?': type('string').describe(
    'Optional. The input for ADDRESS method. Contact name the mail should be sent to.',
  ),
  'method?': type(
    "'VERIFICATION_METHOD_UNSPECIFIED' | 'ADDRESS' | 'EMAIL' | 'PHONE_CALL' | 'SMS' | 'AUTO' | 'VETTED_PARTNER'",
  ).describe('Required. Verification method.'),
  'phoneNumber?': type('string').describe(
    'Optional. The input for PHONE_CALL/SMS method The phone number that should be called or be sent SMS to. It must be one of the phone numbers in the eligible options.',
  ),
  'token?': VerificationTokenSchema.describe(
    'Optional. The input for VETTED_PARTNER method available to select [partners.](https://support.google.com/business/answer/7674102) The input is not needed for a vetted account. Token that is associated to the location. Token that is associated to the location.',
  ),
}).describe('Request message for Verifications.VerifyLocation.')

export type VerifyLocationRequest = typeof VerifyLocationRequestSchema.infer

export const VerifyLocationResponseSchema = type({
  'verification?': VerificationSchema.describe('The created verification request.'),
}).describe('Response message for Verifications.VerifyLocation.')

export type VerifyLocationResponse = typeof VerifyLocationResponseSchema.infer

export const WaitForVoiceOfMerchantSchema = type({}).describe(
  'Indicates that the location will gain voice of merchant after passing review.',
)

export type WaitForVoiceOfMerchant = typeof WaitForVoiceOfMerchantSchema.infer

export const VoiceOfMerchantStateSchema = type({
  'complyWithGuidelines?': ComplyWithGuidelinesSchema.describe(
    'The location fails to comply with our [guidelines](https://support.google.com/business/answer/3038177) and requires additional steps for reinstatement. To fix this issue, consult the [Help Center Article](https://support.google.com/business/answer/4569145).',
  ),
  'hasBusinessAuthority?': type('boolean').describe(
    'Indicates whether the location has the authority (ownership) over the business on Google. If true, another location cannot take over and become the dominant listing on Maps. However, edits will not become live unless Voice of Merchant is gained (i.e. has_voice_of_merchant is true).',
  ),
  'hasVoiceOfMerchant?': type('boolean').describe(
    'Indicates whether the location is in good standing and has control over the business on Google. Any edits made to the location will propagate to Maps after passing the review phase.',
  ),
  'resolveOwnershipConflict?': ResolveOwnershipConflictSchema.describe(
    "This location duplicates another location that is in good standing. If you have access to the location in good standing, use that location's id to perform operations. Otherwise, request access from the current owner.",
  ),
  'verify?': VerifySchema.describe('Start or continue the verification process.'),
  'waitForVoiceOfMerchant?': WaitForVoiceOfMerchantSchema.describe(
    'Wait to gain Voice of Merchant. The location is under review for quality purposes.',
  ),
}).describe('Response message for VoiceOfMerchant.GetVoiceOfMerchantState.')

export type VoiceOfMerchantState = typeof VoiceOfMerchantStateSchema.infer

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

export const postV1VerificationTokensGenerateHandler = defineHandler({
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
  json: { '~standard': GenerateVerificationTokenRequestSchema['~standard'] },
  response: { '~standard': GenerateVerificationTokenResponseSchema['~standard'] },
})

export const postV1LocationFetchVerificationOptionsHandler = defineHandler({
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
    })['~standard'],
  },
  json: { '~standard': FetchVerificationOptionsRequestSchema['~standard'] },
  response: { '~standard': FetchVerificationOptionsResponseSchema['~standard'] },
})

export const getV1NameVoiceOfMerchantStateHandler = defineHandler({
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
  response: { '~standard': VoiceOfMerchantStateSchema['~standard'] },
})

export const postV1NameCompleteHandler = defineHandler({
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
  json: { '~standard': CompleteVerificationRequestSchema['~standard'] },
  response: { '~standard': CompleteVerificationResponseSchema['~standard'] },
})

export const postV1NameVerifyHandler = defineHandler({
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
  json: { '~standard': VerifyLocationRequestSchema['~standard'] },
  response: { '~standard': VerifyLocationResponseSchema['~standard'] },
})

export const getV1ParentVerificationsHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListVerificationsResponseSchema['~standard'] },
})
