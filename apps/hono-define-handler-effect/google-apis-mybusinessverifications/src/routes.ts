import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const PostalAddressSchema = Schema.Struct({
  addressLines: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
    }),
  ),
  administrativeArea: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
    }),
  ),
  locality: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
    }),
  ),
  organization: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The name of the organization at the address.',
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
    }),
  ),
  recipients: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
    }),
  ),
  sortingCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
    }),
  ),
  sublocality: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
    }),
  ),
}).annotate({
  description:
    'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
})

export type PostalAddress = Schema.Schema.Type<typeof PostalAddressSchema>

export const AddressVerificationDataSchema = Schema.Struct({
  address: Schema.optionalKey(
    PostalAddressSchema.annotate({ description: 'Address that a postcard can be sent to.' }),
  ),
  business: Schema.optionalKey(
    Schema.String.annotate({ description: "Merchant's business name." }),
  ),
  expectedDeliveryDaysRegion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Expected number of days it takes to deliver a postcard to the address's region.",
    }),
  ),
}).annotate({ description: 'Display data for verifications through postcard.' })

export type AddressVerificationData = Schema.Schema.Type<typeof AddressVerificationDataSchema>

export const CompleteVerificationRequestSchema = Schema.Struct({
  pin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. PIN code received by the merchant to complete the verification.',
    }),
  ),
}).annotate({ description: 'Request message for Verifications.CompleteVerificationAction.' })

export type CompleteVerificationRequest = Schema.Schema.Type<
  typeof CompleteVerificationRequestSchema
>

export const VerificationSchema = Schema.Struct({
  announcement: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Response announcement set only if the method is VETTED_PARTNER.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp when the verification is requested.' }),
  ),
  method: Schema.optionalKey(
    Schema.Literals([
      'VERIFICATION_METHOD_UNSPECIFIED',
      'ADDRESS',
      'EMAIL',
      'PHONE_CALL',
      'SMS',
      'AUTO',
      'VETTED_PARTNER',
    ]).annotate({ description: 'The method of the verification.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resource name of the verification.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'PENDING', 'COMPLETED', 'FAILED']).annotate({
      description: 'The state of the verification.',
    }),
  ),
}).annotate({ description: 'A verification represents a verification attempt on a location.' })

export type Verification = Schema.Schema.Type<typeof VerificationSchema>

export const CompleteVerificationResponseSchema = Schema.Struct({
  verification: Schema.optionalKey(
    VerificationSchema.annotate({ description: 'The completed verification.' }),
  ),
}).annotate({ description: 'Response message for Verifications.CompleteVerificationAction.' })

export type CompleteVerificationResponse = Schema.Schema.Type<
  typeof CompleteVerificationResponseSchema
>

export const ComplyWithGuidelinesSchema = Schema.Struct({
  recommendationReason: Schema.optionalKey(
    Schema.Literals([
      'RECOMMENDATION_REASON_UNSPECIFIED',
      'BUSINESS_LOCATION_SUSPENDED',
      'BUSINESS_LOCATION_DISABLED',
    ]).annotate({
      description: 'The reason why the location is being recommended to comply with guidelines.',
    }),
  ),
}).annotate({
  description:
    'Indicates that the location fails to comply with our [guidelines](https://support.google.com/business/answer/3038177).',
})

export type ComplyWithGuidelines = Schema.Schema.Type<typeof ComplyWithGuidelinesSchema>

export const EmailVerificationDataSchema = Schema.Struct({
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Domain name in the email address. e.g. "gmail.com" in foo@gmail.com',
    }),
  ),
  isUserNameEditable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether client is allowed to provide a different user name.',
    }),
  ),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User name in the email address. e.g. "foo" in foo@gmail.com',
    }),
  ),
}).annotate({ description: 'Display data for verifications through email.' })

export type EmailVerificationData = Schema.Schema.Type<typeof EmailVerificationDataSchema>

export const ServiceBusinessContextSchema = Schema.Struct({
  address: Schema.optionalKey(
    PostalAddressSchema.annotate({
      description:
        'The verification address of the location. It is used to either enable more verification options or send a postcard.',
    }),
  ),
}).annotate({ description: 'Additional data for service business verification.' })

export type ServiceBusinessContext = Schema.Schema.Type<typeof ServiceBusinessContextSchema>

export const FetchVerificationOptionsRequestSchema = Schema.Struct({
  context: Schema.optionalKey(
    ServiceBusinessContextSchema.annotate({
      description:
        'Optional. Extra context information for the verification of service businesses. Can only be applied to the locations whose business type is CUSTOMER_LOCATION_ONLY. Specifying an accurate address could enable more options. INVALID_ARGUMENT will be thrown if it is set for other business types of locations.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
    }),
  ),
}).annotate({ description: 'Request message for Verifications.FetchVerificationOptions.' })

export type FetchVerificationOptionsRequest = Schema.Schema.Type<
  typeof FetchVerificationOptionsRequestSchema
>

export const VerificationOptionSchema = Schema.Struct({
  addressData: Schema.optionalKey(
    AddressVerificationDataSchema.annotate({ description: 'Set only if the method is MAIL.' }),
  ),
  announcement: Schema.optionalKey(
    Schema.String.annotate({ description: 'Set only if the method is VETTED_PARTNER.' }),
  ),
  emailData: Schema.optionalKey(
    EmailVerificationDataSchema.annotate({ description: 'Set only if the method is EMAIL.' }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Set only if the method is PHONE_CALL or SMS. Phone number that the PIN will be sent to.',
    }),
  ),
  verificationMethod: Schema.optionalKey(
    Schema.Literals([
      'VERIFICATION_METHOD_UNSPECIFIED',
      'ADDRESS',
      'EMAIL',
      'PHONE_CALL',
      'SMS',
      'AUTO',
      'VETTED_PARTNER',
    ]).annotate({ description: 'Method to verify the location.' }),
  ),
}).annotate({
  description:
    'The verification option represents how to verify the location (indicated by verification method) and where the verification will be sent to (indicated by display data).',
})

export type VerificationOption = Schema.Schema.Type<typeof VerificationOptionSchema>

export const FetchVerificationOptionsResponseSchema = Schema.Struct({
  options: Schema.optionalKey(
    Schema.Array(VerificationOptionSchema).annotate({
      description: 'The available verification options.',
    }),
  ),
}).annotate({ description: 'Response message for Verifications.FetchVerificationOptions.' })

export type FetchVerificationOptionsResponse = Schema.Schema.Type<
  typeof FetchVerificationOptionsResponseSchema
>

export const LocationSchema = Schema.Struct({
  address: Schema.optionalKey(
    PostalAddressSchema.annotate({
      description:
        'Required. A precise, accurate address to describe your business location. PO boxes or mailboxes located at remote locations are not acceptable. At this time, you can specify a maximum of five `address_lines` values in the address.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
    }),
  ),
  primaryCategoryId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Id of the category that best describes the core business this location engages in. e.g. gcid:bakery.',
    }),
  ),
  primaryPhone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
    }),
  ),
  websiteUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
    }),
  ),
}).annotate({
  description:
    'A subset of location info. See the [help center article] (https://support.google.com/business/answer/3038177) for a detailed description of these fields, or the [category endpoint](/my-business/reference/rest/v4/categories) for a list of valid business categories.',
})

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const GenerateVerificationTokenRequestSchema = Schema.Struct({
  location: Schema.optionalKey(
    LocationSchema.annotate({
      description:
        "Required. The target location. Note: The location information should exactly match the target Location, otherwise the generated verification token won't be able to verify the target Location.",
    }),
  ),
}).annotate({ description: 'Request message for Verifications.GenerateVerificationToken.' })

export type GenerateVerificationTokenRequest = Schema.Schema.Type<
  typeof GenerateVerificationTokenRequestSchema
>

export const VerificationTokenSchema = Schema.Struct({
  tokenString: Schema.optionalKey(Schema.String.annotate({ description: 'The token string.' })),
}).annotate({
  description:
    'Token generated by a vetted [partner](https://support.google.com/business/answer/7674102).',
})

export type VerificationToken = Schema.Schema.Type<typeof VerificationTokenSchema>

export const GenerateVerificationTokenResponseSchema = Schema.Struct({
  token: Schema.optionalKey(
    VerificationTokenSchema.annotate({
      description: 'The generated token to verify the location.',
    }),
  ),
}).annotate({ description: 'Response message for Verifications.GenerateVerificationToken.' })

export type GenerateVerificationTokenResponse = Schema.Schema.Type<
  typeof GenerateVerificationTokenResponseSchema
>

export const ListVerificationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the number of verifications exceeded the requested page size, this field will be populated with a token to fetch the next page of verification on a subsequent call. If there are no more attributes, this field will not be present in the response.',
    }),
  ),
  verifications: Schema.optionalKey(
    Schema.Array(VerificationSchema).annotate({ description: 'List of the verifications.' }),
  ),
}).annotate({ description: 'Response message for Verifications.ListVerifications.' })

export type ListVerificationsResponse = Schema.Schema.Type<typeof ListVerificationsResponseSchema>

export const ResolveOwnershipConflictSchema = Schema.Struct({}).annotate({
  description: 'Indicates that the location duplicates another location that is in good standing.',
})

export type ResolveOwnershipConflict = Schema.Schema.Type<typeof ResolveOwnershipConflictSchema>

export const VerifySchema = Schema.Struct({
  hasPendingVerification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether a verification process has already started, and can be completed by the location.',
    }),
  ),
}).annotate({
  description:
    'Indicates that the location requires verification. Contains information about the current verification actions performed on the location.',
})

export type Verify = Schema.Schema.Type<typeof VerifySchema>

export const VerifyLocationRequestSchema = Schema.Struct({
  context: Schema.optionalKey(
    ServiceBusinessContextSchema.annotate({
      description:
        'Optional. Extra context information for the verification of service businesses. It is only required for the locations whose business type is CUSTOMER_LOCATION_ONLY. For ADDRESS verification, the address will be used to send out postcard. For other methods, it should be the same as the one that is passed to GetVerificationOptions. INVALID_ARGUMENT will be thrown if it is set for other types of business locations.',
    }),
  ),
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The input for EMAIL method. Email address where the PIN should be sent to. An email address is accepted only if it is one of the addresses provided by FetchVerificationOptions. If the EmailVerificationData has is_user_name_editable set to true, the client may specify a different user name (local-part) but must match the domain name.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The BCP 47 language code representing the language that is to be used for the verification process.',
    }),
  ),
  mailerContact: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The input for ADDRESS method. Contact name the mail should be sent to.',
    }),
  ),
  method: Schema.optionalKey(
    Schema.Literals([
      'VERIFICATION_METHOD_UNSPECIFIED',
      'ADDRESS',
      'EMAIL',
      'PHONE_CALL',
      'SMS',
      'AUTO',
      'VETTED_PARTNER',
    ]).annotate({ description: 'Required. Verification method.' }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The input for PHONE_CALL/SMS method The phone number that should be called or be sent SMS to. It must be one of the phone numbers in the eligible options.',
    }),
  ),
  token: Schema.optionalKey(
    VerificationTokenSchema.annotate({
      description:
        'Optional. The input for VETTED_PARTNER method available to select [partners.](https://support.google.com/business/answer/7674102) The input is not needed for a vetted account. Token that is associated to the location. Token that is associated to the location.',
    }),
  ),
}).annotate({ description: 'Request message for Verifications.VerifyLocation.' })

export type VerifyLocationRequest = Schema.Schema.Type<typeof VerifyLocationRequestSchema>

export const VerifyLocationResponseSchema = Schema.Struct({
  verification: Schema.optionalKey(
    VerificationSchema.annotate({ description: 'The created verification request.' }),
  ),
}).annotate({ description: 'Response message for Verifications.VerifyLocation.' })

export type VerifyLocationResponse = Schema.Schema.Type<typeof VerifyLocationResponseSchema>

export const WaitForVoiceOfMerchantSchema = Schema.Struct({}).annotate({
  description: 'Indicates that the location will gain voice of merchant after passing review.',
})

export type WaitForVoiceOfMerchant = Schema.Schema.Type<typeof WaitForVoiceOfMerchantSchema>

export const VoiceOfMerchantStateSchema = Schema.Struct({
  complyWithGuidelines: Schema.optionalKey(
    ComplyWithGuidelinesSchema.annotate({
      description:
        'The location fails to comply with our [guidelines](https://support.google.com/business/answer/3038177) and requires additional steps for reinstatement. To fix this issue, consult the [Help Center Article](https://support.google.com/business/answer/4569145).',
    }),
  ),
  hasBusinessAuthority: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the location has the authority (ownership) over the business on Google. If true, another location cannot take over and become the dominant listing on Maps. However, edits will not become live unless Voice of Merchant is gained (i.e. has_voice_of_merchant is true).',
    }),
  ),
  hasVoiceOfMerchant: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the location is in good standing and has control over the business on Google. Any edits made to the location will propagate to Maps after passing the review phase.',
    }),
  ),
  resolveOwnershipConflict: Schema.optionalKey(
    ResolveOwnershipConflictSchema.annotate({
      description:
        "This location duplicates another location that is in good standing. If you have access to the location in good standing, use that location's id to perform operations. Otherwise, request access from the current owner.",
    }),
  ),
  verify: Schema.optionalKey(
    VerifySchema.annotate({ description: 'Start or continue the verification process.' }),
  ),
  waitForVoiceOfMerchant: Schema.optionalKey(
    WaitForVoiceOfMerchantSchema.annotate({
      description:
        'Wait to gain Voice of Merchant. The location is under review for quality purposes.',
    }),
  ),
}).annotate({ description: 'Response message for VoiceOfMerchant.GetVoiceOfMerchantState.' })

export type VoiceOfMerchantState = Schema.Schema.Type<typeof VoiceOfMerchantStateSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const postV1VerificationTokensGenerateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenerateVerificationTokenRequestSchema),
  response: Schema.toStandardSchemaV1(GenerateVerificationTokenResponseSchema),
})

export const postV1LocationFetchVerificationOptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ location: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FetchVerificationOptionsRequestSchema),
  response: Schema.toStandardSchemaV1(FetchVerificationOptionsResponseSchema),
})

export const getV1NameVoiceOfMerchantStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VoiceOfMerchantStateSchema),
})

export const postV1NameCompleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CompleteVerificationRequestSchema),
  response: Schema.toStandardSchemaV1(CompleteVerificationResponseSchema),
})

export const postV1NameVerifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(VerifyLocationRequestSchema),
  response: Schema.toStandardSchemaV1(VerifyLocationResponseSchema),
})

export const getV1ParentVerificationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListVerificationsResponseSchema),
})
