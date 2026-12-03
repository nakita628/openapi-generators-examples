import { t } from 'elysia'

export const NiAsyncResponseSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  name: t.String(),
  tag: t.Optional(t.String()),
})

export const NiBasicStatusSchema = t.UnionEnum([0, 1, 3, 4, 5, 9], {
  example: 0,
  description:
    'Code | Text\n-- | --\n0 | Success - request accepted for delivery by .\n1 | Busy - you have made more requests in the last second than are permitted by your account. Please retry.\n3 | Invalid - your request is incomplete and missing some mandatory parameters.\n4 | Invalid credentials - the _api_key_ or _api_secret_ you supplied is either not valid or has been disabled.\n5 | Internal Error - the format of the recipient address is not valid.\n9 | Partner quota exceeded - your account does not have sufficient credit to process this request.\n',
  default: undefined,
})

export const NiCallerIdentitySchema = t.Object(
  {
    caller_name: t.Optional(
      t.String({
        example: 'John Smith',
        description:
          'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
      }),
    ),
    caller_type: t.Optional(
      t.UnionEnum(['business', 'consumer', 'unknown'], {
        example: 'consumer',
        description:
          'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
        default: undefined,
      }),
    ),
    first_name: t.Optional(
      t.String({
        example: 'John',
        description:
          'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
      }),
    ),
    last_name: t.Optional(
      t.String({
        example: 'Smith',
        description:
          'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
      }),
    ),
  },
  { description: 'Information about the network `number` is currently connected to.' },
)

export const NiCurrentCarrierPropertiesSchema = t.Union([
  t.Object(
    {
      country: t.Optional(
        t.Union([
          t.String({
            example: 'GB',
            description:
              'The country that `number` is associated with. This is in ISO 3166-1 alpha-2   format.',
          }),
          t.Null(),
        ]),
      ),
      name: t.Optional(
        t.Union([
          t.String({
            example: 'Acme Inc',
            description: 'The full name of the carrier that `number` is associated with.',
          }),
          t.Null(),
        ]),
      ),
      network_code: t.Optional(
        t.Union([
          t.String({
            example: '12345',
            description:
              'The [https://en.wikipedia.org/wiki/Mobile_country_code](https://en.wikipedia.org/wiki/Mobile_country_code) for the carrier`number` is associated with. Unreal numbers are marked as`null` and the request is rejected altogether if the number is impossible according to the [E.164](https://en.wikipedia.org/wiki/E.164) guidelines.',
          }),
          t.Null(),
        ]),
      ),
      network_type: t.Optional(
        t.Union([
          t.UnionEnum(
            [
              'mobile',
              'landline',
              'landline_premium',
              'landline_tollfree',
              'virtual',
              'unknown',
              'pager',
              'null',
            ],
            {
              example: 'mobile',
              description: 'The type of network that `number` is associated with.',
              default: undefined,
            },
          ),
          t.Null(),
        ]),
      ),
    },
    { description: 'Information about the network `number` is currently connected to.' },
  ),
  t.Null(),
])

export const NiInitialCarrierPropertiesSchema = t.Union([
  t.Object(
    {
      country: t.Optional(
        t.Union([
          t.String({
            example: 'GB',
            description:
              'The country that `number` is associated with. This is in ISO 3166-1 alpha-2   format.',
          }),
          t.Null(),
        ]),
      ),
      name: t.Optional(
        t.Union([
          t.String({
            example: 'Acme Inc',
            description: 'The full name of the carrier that `number` is associated with.',
          }),
          t.Null(),
        ]),
      ),
      network_code: t.Optional(
        t.Union([
          t.String({
            example: '12345',
            description:
              'The [https://en.wikipedia.org/wiki/Mobile_country_code](https://en.wikipedia.org/wiki/Mobile_country_code) for the carrier`number` is associated with. Unreal numbers are marked as`null` and the request is rejected altogether if the number is impossible according to the [E.164](https://en.wikipedia.org/wiki/E.164) guidelines.',
          }),
          t.Null(),
        ]),
      ),
      network_type: t.Optional(
        t.Union([
          t.UnionEnum(
            [
              'mobile',
              'landline',
              'landline_premium',
              'landline_tollfree',
              'virtual',
              'unknown',
              'pager',
              'null',
            ],
            {
              example: 'mobile',
              description: 'The type of network that `number` is associated with.',
              default: undefined,
            },
          ),
          t.Null(),
        ]),
      ),
    },
    { description: 'Information about the network `number` was initially connected to.' },
  ),
  t.Null(),
])

export const NiRealtimeDataSchema = t.Union([
  t.Object(
    {
      active_status: t.Optional(
        t.String({
          example: 'true',
          description:
            "Whether the end-user's phone number is active within an operator's `network`. Can be `active`, `inactive` or null.",
        }),
      ),
      handset_status: t.Optional(
        t.String({
          example: 'On',
          description: "Whether the end-user's handset is turned on or off.",
        }),
      ),
    },
    { description: 'Real time data about the `number`' },
  ),
  t.Null(),
])

export const NiStandardAdvancedStatusSchema = t.UnionEnum([0, 1, 3, 4, 5, 9, 19, 43, 44, 45, 999], {
  example: 0,
  description:
    'Code | Text\n-- | --\n0 | Success - request accepted for delivery by .\n1 | Busy - you have made more requests in the last second than are permitted by your account. Please retry.\n3 | Invalid - your request is incomplete and missing some mandatory parameters.\n4 | Invalid credentials - the _api_key_ or _api_secret_ you supplied is either not valid or has been disabled.\n5 | Internal Error - the format of the recipient address is not valid.\n9 | Partner quota exceeded - your account does not have sufficient credit to process this request.\n19 | Facility Not Allowed - your request makes use of a facility that is not enabled on your account.\n43, 44, 45 | Live mobile lookup not returned. Not all return parameters are available.\n999 | Request unparseable.\n',
  default: undefined,
})

export const NiResponseAsyncSchema = t.Object({
  error_text: t.Optional(
    t.String({
      example: 'Success',
      description:
        'The status description of your request. Note: This field is equivalent to `status_message` field in the other endpoints',
    }),
  ),
  number: t.Optional(
    t.String({ example: '447700900000', description: 'The `number` in your request' }),
  ),
  remaining_balance: t.Optional(
    t.String({
      example: '1.23456789',
      description: 'Your account balance in EUR after this request.',
    }),
  ),
  request_id: t.Optional(
    t.String({
      maxLength: 40,
      example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
      description:
        'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
    }),
  ),
  request_price: t.Optional(
    t.String({
      example: '0.01500000',
      description:
        'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
    }),
  ),
  status: t.Optional(NiStandardAdvancedStatusSchema),
})

export const NiRoamingSchema = t.Union([
  t.Object(
    {
      roaming_country_code: t.Optional(
        t.String({
          example: 'US',
          description:
            'If `number` is `roaming`, this is the [code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country `number` is roaming in.',
        }),
      ),
      roaming_network_code: t.Optional(
        t.String({
          example: '12345',
          description:
            'If `number` is `roaming`, this is the id of the carrier network `number` is roaming in.',
        }),
      ),
      roaming_network_name: t.Optional(
        t.String({
          example: 'Acme Inc',
          description:
            'If `number` is `roaming`, this is the name of the carrier network `number` is roaming in.',
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['roaming', 'not_roaming'], {
          example: 'roaming',
          description: 'Is `number` outside its home carrier network.',
          default: undefined,
        }),
      ),
    },
    {
      description:
        'Information about the roaming status for `number`. This is applicable to mobile numbers only. If unknown, this may return a string of `unknown` instead of an object.',
    },
  ),
  t.Null(),
])

export const NiResponseJsonAdvancedAsyncSchema = t.Object(
  {
    caller_identity: t.Optional(NiCallerIdentitySchema),
    country_code: t.String({
      pattern: '[A-Z]{2}',
      example: 'GB',
      description:
        'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    }),
    country_code_iso3: t.String({
      pattern: '[A-Z]{3}',
      example: 'GBR',
      description:
        'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
    }),
    country_name: t.String({
      example: 'United Kingdom',
      description: 'The full name of the country that `number` is registered in.',
    }),
    country_prefix: t.String({
      example: '44',
      description: 'The numeric prefix for the country that `number` is registered in.',
    }),
    current_carrier: t.Optional(NiCurrentCarrierPropertiesSchema),
    international_format_number: t.String({
      example: '447700900000',
      description: 'The `number` in your request in international format.',
    }),
    lookup_outcome: t.Optional(
      t.UnionEnum([0, 1, 2], {
        example: 0,
        description:
          'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n--- | ---\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
        default: undefined,
      }),
    ),
    lookup_outcome_message: t.Optional(
      t.String({
        example: 'Success',
        description: 'Shows if all information about a phone number has been returned.',
      }),
    ),
    national_format_number: t.String({
      example: '07700 900000',
      description:
        'The `number` in your request in the format used by the country the number belongs to.',
    }),
    original_carrier: t.Optional(NiInitialCarrierPropertiesSchema),
    ported: t.Optional(
      t.Union([
        t.UnionEnum(
          ['unknown', 'ported', 'not_ported', 'assumed_not_ported', 'assumed_ported', 'null'],
          {
            example: 'not_ported',
            description:
              'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    reachable: t.Optional(
      t.Union([
        t.UnionEnum(
          ['unknown', 'reachable', 'undeliverable', 'absent', 'bad_number', 'blacklisted', 'null'],
          {
            example: 'reachable',
            description: 'Can you call `number` now. This is applicable to mobile numbers only.',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    refund_price: t.Optional(
      t.String({
        example: '0.01500000',
        description:
          'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
      }),
    ),
    remaining_balance: t.Optional(
      t.String({
        example: '1.23456789',
        description: 'Your account balance in EUR after this request.',
      }),
    ),
    request_id: t.String({
      maxLength: 40,
      example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
      description:
        'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
    }),
    request_price: t.Optional(
      t.String({
        example: '0.04000000',
        description: 'The amount in EUR charged to your account.',
      }),
    ),
    roaming: t.Optional(NiRoamingSchema),
    status: NiStandardAdvancedStatusSchema,
    status_message: t.String({
      example: 'Success',
      description: 'The status description of your request.',
    }),
    valid_number: t.Optional(
      t.UnionEnum(['unknown', 'valid', 'not_valid', 'inferred', 'inferred_not_valid'], {
        example: 'valid',
        description:
          'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
        default: undefined,
      }),
    ),
  },
  { description: 'Advanced Response (Async)' },
)

export const NiResponseJsonAdvancedRoamingUnknownSchema = t.Object(
  {
    caller_identity: t.Optional(NiCallerIdentitySchema),
    country_code: t.String({
      pattern: '[A-Z]{2}',
      example: 'GB',
      description:
        'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    }),
    country_code_iso3: t.String({
      pattern: '[A-Z]{3}',
      example: 'GBR',
      description:
        'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
    }),
    country_name: t.String({
      example: 'United Kingdom',
      description: 'The full name of the country that `number` is registered in.',
    }),
    country_prefix: t.String({
      example: '44',
      description: 'The numeric prefix for the country that `number` is registered in.',
    }),
    current_carrier: t.Optional(NiCurrentCarrierPropertiesSchema),
    international_format_number: t.String({
      example: '447700900000',
      description: 'The `number` in your request in international format.',
    }),
    lookup_outcome: t.Optional(
      t.UnionEnum([0, 1, 2], {
        example: 0,
        description:
          'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n--- | ---\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
        default: undefined,
      }),
    ),
    lookup_outcome_message: t.Optional(
      t.String({
        example: 'Success',
        description: 'Shows if all information about a phone number has been returned.',
      }),
    ),
    national_format_number: t.String({
      example: '07700 900000',
      description:
        'The `number` in your request in the format used by the country the number belongs to.',
    }),
    original_carrier: t.Optional(NiInitialCarrierPropertiesSchema),
    ported: t.Optional(
      t.Union([
        t.UnionEnum(
          ['unknown', 'ported', 'not_ported', 'assumed_not_ported', 'assumed_ported', 'null'],
          {
            example: 'not_ported',
            description:
              'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    reachable: t.Optional(
      t.Union([
        t.UnionEnum(
          ['unknown', 'reachable', 'undeliverable', 'absent', 'bad_number', 'blacklisted', 'null'],
          {
            example: 'reachable',
            description: 'Can you call `number` now. This is applicable to mobile numbers only.',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    refund_price: t.Optional(
      t.String({
        example: '0.01500000',
        description:
          'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
      }),
    ),
    remaining_balance: t.Optional(
      t.String({
        example: '1.23456789',
        description: 'Your account balance in EUR after this request.',
      }),
    ),
    request_id: t.String({
      maxLength: 40,
      example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
      description:
        'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
    }),
    request_price: t.Optional(
      t.String({
        example: '0.04000000',
        description: 'The amount in EUR charged to your account.',
      }),
    ),
    roaming: t.Optional(t.Literal('unknown', { example: 'unknown' })),
    status: NiStandardAdvancedStatusSchema,
    status_message: t.String({
      example: 'Success',
      description: 'The status description of your request.',
    }),
    valid_number: t.Optional(
      t.UnionEnum(['unknown', 'valid', 'not_valid', 'inferred', 'inferred_not_valid'], {
        example: 'valid',
        description:
          'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
        default: undefined,
      }),
    ),
  },
  { description: 'Unknown Roaming' },
)

export const NiResponseJsonAdvancedSyncSchema = t.Object(
  {
    caller_identity: t.Optional(NiCallerIdentitySchema),
    country_code: t.String({
      pattern: '[A-Z]{2}',
      example: 'GB',
      description:
        'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    }),
    country_code_iso3: t.String({
      pattern: '[A-Z]{3}',
      example: 'GBR',
      description:
        'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
    }),
    country_name: t.String({
      example: 'United Kingdom',
      description: 'The full name of the country that `number` is registered in.',
    }),
    country_prefix: t.String({
      example: '44',
      description: 'The numeric prefix for the country that `number` is registered in.',
    }),
    current_carrier: t.Optional(NiCurrentCarrierPropertiesSchema),
    international_format_number: t.String({
      example: '447700900000',
      description: 'The `number` in your request in international format.',
    }),
    lookup_outcome: t.Optional(
      t.UnionEnum([0, 1, 2], {
        example: 0,
        description:
          'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n--- | ---\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
        default: undefined,
      }),
    ),
    lookup_outcome_message: t.Optional(
      t.String({
        example: 'Success',
        description: 'Shows if all information about a phone number has been returned.',
      }),
    ),
    national_format_number: t.String({
      example: '07700 900000',
      description:
        'The `number` in your request in the format used by the country the number belongs to.',
    }),
    original_carrier: t.Optional(NiInitialCarrierPropertiesSchema),
    ported: t.Optional(
      t.Union([
        t.UnionEnum(
          ['unknown', 'ported', 'not_ported', 'assumed_not_ported', 'assumed_ported', 'null'],
          {
            example: 'not_ported',
            description:
              'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    reachable: t.Optional(
      t.Union([
        t.UnionEnum(
          ['unknown', 'reachable', 'undeliverable', 'absent', 'bad_number', 'blacklisted', 'null'],
          {
            example: 'reachable',
            description: 'Can you call `number` now. This is applicable to mobile numbers only.',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    real_time_data: t.Optional(NiRealtimeDataSchema),
    refund_price: t.Optional(
      t.String({
        example: '0.01500000',
        description:
          'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
      }),
    ),
    remaining_balance: t.Optional(
      t.String({
        example: '1.23456789',
        description: 'Your account balance in EUR after this request.',
      }),
    ),
    request_id: t.String({
      maxLength: 40,
      example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
      description:
        'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
    }),
    request_price: t.Optional(
      t.String({
        example: '0.04000000',
        description: 'The amount in EUR charged to your account.',
      }),
    ),
    roaming: t.Optional(NiRoamingSchema),
    status: NiStandardAdvancedStatusSchema,
    status_message: t.String({
      example: 'Success',
      description: 'The status description of your request.',
    }),
    valid_number: t.Optional(
      t.UnionEnum(['unknown', 'valid', 'not_valid', 'inferred', 'inferred_not_valid'], {
        example: 'valid',
        description:
          'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
        default: undefined,
      }),
    ),
  },
  { description: 'Advanced Response (sync)' },
)

export const NiResponseJsonBasicSchema = t.Object({
  country_code: t.Optional(
    t.String({
      pattern: '[A-Z]{2}',
      example: 'GB',
      description:
        'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    }),
  ),
  country_code_iso3: t.Optional(
    t.String({
      pattern: '[A-Z]{3}',
      example: 'GBR',
      description:
        'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
    }),
  ),
  country_name: t.Optional(
    t.String({
      example: 'United Kingdom',
      description: 'The full name of the country that `number` is registered in.',
    }),
  ),
  country_prefix: t.Optional(
    t.String({
      example: '44',
      description: 'The numeric prefix for the country that `number` is registered in.',
    }),
  ),
  international_format_number: t.Optional(
    t.String({
      example: '447700900000',
      description: 'The `number` in your request in international format.',
    }),
  ),
  national_format_number: t.Optional(
    t.String({
      example: '07700 900000',
      description:
        'The `number` in your request in the format used by the country the number belongs to.',
    }),
  ),
  request_id: t.Optional(
    t.String({
      maxLength: 40,
      example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
      description:
        'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
    }),
  ),
  status: t.Optional(NiBasicStatusSchema),
  status_message: t.Optional(
    t.String({ example: 'Success', description: 'The status description of your request.' }),
  ),
})

export const NiResponseJsonStandardSchema = t.Intersect(
  [
    NiResponseJsonBasicSchema,
    t.Object({
      caller_identity: t.Optional(NiCallerIdentitySchema),
      caller_name: t.Optional(
        t.String({
          example: 'John Smith',
          description:
            'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
        }),
      ),
      caller_type: t.Optional(
        t.UnionEnum(['business', 'consumer', 'unknown'], {
          example: 'consumer',
          description:
            'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
          default: undefined,
        }),
      ),
      current_carrier: t.Optional(t.Union([NiCurrentCarrierPropertiesSchema, t.Null()])),
      first_name: t.Optional(
        t.String({
          example: 'John',
          description:
            'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
        }),
      ),
      last_name: t.Optional(
        t.String({
          example: 'Smith',
          description:
            'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
        }),
      ),
      original_carrier: t.Optional(NiInitialCarrierPropertiesSchema),
      ported: t.Optional(
        t.Union([
          t.UnionEnum(
            ['unknown', 'ported', 'not_ported', 'assumed_not_ported', 'assumed_ported', 'null'],
            {
              example: 'not_ported',
              description:
                'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
              default: undefined,
            },
          ),
          t.Null(),
        ]),
      ),
      refund_price: t.Optional(
        t.String({
          example: '0.01500000',
          description:
            'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
        }),
      ),
      remaining_balance: t.Optional(
        t.String({
          example: '1.23456789',
          description: 'Your account balance in EUR after this request.',
        }),
      ),
      request_price: t.Optional(
        t.String({
          example: '0.04000000',
          description: 'The amount in EUR charged to your account.',
        }),
      ),
    }),
  ],
  { description: 'Standard Response' },
)

export const NiResponseJsonStandardRoamingUnknownSchema = t.Intersect(
  [
    NiResponseJsonBasicSchema,
    t.Object({
      caller_identity: t.Optional(NiCallerIdentitySchema),
      caller_name: t.Optional(
        t.String({
          example: 'John Smith',
          description:
            'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
        }),
      ),
      caller_type: t.Optional(
        t.UnionEnum(['business', 'consumer', 'unknown'], {
          example: 'consumer',
          description:
            'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
          default: undefined,
        }),
      ),
      current_carrier: t.Optional(t.Union([NiCurrentCarrierPropertiesSchema, t.Null()])),
      first_name: t.Optional(
        t.String({
          example: 'John',
          description:
            'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
        }),
      ),
      last_name: t.Optional(
        t.String({
          example: 'Smith',
          description:
            'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
        }),
      ),
      original_carrier: t.Optional(NiInitialCarrierPropertiesSchema),
      ported: t.Optional(
        t.Union([
          t.UnionEnum(
            ['unknown', 'ported', 'not_ported', 'assumed_not_ported', 'assumed_ported', 'null'],
            {
              example: 'not_ported',
              description:
                'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
              default: undefined,
            },
          ),
          t.Null(),
        ]),
      ),
      refund_price: t.Optional(
        t.String({
          example: '0.01500000',
          description:
            'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
        }),
      ),
      remaining_balance: t.Optional(
        t.String({
          example: '1.23456789',
          description: 'Your account balance in EUR after this request.',
        }),
      ),
      request_price: t.Optional(
        t.String({
          example: '0.04000000',
          description: 'The amount in EUR charged to your account.',
        }),
      ),
    }),
  ],
  { description: 'Unknown Roaming' },
)

export const NiResponseXmlAdvancedSchema = t.Object(
  {
    caller_identity: t.Optional(
      t.Object(
        {
          'caller-name': t.Optional(
            t.String({
              example: 'John Smith',
              description:
                'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
            }),
          ),
          'caller-type': t.Optional(
            t.UnionEnum(['business', 'consumer', 'unknown'], {
              example: 'consumer',
              description:
                'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
              default: undefined,
            }),
          ),
          'first-name': t.Optional(
            t.String({
              example: 'John',
              description:
                'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
            }),
          ),
          'last-name': t.Optional(
            t.String({
              example: 'Smith',
              description:
                'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
            }),
          ),
        },
        {
          description:
            'Contains details of the number owner, if `cnam` was set to `true` in the request.',
        },
      ),
    ),
    caller_name: t.Optional(
      t.String({
        example: 'John Smith',
        description:
          'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
      }),
    ),
    caller_type: t.Optional(
      t.UnionEnum(['business', 'consumer', 'unknown'], {
        example: 'consumer',
        description:
          'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
        default: undefined,
      }),
    ),
    current_carrier: t.Optional(NiCurrentCarrierPropertiesSchema),
    error: t.Optional(
      t.Object(
        {
          code: t.Optional(t.String({ example: 0, description: 'The status code' })),
          status_text: t.Optional(
            t.String({
              example: 'Success',
              description: 'The status description of your request.',
            }),
          ),
        },
        { description: 'The error code and status of your request' },
      ),
    ),
    firs_name: t.Optional(
      t.String({
        example: 'John',
        description:
          'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
      }),
    ),
    international_format_number: t.Optional(
      t.String({
        example: '447700900000',
        description: 'The `number` in your request in international format.',
      }),
    ),
    ip_warnings: t.Optional(
      t.Union([
        t.String({
          example: 'unknown',
          description: 'This property is deprecated and can safely be ignored.',
        }),
        t.Null(),
      ]),
    ),
    last_name: t.Optional(
      t.String({
        example: 'Smith',
        description:
          'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
      }),
    ),
    local_number: t.Optional(
      t.Object(
        {
          country_code: t.Optional(
            t.String({
              pattern: '[A-Z]{2}',
              example: 'GB',
              description:
                'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
            }),
          ),
          country_code_iso3: t.Optional(
            t.String({
              pattern: '[A-Z]{3}',
              example: 'GBR',
              description:
                'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
            }),
          ),
          country_name: t.Optional(
            t.String({
              example: 'United Kingdom',
              description: 'The full name of the country that `number` is registered in.',
            }),
          ),
          country_prefix: t.Optional(
            t.String({
              example: '44',
              description: 'The numeric prefix for the country that `number` is registered in.',
            }),
          ),
          number: t.Optional(
            t.String({
              example: '07700 900000',
              description:
                'The `number` in your request in the format used by the country the number belongs to.',
            }),
          ),
        },
        {
          description:
            'An object containing the `number` in your request in the format used by the country the number belongs to.',
        },
      ),
    ),
    lookup_outcome: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.UnionEnum([0, 1, 2], {
              example: '0',
              description:
                'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n-- | --\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
              default: undefined,
            }),
          ),
          lookup_outcome_message: t.Optional(
            t.String({
              example: 'Success',
              description: 'Shows if all information about a phone number has been returned.',
            }),
          ),
        },
        {
          description:
            'An object indicating whether all information about a phone number has been returned.',
        },
      ),
    ),
    original_carrier: t.Optional(NiInitialCarrierPropertiesSchema),
    ported: t.Optional(
      t.Union([
        t.Object(
          {
            ported_message: t.Optional(
              t.UnionEnum(
                ['unknown', 'ported', 'not_ported', 'assumed_not_ported', 'assumed_ported'],
                {
                  example: 'not_ported',
                  description:
                    'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
                  default: undefined,
                },
              ),
            ),
          },
          {
            description:
              'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
          },
        ),
        t.Null(),
      ]),
    ),
    reachable: t.Optional(
      t.Union([
        t.UnionEnum(
          ['unknown', 'reachable', 'undeliverable', 'absent', 'bad_number', 'blacklisted', 'null'],
          {
            example: 'reachable',
            description: 'Can you call `number` now. This is applicable to mobile numbers only.',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    remaining_balance: t.Optional(
      t.String({
        example: '1.23456789',
        description: 'Your account balance in EUR after this request.',
      }),
    ),
    request_id: t.Optional(
      t.String({
        maxLength: 40,
        example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
        description:
          'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
      }),
    ),
    request_price: t.Optional(
      t.String({
        example: '0.01500000',
        description:
          'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
      }),
    ),
    roaming: t.Optional(NiRoamingSchema),
    valid_number: t.Optional(
      t.UnionEnum(['unknown', 'valid', 'not_valid', 'inferred_not_valid'], {
        example: 'valid',
        description:
          'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
        default: undefined,
      }),
    ),
  },
  { description: 'Advanced' },
)

export const NiResponseXmlBasicSchema = t.Object(
  {
    error: t.Optional(
      t.Object(
        {
          code: t.Optional(t.String({ example: 0, description: 'The status code' })),
          status_text: t.Optional(
            t.String({
              example: 'Success',
              description: 'The status description of your request.',
            }),
          ),
        },
        { description: 'The error code and status of your request' },
      ),
    ),
    international_format_number: t.Optional(
      t.String({
        example: '447700900000',
        description: 'The `number` in your request in international format.',
      }),
    ),
    local_number: t.Optional(
      t.Object(
        {
          country_code: t.Optional(
            t.String({
              pattern: '[A-Z]{2}',
              example: 'GB',
              description:
                'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
            }),
          ),
          country_code_iso3: t.Optional(
            t.String({
              pattern: '[A-Z]{3}',
              example: 'GBR',
              description:
                'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
            }),
          ),
          country_name: t.Optional(
            t.String({
              example: 'United Kingdom',
              description: 'The full name of the country that `number` is registered in.',
            }),
          ),
          country_prefix: t.Optional(
            t.String({
              example: '44',
              description: 'The numeric prefix for the country that `number` is registered in.',
            }),
          ),
          number: t.Optional(
            t.String({
              example: '07700 900000',
              description:
                'The `number` in your request in the format used by the country the number belongs to.',
            }),
          ),
        },
        {
          description:
            'An object containing the `number` in your request in the format used by the country the number belongs to.',
        },
      ),
    ),
    request_id: t.Optional(
      t.String({
        maxLength: 40,
        example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
        description:
          'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
      }),
    ),
  },
  { description: 'Basic' },
)

export const NiResponseXmlStandardSchema = t.Object(
  {
    caller_identity: t.Optional(
      t.Object(
        {
          'caller-name': t.Optional(
            t.String({
              example: 'John Smith',
              description:
                'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
            }),
          ),
          'caller-type': t.Optional(
            t.UnionEnum(['business', 'consumer', 'unknown'], {
              example: 'consumer',
              description:
                'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
              default: undefined,
            }),
          ),
          caller_name: t.Optional(
            t.String({
              example: 'John Smith',
              description:
                'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
            }),
          ),
          caller_type: t.Optional(
            t.UnionEnum(['business', 'consumer', 'unknown'], {
              example: 'consumer',
              description:
                'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
              default: undefined,
            }),
          ),
          firs_name: t.Optional(
            t.String({
              example: 'John',
              description:
                'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
            }),
          ),
          'first-name': t.Optional(
            t.String({
              example: 'John',
              description:
                'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
            }),
          ),
          'last-name': t.Optional(
            t.String({
              example: 'Smith',
              description:
                'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
            }),
          ),
          last_name: t.Optional(
            t.String({
              example: 'Smith',
              description:
                'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
            }),
          ),
        },
        {
          description:
            'Contains details of the number owner, if `cnam` was set to `true` in the request.',
        },
      ),
    ),
    current_carrier: t.Optional(t.Union([NiCurrentCarrierPropertiesSchema, t.Null()])),
    error: t.Optional(
      t.Object(
        {
          code: t.Optional(t.String({ example: 0, description: 'The status code' })),
          status_text: t.Optional(
            t.String({
              example: 'Success',
              description: 'The status description of your request.',
            }),
          ),
        },
        { description: 'The error code and status of your request' },
      ),
    ),
    international_format_number: t.Optional(
      t.String({
        example: '447700900000',
        description: 'The `number` in your request in international format.',
      }),
    ),
    local_number: t.Optional(
      t.Object(
        {
          country_code: t.Optional(
            t.String({
              pattern: '[A-Z]{2}',
              example: 'GB',
              description:
                'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
            }),
          ),
          country_code_iso3: t.Optional(
            t.String({
              pattern: '[A-Z]{3}',
              example: 'GBR',
              description:
                'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
            }),
          ),
          country_name: t.Optional(
            t.String({
              example: 'United Kingdom',
              description: 'The full name of the country that `number` is registered in.',
            }),
          ),
          country_prefix: t.Optional(
            t.String({
              example: '44',
              description: 'The numeric prefix for the country that `number` is registered in.',
            }),
          ),
          number: t.Optional(
            t.String({
              example: '07700 900000',
              description:
                'The `number` in your request in the format used by the country the number belongs to.',
            }),
          ),
        },
        {
          description:
            'An object containing the `number` in your request in the format used by the country the number belongs to.',
        },
      ),
    ),
    original_carrier: t.Optional(NiInitialCarrierPropertiesSchema),
    ported: t.Optional(
      t.Union([
        t.Object(
          {
            ported_message: t.Optional(
              t.UnionEnum(
                ['unknown', 'ported', 'not_ported', 'assumed_not_ported', 'assumed_ported'],
                {
                  example: 'not_ported',
                  description:
                    'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
                  default: undefined,
                },
              ),
            ),
          },
          {
            description:
              'If the user has changed carrier for number. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported',
          },
        ),
        t.Null(),
      ]),
    ),
    remaining_balance: t.Optional(
      t.String({
        example: '1.23456789',
        description: 'Your account balance in EUR after this request.',
      }),
    ),
    request_id: t.Optional(
      t.String({
        maxLength: 40,
        example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
        description:
          'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
      }),
    ),
    request_price: t.Optional(
      t.String({
        example: '0.01500000',
        description:
          'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
      }),
    ),
  },
  { description: 'Standard' },
)
