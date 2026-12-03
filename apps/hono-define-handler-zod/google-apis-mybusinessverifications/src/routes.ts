import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PostalAddressSchema = z
  .object({
    addressLines: z
      .array(z.string())
      .meta({
        description:
          'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
      })
      .exactOptional(),
    administrativeArea: z
      .string()
      .meta({
        description:
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
      })
      .exactOptional(),
    locality: z
      .string()
      .meta({
        description:
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
      })
      .exactOptional(),
    organization: z
      .string()
      .meta({ description: 'Optional. The name of the organization at the address.' })
      .exactOptional(),
    postalCode: z
      .string()
      .meta({
        description:
          'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
      })
      .exactOptional(),
    recipients: z
      .array(z.string())
      .meta({
        description:
          'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
      })
      .exactOptional(),
    regionCode: z
      .string()
      .meta({
        description:
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
      })
      .exactOptional(),
    revision: z
      .int32()
      .meta({
        description:
          'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
      })
      .exactOptional(),
    sortingCode: z
      .string()
      .meta({
        description:
          'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
      })
      .exactOptional(),
    sublocality: z
      .string()
      .meta({
        description:
          'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  })

export type PostalAddress = z.infer<typeof PostalAddressSchema>

export const AddressVerificationDataSchema = z
  .object({
    address: PostalAddressSchema.meta({
      description: 'Address that a postcard can be sent to.',
    }).exactOptional(),
    business: z.string().meta({ description: "Merchant's business name." }).exactOptional(),
    expectedDeliveryDaysRegion: z
      .int32()
      .meta({
        description:
          "Expected number of days it takes to deliver a postcard to the address's region.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Display data for verifications through postcard.' })

export type AddressVerificationData = z.infer<typeof AddressVerificationDataSchema>

export const CompleteVerificationRequestSchema = z
  .object({
    pin: z
      .string()
      .meta({
        description: 'Required. PIN code received by the merchant to complete the verification.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for Verifications.CompleteVerificationAction.' })

export type CompleteVerificationRequest = z.infer<typeof CompleteVerificationRequestSchema>

export const VerificationSchema = z
  .object({
    announcement: z
      .string()
      .meta({
        description: 'Optional. Response announcement set only if the method is VETTED_PARTNER.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The timestamp when the verification is requested.' })
      .exactOptional(),
    method: z
      .enum([
        'VERIFICATION_METHOD_UNSPECIFIED',
        'ADDRESS',
        'EMAIL',
        'PHONE_CALL',
        'SMS',
        'AUTO',
        'VETTED_PARTNER',
      ])
      .meta({ description: 'The method of the verification.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Resource name of the verification.' }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PENDING', 'COMPLETED', 'FAILED'])
      .meta({ description: 'The state of the verification.' })
      .exactOptional(),
  })
  .meta({ description: 'A verification represents a verification attempt on a location.' })

export type Verification = z.infer<typeof VerificationSchema>

export const CompleteVerificationResponseSchema = z
  .object({
    verification: VerificationSchema.meta({
      description: 'The completed verification.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for Verifications.CompleteVerificationAction.' })

export type CompleteVerificationResponse = z.infer<typeof CompleteVerificationResponseSchema>

export const ComplyWithGuidelinesSchema = z
  .object({
    recommendationReason: z
      .enum([
        'RECOMMENDATION_REASON_UNSPECIFIED',
        'BUSINESS_LOCATION_SUSPENDED',
        'BUSINESS_LOCATION_DISABLED',
      ])
      .meta({
        description: 'The reason why the location is being recommended to comply with guidelines.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates that the location fails to comply with our [guidelines](https://support.google.com/business/answer/3038177).',
  })

export type ComplyWithGuidelines = z.infer<typeof ComplyWithGuidelinesSchema>

export const EmailVerificationDataSchema = z
  .object({
    domain: z
      .string()
      .meta({ description: 'Domain name in the email address. e.g. "gmail.com" in foo@gmail.com' })
      .exactOptional(),
    isUserNameEditable: z
      .boolean()
      .meta({ description: 'Whether client is allowed to provide a different user name.' })
      .exactOptional(),
    user: z
      .string()
      .meta({ description: 'User name in the email address. e.g. "foo" in foo@gmail.com' })
      .exactOptional(),
  })
  .meta({ description: 'Display data for verifications through email.' })

export type EmailVerificationData = z.infer<typeof EmailVerificationDataSchema>

export const ServiceBusinessContextSchema = z
  .object({
    address: PostalAddressSchema.meta({
      description:
        'The verification address of the location. It is used to either enable more verification options or send a postcard.',
    }).exactOptional(),
  })
  .meta({ description: 'Additional data for service business verification.' })

export type ServiceBusinessContext = z.infer<typeof ServiceBusinessContextSchema>

export const FetchVerificationOptionsRequestSchema = z
  .object({
    context: ServiceBusinessContextSchema.meta({
      description:
        'Optional. Extra context information for the verification of service businesses. Can only be applied to the locations whose business type is CUSTOMER_LOCATION_ONLY. Specifying an accurate address could enable more options. INVALID_ARGUMENT will be thrown if it is set for other business types of locations.',
    }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Required. The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for Verifications.FetchVerificationOptions.' })

export type FetchVerificationOptionsRequest = z.infer<typeof FetchVerificationOptionsRequestSchema>

export const VerificationOptionSchema = z
  .object({
    addressData: AddressVerificationDataSchema.meta({
      description: 'Set only if the method is MAIL.',
    }).exactOptional(),
    announcement: z
      .string()
      .meta({ description: 'Set only if the method is VETTED_PARTNER.' })
      .exactOptional(),
    emailData: EmailVerificationDataSchema.meta({
      description: 'Set only if the method is EMAIL.',
    }).exactOptional(),
    phoneNumber: z
      .string()
      .meta({
        description:
          'Set only if the method is PHONE_CALL or SMS. Phone number that the PIN will be sent to.',
      })
      .exactOptional(),
    verificationMethod: z
      .enum([
        'VERIFICATION_METHOD_UNSPECIFIED',
        'ADDRESS',
        'EMAIL',
        'PHONE_CALL',
        'SMS',
        'AUTO',
        'VETTED_PARTNER',
      ])
      .meta({ description: 'Method to verify the location.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The verification option represents how to verify the location (indicated by verification method) and where the verification will be sent to (indicated by display data).',
  })

export type VerificationOption = z.infer<typeof VerificationOptionSchema>

export const FetchVerificationOptionsResponseSchema = z
  .object({
    options: z
      .array(VerificationOptionSchema)
      .meta({ description: 'The available verification options.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for Verifications.FetchVerificationOptions.' })

export type FetchVerificationOptionsResponse = z.infer<
  typeof FetchVerificationOptionsResponseSchema
>

export const LocationSchema = z
  .object({
    address: PostalAddressSchema.meta({
      description:
        'Required. A precise, accurate address to describe your business location. PO boxes or mailboxes located at remote locations are not acceptable. At this time, you can specify a maximum of five `address_lines` values in the address.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
      })
      .exactOptional(),
    primaryCategoryId: z
      .string()
      .meta({
        description:
          'Required. Id of the category that best describes the core business this location engages in. e.g. gcid:bakery.',
      })
      .exactOptional(),
    primaryPhone: z
      .string()
      .meta({
        description:
          'Optional. A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
      })
      .exactOptional(),
    websiteUri: z
      .string()
      .meta({
        description:
          'Optional. A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A subset of location info. See the [help center article] (https://support.google.com/business/answer/3038177) for a detailed description of these fields, or the [category endpoint](/my-business/reference/rest/v4/categories) for a list of valid business categories.',
  })

export type Location = z.infer<typeof LocationSchema>

export const GenerateVerificationTokenRequestSchema = z
  .object({
    location: LocationSchema.meta({
      description:
        "Required. The target location. Note: The location information should exactly match the target Location, otherwise the generated verification token won't be able to verify the target Location.",
    }).exactOptional(),
  })
  .meta({ description: 'Request message for Verifications.GenerateVerificationToken.' })

export type GenerateVerificationTokenRequest = z.infer<
  typeof GenerateVerificationTokenRequestSchema
>

export const VerificationTokenSchema = z
  .object({ tokenString: z.string().meta({ description: 'The token string.' }).exactOptional() })
  .meta({
    description:
      'Token generated by a vetted [partner](https://support.google.com/business/answer/7674102).',
  })

export type VerificationToken = z.infer<typeof VerificationTokenSchema>

export const GenerateVerificationTokenResponseSchema = z
  .object({
    token: VerificationTokenSchema.meta({
      description: 'The generated token to verify the location.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for Verifications.GenerateVerificationToken.' })

export type GenerateVerificationTokenResponse = z.infer<
  typeof GenerateVerificationTokenResponseSchema
>

export const ListVerificationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the number of verifications exceeded the requested page size, this field will be populated with a token to fetch the next page of verification on a subsequent call. If there are no more attributes, this field will not be present in the response.',
      })
      .exactOptional(),
    verifications: z
      .array(VerificationSchema)
      .meta({ description: 'List of the verifications.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for Verifications.ListVerifications.' })

export type ListVerificationsResponse = z.infer<typeof ListVerificationsResponseSchema>

export const ResolveOwnershipConflictSchema = z
  .object({})
  .meta({
    description:
      'Indicates that the location duplicates another location that is in good standing.',
  })

export type ResolveOwnershipConflict = z.infer<typeof ResolveOwnershipConflictSchema>

export const VerifySchema = z
  .object({
    hasPendingVerification: z
      .boolean()
      .meta({
        description:
          'Indicates whether a verification process has already started, and can be completed by the location.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates that the location requires verification. Contains information about the current verification actions performed on the location.',
  })

export type Verify = z.infer<typeof VerifySchema>

export const VerifyLocationRequestSchema = z
  .object({
    context: ServiceBusinessContextSchema.meta({
      description:
        'Optional. Extra context information for the verification of service businesses. It is only required for the locations whose business type is CUSTOMER_LOCATION_ONLY. For ADDRESS verification, the address will be used to send out postcard. For other methods, it should be the same as the one that is passed to GetVerificationOptions. INVALID_ARGUMENT will be thrown if it is set for other types of business locations.',
    }).exactOptional(),
    emailAddress: z
      .string()
      .meta({
        description:
          'Optional. The input for EMAIL method. Email address where the PIN should be sent to. An email address is accepted only if it is one of the addresses provided by FetchVerificationOptions. If the EmailVerificationData has is_user_name_editable set to true, the client may specify a different user name (local-part) but must match the domain name.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Optional. The BCP 47 language code representing the language that is to be used for the verification process.',
      })
      .exactOptional(),
    mailerContact: z
      .string()
      .meta({
        description:
          'Optional. The input for ADDRESS method. Contact name the mail should be sent to.',
      })
      .exactOptional(),
    method: z
      .enum([
        'VERIFICATION_METHOD_UNSPECIFIED',
        'ADDRESS',
        'EMAIL',
        'PHONE_CALL',
        'SMS',
        'AUTO',
        'VETTED_PARTNER',
      ])
      .meta({ description: 'Required. Verification method.' })
      .exactOptional(),
    phoneNumber: z
      .string()
      .meta({
        description:
          'Optional. The input for PHONE_CALL/SMS method The phone number that should be called or be sent SMS to. It must be one of the phone numbers in the eligible options.',
      })
      .exactOptional(),
    token: VerificationTokenSchema.meta({
      description:
        'Optional. The input for VETTED_PARTNER method available to select [partners.](https://support.google.com/business/answer/7674102) The input is not needed for a vetted account. Token that is associated to the location. Token that is associated to the location.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for Verifications.VerifyLocation.' })

export type VerifyLocationRequest = z.infer<typeof VerifyLocationRequestSchema>

export const VerifyLocationResponseSchema = z
  .object({
    verification: VerificationSchema.meta({
      description: 'The created verification request.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for Verifications.VerifyLocation.' })

export type VerifyLocationResponse = z.infer<typeof VerifyLocationResponseSchema>

export const WaitForVoiceOfMerchantSchema = z
  .object({})
  .meta({
    description: 'Indicates that the location will gain voice of merchant after passing review.',
  })

export type WaitForVoiceOfMerchant = z.infer<typeof WaitForVoiceOfMerchantSchema>

export const VoiceOfMerchantStateSchema = z
  .object({
    complyWithGuidelines: ComplyWithGuidelinesSchema.meta({
      description:
        'The location fails to comply with our [guidelines](https://support.google.com/business/answer/3038177) and requires additional steps for reinstatement. To fix this issue, consult the [Help Center Article](https://support.google.com/business/answer/4569145).',
    }).exactOptional(),
    hasBusinessAuthority: z
      .boolean()
      .meta({
        description:
          'Indicates whether the location has the authority (ownership) over the business on Google. If true, another location cannot take over and become the dominant listing on Maps. However, edits will not become live unless Voice of Merchant is gained (i.e. has_voice_of_merchant is true).',
      })
      .exactOptional(),
    hasVoiceOfMerchant: z
      .boolean()
      .meta({
        description:
          'Indicates whether the location is in good standing and has control over the business on Google. Any edits made to the location will propagate to Maps after passing the review phase.',
      })
      .exactOptional(),
    resolveOwnershipConflict: ResolveOwnershipConflictSchema.meta({
      description:
        "This location duplicates another location that is in good standing. If you have access to the location in good standing, use that location's id to perform operations. Otherwise, request access from the current owner.",
    }).exactOptional(),
    verify: VerifySchema.meta({
      description: 'Start or continue the verification process.',
    }).exactOptional(),
    waitForVoiceOfMerchant: WaitForVoiceOfMerchantSchema.meta({
      description:
        'Wait to gain Voice of Merchant. The location is under review for quality purposes.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for VoiceOfMerchant.GetVoiceOfMerchantState.' })

export type VoiceOfMerchantState = z.infer<typeof VoiceOfMerchantStateSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const postV1VerificationTokensGenerateHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GenerateVerificationTokenRequestSchema,
  response: GenerateVerificationTokenResponseSchema,
})

export const postV1LocationFetchVerificationOptionsHandler = defineHandler({
  param: z.object({ location: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: FetchVerificationOptionsRequestSchema,
  response: FetchVerificationOptionsResponseSchema,
})

export const getV1NameVoiceOfMerchantStateHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: VoiceOfMerchantStateSchema,
})

export const postV1NameCompleteHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CompleteVerificationRequestSchema,
  response: CompleteVerificationResponseSchema,
})

export const postV1NameVerifyHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: VerifyLocationRequestSchema,
  response: VerifyLocationResponseSchema,
})

export const getV1ParentVerificationsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListVerificationsResponseSchema,
})
