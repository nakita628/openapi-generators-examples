import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const NiAsyncResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    tag: v.optional(v.string()),
  }),
  v.metadata({ ref: 'niAsyncResponse' }),
)

export type NiAsyncResponse = v.InferOutput<typeof NiAsyncResponseSchema>

export const NiBasicStatusSchema = v.pipe(
  v.pipe(
    v.union([v.literal(0), v.literal(1), v.literal(3), v.literal(4), v.literal(5), v.literal(9)]),
    v.description(
      'Code | Text\n-- | --\n0 | Success - request accepted for delivery by .\n1 | Busy - you have made more requests in the last second than are permitted by your account. Please retry.\n3 | Invalid - your request is incomplete and missing some mandatory parameters.\n4 | Invalid credentials - the _api_key_ or _api_secret_ you supplied is either not valid or has been disabled.\n5 | Internal Error - the format of the recipient address is not valid.\n9 | Partner quota exceeded - your account does not have sufficient credit to process this request.\n',
    ),
    v.metadata({ examples: [0] }),
  ),
  v.metadata({ ref: 'niBasicStatus' }),
)

export type NiBasicStatus = v.InferOutput<typeof NiBasicStatusSchema>

export const NiCallerIdentitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        caller_name: v.pipe(
          v.string(),
          v.description(
            'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
          ),
          v.metadata({ examples: ['John Smith'] }),
        ),
        caller_type: v.pipe(
          v.picklist(['business', 'consumer', 'unknown']),
          v.description(
            'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
          ),
          v.metadata({ examples: ['consumer'] }),
        ),
        first_name: v.pipe(
          v.string(),
          v.description(
            'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
          ),
          v.metadata({ examples: ['John'] }),
        ),
        last_name: v.pipe(
          v.string(),
          v.description(
            'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
          ),
          v.metadata({ examples: ['Smith'] }),
        ),
      }),
    ),
    v.description('Information about the network `number` is currently connected to.'),
  ),
  v.metadata({ ref: 'niCallerIdentity' }),
)

export type NiCallerIdentity = v.InferOutput<typeof NiCallerIdentitySchema>

export const NiCurrentCarrierPropertiesSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          country: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The country that `number` is associated with. This is in ISO 3166-1 alpha-2   format.',
            ),
            v.metadata({ examples: ['GB'] }),
          ),
          name: v.pipe(
            v.nullable(v.string()),
            v.description('The full name of the carrier that `number` is associated with.'),
            v.metadata({ examples: ['Acme Inc'] }),
          ),
          network_code: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The [https://en.wikipedia.org/wiki/Mobile_country_code](https://en.wikipedia.org/wiki/Mobile_country_code) for the carrier`number` is associated with. Unreal numbers are marked as`null` and the request is rejected altogether if the number is impossible according to the [E.164](https://en.wikipedia.org/wiki/E.164) guidelines.',
            ),
            v.metadata({ examples: ['12345'] }),
          ),
          network_type: v.pipe(
            v.nullable(
              v.picklist([
                'mobile',
                'landline',
                'landline_premium',
                'landline_tollfree',
                'virtual',
                'unknown',
                'pager',
                'null',
              ]),
            ),
            v.description('The type of network that `number` is associated with.'),
            v.metadata({ examples: ['mobile'] }),
          ),
        }),
      ),
    ),
    v.description('Information about the network `number` is currently connected to.'),
  ),
  v.metadata({ ref: 'niCurrentCarrierProperties' }),
)

export type NiCurrentCarrierProperties = v.InferOutput<typeof NiCurrentCarrierPropertiesSchema>

export const NiInitialCarrierPropertiesSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          country: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The country that `number` is associated with. This is in ISO 3166-1 alpha-2   format.',
            ),
            v.metadata({ examples: ['GB'] }),
          ),
          name: v.pipe(
            v.nullable(v.string()),
            v.description('The full name of the carrier that `number` is associated with.'),
            v.metadata({ examples: ['Acme Inc'] }),
          ),
          network_code: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The [https://en.wikipedia.org/wiki/Mobile_country_code](https://en.wikipedia.org/wiki/Mobile_country_code) for the carrier`number` is associated with. Unreal numbers are marked as`null` and the request is rejected altogether if the number is impossible according to the [E.164](https://en.wikipedia.org/wiki/E.164) guidelines.',
            ),
            v.metadata({ examples: ['12345'] }),
          ),
          network_type: v.pipe(
            v.nullable(
              v.picklist([
                'mobile',
                'landline',
                'landline_premium',
                'landline_tollfree',
                'virtual',
                'unknown',
                'pager',
                'null',
              ]),
            ),
            v.description('The type of network that `number` is associated with.'),
            v.metadata({ examples: ['mobile'] }),
          ),
        }),
      ),
    ),
    v.description('Information about the network `number` was initially connected to.'),
  ),
  v.metadata({ ref: 'niInitialCarrierProperties' }),
)

export type NiInitialCarrierProperties = v.InferOutput<typeof NiInitialCarrierPropertiesSchema>

export const NiRealtimeDataSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          active_status: v.pipe(
            v.string(),
            v.description(
              "Whether the end-user's phone number is active within an operator's `network`. Can be `active`, `inactive` or null.",
            ),
            v.metadata({ examples: ['true'] }),
          ),
          handset_status: v.pipe(
            v.string(),
            v.description("Whether the end-user's handset is turned on or off."),
            v.metadata({ examples: ['On'] }),
          ),
        }),
      ),
    ),
    v.description('Real time data about the `number`'),
  ),
  v.metadata({ ref: 'niRealtimeData' }),
)

export type NiRealtimeData = v.InferOutput<typeof NiRealtimeDataSchema>

export const NiStandardAdvancedStatusSchema = v.pipe(
  v.pipe(
    v.union([
      v.literal(0),
      v.literal(1),
      v.literal(3),
      v.literal(4),
      v.literal(5),
      v.literal(9),
      v.literal(19),
      v.literal(43),
      v.literal(44),
      v.literal(45),
      v.literal(999),
    ]),
    v.description(
      'Code | Text\n-- | --\n0 | Success - request accepted for delivery by .\n1 | Busy - you have made more requests in the last second than are permitted by your account. Please retry.\n3 | Invalid - your request is incomplete and missing some mandatory parameters.\n4 | Invalid credentials - the _api_key_ or _api_secret_ you supplied is either not valid or has been disabled.\n5 | Internal Error - the format of the recipient address is not valid.\n9 | Partner quota exceeded - your account does not have sufficient credit to process this request.\n19 | Facility Not Allowed - your request makes use of a facility that is not enabled on your account.\n43, 44, 45 | Live mobile lookup not returned. Not all return parameters are available.\n999 | Request unparseable.\n',
    ),
    v.metadata({ examples: [0] }),
  ),
  v.metadata({ ref: 'niStandardAdvancedStatus' }),
)

export type NiStandardAdvancedStatus = v.InferOutput<typeof NiStandardAdvancedStatusSchema>

export const NiResponseAsyncSchema = v.pipe(
  v.partial(
    v.object({
      error_text: v.pipe(
        v.string(),
        v.description(
          'The status description of your request. Note: This field is equivalent to `status_message` field in the other endpoints',
        ),
        v.metadata({ examples: ['Success'] }),
      ),
      number: v.pipe(
        v.string(),
        v.description('The `number` in your request'),
        v.metadata({ examples: ['447700900000'] }),
      ),
      remaining_balance: v.pipe(
        v.string(),
        v.description('Your account balance in EUR after this request.'),
        v.metadata({ examples: ['1.23456789'] }),
      ),
      request_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(40)),
        v.description(
          'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
        ),
        v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      ),
      request_price: v.pipe(
        v.string(),
        v.description(
          'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
        ),
        v.metadata({ examples: ['0.01500000'] }),
      ),
      status: NiStandardAdvancedStatusSchema,
    }),
  ),
  v.metadata({ ref: 'niResponseAsync' }),
)

export type NiResponseAsync = v.InferOutput<typeof NiResponseAsyncSchema>

export const NiRoamingSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          roaming_country_code: v.pipe(
            v.string(),
            v.description(
              'If `number` is `roaming`, this is the [code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country `number` is roaming in.',
            ),
            v.metadata({ examples: ['US'] }),
          ),
          roaming_network_code: v.pipe(
            v.string(),
            v.description(
              'If `number` is `roaming`, this is the id of the carrier network `number` is roaming in.',
            ),
            v.metadata({ examples: ['12345'] }),
          ),
          roaming_network_name: v.pipe(
            v.string(),
            v.description(
              'If `number` is `roaming`, this is the name of the carrier network `number` is roaming in.',
            ),
            v.metadata({ examples: ['Acme Inc'] }),
          ),
          status: v.pipe(
            v.picklist(['roaming', 'not_roaming']),
            v.description('Is `number` outside its home carrier network.'),
            v.metadata({ examples: ['roaming'] }),
          ),
        }),
      ),
    ),
    v.description(
      'Information about the roaming status for `number`. This is applicable to mobile numbers only. If unknown, this may return a string of `unknown` instead of an object.',
    ),
  ),
  v.metadata({ ref: 'niRoaming' }),
)

export type NiRoaming = v.InferOutput<typeof NiRoamingSchema>

export const NiResponseJsonAdvancedAsyncSchema = v.pipe(
  v.pipe(
    v.object({
      caller_identity: v.optional(NiCallerIdentitySchema),
      country_code: v.pipe(
        v.pipe(v.string(), v.regex(/[A-Z]{2}/)),
        v.description(
          'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
        ),
        v.metadata({ examples: ['GB'] }),
      ),
      country_code_iso3: v.pipe(
        v.pipe(v.string(), v.regex(/[A-Z]{3}/)),
        v.description(
          'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
        ),
        v.metadata({ examples: ['GBR'] }),
      ),
      country_name: v.pipe(
        v.string(),
        v.description('The full name of the country that `number` is registered in.'),
        v.metadata({ examples: ['United Kingdom'] }),
      ),
      country_prefix: v.pipe(
        v.string(),
        v.description('The numeric prefix for the country that `number` is registered in.'),
        v.metadata({ examples: ['44'] }),
      ),
      current_carrier: v.optional(NiCurrentCarrierPropertiesSchema),
      international_format_number: v.pipe(
        v.string(),
        v.description('The `number` in your request in international format.'),
        v.metadata({ examples: ['447700900000'] }),
      ),
      lookup_outcome: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1), v.literal(2)]),
          v.description(
            'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n--- | ---\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      lookup_outcome_message: v.optional(
        v.pipe(
          v.string(),
          v.description('Shows if all information about a phone number has been returned.'),
          v.metadata({ examples: ['Success'] }),
        ),
      ),
      national_format_number: v.pipe(
        v.string(),
        v.description(
          'The `number` in your request in the format used by the country the number belongs to.',
        ),
        v.metadata({ examples: ['07700 900000'] }),
      ),
      original_carrier: v.optional(NiInitialCarrierPropertiesSchema),
      ported: v.optional(
        v.pipe(
          v.nullable(
            v.picklist([
              'unknown',
              'ported',
              'not_ported',
              'assumed_not_ported',
              'assumed_ported',
              'null',
            ]),
          ),
          v.description(
            'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
          ),
          v.metadata({ examples: ['not_ported'] }),
        ),
      ),
      reachable: v.optional(
        v.pipe(
          v.nullable(
            v.picklist([
              'unknown',
              'reachable',
              'undeliverable',
              'absent',
              'bad_number',
              'blacklisted',
              'null',
            ]),
          ),
          v.description('Can you call `number` now. This is applicable to mobile numbers only.'),
          v.metadata({ examples: ['reachable'] }),
        ),
      ),
      refund_price: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
          ),
          v.metadata({ examples: ['0.01500000'] }),
        ),
      ),
      remaining_balance: v.optional(
        v.pipe(
          v.string(),
          v.description('Your account balance in EUR after this request.'),
          v.metadata({ examples: ['1.23456789'] }),
        ),
      ),
      request_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(40)),
        v.description(
          'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
        ),
        v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      ),
      request_price: v.optional(
        v.pipe(
          v.string(),
          v.description('The amount in EUR charged to your account.'),
          v.metadata({ examples: ['0.04000000'] }),
        ),
      ),
      roaming: v.optional(NiRoamingSchema),
      status: NiStandardAdvancedStatusSchema,
      status_message: v.pipe(
        v.string(),
        v.description('The status description of your request.'),
        v.metadata({ examples: ['Success'] }),
      ),
      valid_number: v.optional(
        v.pipe(
          v.picklist(['unknown', 'valid', 'not_valid', 'inferred', 'inferred_not_valid']),
          v.description(
            'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
          ),
          v.metadata({ examples: ['valid'] }),
        ),
      ),
    }),
    v.description('Advanced Response (Async)'),
  ),
  v.metadata({ ref: 'niResponseJsonAdvancedAsync' }),
)

export type NiResponseJsonAdvancedAsync = v.InferOutput<typeof NiResponseJsonAdvancedAsyncSchema>

export const NiResponseJsonAdvancedRoamingUnknownSchema = v.pipe(
  v.pipe(
    v.object({
      caller_identity: v.optional(NiCallerIdentitySchema),
      country_code: v.pipe(
        v.pipe(v.string(), v.regex(/[A-Z]{2}/)),
        v.description(
          'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
        ),
        v.metadata({ examples: ['GB'] }),
      ),
      country_code_iso3: v.pipe(
        v.pipe(v.string(), v.regex(/[A-Z]{3}/)),
        v.description(
          'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
        ),
        v.metadata({ examples: ['GBR'] }),
      ),
      country_name: v.pipe(
        v.string(),
        v.description('The full name of the country that `number` is registered in.'),
        v.metadata({ examples: ['United Kingdom'] }),
      ),
      country_prefix: v.pipe(
        v.string(),
        v.description('The numeric prefix for the country that `number` is registered in.'),
        v.metadata({ examples: ['44'] }),
      ),
      current_carrier: v.optional(NiCurrentCarrierPropertiesSchema),
      international_format_number: v.pipe(
        v.string(),
        v.description('The `number` in your request in international format.'),
        v.metadata({ examples: ['447700900000'] }),
      ),
      lookup_outcome: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1), v.literal(2)]),
          v.description(
            'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n--- | ---\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      lookup_outcome_message: v.optional(
        v.pipe(
          v.string(),
          v.description('Shows if all information about a phone number has been returned.'),
          v.metadata({ examples: ['Success'] }),
        ),
      ),
      national_format_number: v.pipe(
        v.string(),
        v.description(
          'The `number` in your request in the format used by the country the number belongs to.',
        ),
        v.metadata({ examples: ['07700 900000'] }),
      ),
      original_carrier: v.optional(NiInitialCarrierPropertiesSchema),
      ported: v.optional(
        v.pipe(
          v.nullable(
            v.picklist([
              'unknown',
              'ported',
              'not_ported',
              'assumed_not_ported',
              'assumed_ported',
              'null',
            ]),
          ),
          v.description(
            'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
          ),
          v.metadata({ examples: ['not_ported'] }),
        ),
      ),
      reachable: v.optional(
        v.pipe(
          v.nullable(
            v.picklist([
              'unknown',
              'reachable',
              'undeliverable',
              'absent',
              'bad_number',
              'blacklisted',
              'null',
            ]),
          ),
          v.description('Can you call `number` now. This is applicable to mobile numbers only.'),
          v.metadata({ examples: ['reachable'] }),
        ),
      ),
      refund_price: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
          ),
          v.metadata({ examples: ['0.01500000'] }),
        ),
      ),
      remaining_balance: v.optional(
        v.pipe(
          v.string(),
          v.description('Your account balance in EUR after this request.'),
          v.metadata({ examples: ['1.23456789'] }),
        ),
      ),
      request_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(40)),
        v.description(
          'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
        ),
        v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      ),
      request_price: v.optional(
        v.pipe(
          v.string(),
          v.description('The amount in EUR charged to your account.'),
          v.metadata({ examples: ['0.04000000'] }),
        ),
      ),
      roaming: v.optional(v.pipe(v.literal('unknown'), v.metadata({ examples: ['unknown'] }))),
      status: NiStandardAdvancedStatusSchema,
      status_message: v.pipe(
        v.string(),
        v.description('The status description of your request.'),
        v.metadata({ examples: ['Success'] }),
      ),
      valid_number: v.optional(
        v.pipe(
          v.picklist(['unknown', 'valid', 'not_valid', 'inferred', 'inferred_not_valid']),
          v.description(
            'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
          ),
          v.metadata({ examples: ['valid'] }),
        ),
      ),
    }),
    v.description('Unknown Roaming'),
  ),
  v.metadata({ ref: 'niResponseJsonAdvancedRoamingUnknown' }),
)

export type NiResponseJsonAdvancedRoamingUnknown = v.InferOutput<
  typeof NiResponseJsonAdvancedRoamingUnknownSchema
>

export const NiResponseJsonAdvancedSyncSchema = v.pipe(
  v.pipe(
    v.object({
      caller_identity: v.optional(NiCallerIdentitySchema),
      country_code: v.pipe(
        v.pipe(v.string(), v.regex(/[A-Z]{2}/)),
        v.description(
          'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
        ),
        v.metadata({ examples: ['GB'] }),
      ),
      country_code_iso3: v.pipe(
        v.pipe(v.string(), v.regex(/[A-Z]{3}/)),
        v.description(
          'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
        ),
        v.metadata({ examples: ['GBR'] }),
      ),
      country_name: v.pipe(
        v.string(),
        v.description('The full name of the country that `number` is registered in.'),
        v.metadata({ examples: ['United Kingdom'] }),
      ),
      country_prefix: v.pipe(
        v.string(),
        v.description('The numeric prefix for the country that `number` is registered in.'),
        v.metadata({ examples: ['44'] }),
      ),
      current_carrier: v.optional(NiCurrentCarrierPropertiesSchema),
      international_format_number: v.pipe(
        v.string(),
        v.description('The `number` in your request in international format.'),
        v.metadata({ examples: ['447700900000'] }),
      ),
      lookup_outcome: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1), v.literal(2)]),
          v.description(
            'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n--- | ---\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      lookup_outcome_message: v.optional(
        v.pipe(
          v.string(),
          v.description('Shows if all information about a phone number has been returned.'),
          v.metadata({ examples: ['Success'] }),
        ),
      ),
      national_format_number: v.pipe(
        v.string(),
        v.description(
          'The `number` in your request in the format used by the country the number belongs to.',
        ),
        v.metadata({ examples: ['07700 900000'] }),
      ),
      original_carrier: v.optional(NiInitialCarrierPropertiesSchema),
      ported: v.optional(
        v.pipe(
          v.nullable(
            v.picklist([
              'unknown',
              'ported',
              'not_ported',
              'assumed_not_ported',
              'assumed_ported',
              'null',
            ]),
          ),
          v.description(
            'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
          ),
          v.metadata({ examples: ['not_ported'] }),
        ),
      ),
      reachable: v.optional(
        v.pipe(
          v.nullable(
            v.picklist([
              'unknown',
              'reachable',
              'undeliverable',
              'absent',
              'bad_number',
              'blacklisted',
              'null',
            ]),
          ),
          v.description('Can you call `number` now. This is applicable to mobile numbers only.'),
          v.metadata({ examples: ['reachable'] }),
        ),
      ),
      real_time_data: v.optional(NiRealtimeDataSchema),
      refund_price: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
          ),
          v.metadata({ examples: ['0.01500000'] }),
        ),
      ),
      remaining_balance: v.optional(
        v.pipe(
          v.string(),
          v.description('Your account balance in EUR after this request.'),
          v.metadata({ examples: ['1.23456789'] }),
        ),
      ),
      request_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(40)),
        v.description(
          'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
        ),
        v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      ),
      request_price: v.optional(
        v.pipe(
          v.string(),
          v.description('The amount in EUR charged to your account.'),
          v.metadata({ examples: ['0.04000000'] }),
        ),
      ),
      roaming: v.optional(NiRoamingSchema),
      status: NiStandardAdvancedStatusSchema,
      status_message: v.pipe(
        v.string(),
        v.description('The status description of your request.'),
        v.metadata({ examples: ['Success'] }),
      ),
      valid_number: v.optional(
        v.pipe(
          v.picklist(['unknown', 'valid', 'not_valid', 'inferred', 'inferred_not_valid']),
          v.description(
            'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
          ),
          v.metadata({ examples: ['valid'] }),
        ),
      ),
    }),
    v.description('Advanced Response (sync)'),
  ),
  v.metadata({ ref: 'niResponseJsonAdvancedSync' }),
)

export type NiResponseJsonAdvancedSync = v.InferOutput<typeof NiResponseJsonAdvancedSyncSchema>

export const NiResponseJsonBasicSchema = v.pipe(
  v.partial(
    v.object({
      country_code: v.pipe(
        v.pipe(v.string(), v.regex(/[A-Z]{2}/)),
        v.description(
          'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
        ),
        v.metadata({ examples: ['GB'] }),
      ),
      country_code_iso3: v.pipe(
        v.pipe(v.string(), v.regex(/[A-Z]{3}/)),
        v.description(
          'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
        ),
        v.metadata({ examples: ['GBR'] }),
      ),
      country_name: v.pipe(
        v.string(),
        v.description('The full name of the country that `number` is registered in.'),
        v.metadata({ examples: ['United Kingdom'] }),
      ),
      country_prefix: v.pipe(
        v.string(),
        v.description('The numeric prefix for the country that `number` is registered in.'),
        v.metadata({ examples: ['44'] }),
      ),
      international_format_number: v.pipe(
        v.string(),
        v.description('The `number` in your request in international format.'),
        v.metadata({ examples: ['447700900000'] }),
      ),
      national_format_number: v.pipe(
        v.string(),
        v.description(
          'The `number` in your request in the format used by the country the number belongs to.',
        ),
        v.metadata({ examples: ['07700 900000'] }),
      ),
      request_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(40)),
        v.description(
          'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
        ),
        v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      ),
      status: NiBasicStatusSchema,
      status_message: v.pipe(
        v.string(),
        v.description('The status description of your request.'),
        v.metadata({ examples: ['Success'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'niResponseJsonBasic' }),
)

export type NiResponseJsonBasic = v.InferOutput<typeof NiResponseJsonBasicSchema>

export const NiResponseJsonStandardSchema = v.pipe(
  v.pipe(
    v.intersect([
      NiResponseJsonBasicSchema,
      v.partial(
        v.object({
          caller_identity: NiCallerIdentitySchema,
          caller_name: v.pipe(
            v.string(),
            v.description(
              'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
            ),
            v.metadata({ examples: ['John Smith'] }),
          ),
          caller_type: v.pipe(
            v.picklist(['business', 'consumer', 'unknown']),
            v.description(
              'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
            ),
            v.metadata({ examples: ['consumer'] }),
          ),
          current_carrier: v.nullable(NiCurrentCarrierPropertiesSchema),
          first_name: v.pipe(
            v.string(),
            v.description(
              'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
            ),
            v.metadata({ examples: ['John'] }),
          ),
          last_name: v.pipe(
            v.string(),
            v.description(
              'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
            ),
            v.metadata({ examples: ['Smith'] }),
          ),
          original_carrier: NiInitialCarrierPropertiesSchema,
          ported: v.pipe(
            v.nullable(
              v.picklist([
                'unknown',
                'ported',
                'not_ported',
                'assumed_not_ported',
                'assumed_ported',
                'null',
              ]),
            ),
            v.description(
              'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
            ),
            v.metadata({ examples: ['not_ported'] }),
          ),
          refund_price: v.pipe(
            v.string(),
            v.description(
              'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
            ),
            v.metadata({ examples: ['0.01500000'] }),
          ),
          remaining_balance: v.pipe(
            v.string(),
            v.description('Your account balance in EUR after this request.'),
            v.metadata({ examples: ['1.23456789'] }),
          ),
          request_price: v.pipe(
            v.string(),
            v.description('The amount in EUR charged to your account.'),
            v.metadata({ examples: ['0.04000000'] }),
          ),
        }),
      ),
    ]),
    v.description('Standard Response'),
  ),
  v.metadata({ ref: 'niResponseJsonStandard' }),
)

export type NiResponseJsonStandard = v.InferOutput<typeof NiResponseJsonStandardSchema>

export const NiResponseJsonStandardRoamingUnknownSchema = v.pipe(
  v.pipe(
    v.intersect([
      NiResponseJsonBasicSchema,
      v.partial(
        v.object({
          caller_identity: NiCallerIdentitySchema,
          caller_name: v.pipe(
            v.string(),
            v.description(
              'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
            ),
            v.metadata({ examples: ['John Smith'] }),
          ),
          caller_type: v.pipe(
            v.picklist(['business', 'consumer', 'unknown']),
            v.description(
              'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
            ),
            v.metadata({ examples: ['consumer'] }),
          ),
          current_carrier: v.nullable(NiCurrentCarrierPropertiesSchema),
          first_name: v.pipe(
            v.string(),
            v.description(
              'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
            ),
            v.metadata({ examples: ['John'] }),
          ),
          last_name: v.pipe(
            v.string(),
            v.description(
              'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
            ),
            v.metadata({ examples: ['Smith'] }),
          ),
          original_carrier: NiInitialCarrierPropertiesSchema,
          ported: v.pipe(
            v.nullable(
              v.picklist([
                'unknown',
                'ported',
                'not_ported',
                'assumed_not_ported',
                'assumed_ported',
                'null',
              ]),
            ),
            v.description(
              'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
            ),
            v.metadata({ examples: ['not_ported'] }),
          ),
          refund_price: v.pipe(
            v.string(),
            v.description(
              'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
            ),
            v.metadata({ examples: ['0.01500000'] }),
          ),
          remaining_balance: v.pipe(
            v.string(),
            v.description('Your account balance in EUR after this request.'),
            v.metadata({ examples: ['1.23456789'] }),
          ),
          request_price: v.pipe(
            v.string(),
            v.description('The amount in EUR charged to your account.'),
            v.metadata({ examples: ['0.04000000'] }),
          ),
        }),
      ),
    ]),
    v.description('Unknown Roaming'),
  ),
  v.metadata({ ref: 'niResponseJsonStandardRoamingUnknown' }),
)

export type NiResponseJsonStandardRoamingUnknown = v.InferOutput<
  typeof NiResponseJsonStandardRoamingUnknownSchema
>

export const NiResponseXmlAdvancedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        caller_identity: v.pipe(
          v.partial(
            v.object({
              'caller-name': v.pipe(
                v.string(),
                v.description(
                  'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
                ),
                v.metadata({ examples: ['John Smith'] }),
              ),
              'caller-type': v.pipe(
                v.picklist(['business', 'consumer', 'unknown']),
                v.description(
                  'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
                ),
                v.metadata({ examples: ['consumer'] }),
              ),
              'first-name': v.pipe(
                v.string(),
                v.description(
                  'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
                ),
                v.metadata({ examples: ['John'] }),
              ),
              'last-name': v.pipe(
                v.string(),
                v.description(
                  'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
                ),
                v.metadata({ examples: ['Smith'] }),
              ),
            }),
          ),
          v.description(
            'Contains details of the number owner, if `cnam` was set to `true` in the request.',
          ),
        ),
        caller_name: v.pipe(
          v.string(),
          v.description(
            'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
          ),
          v.metadata({ examples: ['John Smith'] }),
        ),
        caller_type: v.pipe(
          v.picklist(['business', 'consumer', 'unknown']),
          v.description(
            'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
          ),
          v.metadata({ examples: ['consumer'] }),
        ),
        current_carrier: NiCurrentCarrierPropertiesSchema,
        error: v.pipe(
          v.partial(
            v.object({
              code: v.pipe(
                v.string(),
                v.description('The status code'),
                v.metadata({ examples: [0] }),
              ),
              status_text: v.pipe(
                v.string(),
                v.description('The status description of your request.'),
                v.metadata({ examples: ['Success'] }),
              ),
            }),
          ),
          v.description('The error code and status of your request'),
        ),
        firs_name: v.pipe(
          v.string(),
          v.description(
            'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
          ),
          v.metadata({ examples: ['John'] }),
        ),
        international_format_number: v.pipe(
          v.string(),
          v.description('The `number` in your request in international format.'),
          v.metadata({ examples: ['447700900000'] }),
        ),
        ip_warnings: v.pipe(
          v.nullable(v.string()),
          v.description('This property is deprecated and can safely be ignored.'),
          v.metadata({ examples: ['unknown'] }),
        ),
        last_name: v.pipe(
          v.string(),
          v.description(
            'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
          ),
          v.metadata({ examples: ['Smith'] }),
        ),
        local_number: v.pipe(
          v.partial(
            v.object({
              country_code: v.pipe(
                v.pipe(v.string(), v.regex(/[A-Z]{2}/)),
                v.description(
                  'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
                ),
                v.metadata({ examples: ['GB'] }),
              ),
              country_code_iso3: v.pipe(
                v.pipe(v.string(), v.regex(/[A-Z]{3}/)),
                v.description(
                  'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
                ),
                v.metadata({ examples: ['GBR'] }),
              ),
              country_name: v.pipe(
                v.string(),
                v.description('The full name of the country that `number` is registered in.'),
                v.metadata({ examples: ['United Kingdom'] }),
              ),
              country_prefix: v.pipe(
                v.string(),
                v.description('The numeric prefix for the country that `number` is registered in.'),
                v.metadata({ examples: ['44'] }),
              ),
              number: v.pipe(
                v.string(),
                v.description(
                  'The `number` in your request in the format used by the country the number belongs to.',
                ),
                v.metadata({ examples: ['07700 900000'] }),
              ),
            }),
          ),
          v.description(
            'An object containing the `number` in your request in the format used by the country the number belongs to.',
          ),
        ),
        lookup_outcome: v.pipe(
          v.partial(
            v.object({
              code: v.pipe(
                v.union([v.literal(0), v.literal(1), v.literal(2)]),
                v.description(
                  'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n-- | --\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
                ),
                v.metadata({ examples: ['0'] }),
              ),
              lookup_outcome_message: v.pipe(
                v.string(),
                v.description('Shows if all information about a phone number has been returned.'),
                v.metadata({ examples: ['Success'] }),
              ),
            }),
          ),
          v.description(
            'An object indicating whether all information about a phone number has been returned.',
          ),
        ),
        original_carrier: NiInitialCarrierPropertiesSchema,
        ported: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                ported_message: v.pipe(
                  v.picklist([
                    'unknown',
                    'ported',
                    'not_ported',
                    'assumed_not_ported',
                    'assumed_ported',
                  ]),
                  v.description(
                    'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
                  ),
                  v.metadata({ examples: ['not_ported'] }),
                ),
              }),
            ),
          ),
          v.description(
            'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
          ),
        ),
        reachable: v.pipe(
          v.nullable(
            v.picklist([
              'unknown',
              'reachable',
              'undeliverable',
              'absent',
              'bad_number',
              'blacklisted',
              'null',
            ]),
          ),
          v.description('Can you call `number` now. This is applicable to mobile numbers only.'),
          v.metadata({ examples: ['reachable'] }),
        ),
        remaining_balance: v.pipe(
          v.string(),
          v.description('Your account balance in EUR after this request.'),
          v.metadata({ examples: ['1.23456789'] }),
        ),
        request_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(40)),
          v.description(
            'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
          ),
          v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
        ),
        request_price: v.pipe(
          v.string(),
          v.description(
            'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
          ),
          v.metadata({ examples: ['0.01500000'] }),
        ),
        roaming: NiRoamingSchema,
        valid_number: v.pipe(
          v.picklist(['unknown', 'valid', 'not_valid', 'inferred_not_valid']),
          v.description(
            'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
          ),
          v.metadata({ examples: ['valid'] }),
        ),
      }),
    ),
    v.description('Advanced'),
  ),
  v.metadata({ ref: 'niResponseXmlAdvanced' }),
)

export type NiResponseXmlAdvanced = v.InferOutput<typeof NiResponseXmlAdvancedSchema>

export const NiResponseXmlBasicSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.partial(
            v.object({
              code: v.pipe(
                v.string(),
                v.description('The status code'),
                v.metadata({ examples: [0] }),
              ),
              status_text: v.pipe(
                v.string(),
                v.description('The status description of your request.'),
                v.metadata({ examples: ['Success'] }),
              ),
            }),
          ),
          v.description('The error code and status of your request'),
        ),
        international_format_number: v.pipe(
          v.string(),
          v.description('The `number` in your request in international format.'),
          v.metadata({ examples: ['447700900000'] }),
        ),
        local_number: v.pipe(
          v.partial(
            v.object({
              country_code: v.pipe(
                v.pipe(v.string(), v.regex(/[A-Z]{2}/)),
                v.description(
                  'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
                ),
                v.metadata({ examples: ['GB'] }),
              ),
              country_code_iso3: v.pipe(
                v.pipe(v.string(), v.regex(/[A-Z]{3}/)),
                v.description(
                  'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
                ),
                v.metadata({ examples: ['GBR'] }),
              ),
              country_name: v.pipe(
                v.string(),
                v.description('The full name of the country that `number` is registered in.'),
                v.metadata({ examples: ['United Kingdom'] }),
              ),
              country_prefix: v.pipe(
                v.string(),
                v.description('The numeric prefix for the country that `number` is registered in.'),
                v.metadata({ examples: ['44'] }),
              ),
              number: v.pipe(
                v.string(),
                v.description(
                  'The `number` in your request in the format used by the country the number belongs to.',
                ),
                v.metadata({ examples: ['07700 900000'] }),
              ),
            }),
          ),
          v.description(
            'An object containing the `number` in your request in the format used by the country the number belongs to.',
          ),
        ),
        request_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(40)),
          v.description(
            'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
          ),
          v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
        ),
      }),
    ),
    v.description('Basic'),
  ),
  v.metadata({ ref: 'niResponseXmlBasic' }),
)

export type NiResponseXmlBasic = v.InferOutput<typeof NiResponseXmlBasicSchema>

export const NiResponseXmlStandardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        caller_identity: v.pipe(
          v.partial(
            v.object({
              'caller-name': v.pipe(
                v.string(),
                v.description(
                  'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
                ),
                v.metadata({ examples: ['John Smith'] }),
              ),
              'caller-type': v.pipe(
                v.picklist(['business', 'consumer', 'unknown']),
                v.description(
                  'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
                ),
                v.metadata({ examples: ['consumer'] }),
              ),
              caller_name: v.pipe(
                v.string(),
                v.description(
                  'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
                ),
                v.metadata({ examples: ['John Smith'] }),
              ),
              caller_type: v.pipe(
                v.picklist(['business', 'consumer', 'unknown']),
                v.description(
                  'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
                ),
                v.metadata({ examples: ['consumer'] }),
              ),
              firs_name: v.pipe(
                v.string(),
                v.description(
                  'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
                ),
                v.metadata({ examples: ['John'] }),
              ),
              'first-name': v.pipe(
                v.string(),
                v.description(
                  'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
                ),
                v.metadata({ examples: ['John'] }),
              ),
              'last-name': v.pipe(
                v.string(),
                v.description(
                  'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
                ),
                v.metadata({ examples: ['Smith'] }),
              ),
              last_name: v.pipe(
                v.string(),
                v.description(
                  'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
                ),
                v.metadata({ examples: ['Smith'] }),
              ),
            }),
          ),
          v.description(
            'Contains details of the number owner, if `cnam` was set to `true` in the request.',
          ),
        ),
        current_carrier: v.nullable(NiCurrentCarrierPropertiesSchema),
        error: v.pipe(
          v.partial(
            v.object({
              code: v.pipe(
                v.string(),
                v.description('The status code'),
                v.metadata({ examples: [0] }),
              ),
              status_text: v.pipe(
                v.string(),
                v.description('The status description of your request.'),
                v.metadata({ examples: ['Success'] }),
              ),
            }),
          ),
          v.description('The error code and status of your request'),
        ),
        international_format_number: v.pipe(
          v.string(),
          v.description('The `number` in your request in international format.'),
          v.metadata({ examples: ['447700900000'] }),
        ),
        local_number: v.pipe(
          v.partial(
            v.object({
              country_code: v.pipe(
                v.pipe(v.string(), v.regex(/[A-Z]{2}/)),
                v.description(
                  'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
                ),
                v.metadata({ examples: ['GB'] }),
              ),
              country_code_iso3: v.pipe(
                v.pipe(v.string(), v.regex(/[A-Z]{3}/)),
                v.description(
                  'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
                ),
                v.metadata({ examples: ['GBR'] }),
              ),
              country_name: v.pipe(
                v.string(),
                v.description('The full name of the country that `number` is registered in.'),
                v.metadata({ examples: ['United Kingdom'] }),
              ),
              country_prefix: v.pipe(
                v.string(),
                v.description('The numeric prefix for the country that `number` is registered in.'),
                v.metadata({ examples: ['44'] }),
              ),
              number: v.pipe(
                v.string(),
                v.description(
                  'The `number` in your request in the format used by the country the number belongs to.',
                ),
                v.metadata({ examples: ['07700 900000'] }),
              ),
            }),
          ),
          v.description(
            'An object containing the `number` in your request in the format used by the country the number belongs to.',
          ),
        ),
        original_carrier: NiInitialCarrierPropertiesSchema,
        ported: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                ported_message: v.pipe(
                  v.picklist([
                    'unknown',
                    'ported',
                    'not_ported',
                    'assumed_not_ported',
                    'assumed_ported',
                  ]),
                  v.description(
                    'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
                  ),
                  v.metadata({ examples: ['not_ported'] }),
                ),
              }),
            ),
          ),
          v.description(
            'If the user has changed carrier for number. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported',
          ),
        ),
        remaining_balance: v.pipe(
          v.string(),
          v.description('Your account balance in EUR after this request.'),
          v.metadata({ examples: ['1.23456789'] }),
        ),
        request_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(40)),
          v.description(
            'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
          ),
          v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
        ),
        request_price: v.pipe(
          v.string(),
          v.description(
            'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
          ),
          v.metadata({ examples: ['0.01500000'] }),
        ),
      }),
    ),
    v.description('Standard'),
  ),
  v.metadata({ ref: 'niResponseXmlStandard' }),
)

export type NiResponseXmlStandard = v.InferOutput<typeof NiResponseXmlStandardSchema>

export const CallbackParamsSchema = resolver(v.string())
export const CnamParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const CountryParamsSchema = resolver(v.pipe(v.string(), v.regex(/[A-Z]{2}/)))
export const FormatParamsSchema = resolver(v.picklist(['json', 'xml']))
export const IpParamsSchema = resolver(v.string())
export const NumberParamsSchema = resolver(v.pipe(v.string(), v.regex(/^[0-9-+\(\)\s]*$/)))
export const RealTimeDataParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)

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
