import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NiAsyncResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  'tag?': 'string',
})

export type NiAsyncResponse = typeof NiAsyncResponseSchema.infer

export const NiBasicStatusSchema = type('0 | 1 | 3 | 4 | 5 | 9').describe(
  'Code | Text\n-- | --\n0 | Success - request accepted for delivery by .\n1 | Busy - you have made more requests in the last second than are permitted by your account. Please retry.\n3 | Invalid - your request is incomplete and missing some mandatory parameters.\n4 | Invalid credentials - the _api_key_ or _api_secret_ you supplied is either not valid or has been disabled.\n5 | Internal Error - the format of the recipient address is not valid.\n9 | Partner quota exceeded - your account does not have sufficient credit to process this request.\n',
)

export type NiBasicStatus = typeof NiBasicStatusSchema.infer

export const NiCallerIdentitySchema = type({
  'caller_name?': type('string').describe(
    'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
  ),
  'caller_type?': type("'business' | 'consumer' | 'unknown'").describe(
    'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
  ),
  'first_name?': type('string').describe(
    'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
  ),
  'last_name?': type('string').describe(
    'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
  ),
}).describe('Information about the network `number` is currently connected to.')

export type NiCallerIdentity = typeof NiCallerIdentitySchema.infer

export const NiCurrentCarrierPropertiesSchema = type(
  type({
    'country?': type('string | null').describe(
      'The country that `number` is associated with. This is in ISO 3166-1 alpha-2   format.',
    ),
    'name?': type('string | null').describe(
      'The full name of the carrier that `number` is associated with.',
    ),
    'network_code?': type('string | null').describe(
      'The [https://en.wikipedia.org/wiki/Mobile_country_code](https://en.wikipedia.org/wiki/Mobile_country_code) for the carrier`number` is associated with. Unreal numbers are marked as`null` and the request is rejected altogether if the number is impossible according to the [E.164](https://en.wikipedia.org/wiki/E.164) guidelines.',
    ),
    'network_type?': type(
      "'mobile' | 'landline' | 'landline_premium' | 'landline_tollfree' | 'virtual' | 'unknown' | 'pager' | 'null' | null",
    ).describe('The type of network that `number` is associated with.'),
  }),
)
  .or('null')
  .describe('Information about the network `number` is currently connected to.')

export type NiCurrentCarrierProperties = typeof NiCurrentCarrierPropertiesSchema.infer

export const NiInitialCarrierPropertiesSchema = type(
  type({
    'country?': type('string | null').describe(
      'The country that `number` is associated with. This is in ISO 3166-1 alpha-2   format.',
    ),
    'name?': type('string | null').describe(
      'The full name of the carrier that `number` is associated with.',
    ),
    'network_code?': type('string | null').describe(
      'The [https://en.wikipedia.org/wiki/Mobile_country_code](https://en.wikipedia.org/wiki/Mobile_country_code) for the carrier`number` is associated with. Unreal numbers are marked as`null` and the request is rejected altogether if the number is impossible according to the [E.164](https://en.wikipedia.org/wiki/E.164) guidelines.',
    ),
    'network_type?': type(
      "'mobile' | 'landline' | 'landline_premium' | 'landline_tollfree' | 'virtual' | 'unknown' | 'pager' | 'null' | null",
    ).describe('The type of network that `number` is associated with.'),
  }),
)
  .or('null')
  .describe('Information about the network `number` was initially connected to.')

export type NiInitialCarrierProperties = typeof NiInitialCarrierPropertiesSchema.infer

export const NiRealtimeDataSchema = type(
  type({
    'active_status?': type('string').describe(
      "Whether the end-user's phone number is active within an operator's `network`. Can be `active`, `inactive` or null.",
    ),
    'handset_status?': type('string').describe(
      "Whether the end-user's handset is turned on or off.",
    ),
  }),
)
  .or('null')
  .describe('Real time data about the `number`')

export type NiRealtimeData = typeof NiRealtimeDataSchema.infer

export const NiStandardAdvancedStatusSchema = type(
  '0 | 1 | 3 | 4 | 5 | 9 | 19 | 43 | 44 | 45 | 999',
).describe(
  'Code | Text\n-- | --\n0 | Success - request accepted for delivery by .\n1 | Busy - you have made more requests in the last second than are permitted by your account. Please retry.\n3 | Invalid - your request is incomplete and missing some mandatory parameters.\n4 | Invalid credentials - the _api_key_ or _api_secret_ you supplied is either not valid or has been disabled.\n5 | Internal Error - the format of the recipient address is not valid.\n9 | Partner quota exceeded - your account does not have sufficient credit to process this request.\n19 | Facility Not Allowed - your request makes use of a facility that is not enabled on your account.\n43, 44, 45 | Live mobile lookup not returned. Not all return parameters are available.\n999 | Request unparseable.\n',
)

export type NiStandardAdvancedStatus = typeof NiStandardAdvancedStatusSchema.infer

export const NiResponseAsyncSchema = type({
  'error_text?': type('string').describe(
    'The status description of your request. Note: This field is equivalent to `status_message` field in the other endpoints',
  ),
  'number?': type('string').describe('The `number` in your request'),
  'remaining_balance?': type('string').describe('Your account balance in EUR after this request.'),
  'request_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
    ),
  'request_price?': type('string').describe(
    'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
  ),
  'status?': NiStandardAdvancedStatusSchema,
})

export type NiResponseAsync = typeof NiResponseAsyncSchema.infer

export const NiRoamingSchema = type(
  type({
    'roaming_country_code?': type('string').describe(
      'If `number` is `roaming`, this is the [code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country `number` is roaming in.',
    ),
    'roaming_network_code?': type('string').describe(
      'If `number` is `roaming`, this is the id of the carrier network `number` is roaming in.',
    ),
    'roaming_network_name?': type('string').describe(
      'If `number` is `roaming`, this is the name of the carrier network `number` is roaming in.',
    ),
    'status?': type("'roaming' | 'not_roaming'").describe(
      'Is `number` outside its home carrier network.',
    ),
  }),
)
  .or('null')
  .describe(
    'Information about the roaming status for `number`. This is applicable to mobile numbers only. If unknown, this may return a string of `unknown` instead of an object.',
  )

export type NiRoaming = typeof NiRoamingSchema.infer

export const NiResponseJsonAdvancedAsyncSchema = type({
  'caller_identity?': NiCallerIdentitySchema,
  country_code: type('string')
    .and(/[A-Z]{2}/)
    .describe(
      'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    ),
  country_code_iso3: type('string')
    .and(/[A-Z]{3}/)
    .describe(
      'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
    ),
  country_name: type('string').describe(
    'The full name of the country that `number` is registered in.',
  ),
  country_prefix: type('string').describe(
    'The numeric prefix for the country that `number` is registered in.',
  ),
  'current_carrier?': NiCurrentCarrierPropertiesSchema,
  international_format_number: type('string').describe(
    'The `number` in your request in international format.',
  ),
  'lookup_outcome?': type('0 | 1 | 2').describe(
    'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n--- | ---\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
  ),
  'lookup_outcome_message?': type('string').describe(
    'Shows if all information about a phone number has been returned.',
  ),
  national_format_number: type('string').describe(
    'The `number` in your request in the format used by the country the number belongs to.',
  ),
  'original_carrier?': NiInitialCarrierPropertiesSchema,
  'ported?': type(
    "'unknown' | 'ported' | 'not_ported' | 'assumed_not_ported' | 'assumed_ported' | 'null' | null",
  ).describe(
    'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
  ),
  'reachable?': type(
    "'unknown' | 'reachable' | 'undeliverable' | 'absent' | 'bad_number' | 'blacklisted' | 'null' | null",
  ).describe('Can you call `number` now. This is applicable to mobile numbers only.'),
  'refund_price?': type('string').describe(
    'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
  ),
  'remaining_balance?': type('string').describe('Your account balance in EUR after this request.'),
  request_id: type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
    ),
  'request_price?': type('string').describe('The amount in EUR charged to your account.'),
  'roaming?': NiRoamingSchema,
  status: NiStandardAdvancedStatusSchema,
  status_message: type('string').describe('The status description of your request.'),
  'valid_number?': type(
    "'unknown' | 'valid' | 'not_valid' | 'inferred' | 'inferred_not_valid'",
  ).describe(
    'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
  ),
}).describe('Advanced Response (Async)')

export type NiResponseJsonAdvancedAsync = typeof NiResponseJsonAdvancedAsyncSchema.infer

export const NiResponseJsonAdvancedRoamingUnknownSchema = type({
  'caller_identity?': NiCallerIdentitySchema,
  country_code: type('string')
    .and(/[A-Z]{2}/)
    .describe(
      'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    ),
  country_code_iso3: type('string')
    .and(/[A-Z]{3}/)
    .describe(
      'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
    ),
  country_name: type('string').describe(
    'The full name of the country that `number` is registered in.',
  ),
  country_prefix: type('string').describe(
    'The numeric prefix for the country that `number` is registered in.',
  ),
  'current_carrier?': NiCurrentCarrierPropertiesSchema,
  international_format_number: type('string').describe(
    'The `number` in your request in international format.',
  ),
  'lookup_outcome?': type('0 | 1 | 2').describe(
    'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n--- | ---\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
  ),
  'lookup_outcome_message?': type('string').describe(
    'Shows if all information about a phone number has been returned.',
  ),
  national_format_number: type('string').describe(
    'The `number` in your request in the format used by the country the number belongs to.',
  ),
  'original_carrier?': NiInitialCarrierPropertiesSchema,
  'ported?': type(
    "'unknown' | 'ported' | 'not_ported' | 'assumed_not_ported' | 'assumed_ported' | 'null' | null",
  ).describe(
    'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
  ),
  'reachable?': type(
    "'unknown' | 'reachable' | 'undeliverable' | 'absent' | 'bad_number' | 'blacklisted' | 'null' | null",
  ).describe('Can you call `number` now. This is applicable to mobile numbers only.'),
  'refund_price?': type('string').describe(
    'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
  ),
  'remaining_balance?': type('string').describe('Your account balance in EUR after this request.'),
  request_id: type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
    ),
  'request_price?': type('string').describe('The amount in EUR charged to your account.'),
  'roaming?': "'unknown'",
  status: NiStandardAdvancedStatusSchema,
  status_message: type('string').describe('The status description of your request.'),
  'valid_number?': type(
    "'unknown' | 'valid' | 'not_valid' | 'inferred' | 'inferred_not_valid'",
  ).describe(
    'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
  ),
}).describe('Unknown Roaming')

export type NiResponseJsonAdvancedRoamingUnknown =
  typeof NiResponseJsonAdvancedRoamingUnknownSchema.infer

export const NiResponseJsonAdvancedSyncSchema = type({
  'caller_identity?': NiCallerIdentitySchema,
  country_code: type('string')
    .and(/[A-Z]{2}/)
    .describe(
      'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    ),
  country_code_iso3: type('string')
    .and(/[A-Z]{3}/)
    .describe(
      'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
    ),
  country_name: type('string').describe(
    'The full name of the country that `number` is registered in.',
  ),
  country_prefix: type('string').describe(
    'The numeric prefix for the country that `number` is registered in.',
  ),
  'current_carrier?': NiCurrentCarrierPropertiesSchema,
  international_format_number: type('string').describe(
    'The `number` in your request in international format.',
  ),
  'lookup_outcome?': type('0 | 1 | 2').describe(
    'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n--- | ---\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
  ),
  'lookup_outcome_message?': type('string').describe(
    'Shows if all information about a phone number has been returned.',
  ),
  national_format_number: type('string').describe(
    'The `number` in your request in the format used by the country the number belongs to.',
  ),
  'original_carrier?': NiInitialCarrierPropertiesSchema,
  'ported?': type(
    "'unknown' | 'ported' | 'not_ported' | 'assumed_not_ported' | 'assumed_ported' | 'null' | null",
  ).describe(
    'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
  ),
  'reachable?': type(
    "'unknown' | 'reachable' | 'undeliverable' | 'absent' | 'bad_number' | 'blacklisted' | 'null' | null",
  ).describe('Can you call `number` now. This is applicable to mobile numbers only.'),
  'real_time_data?': NiRealtimeDataSchema,
  'refund_price?': type('string').describe(
    'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
  ),
  'remaining_balance?': type('string').describe('Your account balance in EUR after this request.'),
  request_id: type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
    ),
  'request_price?': type('string').describe('The amount in EUR charged to your account.'),
  'roaming?': NiRoamingSchema,
  status: NiStandardAdvancedStatusSchema,
  status_message: type('string').describe('The status description of your request.'),
  'valid_number?': type(
    "'unknown' | 'valid' | 'not_valid' | 'inferred' | 'inferred_not_valid'",
  ).describe(
    'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
  ),
}).describe('Advanced Response (sync)')

export type NiResponseJsonAdvancedSync = typeof NiResponseJsonAdvancedSyncSchema.infer

export const NiResponseJsonBasicSchema = type({
  'country_code?': type('string')
    .and(/[A-Z]{2}/)
    .describe(
      'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    ),
  'country_code_iso3?': type('string')
    .and(/[A-Z]{3}/)
    .describe(
      'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
    ),
  'country_name?': type('string').describe(
    'The full name of the country that `number` is registered in.',
  ),
  'country_prefix?': type('string').describe(
    'The numeric prefix for the country that `number` is registered in.',
  ),
  'international_format_number?': type('string').describe(
    'The `number` in your request in international format.',
  ),
  'national_format_number?': type('string').describe(
    'The `number` in your request in the format used by the country the number belongs to.',
  ),
  'request_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
    ),
  'status?': NiBasicStatusSchema,
  'status_message?': type('string').describe('The status description of your request.'),
})

export type NiResponseJsonBasic = typeof NiResponseJsonBasicSchema.infer

export const NiResponseJsonStandardSchema = type(NiResponseJsonBasicSchema)
  .and(
    type({
      'caller_identity?': NiCallerIdentitySchema,
      'caller_name?': type('string').describe(
        'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
      ),
      'caller_type?': type("'business' | 'consumer' | 'unknown'").describe(
        'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
      ),
      'current_carrier?': type(NiCurrentCarrierPropertiesSchema).or('null'),
      'first_name?': type('string').describe(
        'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
      ),
      'last_name?': type('string').describe(
        'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
      ),
      'original_carrier?': NiInitialCarrierPropertiesSchema,
      'ported?': type(
        "'unknown' | 'ported' | 'not_ported' | 'assumed_not_ported' | 'assumed_ported' | 'null' | null",
      ).describe(
        'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
      ),
      'refund_price?': type('string').describe(
        'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
      ),
      'remaining_balance?': type('string').describe(
        'Your account balance in EUR after this request.',
      ),
      'request_price?': type('string').describe('The amount in EUR charged to your account.'),
    }),
  )
  .describe('Standard Response')

export type NiResponseJsonStandard = typeof NiResponseJsonStandardSchema.infer

export const NiResponseJsonStandardRoamingUnknownSchema = type(NiResponseJsonBasicSchema)
  .and(
    type({
      'caller_identity?': NiCallerIdentitySchema,
      'caller_name?': type('string').describe(
        'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
      ),
      'caller_type?': type("'business' | 'consumer' | 'unknown'").describe(
        'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
      ),
      'current_carrier?': type(NiCurrentCarrierPropertiesSchema).or('null'),
      'first_name?': type('string').describe(
        'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
      ),
      'last_name?': type('string').describe(
        'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
      ),
      'original_carrier?': NiInitialCarrierPropertiesSchema,
      'ported?': type(
        "'unknown' | 'ported' | 'not_ported' | 'assumed_not_ported' | 'assumed_ported' | 'null' | null",
      ).describe(
        'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
      ),
      'refund_price?': type('string').describe(
        'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
      ),
      'remaining_balance?': type('string').describe(
        'Your account balance in EUR after this request.',
      ),
      'request_price?': type('string').describe('The amount in EUR charged to your account.'),
    }),
  )
  .describe('Unknown Roaming')

export type NiResponseJsonStandardRoamingUnknown =
  typeof NiResponseJsonStandardRoamingUnknownSchema.infer

export const NiResponseXmlAdvancedSchema = type({
  'caller_identity?': type({
    'caller-name?': type('string').describe(
      'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
    ),
    'caller-type?': type("'business' | 'consumer' | 'unknown'").describe(
      'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
    ),
    'first-name?': type('string').describe(
      'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
    ),
    'last-name?': type('string').describe(
      'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
    ),
  }).describe('Contains details of the number owner, if `cnam` was set to `true` in the request.'),
  'caller_name?': type('string').describe(
    'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
  ),
  'caller_type?': type("'business' | 'consumer' | 'unknown'").describe(
    'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
  ),
  'current_carrier?': NiCurrentCarrierPropertiesSchema,
  'error?': type({
    'code?': type('string').describe('The status code'),
    'status_text?': type('string').describe('The status description of your request.'),
  }).describe('The error code and status of your request'),
  'firs_name?': type('string').describe(
    'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
  ),
  'international_format_number?': type('string').describe(
    'The `number` in your request in international format.',
  ),
  'ip_warnings?': type('string | null').describe(
    'This property is deprecated and can safely be ignored.',
  ),
  'last_name?': type('string').describe(
    'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
  ),
  'local_number?': type({
    'country_code?': type('string')
      .and(/[A-Z]{2}/)
      .describe(
        'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
      ),
    'country_code_iso3?': type('string')
      .and(/[A-Z]{3}/)
      .describe(
        'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
      ),
    'country_name?': type('string').describe(
      'The full name of the country that `number` is registered in.',
    ),
    'country_prefix?': type('string').describe(
      'The numeric prefix for the country that `number` is registered in.',
    ),
    'number?': type('string').describe(
      'The `number` in your request in the format used by the country the number belongs to.',
    ),
  }).describe(
    'An object containing the `number` in your request in the format used by the country the number belongs to.',
  ),
  'lookup_outcome?': type({
    'code?': type('0 | 1 | 2').describe(
      'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n-- | --\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
    ),
    'lookup_outcome_message?': type('string').describe(
      'Shows if all information about a phone number has been returned.',
    ),
  }).describe(
    'An object indicating whether all information about a phone number has been returned.',
  ),
  'original_carrier?': NiInitialCarrierPropertiesSchema,
  'ported?': type(
    type({
      'ported_message?': type(
        "'unknown' | 'ported' | 'not_ported' | 'assumed_not_ported' | 'assumed_ported'",
      ).describe(
        'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
      ),
    }),
  )
    .or('null')
    .describe(
      'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
    ),
  'reachable?': type(
    "'unknown' | 'reachable' | 'undeliverable' | 'absent' | 'bad_number' | 'blacklisted' | 'null' | null",
  ).describe('Can you call `number` now. This is applicable to mobile numbers only.'),
  'remaining_balance?': type('string').describe('Your account balance in EUR after this request.'),
  'request_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
    ),
  'request_price?': type('string').describe(
    'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
  ),
  'roaming?': NiRoamingSchema,
  'valid_number?': type("'unknown' | 'valid' | 'not_valid' | 'inferred_not_valid'").describe(
    'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
  ),
}).describe('Advanced')

export type NiResponseXmlAdvanced = typeof NiResponseXmlAdvancedSchema.infer

export const NiResponseXmlBasicSchema = type({
  'error?': type({
    'code?': type('string').describe('The status code'),
    'status_text?': type('string').describe('The status description of your request.'),
  }).describe('The error code and status of your request'),
  'international_format_number?': type('string').describe(
    'The `number` in your request in international format.',
  ),
  'local_number?': type({
    'country_code?': type('string')
      .and(/[A-Z]{2}/)
      .describe(
        'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
      ),
    'country_code_iso3?': type('string')
      .and(/[A-Z]{3}/)
      .describe(
        'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
      ),
    'country_name?': type('string').describe(
      'The full name of the country that `number` is registered in.',
    ),
    'country_prefix?': type('string').describe(
      'The numeric prefix for the country that `number` is registered in.',
    ),
    'number?': type('string').describe(
      'The `number` in your request in the format used by the country the number belongs to.',
    ),
  }).describe(
    'An object containing the `number` in your request in the format used by the country the number belongs to.',
  ),
  'request_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
    ),
}).describe('Basic')

export type NiResponseXmlBasic = typeof NiResponseXmlBasicSchema.infer

export const NiResponseXmlStandardSchema = type({
  'caller_identity?': type({
    'caller-name?': type('string').describe(
      'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
    ),
    'caller-type?': type("'business' | 'consumer' | 'unknown'").describe(
      'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
    ),
    'caller_name?': type('string').describe(
      'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
    ),
    'caller_type?': type("'business' | 'consumer' | 'unknown'").describe(
      'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
    ),
    'firs_name?': type('string').describe(
      'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
    ),
    'first-name?': type('string').describe(
      'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
    ),
    'last-name?': type('string').describe(
      'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
    ),
    'last_name?': type('string').describe(
      'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
    ),
  }).describe('Contains details of the number owner, if `cnam` was set to `true` in the request.'),
  'current_carrier?': type(NiCurrentCarrierPropertiesSchema).or('null'),
  'error?': type({
    'code?': type('string').describe('The status code'),
    'status_text?': type('string').describe('The status description of your request.'),
  }).describe('The error code and status of your request'),
  'international_format_number?': type('string').describe(
    'The `number` in your request in international format.',
  ),
  'local_number?': type({
    'country_code?': type('string')
      .and(/[A-Z]{2}/)
      .describe(
        'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
      ),
    'country_code_iso3?': type('string')
      .and(/[A-Z]{3}/)
      .describe(
        'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
      ),
    'country_name?': type('string').describe(
      'The full name of the country that `number` is registered in.',
    ),
    'country_prefix?': type('string').describe(
      'The numeric prefix for the country that `number` is registered in.',
    ),
    'number?': type('string').describe(
      'The `number` in your request in the format used by the country the number belongs to.',
    ),
  }).describe(
    'An object containing the `number` in your request in the format used by the country the number belongs to.',
  ),
  'original_carrier?': NiInitialCarrierPropertiesSchema,
  'ported?': type(
    type({
      'ported_message?': type(
        "'unknown' | 'ported' | 'not_ported' | 'assumed_not_ported' | 'assumed_ported'",
      ).describe(
        'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
      ),
    }),
  )
    .or('null')
    .describe(
      'If the user has changed carrier for number. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported',
    ),
  'remaining_balance?': type('string').describe('Your account balance in EUR after this request.'),
  'request_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
    ),
  'request_price?': type('string').describe(
    'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
  ),
}).describe('Standard')

export type NiResponseXmlStandard = typeof NiResponseXmlStandardSchema.infer

export const CallbackParamsSchema = type('string')
export const CnamParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const CountryParamsSchema = type('string').and(/[A-Z]{2}/)
export const FormatParamsSchema = type("'json' | 'xml'")
export const IpParamsSchema = type('string')
export const NumberParamsSchema = type('string').and(/^[0-9-+\(\)\s]*$/)
export const RealTimeDataParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))

export const ApiKeySecurityScheme = {
  description:
    'You can find your API key in your [account overview](https://dashboard.nexmo.com/account-overview)',
  in: 'query',
  name: 'api_key',
  type: 'apiKey',
}
export const ApiSecretSecurityScheme = {
  description:
    'You can find your API secret in your [account overview](https://dashboard.nexmo.com/account-overview)',
  in: 'query',
  name: 'api_secret',
  type: 'apiKey',
}

export const getAdvancedAsyncFormatHandler = defineHandler({
  param: { '~standard': type({ format: "'json' | 'xml'" })['~standard'] },
  query: {
    '~standard': type({
      callback: 'string',
      number: type('string').and(/^[0-9-+\(\)\s]*$/),
      'country?': type('string').and(/[A-Z]{2}/),
      'cnam?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ip?': 'string',
    })['~standard'],
  },
  response: { '~standard': NiResponseAsyncSchema['~standard'] },
})

export const getAdvancedFormatHandler = defineHandler({
  param: { '~standard': type({ format: "'json' | 'xml'" })['~standard'] },
  query: {
    '~standard': type({
      'real_time_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      number: type('string').and(/^[0-9-+\(\)\s]*$/),
      'country?': type('string').and(/[A-Z]{2}/),
      'cnam?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ip?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(NiResponseJsonAdvancedSyncSchema).or(
      NiResponseJsonAdvancedRoamingUnknownSchema,
    )['~standard'],
  },
})

export const getBasicFormatHandler = defineHandler({
  param: { '~standard': type({ format: "'json' | 'xml'" })['~standard'] },
  query: {
    '~standard': type({
      number: type('string').and(/^[0-9-+\(\)\s]*$/),
      'country?': type('string').and(/[A-Z]{2}/),
    })['~standard'],
  },
  response: { '~standard': NiResponseJsonBasicSchema['~standard'] },
})

export const getStandardFormatHandler = defineHandler({
  param: { '~standard': type({ format: "'json' | 'xml'" })['~standard'] },
  query: {
    '~standard': type({
      number: type('string').and(/^[0-9-+\(\)\s]*$/),
      'country?': type('string').and(/[A-Z]{2}/),
      'cnam?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': NiResponseJsonStandardSchema['~standard'] },
})
