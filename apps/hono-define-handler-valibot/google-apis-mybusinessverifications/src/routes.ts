import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PostalAddressSchema = v.pipe(
  v.partial(
    v.object({
      addressLines: v.pipe(
        v.array(v.string()),
        v.description(
          'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
        ),
      ),
      administrativeArea: v.pipe(
        v.string(),
        v.description(
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
        ),
      ),
      locality: v.pipe(
        v.string(),
        v.description(
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
        ),
      ),
      organization: v.pipe(
        v.string(),
        v.description('Optional. The name of the organization at the address.'),
      ),
      postalCode: v.pipe(
        v.string(),
        v.description(
          'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
        ),
      ),
      recipients: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
        ),
      ),
      regionCode: v.pipe(
        v.string(),
        v.description(
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
        ),
      ),
      revision: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
        ),
      ),
      sortingCode: v.pipe(
        v.string(),
        v.description(
          'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
        ),
      ),
      sublocality: v.pipe(
        v.string(),
        v.description(
          'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  ),
)

export type PostalAddress = v.InferOutput<typeof PostalAddressSchema>

export const AddressVerificationDataSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(
        PostalAddressSchema,
        v.description('Address that a postcard can be sent to.'),
      ),
      business: v.pipe(v.string(), v.description("Merchant's business name.")),
      expectedDeliveryDaysRegion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Expected number of days it takes to deliver a postcard to the address's region.",
        ),
      ),
    }),
  ),
  v.description('Display data for verifications through postcard.'),
)

export type AddressVerificationData = v.InferOutput<typeof AddressVerificationDataSchema>

export const CompleteVerificationRequestSchema = v.pipe(
  v.partial(
    v.object({
      pin: v.pipe(
        v.string(),
        v.description('Required. PIN code received by the merchant to complete the verification.'),
      ),
    }),
  ),
  v.description('Request message for Verifications.CompleteVerificationAction.'),
)

export type CompleteVerificationRequest = v.InferOutput<typeof CompleteVerificationRequestSchema>

export const VerificationSchema = v.pipe(
  v.partial(
    v.object({
      announcement: v.pipe(
        v.string(),
        v.description('Optional. Response announcement set only if the method is VETTED_PARTNER.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('The timestamp when the verification is requested.'),
      ),
      method: v.pipe(
        v.picklist([
          'VERIFICATION_METHOD_UNSPECIFIED',
          'ADDRESS',
          'EMAIL',
          'PHONE_CALL',
          'SMS',
          'AUTO',
          'VETTED_PARTNER',
        ]),
        v.description('The method of the verification.'),
      ),
      name: v.pipe(v.string(), v.description('Resource name of the verification.')),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'COMPLETED', 'FAILED']),
        v.description('The state of the verification.'),
      ),
    }),
  ),
  v.description('A verification represents a verification attempt on a location.'),
)

export type Verification = v.InferOutput<typeof VerificationSchema>

export const CompleteVerificationResponseSchema = v.pipe(
  v.partial(
    v.object({
      verification: v.pipe(VerificationSchema, v.description('The completed verification.')),
    }),
  ),
  v.description('Response message for Verifications.CompleteVerificationAction.'),
)

export type CompleteVerificationResponse = v.InferOutput<typeof CompleteVerificationResponseSchema>

export const ComplyWithGuidelinesSchema = v.pipe(
  v.partial(
    v.object({
      recommendationReason: v.pipe(
        v.picklist([
          'RECOMMENDATION_REASON_UNSPECIFIED',
          'BUSINESS_LOCATION_SUSPENDED',
          'BUSINESS_LOCATION_DISABLED',
        ]),
        v.description(
          'The reason why the location is being recommended to comply with guidelines.',
        ),
      ),
    }),
  ),
  v.description(
    'Indicates that the location fails to comply with our [guidelines](https://support.google.com/business/answer/3038177).',
  ),
)

export type ComplyWithGuidelines = v.InferOutput<typeof ComplyWithGuidelinesSchema>

export const EmailVerificationDataSchema = v.pipe(
  v.partial(
    v.object({
      domain: v.pipe(
        v.string(),
        v.description('Domain name in the email address. e.g. "gmail.com" in foo@gmail.com'),
      ),
      isUserNameEditable: v.pipe(
        v.boolean(),
        v.description('Whether client is allowed to provide a different user name.'),
      ),
      user: v.pipe(
        v.string(),
        v.description('User name in the email address. e.g. "foo" in foo@gmail.com'),
      ),
    }),
  ),
  v.description('Display data for verifications through email.'),
)

export type EmailVerificationData = v.InferOutput<typeof EmailVerificationDataSchema>

export const ServiceBusinessContextSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(
        PostalAddressSchema,
        v.description(
          'The verification address of the location. It is used to either enable more verification options or send a postcard.',
        ),
      ),
    }),
  ),
  v.description('Additional data for service business verification.'),
)

export type ServiceBusinessContext = v.InferOutput<typeof ServiceBusinessContextSchema>

export const FetchVerificationOptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      context: v.pipe(
        ServiceBusinessContextSchema,
        v.description(
          'Optional. Extra context information for the verification of service businesses. Can only be applied to the locations whose business type is CUSTOMER_LOCATION_ONLY. Specifying an accurate address could enable more options. INVALID_ARGUMENT will be thrown if it is set for other business types of locations.',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Required. The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
        ),
      ),
    }),
  ),
  v.description('Request message for Verifications.FetchVerificationOptions.'),
)

export type FetchVerificationOptionsRequest = v.InferOutput<
  typeof FetchVerificationOptionsRequestSchema
>

export const VerificationOptionSchema = v.pipe(
  v.partial(
    v.object({
      addressData: v.pipe(
        AddressVerificationDataSchema,
        v.description('Set only if the method is MAIL.'),
      ),
      announcement: v.pipe(v.string(), v.description('Set only if the method is VETTED_PARTNER.')),
      emailData: v.pipe(
        EmailVerificationDataSchema,
        v.description('Set only if the method is EMAIL.'),
      ),
      phoneNumber: v.pipe(
        v.string(),
        v.description(
          'Set only if the method is PHONE_CALL or SMS. Phone number that the PIN will be sent to.',
        ),
      ),
      verificationMethod: v.pipe(
        v.picklist([
          'VERIFICATION_METHOD_UNSPECIFIED',
          'ADDRESS',
          'EMAIL',
          'PHONE_CALL',
          'SMS',
          'AUTO',
          'VETTED_PARTNER',
        ]),
        v.description('Method to verify the location.'),
      ),
    }),
  ),
  v.description(
    'The verification option represents how to verify the location (indicated by verification method) and where the verification will be sent to (indicated by display data).',
  ),
)

export type VerificationOption = v.InferOutput<typeof VerificationOptionSchema>

export const FetchVerificationOptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      options: v.pipe(
        v.array(VerificationOptionSchema),
        v.description('The available verification options.'),
      ),
    }),
  ),
  v.description('Response message for Verifications.FetchVerificationOptions.'),
)

export type FetchVerificationOptionsResponse = v.InferOutput<
  typeof FetchVerificationOptionsResponseSchema
>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(
        PostalAddressSchema,
        v.description(
          'Required. A precise, accurate address to describe your business location. PO boxes or mailboxes located at remote locations are not acceptable. At this time, you can specify a maximum of five `address_lines` values in the address.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
        ),
      ),
      primaryCategoryId: v.pipe(
        v.string(),
        v.description(
          'Required. Id of the category that best describes the core business this location engages in. e.g. gcid:bakery.',
        ),
      ),
      primaryPhone: v.pipe(
        v.string(),
        v.description(
          'Optional. A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
        ),
      ),
      websiteUri: v.pipe(
        v.string(),
        v.description(
          'Optional. A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
        ),
      ),
    }),
  ),
  v.description(
    'A subset of location info. See the [help center article] (https://support.google.com/business/answer/3038177) for a detailed description of these fields, or the [category endpoint](/my-business/reference/rest/v4/categories) for a list of valid business categories.',
  ),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const GenerateVerificationTokenRequestSchema = v.pipe(
  v.partial(
    v.object({
      location: v.pipe(
        LocationSchema,
        v.description(
          "Required. The target location. Note: The location information should exactly match the target Location, otherwise the generated verification token won't be able to verify the target Location.",
        ),
      ),
    }),
  ),
  v.description('Request message for Verifications.GenerateVerificationToken.'),
)

export type GenerateVerificationTokenRequest = v.InferOutput<
  typeof GenerateVerificationTokenRequestSchema
>

export const VerificationTokenSchema = v.pipe(
  v.partial(v.object({ tokenString: v.pipe(v.string(), v.description('The token string.')) })),
  v.description(
    'Token generated by a vetted [partner](https://support.google.com/business/answer/7674102).',
  ),
)

export type VerificationToken = v.InferOutput<typeof VerificationTokenSchema>

export const GenerateVerificationTokenResponseSchema = v.pipe(
  v.partial(
    v.object({
      token: v.pipe(
        VerificationTokenSchema,
        v.description('The generated token to verify the location.'),
      ),
    }),
  ),
  v.description('Response message for Verifications.GenerateVerificationToken.'),
)

export type GenerateVerificationTokenResponse = v.InferOutput<
  typeof GenerateVerificationTokenResponseSchema
>

export const ListVerificationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If the number of verifications exceeded the requested page size, this field will be populated with a token to fetch the next page of verification on a subsequent call. If there are no more attributes, this field will not be present in the response.',
        ),
      ),
      verifications: v.pipe(
        v.array(VerificationSchema),
        v.description('List of the verifications.'),
      ),
    }),
  ),
  v.description('Response message for Verifications.ListVerifications.'),
)

export type ListVerificationsResponse = v.InferOutput<typeof ListVerificationsResponseSchema>

export const ResolveOwnershipConflictSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Indicates that the location duplicates another location that is in good standing.',
  ),
)

export type ResolveOwnershipConflict = v.InferOutput<typeof ResolveOwnershipConflictSchema>

export const VerifySchema = v.pipe(
  v.partial(
    v.object({
      hasPendingVerification: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether a verification process has already started, and can be completed by the location.',
        ),
      ),
    }),
  ),
  v.description(
    'Indicates that the location requires verification. Contains information about the current verification actions performed on the location.',
  ),
)

export type Verify = v.InferOutput<typeof VerifySchema>

export const VerifyLocationRequestSchema = v.pipe(
  v.partial(
    v.object({
      context: v.pipe(
        ServiceBusinessContextSchema,
        v.description(
          'Optional. Extra context information for the verification of service businesses. It is only required for the locations whose business type is CUSTOMER_LOCATION_ONLY. For ADDRESS verification, the address will be used to send out postcard. For other methods, it should be the same as the one that is passed to GetVerificationOptions. INVALID_ARGUMENT will be thrown if it is set for other types of business locations.',
        ),
      ),
      emailAddress: v.pipe(
        v.string(),
        v.description(
          'Optional. The input for EMAIL method. Email address where the PIN should be sent to. An email address is accepted only if it is one of the addresses provided by FetchVerificationOptions. If the EmailVerificationData has is_user_name_editable set to true, the client may specify a different user name (local-part) but must match the domain name.',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Optional. The BCP 47 language code representing the language that is to be used for the verification process.',
        ),
      ),
      mailerContact: v.pipe(
        v.string(),
        v.description(
          'Optional. The input for ADDRESS method. Contact name the mail should be sent to.',
        ),
      ),
      method: v.pipe(
        v.picklist([
          'VERIFICATION_METHOD_UNSPECIFIED',
          'ADDRESS',
          'EMAIL',
          'PHONE_CALL',
          'SMS',
          'AUTO',
          'VETTED_PARTNER',
        ]),
        v.description('Required. Verification method.'),
      ),
      phoneNumber: v.pipe(
        v.string(),
        v.description(
          'Optional. The input for PHONE_CALL/SMS method The phone number that should be called or be sent SMS to. It must be one of the phone numbers in the eligible options.',
        ),
      ),
      token: v.pipe(
        VerificationTokenSchema,
        v.description(
          'Optional. The input for VETTED_PARTNER method available to select [partners.](https://support.google.com/business/answer/7674102) The input is not needed for a vetted account. Token that is associated to the location. Token that is associated to the location.',
        ),
      ),
    }),
  ),
  v.description('Request message for Verifications.VerifyLocation.'),
)

export type VerifyLocationRequest = v.InferOutput<typeof VerifyLocationRequestSchema>

export const VerifyLocationResponseSchema = v.pipe(
  v.partial(
    v.object({
      verification: v.pipe(VerificationSchema, v.description('The created verification request.')),
    }),
  ),
  v.description('Response message for Verifications.VerifyLocation.'),
)

export type VerifyLocationResponse = v.InferOutput<typeof VerifyLocationResponseSchema>

export const WaitForVoiceOfMerchantSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Indicates that the location will gain voice of merchant after passing review.'),
)

export type WaitForVoiceOfMerchant = v.InferOutput<typeof WaitForVoiceOfMerchantSchema>

export const VoiceOfMerchantStateSchema = v.pipe(
  v.partial(
    v.object({
      complyWithGuidelines: v.pipe(
        ComplyWithGuidelinesSchema,
        v.description(
          'The location fails to comply with our [guidelines](https://support.google.com/business/answer/3038177) and requires additional steps for reinstatement. To fix this issue, consult the [Help Center Article](https://support.google.com/business/answer/4569145).',
        ),
      ),
      hasBusinessAuthority: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the location has the authority (ownership) over the business on Google. If true, another location cannot take over and become the dominant listing on Maps. However, edits will not become live unless Voice of Merchant is gained (i.e. has_voice_of_merchant is true).',
        ),
      ),
      hasVoiceOfMerchant: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the location is in good standing and has control over the business on Google. Any edits made to the location will propagate to Maps after passing the review phase.',
        ),
      ),
      resolveOwnershipConflict: v.pipe(
        ResolveOwnershipConflictSchema,
        v.description(
          "This location duplicates another location that is in good standing. If you have access to the location in good standing, use that location's id to perform operations. Otherwise, request access from the current owner.",
        ),
      ),
      verify: v.pipe(VerifySchema, v.description('Start or continue the verification process.')),
      waitForVoiceOfMerchant: v.pipe(
        WaitForVoiceOfMerchantSchema,
        v.description(
          'Wait to gain Voice of Merchant. The location is under review for quality purposes.',
        ),
      ),
    }),
  ),
  v.description('Response message for VoiceOfMerchant.GetVoiceOfMerchantState.'),
)

export type VoiceOfMerchantState = v.InferOutput<typeof VoiceOfMerchantStateSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const postV1VerificationTokensGenerateHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GenerateVerificationTokenRequestSchema,
  response: GenerateVerificationTokenResponseSchema,
})

export const postV1LocationFetchVerificationOptionsHandler = defineHandler({
  param: v.object({ location: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: FetchVerificationOptionsRequestSchema,
  response: FetchVerificationOptionsResponseSchema,
})

export const getV1NameVoiceOfMerchantStateHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: VoiceOfMerchantStateSchema,
})

export const postV1NameCompleteHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CompleteVerificationRequestSchema,
  response: CompleteVerificationResponseSchema,
})

export const postV1NameVerifyHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: VerifyLocationRequestSchema,
  response: VerifyLocationResponseSchema,
})

export const getV1ParentVerificationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListVerificationsResponseSchema,
})
