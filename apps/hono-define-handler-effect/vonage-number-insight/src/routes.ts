import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const NiAsyncResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  name: Schema.String,
  tag: Schema.optionalKey(Schema.String),
})

export type NiAsyncResponse = Schema.Schema.Type<typeof NiAsyncResponseSchema>

export const NiBasicStatusSchema = Schema.Literals([0, 1, 3, 4, 5, 9]).annotate({
  description:
    'Code | Text\n-- | --\n0 | Success - request accepted for delivery by .\n1 | Busy - you have made more requests in the last second than are permitted by your account. Please retry.\n3 | Invalid - your request is incomplete and missing some mandatory parameters.\n4 | Invalid credentials - the _api_key_ or _api_secret_ you supplied is either not valid or has been disabled.\n5 | Internal Error - the format of the recipient address is not valid.\n9 | Partner quota exceeded - your account does not have sufficient credit to process this request.\n',
  jsonSchemaExamples: [0],
})

export type NiBasicStatus = Schema.Schema.Type<typeof NiBasicStatusSchema>

export const NiCallerIdentitySchema = Schema.Struct({
  caller_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
      jsonSchemaExamples: ['John Smith'],
    }),
  ),
  caller_type: Schema.optionalKey(
    Schema.Literals(['business', 'consumer', 'unknown']).annotate({
      description:
        'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
      jsonSchemaExamples: ['consumer'],
    }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
      jsonSchemaExamples: ['John'],
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
      jsonSchemaExamples: ['Smith'],
    }),
  ),
}).annotate({ description: 'Information about the network `number` is currently connected to.' })

export type NiCallerIdentity = Schema.Schema.Type<typeof NiCallerIdentitySchema>

export const NiCurrentCarrierPropertiesSchema = Schema.NullOr(
  Schema.Struct({
    country: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The country that `number` is associated with. This is in ISO 3166-1 alpha-2   format.',
        jsonSchemaExamples: ['GB'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The full name of the carrier that `number` is associated with.',
        jsonSchemaExamples: ['Acme Inc'],
      }),
    ),
    network_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The [https://en.wikipedia.org/wiki/Mobile_country_code](https://en.wikipedia.org/wiki/Mobile_country_code) for the carrier`number` is associated with. Unreal numbers are marked as`null` and the request is rejected altogether if the number is impossible according to the [E.164](https://en.wikipedia.org/wiki/E.164) guidelines.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    network_type: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'mobile',
          'landline',
          'landline_premium',
          'landline_tollfree',
          'virtual',
          'unknown',
          'pager',
          'null',
        ]),
      ).annotate({
        description: 'The type of network that `number` is associated with.',
        jsonSchemaExamples: ['mobile'],
      }),
    ),
  }),
).annotate({ description: 'Information about the network `number` is currently connected to.' })

export type NiCurrentCarrierProperties = Schema.Schema.Type<typeof NiCurrentCarrierPropertiesSchema>

export const NiInitialCarrierPropertiesSchema = Schema.NullOr(
  Schema.Struct({
    country: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The country that `number` is associated with. This is in ISO 3166-1 alpha-2   format.',
        jsonSchemaExamples: ['GB'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The full name of the carrier that `number` is associated with.',
        jsonSchemaExamples: ['Acme Inc'],
      }),
    ),
    network_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The [https://en.wikipedia.org/wiki/Mobile_country_code](https://en.wikipedia.org/wiki/Mobile_country_code) for the carrier`number` is associated with. Unreal numbers are marked as`null` and the request is rejected altogether if the number is impossible according to the [E.164](https://en.wikipedia.org/wiki/E.164) guidelines.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    network_type: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'mobile',
          'landline',
          'landline_premium',
          'landline_tollfree',
          'virtual',
          'unknown',
          'pager',
          'null',
        ]),
      ).annotate({
        description: 'The type of network that `number` is associated with.',
        jsonSchemaExamples: ['mobile'],
      }),
    ),
  }),
).annotate({ description: 'Information about the network `number` was initially connected to.' })

export type NiInitialCarrierProperties = Schema.Schema.Type<typeof NiInitialCarrierPropertiesSchema>

export const NiRealtimeDataSchema = Schema.NullOr(
  Schema.Struct({
    active_status: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Whether the end-user's phone number is active within an operator's `network`. Can be `active`, `inactive` or null.",
        jsonSchemaExamples: ['true'],
      }),
    ),
    handset_status: Schema.optionalKey(
      Schema.String.annotate({
        description: "Whether the end-user's handset is turned on or off.",
        jsonSchemaExamples: ['On'],
      }),
    ),
  }),
).annotate({ description: 'Real time data about the `number`' })

export type NiRealtimeData = Schema.Schema.Type<typeof NiRealtimeDataSchema>

export const NiStandardAdvancedStatusSchema = Schema.Literals([
  0, 1, 3, 4, 5, 9, 19, 43, 44, 45, 999,
]).annotate({
  description:
    'Code | Text\n-- | --\n0 | Success - request accepted for delivery by .\n1 | Busy - you have made more requests in the last second than are permitted by your account. Please retry.\n3 | Invalid - your request is incomplete and missing some mandatory parameters.\n4 | Invalid credentials - the _api_key_ or _api_secret_ you supplied is either not valid or has been disabled.\n5 | Internal Error - the format of the recipient address is not valid.\n9 | Partner quota exceeded - your account does not have sufficient credit to process this request.\n19 | Facility Not Allowed - your request makes use of a facility that is not enabled on your account.\n43, 44, 45 | Live mobile lookup not returned. Not all return parameters are available.\n999 | Request unparseable.\n',
  jsonSchemaExamples: [0],
})

export type NiStandardAdvancedStatus = Schema.Schema.Type<typeof NiStandardAdvancedStatusSchema>

export const NiResponseAsyncSchema = Schema.Struct({
  error_text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status description of your request. Note: This field is equivalent to `status_message` field in the other endpoints',
      jsonSchemaExamples: ['Success'],
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `number` in your request',
      jsonSchemaExamples: ['447700900000'],
    }),
  ),
  remaining_balance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Your account balance in EUR after this request.',
      jsonSchemaExamples: ['1.23456789'],
    }),
  ),
  request_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
      jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    }),
  ),
  request_price: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
      jsonSchemaExamples: ['0.01500000'],
    }),
  ),
  status: Schema.optionalKey(NiStandardAdvancedStatusSchema),
})

export type NiResponseAsync = Schema.Schema.Type<typeof NiResponseAsyncSchema>

export const NiRoamingSchema = Schema.NullOr(
  Schema.Struct({
    roaming_country_code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If `number` is `roaming`, this is the [code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country `number` is roaming in.',
        jsonSchemaExamples: ['US'],
      }),
    ),
    roaming_network_code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If `number` is `roaming`, this is the id of the carrier network `number` is roaming in.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    roaming_network_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If `number` is `roaming`, this is the name of the carrier network `number` is roaming in.',
        jsonSchemaExamples: ['Acme Inc'],
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['roaming', 'not_roaming']).annotate({
        description: 'Is `number` outside its home carrier network.',
        jsonSchemaExamples: ['roaming'],
      }),
    ),
  }),
).annotate({
  description:
    'Information about the roaming status for `number`. This is applicable to mobile numbers only. If unknown, this may return a string of `unknown` instead of an object.',
})

export type NiRoaming = Schema.Schema.Type<typeof NiRoamingSchema>

export const NiResponseJsonAdvancedAsyncSchema = Schema.Struct({
  caller_identity: Schema.optionalKey(NiCallerIdentitySchema),
  country_code: Schema.String.check(Schema.isPattern(/[A-Z]{2}/)).annotate({
    description:
      'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    jsonSchemaExamples: ['GB'],
  }),
  country_code_iso3: Schema.String.check(Schema.isPattern(/[A-Z]{3}/)).annotate({
    description:
      'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
    jsonSchemaExamples: ['GBR'],
  }),
  country_name: Schema.String.annotate({
    description: 'The full name of the country that `number` is registered in.',
    jsonSchemaExamples: ['United Kingdom'],
  }),
  country_prefix: Schema.String.annotate({
    description: 'The numeric prefix for the country that `number` is registered in.',
    jsonSchemaExamples: ['44'],
  }),
  current_carrier: Schema.optionalKey(NiCurrentCarrierPropertiesSchema),
  international_format_number: Schema.String.annotate({
    description: 'The `number` in your request in international format.',
    jsonSchemaExamples: ['447700900000'],
  }),
  lookup_outcome: Schema.optionalKey(
    Schema.Literals([0, 1, 2]).annotate({
      description:
        'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n--- | ---\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
      jsonSchemaExamples: [0],
    }),
  ),
  lookup_outcome_message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Shows if all information about a phone number has been returned.',
      jsonSchemaExamples: ['Success'],
    }),
  ),
  national_format_number: Schema.String.annotate({
    description:
      'The `number` in your request in the format used by the country the number belongs to.',
    jsonSchemaExamples: ['07700 900000'],
  }),
  original_carrier: Schema.optionalKey(NiInitialCarrierPropertiesSchema),
  ported: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'unknown',
        'ported',
        'not_ported',
        'assumed_not_ported',
        'assumed_ported',
        'null',
      ]),
    ).annotate({
      description:
        'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
      jsonSchemaExamples: ['not_ported'],
    }),
  ),
  reachable: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'unknown',
        'reachable',
        'undeliverable',
        'absent',
        'bad_number',
        'blacklisted',
        'null',
      ]),
    ).annotate({
      description: 'Can you call `number` now. This is applicable to mobile numbers only.',
      jsonSchemaExamples: ['reachable'],
    }),
  ),
  refund_price: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
      jsonSchemaExamples: ['0.01500000'],
    }),
  ),
  remaining_balance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Your account balance in EUR after this request.',
      jsonSchemaExamples: ['1.23456789'],
    }),
  ),
  request_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({
    description:
      'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
    jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
  }),
  request_price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The amount in EUR charged to your account.',
      jsonSchemaExamples: ['0.04000000'],
    }),
  ),
  roaming: Schema.optionalKey(NiRoamingSchema),
  status: NiStandardAdvancedStatusSchema,
  status_message: Schema.String.annotate({
    description: 'The status description of your request.',
    jsonSchemaExamples: ['Success'],
  }),
  valid_number: Schema.optionalKey(
    Schema.Literals(['unknown', 'valid', 'not_valid', 'inferred', 'inferred_not_valid']).annotate({
      description:
        'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
      jsonSchemaExamples: ['valid'],
    }),
  ),
}).annotate({ description: 'Advanced Response (Async)' })

export type NiResponseJsonAdvancedAsync = Schema.Schema.Type<
  typeof NiResponseJsonAdvancedAsyncSchema
>

export const NiResponseJsonAdvancedRoamingUnknownSchema = Schema.Struct({
  caller_identity: Schema.optionalKey(NiCallerIdentitySchema),
  country_code: Schema.String.check(Schema.isPattern(/[A-Z]{2}/)).annotate({
    description:
      'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    jsonSchemaExamples: ['GB'],
  }),
  country_code_iso3: Schema.String.check(Schema.isPattern(/[A-Z]{3}/)).annotate({
    description:
      'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
    jsonSchemaExamples: ['GBR'],
  }),
  country_name: Schema.String.annotate({
    description: 'The full name of the country that `number` is registered in.',
    jsonSchemaExamples: ['United Kingdom'],
  }),
  country_prefix: Schema.String.annotate({
    description: 'The numeric prefix for the country that `number` is registered in.',
    jsonSchemaExamples: ['44'],
  }),
  current_carrier: Schema.optionalKey(NiCurrentCarrierPropertiesSchema),
  international_format_number: Schema.String.annotate({
    description: 'The `number` in your request in international format.',
    jsonSchemaExamples: ['447700900000'],
  }),
  lookup_outcome: Schema.optionalKey(
    Schema.Literals([0, 1, 2]).annotate({
      description:
        'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n--- | ---\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
      jsonSchemaExamples: [0],
    }),
  ),
  lookup_outcome_message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Shows if all information about a phone number has been returned.',
      jsonSchemaExamples: ['Success'],
    }),
  ),
  national_format_number: Schema.String.annotate({
    description:
      'The `number` in your request in the format used by the country the number belongs to.',
    jsonSchemaExamples: ['07700 900000'],
  }),
  original_carrier: Schema.optionalKey(NiInitialCarrierPropertiesSchema),
  ported: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'unknown',
        'ported',
        'not_ported',
        'assumed_not_ported',
        'assumed_ported',
        'null',
      ]),
    ).annotate({
      description:
        'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
      jsonSchemaExamples: ['not_ported'],
    }),
  ),
  reachable: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'unknown',
        'reachable',
        'undeliverable',
        'absent',
        'bad_number',
        'blacklisted',
        'null',
      ]),
    ).annotate({
      description: 'Can you call `number` now. This is applicable to mobile numbers only.',
      jsonSchemaExamples: ['reachable'],
    }),
  ),
  refund_price: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
      jsonSchemaExamples: ['0.01500000'],
    }),
  ),
  remaining_balance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Your account balance in EUR after this request.',
      jsonSchemaExamples: ['1.23456789'],
    }),
  ),
  request_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({
    description:
      'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
    jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
  }),
  request_price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The amount in EUR charged to your account.',
      jsonSchemaExamples: ['0.04000000'],
    }),
  ),
  roaming: Schema.optionalKey(
    Schema.Literal('unknown').annotate({ jsonSchemaExamples: ['unknown'] }),
  ),
  status: NiStandardAdvancedStatusSchema,
  status_message: Schema.String.annotate({
    description: 'The status description of your request.',
    jsonSchemaExamples: ['Success'],
  }),
  valid_number: Schema.optionalKey(
    Schema.Literals(['unknown', 'valid', 'not_valid', 'inferred', 'inferred_not_valid']).annotate({
      description:
        'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
      jsonSchemaExamples: ['valid'],
    }),
  ),
}).annotate({ description: 'Unknown Roaming' })

export type NiResponseJsonAdvancedRoamingUnknown = Schema.Schema.Type<
  typeof NiResponseJsonAdvancedRoamingUnknownSchema
>

export const NiResponseJsonAdvancedSyncSchema = Schema.Struct({
  caller_identity: Schema.optionalKey(NiCallerIdentitySchema),
  country_code: Schema.String.check(Schema.isPattern(/[A-Z]{2}/)).annotate({
    description:
      'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    jsonSchemaExamples: ['GB'],
  }),
  country_code_iso3: Schema.String.check(Schema.isPattern(/[A-Z]{3}/)).annotate({
    description:
      'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
    jsonSchemaExamples: ['GBR'],
  }),
  country_name: Schema.String.annotate({
    description: 'The full name of the country that `number` is registered in.',
    jsonSchemaExamples: ['United Kingdom'],
  }),
  country_prefix: Schema.String.annotate({
    description: 'The numeric prefix for the country that `number` is registered in.',
    jsonSchemaExamples: ['44'],
  }),
  current_carrier: Schema.optionalKey(NiCurrentCarrierPropertiesSchema),
  international_format_number: Schema.String.annotate({
    description: 'The `number` in your request in international format.',
    jsonSchemaExamples: ['447700900000'],
  }),
  lookup_outcome: Schema.optionalKey(
    Schema.Literals([0, 1, 2]).annotate({
      description:
        'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n--- | ---\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
      jsonSchemaExamples: [0],
    }),
  ),
  lookup_outcome_message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Shows if all information about a phone number has been returned.',
      jsonSchemaExamples: ['Success'],
    }),
  ),
  national_format_number: Schema.String.annotate({
    description:
      'The `number` in your request in the format used by the country the number belongs to.',
    jsonSchemaExamples: ['07700 900000'],
  }),
  original_carrier: Schema.optionalKey(NiInitialCarrierPropertiesSchema),
  ported: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'unknown',
        'ported',
        'not_ported',
        'assumed_not_ported',
        'assumed_ported',
        'null',
      ]),
    ).annotate({
      description:
        'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
      jsonSchemaExamples: ['not_ported'],
    }),
  ),
  reachable: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'unknown',
        'reachable',
        'undeliverable',
        'absent',
        'bad_number',
        'blacklisted',
        'null',
      ]),
    ).annotate({
      description: 'Can you call `number` now. This is applicable to mobile numbers only.',
      jsonSchemaExamples: ['reachable'],
    }),
  ),
  real_time_data: Schema.optionalKey(NiRealtimeDataSchema),
  refund_price: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
      jsonSchemaExamples: ['0.01500000'],
    }),
  ),
  remaining_balance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Your account balance in EUR after this request.',
      jsonSchemaExamples: ['1.23456789'],
    }),
  ),
  request_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({
    description:
      'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
    jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
  }),
  request_price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The amount in EUR charged to your account.',
      jsonSchemaExamples: ['0.04000000'],
    }),
  ),
  roaming: Schema.optionalKey(NiRoamingSchema),
  status: NiStandardAdvancedStatusSchema,
  status_message: Schema.String.annotate({
    description: 'The status description of your request.',
    jsonSchemaExamples: ['Success'],
  }),
  valid_number: Schema.optionalKey(
    Schema.Literals(['unknown', 'valid', 'not_valid', 'inferred', 'inferred_not_valid']).annotate({
      description:
        'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
      jsonSchemaExamples: ['valid'],
    }),
  ),
}).annotate({ description: 'Advanced Response (sync)' })

export type NiResponseJsonAdvancedSync = Schema.Schema.Type<typeof NiResponseJsonAdvancedSyncSchema>

export const NiResponseJsonBasicSchema = Schema.Struct({
  country_code: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/[A-Z]{2}/)).annotate({
      description:
        'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
      jsonSchemaExamples: ['GB'],
    }),
  ),
  country_code_iso3: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/[A-Z]{3}/)).annotate({
      description:
        'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
      jsonSchemaExamples: ['GBR'],
    }),
  ),
  country_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full name of the country that `number` is registered in.',
      jsonSchemaExamples: ['United Kingdom'],
    }),
  ),
  country_prefix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The numeric prefix for the country that `number` is registered in.',
      jsonSchemaExamples: ['44'],
    }),
  ),
  international_format_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `number` in your request in international format.',
      jsonSchemaExamples: ['447700900000'],
    }),
  ),
  national_format_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `number` in your request in the format used by the country the number belongs to.',
      jsonSchemaExamples: ['07700 900000'],
    }),
  ),
  request_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
      jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    }),
  ),
  status: Schema.optionalKey(NiBasicStatusSchema),
  status_message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status description of your request.',
      jsonSchemaExamples: ['Success'],
    }),
  ),
})

export type NiResponseJsonBasic = Schema.Schema.Type<typeof NiResponseJsonBasicSchema>

export const NiResponseJsonStandardSchema = (() => {
  const M0 = NiResponseJsonBasicSchema
  const M1 = Schema.Struct({
    caller_identity: Schema.optionalKey(NiCallerIdentitySchema),
    caller_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
        jsonSchemaExamples: ['John Smith'],
      }),
    ),
    caller_type: Schema.optionalKey(
      Schema.Literals(['business', 'consumer', 'unknown']).annotate({
        description:
          'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
        jsonSchemaExamples: ['consumer'],
      }),
    ),
    current_carrier: Schema.optionalKey(Schema.NullOr(NiCurrentCarrierPropertiesSchema)),
    first_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
        jsonSchemaExamples: ['John'],
      }),
    ),
    last_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
        jsonSchemaExamples: ['Smith'],
      }),
    ),
    original_carrier: Schema.optionalKey(NiInitialCarrierPropertiesSchema),
    ported: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'unknown',
          'ported',
          'not_ported',
          'assumed_not_ported',
          'assumed_ported',
          'null',
        ]),
      ).annotate({
        description:
          'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
        jsonSchemaExamples: ['not_ported'],
      }),
    ),
    refund_price: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
        jsonSchemaExamples: ['0.01500000'],
      }),
    ),
    remaining_balance: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Your account balance in EUR after this request.',
        jsonSchemaExamples: ['1.23456789'],
      }),
    ),
    request_price: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The amount in EUR charged to your account.',
        jsonSchemaExamples: ['0.04000000'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Standard Response' })

export type NiResponseJsonStandard = Schema.Schema.Type<typeof NiResponseJsonStandardSchema>

export const NiResponseJsonStandardRoamingUnknownSchema = (() => {
  const M0 = NiResponseJsonBasicSchema
  const M1 = Schema.Struct({
    caller_identity: Schema.optionalKey(NiCallerIdentitySchema),
    caller_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
        jsonSchemaExamples: ['John Smith'],
      }),
    ),
    caller_type: Schema.optionalKey(
      Schema.Literals(['business', 'consumer', 'unknown']).annotate({
        description:
          'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
        jsonSchemaExamples: ['consumer'],
      }),
    ),
    current_carrier: Schema.optionalKey(Schema.NullOr(NiCurrentCarrierPropertiesSchema)),
    first_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
        jsonSchemaExamples: ['John'],
      }),
    ),
    last_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
        jsonSchemaExamples: ['Smith'],
      }),
    ),
    original_carrier: Schema.optionalKey(NiInitialCarrierPropertiesSchema),
    ported: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'unknown',
          'ported',
          'not_ported',
          'assumed_not_ported',
          'assumed_ported',
          'null',
        ]),
      ).annotate({
        description:
          'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
        jsonSchemaExamples: ['not_ported'],
      }),
    ),
    refund_price: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
        jsonSchemaExamples: ['0.01500000'],
      }),
    ),
    remaining_balance: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Your account balance in EUR after this request.',
        jsonSchemaExamples: ['1.23456789'],
      }),
    ),
    request_price: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The amount in EUR charged to your account.',
        jsonSchemaExamples: ['0.04000000'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Unknown Roaming' })

export type NiResponseJsonStandardRoamingUnknown = Schema.Schema.Type<
  typeof NiResponseJsonStandardRoamingUnknownSchema
>

export const NiResponseXmlAdvancedSchema = Schema.Struct({
  caller_identity: Schema.optionalKey(
    Schema.Struct({
      'caller-name': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
          jsonSchemaExamples: ['John Smith'],
        }),
      ),
      'caller-type': Schema.optionalKey(
        Schema.Literals(['business', 'consumer', 'unknown']).annotate({
          description:
            'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
          jsonSchemaExamples: ['consumer'],
        }),
      ),
      'first-name': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
          jsonSchemaExamples: ['John'],
        }),
      ),
      'last-name': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
          jsonSchemaExamples: ['Smith'],
        }),
      ),
    }).annotate({
      description:
        'Contains details of the number owner, if `cnam` was set to `true` in the request.',
    }),
  ),
  caller_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
      jsonSchemaExamples: ['John Smith'],
    }),
  ),
  caller_type: Schema.optionalKey(
    Schema.Literals(['business', 'consumer', 'unknown']).annotate({
      description:
        'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
      jsonSchemaExamples: ['consumer'],
    }),
  ),
  current_carrier: Schema.optionalKey(NiCurrentCarrierPropertiesSchema),
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({ description: 'The status code', jsonSchemaExamples: [0] }),
      ),
      status_text: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The status description of your request.',
          jsonSchemaExamples: ['Success'],
        }),
      ),
    }).annotate({ description: 'The error code and status of your request' }),
  ),
  firs_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
      jsonSchemaExamples: ['John'],
    }),
  ),
  international_format_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `number` in your request in international format.',
      jsonSchemaExamples: ['447700900000'],
    }),
  ),
  ip_warnings: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'This property is deprecated and can safely be ignored.',
      jsonSchemaExamples: ['unknown'],
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
      jsonSchemaExamples: ['Smith'],
    }),
  ),
  local_number: Schema.optionalKey(
    Schema.Struct({
      country_code: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/[A-Z]{2}/)).annotate({
          description:
            'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
          jsonSchemaExamples: ['GB'],
        }),
      ),
      country_code_iso3: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/[A-Z]{3}/)).annotate({
          description:
            'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
          jsonSchemaExamples: ['GBR'],
        }),
      ),
      country_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The full name of the country that `number` is registered in.',
          jsonSchemaExamples: ['United Kingdom'],
        }),
      ),
      country_prefix: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The numeric prefix for the country that `number` is registered in.',
          jsonSchemaExamples: ['44'],
        }),
      ),
      number: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The `number` in your request in the format used by the country the number belongs to.',
          jsonSchemaExamples: ['07700 900000'],
        }),
      ),
    }).annotate({
      description:
        'An object containing the `number` in your request in the format used by the country the number belongs to.',
    }),
  ),
  lookup_outcome: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Literals([0, 1, 2]).annotate({
          description:
            'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n-- | --\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
          jsonSchemaExamples: ['0'],
        }),
      ),
      lookup_outcome_message: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Shows if all information about a phone number has been returned.',
          jsonSchemaExamples: ['Success'],
        }),
      ),
    }).annotate({
      description:
        'An object indicating whether all information about a phone number has been returned.',
    }),
  ),
  original_carrier: Schema.optionalKey(NiInitialCarrierPropertiesSchema),
  ported: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        ported_message: Schema.optionalKey(
          Schema.Literals([
            'unknown',
            'ported',
            'not_ported',
            'assumed_not_ported',
            'assumed_ported',
          ]).annotate({
            description:
              'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
            jsonSchemaExamples: ['not_ported'],
          }),
        ),
      }),
    ).annotate({
      description:
        'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
    }),
  ),
  reachable: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'unknown',
        'reachable',
        'undeliverable',
        'absent',
        'bad_number',
        'blacklisted',
        'null',
      ]),
    ).annotate({
      description: 'Can you call `number` now. This is applicable to mobile numbers only.',
      jsonSchemaExamples: ['reachable'],
    }),
  ),
  remaining_balance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Your account balance in EUR after this request.',
      jsonSchemaExamples: ['1.23456789'],
    }),
  ),
  request_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
      jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    }),
  ),
  request_price: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
      jsonSchemaExamples: ['0.01500000'],
    }),
  ),
  roaming: Schema.optionalKey(NiRoamingSchema),
  valid_number: Schema.optionalKey(
    Schema.Literals(['unknown', 'valid', 'not_valid', 'inferred_not_valid']).annotate({
      description:
        'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
      jsonSchemaExamples: ['valid'],
    }),
  ),
}).annotate({ description: 'Advanced' })

export type NiResponseXmlAdvanced = Schema.Schema.Type<typeof NiResponseXmlAdvancedSchema>

export const NiResponseXmlBasicSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({ description: 'The status code', jsonSchemaExamples: [0] }),
      ),
      status_text: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The status description of your request.',
          jsonSchemaExamples: ['Success'],
        }),
      ),
    }).annotate({ description: 'The error code and status of your request' }),
  ),
  international_format_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `number` in your request in international format.',
      jsonSchemaExamples: ['447700900000'],
    }),
  ),
  local_number: Schema.optionalKey(
    Schema.Struct({
      country_code: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/[A-Z]{2}/)).annotate({
          description:
            'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
          jsonSchemaExamples: ['GB'],
        }),
      ),
      country_code_iso3: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/[A-Z]{3}/)).annotate({
          description:
            'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
          jsonSchemaExamples: ['GBR'],
        }),
      ),
      country_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The full name of the country that `number` is registered in.',
          jsonSchemaExamples: ['United Kingdom'],
        }),
      ),
      country_prefix: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The numeric prefix for the country that `number` is registered in.',
          jsonSchemaExamples: ['44'],
        }),
      ),
      number: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The `number` in your request in the format used by the country the number belongs to.',
          jsonSchemaExamples: ['07700 900000'],
        }),
      ),
    }).annotate({
      description:
        'An object containing the `number` in your request in the format used by the country the number belongs to.',
    }),
  ),
  request_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
      jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    }),
  ),
}).annotate({ description: 'Basic' })

export type NiResponseXmlBasic = Schema.Schema.Type<typeof NiResponseXmlBasicSchema>

export const NiResponseXmlStandardSchema = Schema.Struct({
  caller_identity: Schema.optionalKey(
    Schema.Struct({
      'caller-name': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
          jsonSchemaExamples: ['John Smith'],
        }),
      ),
      'caller-type': Schema.optionalKey(
        Schema.Literals(['business', 'consumer', 'unknown']).annotate({
          description:
            'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
          jsonSchemaExamples: ['consumer'],
        }),
      ),
      caller_name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
          jsonSchemaExamples: ['John Smith'],
        }),
      ),
      caller_type: Schema.optionalKey(
        Schema.Literals(['business', 'consumer', 'unknown']).annotate({
          description:
            'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
          jsonSchemaExamples: ['consumer'],
        }),
      ),
      firs_name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
          jsonSchemaExamples: ['John'],
        }),
      ),
      'first-name': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
          jsonSchemaExamples: ['John'],
        }),
      ),
      'last-name': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
          jsonSchemaExamples: ['Smith'],
        }),
      ),
      last_name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
          jsonSchemaExamples: ['Smith'],
        }),
      ),
    }).annotate({
      description:
        'Contains details of the number owner, if `cnam` was set to `true` in the request.',
    }),
  ),
  current_carrier: Schema.optionalKey(Schema.NullOr(NiCurrentCarrierPropertiesSchema)),
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({ description: 'The status code', jsonSchemaExamples: [0] }),
      ),
      status_text: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The status description of your request.',
          jsonSchemaExamples: ['Success'],
        }),
      ),
    }).annotate({ description: 'The error code and status of your request' }),
  ),
  international_format_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `number` in your request in international format.',
      jsonSchemaExamples: ['447700900000'],
    }),
  ),
  local_number: Schema.optionalKey(
    Schema.Struct({
      country_code: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/[A-Z]{2}/)).annotate({
          description:
            'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
          jsonSchemaExamples: ['GB'],
        }),
      ),
      country_code_iso3: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/[A-Z]{3}/)).annotate({
          description:
            'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
          jsonSchemaExamples: ['GBR'],
        }),
      ),
      country_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The full name of the country that `number` is registered in.',
          jsonSchemaExamples: ['United Kingdom'],
        }),
      ),
      country_prefix: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The numeric prefix for the country that `number` is registered in.',
          jsonSchemaExamples: ['44'],
        }),
      ),
      number: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The `number` in your request in the format used by the country the number belongs to.',
          jsonSchemaExamples: ['07700 900000'],
        }),
      ),
    }).annotate({
      description:
        'An object containing the `number` in your request in the format used by the country the number belongs to.',
    }),
  ),
  original_carrier: Schema.optionalKey(NiInitialCarrierPropertiesSchema),
  ported: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        ported_message: Schema.optionalKey(
          Schema.Literals([
            'unknown',
            'ported',
            'not_ported',
            'assumed_not_ported',
            'assumed_ported',
          ]).annotate({
            description:
              'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
            jsonSchemaExamples: ['not_ported'],
          }),
        ),
      }),
    ).annotate({
      description:
        'If the user has changed carrier for number. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported',
    }),
  ),
  remaining_balance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Your account balance in EUR after this request.',
      jsonSchemaExamples: ['1.23456789'],
    }),
  ),
  request_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
      jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    }),
  ),
  request_price: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
      jsonSchemaExamples: ['0.01500000'],
    }),
  ),
}).annotate({ description: 'Standard' })

export type NiResponseXmlStandard = Schema.Schema.Type<typeof NiResponseXmlStandardSchema>

export const CallbackParamsSchema = Schema.String
export const CnamParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
export const CountryParamsSchema = Schema.String.check(Schema.isPattern(/[A-Z]{2}/))
export const FormatParamsSchema = Schema.Literals(['json', 'xml'])
export const IpParamsSchema = Schema.String
export const NumberParamsSchema = Schema.String.check(Schema.isPattern(/^[0-9-+\(\)\s]*$/))
export const RealTimeDataParamsSchema = Schema.String.check(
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
  param: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      callback: Schema.String,
      number: Schema.String.check(Schema.isPattern(/^[0-9-+\(\)\s]*$/)),
      country: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[A-Z]{2}/))),
      cnam: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      ip: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([NiResponseAsyncSchema])),
})

export const getAdvancedFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      real_time_data: Schema.optionalKey(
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
      number: Schema.String.check(Schema.isPattern(/^[0-9-+\(\)\s]*$/)),
      country: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[A-Z]{2}/))),
      cnam: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      ip: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([NiResponseJsonAdvancedSyncSchema, NiResponseJsonAdvancedRoamingUnknownSchema]),
  ),
})

export const getBasicFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      number: Schema.String.check(Schema.isPattern(/^[0-9-+\(\)\s]*$/)),
      country: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[A-Z]{2}/))),
    }),
  ),
  response: Schema.toStandardSchemaV1(NiResponseJsonBasicSchema),
})

export const getStandardFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      number: Schema.String.check(Schema.isPattern(/^[0-9-+\(\)\s]*$/)),
      country: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[A-Z]{2}/))),
      cnam: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([NiResponseJsonStandardSchema])),
})
