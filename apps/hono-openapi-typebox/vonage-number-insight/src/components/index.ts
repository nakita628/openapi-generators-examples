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

export const NiAsyncResponseSchema = Type.Object(
  { id: Type.Integer(), name: Type.String(), tag: Type.Optional(Type.String()) },
  { ref: 'niAsyncResponse' },
)

export type NiAsyncResponse = Static<typeof NiAsyncResponseSchema>

export const NiBasicStatusSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(9),
  ],
  {
    ref: 'niBasicStatus',
    description:
      'Code | Text\n-- | --\n0 | Success - request accepted for delivery by .\n1 | Busy - you have made more requests in the last second than are permitted by your account. Please retry.\n3 | Invalid - your request is incomplete and missing some mandatory parameters.\n4 | Invalid credentials - the _api_key_ or _api_secret_ you supplied is either not valid or has been disabled.\n5 | Internal Error - the format of the recipient address is not valid.\n9 | Partner quota exceeded - your account does not have sufficient credit to process this request.\n',
    examples: [0],
  },
)

export type NiBasicStatus = Static<typeof NiBasicStatusSchema>

export const NiCallerIdentitySchema = Type.Object(
  {
    caller_name: Type.Optional(
      Type.String({
        description:
          'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
        examples: ['John Smith'],
      }),
    ),
    caller_type: Type.Optional(
      Type.Union([Type.Literal('business'), Type.Literal('consumer'), Type.Literal('unknown')], {
        description:
          'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
        examples: ['consumer'],
      }),
    ),
    first_name: Type.Optional(
      Type.String({
        description:
          'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
        examples: ['John'],
      }),
    ),
    last_name: Type.Optional(
      Type.String({
        description:
          'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
        examples: ['Smith'],
      }),
    ),
  },
  {
    ref: 'niCallerIdentity',
    description: 'Information about the network `number` is currently connected to.',
  },
)

export type NiCallerIdentity = Static<typeof NiCallerIdentitySchema>

export const NiCurrentCarrierPropertiesSchema = Type.Union([
  Type.Object(
    {
      country: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The country that `number` is associated with. This is in ISO 3166-1 alpha-2   format.',
            examples: ['GB'],
          }),
          Type.Null(),
        ]),
      ),
      name: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The full name of the carrier that `number` is associated with.',
            examples: ['Acme Inc'],
          }),
          Type.Null(),
        ]),
      ),
      network_code: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The [https://en.wikipedia.org/wiki/Mobile_country_code](https://en.wikipedia.org/wiki/Mobile_country_code) for the carrier`number` is associated with. Unreal numbers are marked as`null` and the request is rejected altogether if the number is impossible according to the [E.164](https://en.wikipedia.org/wiki/E.164) guidelines.',
            examples: ['12345'],
          }),
          Type.Null(),
        ]),
      ),
      network_type: Type.Optional(
        Type.Union([
          Type.Union(
            [
              Type.Literal('mobile'),
              Type.Literal('landline'),
              Type.Literal('landline_premium'),
              Type.Literal('landline_tollfree'),
              Type.Literal('virtual'),
              Type.Literal('unknown'),
              Type.Literal('pager'),
              Type.Literal('null'),
            ],
            {
              description: 'The type of network that `number` is associated with.',
              examples: ['mobile'],
            },
          ),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'niCurrentCarrierProperties',
      description: 'Information about the network `number` is currently connected to.',
    },
  ),
  Type.Null(),
])

export type NiCurrentCarrierProperties = Static<typeof NiCurrentCarrierPropertiesSchema>

export const NiInitialCarrierPropertiesSchema = Type.Union([
  Type.Object(
    {
      country: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The country that `number` is associated with. This is in ISO 3166-1 alpha-2   format.',
            examples: ['GB'],
          }),
          Type.Null(),
        ]),
      ),
      name: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The full name of the carrier that `number` is associated with.',
            examples: ['Acme Inc'],
          }),
          Type.Null(),
        ]),
      ),
      network_code: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The [https://en.wikipedia.org/wiki/Mobile_country_code](https://en.wikipedia.org/wiki/Mobile_country_code) for the carrier`number` is associated with. Unreal numbers are marked as`null` and the request is rejected altogether if the number is impossible according to the [E.164](https://en.wikipedia.org/wiki/E.164) guidelines.',
            examples: ['12345'],
          }),
          Type.Null(),
        ]),
      ),
      network_type: Type.Optional(
        Type.Union([
          Type.Union(
            [
              Type.Literal('mobile'),
              Type.Literal('landline'),
              Type.Literal('landline_premium'),
              Type.Literal('landline_tollfree'),
              Type.Literal('virtual'),
              Type.Literal('unknown'),
              Type.Literal('pager'),
              Type.Literal('null'),
            ],
            {
              description: 'The type of network that `number` is associated with.',
              examples: ['mobile'],
            },
          ),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'niInitialCarrierProperties',
      description: 'Information about the network `number` was initially connected to.',
    },
  ),
  Type.Null(),
])

export type NiInitialCarrierProperties = Static<typeof NiInitialCarrierPropertiesSchema>

export const NiRealtimeDataSchema = Type.Union([
  Type.Object(
    {
      active_status: Type.Optional(
        Type.String({
          description:
            "Whether the end-user's phone number is active within an operator's `network`. Can be `active`, `inactive` or null.",
          examples: ['true'],
        }),
      ),
      handset_status: Type.Optional(
        Type.String({
          description: "Whether the end-user's handset is turned on or off.",
          examples: ['On'],
        }),
      ),
    },
    { ref: 'niRealtimeData', description: 'Real time data about the `number`' },
  ),
  Type.Null(),
])

export type NiRealtimeData = Static<typeof NiRealtimeDataSchema>

export const NiStandardAdvancedStatusSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(9),
    Type.Literal(19),
    Type.Literal(43),
    Type.Literal(44),
    Type.Literal(45),
    Type.Literal(999),
  ],
  {
    ref: 'niStandardAdvancedStatus',
    description:
      'Code | Text\n-- | --\n0 | Success - request accepted for delivery by .\n1 | Busy - you have made more requests in the last second than are permitted by your account. Please retry.\n3 | Invalid - your request is incomplete and missing some mandatory parameters.\n4 | Invalid credentials - the _api_key_ or _api_secret_ you supplied is either not valid or has been disabled.\n5 | Internal Error - the format of the recipient address is not valid.\n9 | Partner quota exceeded - your account does not have sufficient credit to process this request.\n19 | Facility Not Allowed - your request makes use of a facility that is not enabled on your account.\n43, 44, 45 | Live mobile lookup not returned. Not all return parameters are available.\n999 | Request unparseable.\n',
    examples: [0],
  },
)

export type NiStandardAdvancedStatus = Static<typeof NiStandardAdvancedStatusSchema>

export const NiResponseAsyncSchema = Type.Object(
  {
    error_text: Type.Optional(
      Type.String({
        description:
          'The status description of your request. Note: This field is equivalent to `status_message` field in the other endpoints',
        examples: ['Success'],
      }),
    ),
    number: Type.Optional(
      Type.String({ description: 'The `number` in your request', examples: ['447700900000'] }),
    ),
    remaining_balance: Type.Optional(
      Type.String({
        description: 'Your account balance in EUR after this request.',
        examples: ['1.23456789'],
      }),
    ),
    request_id: Type.Optional(
      Type.String({
        maxLength: 40,
        description:
          'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      }),
    ),
    request_price: Type.Optional(
      Type.String({
        description:
          'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
        examples: ['0.01500000'],
      }),
    ),
    status: Type.Optional(NiStandardAdvancedStatusSchema),
  },
  { ref: 'niResponseAsync' },
)

export type NiResponseAsync = Static<typeof NiResponseAsyncSchema>

export const NiRoamingSchema = Type.Union([
  Type.Object(
    {
      roaming_country_code: Type.Optional(
        Type.String({
          description:
            'If `number` is `roaming`, this is the [code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country `number` is roaming in.',
          examples: ['US'],
        }),
      ),
      roaming_network_code: Type.Optional(
        Type.String({
          description:
            'If `number` is `roaming`, this is the id of the carrier network `number` is roaming in.',
          examples: ['12345'],
        }),
      ),
      roaming_network_name: Type.Optional(
        Type.String({
          description:
            'If `number` is `roaming`, this is the name of the carrier network `number` is roaming in.',
          examples: ['Acme Inc'],
        }),
      ),
      status: Type.Optional(
        Type.Union([Type.Literal('roaming'), Type.Literal('not_roaming')], {
          description: 'Is `number` outside its home carrier network.',
          examples: ['roaming'],
        }),
      ),
    },
    {
      ref: 'niRoaming',
      description:
        'Information about the roaming status for `number`. This is applicable to mobile numbers only. If unknown, this may return a string of `unknown` instead of an object.',
    },
  ),
  Type.Null(),
])

export type NiRoaming = Static<typeof NiRoamingSchema>

export const NiResponseJsonAdvancedAsyncSchema = Type.Object(
  {
    caller_identity: Type.Optional(NiCallerIdentitySchema),
    country_code: Type.String({
      pattern: '[A-Z]{2}',
      description:
        'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
      examples: ['GB'],
    }),
    country_code_iso3: Type.String({
      pattern: '[A-Z]{3}',
      description:
        'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
      examples: ['GBR'],
    }),
    country_name: Type.String({
      description: 'The full name of the country that `number` is registered in.',
      examples: ['United Kingdom'],
    }),
    country_prefix: Type.String({
      description: 'The numeric prefix for the country that `number` is registered in.',
      examples: ['44'],
    }),
    current_carrier: Type.Optional(NiCurrentCarrierPropertiesSchema),
    international_format_number: Type.String({
      description: 'The `number` in your request in international format.',
      examples: ['447700900000'],
    }),
    lookup_outcome: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
        description:
          'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n--- | ---\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
        examples: [0],
      }),
    ),
    lookup_outcome_message: Type.Optional(
      Type.String({
        description: 'Shows if all information about a phone number has been returned.',
        examples: ['Success'],
      }),
    ),
    national_format_number: Type.String({
      description:
        'The `number` in your request in the format used by the country the number belongs to.',
      examples: ['07700 900000'],
    }),
    original_carrier: Type.Optional(NiInitialCarrierPropertiesSchema),
    ported: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('unknown'),
            Type.Literal('ported'),
            Type.Literal('not_ported'),
            Type.Literal('assumed_not_ported'),
            Type.Literal('assumed_ported'),
            Type.Literal('null'),
          ],
          {
            description:
              'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
            examples: ['not_ported'],
          },
        ),
        Type.Null(),
      ]),
    ),
    reachable: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('unknown'),
            Type.Literal('reachable'),
            Type.Literal('undeliverable'),
            Type.Literal('absent'),
            Type.Literal('bad_number'),
            Type.Literal('blacklisted'),
            Type.Literal('null'),
          ],
          {
            description: 'Can you call `number` now. This is applicable to mobile numbers only.',
            examples: ['reachable'],
          },
        ),
        Type.Null(),
      ]),
    ),
    refund_price: Type.Optional(
      Type.String({
        description:
          'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
        examples: ['0.01500000'],
      }),
    ),
    remaining_balance: Type.Optional(
      Type.String({
        description: 'Your account balance in EUR after this request.',
        examples: ['1.23456789'],
      }),
    ),
    request_id: Type.String({
      maxLength: 40,
      description:
        'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
      examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    }),
    request_price: Type.Optional(
      Type.String({
        description: 'The amount in EUR charged to your account.',
        examples: ['0.04000000'],
      }),
    ),
    roaming: Type.Optional(NiRoamingSchema),
    status: NiStandardAdvancedStatusSchema,
    status_message: Type.String({
      description: 'The status description of your request.',
      examples: ['Success'],
    }),
    valid_number: Type.Optional(
      Type.Union(
        [
          Type.Literal('unknown'),
          Type.Literal('valid'),
          Type.Literal('not_valid'),
          Type.Literal('inferred'),
          Type.Literal('inferred_not_valid'),
        ],
        {
          description:
            'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
          examples: ['valid'],
        },
      ),
    ),
  },
  { ref: 'niResponseJsonAdvancedAsync', description: 'Advanced Response (Async)' },
)

export type NiResponseJsonAdvancedAsync = Static<typeof NiResponseJsonAdvancedAsyncSchema>

export const NiResponseJsonAdvancedRoamingUnknownSchema = Type.Object(
  {
    caller_identity: Type.Optional(NiCallerIdentitySchema),
    country_code: Type.String({
      pattern: '[A-Z]{2}',
      description:
        'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
      examples: ['GB'],
    }),
    country_code_iso3: Type.String({
      pattern: '[A-Z]{3}',
      description:
        'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
      examples: ['GBR'],
    }),
    country_name: Type.String({
      description: 'The full name of the country that `number` is registered in.',
      examples: ['United Kingdom'],
    }),
    country_prefix: Type.String({
      description: 'The numeric prefix for the country that `number` is registered in.',
      examples: ['44'],
    }),
    current_carrier: Type.Optional(NiCurrentCarrierPropertiesSchema),
    international_format_number: Type.String({
      description: 'The `number` in your request in international format.',
      examples: ['447700900000'],
    }),
    lookup_outcome: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
        description:
          'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n--- | ---\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
        examples: [0],
      }),
    ),
    lookup_outcome_message: Type.Optional(
      Type.String({
        description: 'Shows if all information about a phone number has been returned.',
        examples: ['Success'],
      }),
    ),
    national_format_number: Type.String({
      description:
        'The `number` in your request in the format used by the country the number belongs to.',
      examples: ['07700 900000'],
    }),
    original_carrier: Type.Optional(NiInitialCarrierPropertiesSchema),
    ported: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('unknown'),
            Type.Literal('ported'),
            Type.Literal('not_ported'),
            Type.Literal('assumed_not_ported'),
            Type.Literal('assumed_ported'),
            Type.Literal('null'),
          ],
          {
            description:
              'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
            examples: ['not_ported'],
          },
        ),
        Type.Null(),
      ]),
    ),
    reachable: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('unknown'),
            Type.Literal('reachable'),
            Type.Literal('undeliverable'),
            Type.Literal('absent'),
            Type.Literal('bad_number'),
            Type.Literal('blacklisted'),
            Type.Literal('null'),
          ],
          {
            description: 'Can you call `number` now. This is applicable to mobile numbers only.',
            examples: ['reachable'],
          },
        ),
        Type.Null(),
      ]),
    ),
    refund_price: Type.Optional(
      Type.String({
        description:
          'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
        examples: ['0.01500000'],
      }),
    ),
    remaining_balance: Type.Optional(
      Type.String({
        description: 'Your account balance in EUR after this request.',
        examples: ['1.23456789'],
      }),
    ),
    request_id: Type.String({
      maxLength: 40,
      description:
        'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
      examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    }),
    request_price: Type.Optional(
      Type.String({
        description: 'The amount in EUR charged to your account.',
        examples: ['0.04000000'],
      }),
    ),
    roaming: Type.Optional(Type.Literal('unknown', { examples: ['unknown'] })),
    status: NiStandardAdvancedStatusSchema,
    status_message: Type.String({
      description: 'The status description of your request.',
      examples: ['Success'],
    }),
    valid_number: Type.Optional(
      Type.Union(
        [
          Type.Literal('unknown'),
          Type.Literal('valid'),
          Type.Literal('not_valid'),
          Type.Literal('inferred'),
          Type.Literal('inferred_not_valid'),
        ],
        {
          description:
            'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
          examples: ['valid'],
        },
      ),
    ),
  },
  { ref: 'niResponseJsonAdvancedRoamingUnknown', description: 'Unknown Roaming' },
)

export type NiResponseJsonAdvancedRoamingUnknown = Static<
  typeof NiResponseJsonAdvancedRoamingUnknownSchema
>

export const NiResponseJsonAdvancedSyncSchema = Type.Object(
  {
    caller_identity: Type.Optional(NiCallerIdentitySchema),
    country_code: Type.String({
      pattern: '[A-Z]{2}',
      description:
        'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
      examples: ['GB'],
    }),
    country_code_iso3: Type.String({
      pattern: '[A-Z]{3}',
      description:
        'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
      examples: ['GBR'],
    }),
    country_name: Type.String({
      description: 'The full name of the country that `number` is registered in.',
      examples: ['United Kingdom'],
    }),
    country_prefix: Type.String({
      description: 'The numeric prefix for the country that `number` is registered in.',
      examples: ['44'],
    }),
    current_carrier: Type.Optional(NiCurrentCarrierPropertiesSchema),
    international_format_number: Type.String({
      description: 'The `number` in your request in international format.',
      examples: ['447700900000'],
    }),
    lookup_outcome: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
        description:
          'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n--- | ---\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
        examples: [0],
      }),
    ),
    lookup_outcome_message: Type.Optional(
      Type.String({
        description: 'Shows if all information about a phone number has been returned.',
        examples: ['Success'],
      }),
    ),
    national_format_number: Type.String({
      description:
        'The `number` in your request in the format used by the country the number belongs to.',
      examples: ['07700 900000'],
    }),
    original_carrier: Type.Optional(NiInitialCarrierPropertiesSchema),
    ported: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('unknown'),
            Type.Literal('ported'),
            Type.Literal('not_ported'),
            Type.Literal('assumed_not_ported'),
            Type.Literal('assumed_ported'),
            Type.Literal('null'),
          ],
          {
            description:
              'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
            examples: ['not_ported'],
          },
        ),
        Type.Null(),
      ]),
    ),
    reachable: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('unknown'),
            Type.Literal('reachable'),
            Type.Literal('undeliverable'),
            Type.Literal('absent'),
            Type.Literal('bad_number'),
            Type.Literal('blacklisted'),
            Type.Literal('null'),
          ],
          {
            description: 'Can you call `number` now. This is applicable to mobile numbers only.',
            examples: ['reachable'],
          },
        ),
        Type.Null(),
      ]),
    ),
    real_time_data: Type.Optional(NiRealtimeDataSchema),
    refund_price: Type.Optional(
      Type.String({
        description:
          'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
        examples: ['0.01500000'],
      }),
    ),
    remaining_balance: Type.Optional(
      Type.String({
        description: 'Your account balance in EUR after this request.',
        examples: ['1.23456789'],
      }),
    ),
    request_id: Type.String({
      maxLength: 40,
      description:
        'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
      examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    }),
    request_price: Type.Optional(
      Type.String({
        description: 'The amount in EUR charged to your account.',
        examples: ['0.04000000'],
      }),
    ),
    roaming: Type.Optional(NiRoamingSchema),
    status: NiStandardAdvancedStatusSchema,
    status_message: Type.String({
      description: 'The status description of your request.',
      examples: ['Success'],
    }),
    valid_number: Type.Optional(
      Type.Union(
        [
          Type.Literal('unknown'),
          Type.Literal('valid'),
          Type.Literal('not_valid'),
          Type.Literal('inferred'),
          Type.Literal('inferred_not_valid'),
        ],
        {
          description:
            'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
          examples: ['valid'],
        },
      ),
    ),
  },
  { ref: 'niResponseJsonAdvancedSync', description: 'Advanced Response (sync)' },
)

export type NiResponseJsonAdvancedSync = Static<typeof NiResponseJsonAdvancedSyncSchema>

export const NiResponseJsonBasicSchema = Type.Object(
  {
    country_code: Type.Optional(
      Type.String({
        pattern: '[A-Z]{2}',
        description:
          'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
        examples: ['GB'],
      }),
    ),
    country_code_iso3: Type.Optional(
      Type.String({
        pattern: '[A-Z]{3}',
        description:
          'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
        examples: ['GBR'],
      }),
    ),
    country_name: Type.Optional(
      Type.String({
        description: 'The full name of the country that `number` is registered in.',
        examples: ['United Kingdom'],
      }),
    ),
    country_prefix: Type.Optional(
      Type.String({
        description: 'The numeric prefix for the country that `number` is registered in.',
        examples: ['44'],
      }),
    ),
    international_format_number: Type.Optional(
      Type.String({
        description: 'The `number` in your request in international format.',
        examples: ['447700900000'],
      }),
    ),
    national_format_number: Type.Optional(
      Type.String({
        description:
          'The `number` in your request in the format used by the country the number belongs to.',
        examples: ['07700 900000'],
      }),
    ),
    request_id: Type.Optional(
      Type.String({
        maxLength: 40,
        description:
          'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      }),
    ),
    status: Type.Optional(NiBasicStatusSchema),
    status_message: Type.Optional(
      Type.String({
        description: 'The status description of your request.',
        examples: ['Success'],
      }),
    ),
  },
  { ref: 'niResponseJsonBasic' },
)

export type NiResponseJsonBasic = Static<typeof NiResponseJsonBasicSchema>

export const NiResponseJsonStandardSchema = Type.Intersect(
  [
    NiResponseJsonBasicSchema,
    Type.Object({
      caller_identity: Type.Optional(NiCallerIdentitySchema),
      caller_name: Type.Optional(
        Type.String({
          description:
            'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
          examples: ['John Smith'],
        }),
      ),
      caller_type: Type.Optional(
        Type.Union([Type.Literal('business'), Type.Literal('consumer'), Type.Literal('unknown')], {
          description:
            'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
          examples: ['consumer'],
        }),
      ),
      current_carrier: Type.Optional(Type.Union([NiCurrentCarrierPropertiesSchema, Type.Null()])),
      first_name: Type.Optional(
        Type.String({
          description:
            'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
          examples: ['John'],
        }),
      ),
      last_name: Type.Optional(
        Type.String({
          description:
            'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
          examples: ['Smith'],
        }),
      ),
      original_carrier: Type.Optional(NiInitialCarrierPropertiesSchema),
      ported: Type.Optional(
        Type.Union([
          Type.Union(
            [
              Type.Literal('unknown'),
              Type.Literal('ported'),
              Type.Literal('not_ported'),
              Type.Literal('assumed_not_ported'),
              Type.Literal('assumed_ported'),
              Type.Literal('null'),
            ],
            {
              description:
                'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
              examples: ['not_ported'],
            },
          ),
          Type.Null(),
        ]),
      ),
      refund_price: Type.Optional(
        Type.String({
          description:
            'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
          examples: ['0.01500000'],
        }),
      ),
      remaining_balance: Type.Optional(
        Type.String({
          description: 'Your account balance in EUR after this request.',
          examples: ['1.23456789'],
        }),
      ),
      request_price: Type.Optional(
        Type.String({
          description: 'The amount in EUR charged to your account.',
          examples: ['0.04000000'],
        }),
      ),
    }),
  ],
  { ref: 'niResponseJsonStandard', description: 'Standard Response' },
)

export type NiResponseJsonStandard = Static<typeof NiResponseJsonStandardSchema>

export const NiResponseJsonStandardRoamingUnknownSchema = Type.Intersect(
  [
    NiResponseJsonBasicSchema,
    Type.Object({
      caller_identity: Type.Optional(NiCallerIdentitySchema),
      caller_name: Type.Optional(
        Type.String({
          description:
            'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
          examples: ['John Smith'],
        }),
      ),
      caller_type: Type.Optional(
        Type.Union([Type.Literal('business'), Type.Literal('consumer'), Type.Literal('unknown')], {
          description:
            'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
          examples: ['consumer'],
        }),
      ),
      current_carrier: Type.Optional(Type.Union([NiCurrentCarrierPropertiesSchema, Type.Null()])),
      first_name: Type.Optional(
        Type.String({
          description:
            'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
          examples: ['John'],
        }),
      ),
      last_name: Type.Optional(
        Type.String({
          description:
            'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
          examples: ['Smith'],
        }),
      ),
      original_carrier: Type.Optional(NiInitialCarrierPropertiesSchema),
      ported: Type.Optional(
        Type.Union([
          Type.Union(
            [
              Type.Literal('unknown'),
              Type.Literal('ported'),
              Type.Literal('not_ported'),
              Type.Literal('assumed_not_ported'),
              Type.Literal('assumed_ported'),
              Type.Literal('null'),
            ],
            {
              description:
                'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
              examples: ['not_ported'],
            },
          ),
          Type.Null(),
        ]),
      ),
      refund_price: Type.Optional(
        Type.String({
          description:
            'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
          examples: ['0.01500000'],
        }),
      ),
      remaining_balance: Type.Optional(
        Type.String({
          description: 'Your account balance in EUR after this request.',
          examples: ['1.23456789'],
        }),
      ),
      request_price: Type.Optional(
        Type.String({
          description: 'The amount in EUR charged to your account.',
          examples: ['0.04000000'],
        }),
      ),
    }),
  ],
  { ref: 'niResponseJsonStandardRoamingUnknown', description: 'Unknown Roaming' },
)

export type NiResponseJsonStandardRoamingUnknown = Static<
  typeof NiResponseJsonStandardRoamingUnknownSchema
>

export const NiResponseXmlAdvancedSchema = Type.Object(
  {
    caller_identity: Type.Optional(
      Type.Object(
        {
          'caller-name': Type.Optional(
            Type.String({
              description:
                'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
              examples: ['John Smith'],
            }),
          ),
          'caller-type': Type.Optional(
            Type.Union(
              [Type.Literal('business'), Type.Literal('consumer'), Type.Literal('unknown')],
              {
                description:
                  'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
                examples: ['consumer'],
              },
            ),
          ),
          'first-name': Type.Optional(
            Type.String({
              description:
                'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
              examples: ['John'],
            }),
          ),
          'last-name': Type.Optional(
            Type.String({
              description:
                'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
              examples: ['Smith'],
            }),
          ),
        },
        {
          description:
            'Contains details of the number owner, if `cnam` was set to `true` in the request.',
        },
      ),
    ),
    caller_name: Type.Optional(
      Type.String({
        description:
          'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
        examples: ['John Smith'],
      }),
    ),
    caller_type: Type.Optional(
      Type.Union([Type.Literal('business'), Type.Literal('consumer'), Type.Literal('unknown')], {
        description:
          'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
        examples: ['consumer'],
      }),
    ),
    current_carrier: Type.Optional(NiCurrentCarrierPropertiesSchema),
    error: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(Type.String({ description: 'The status code', examples: [0] })),
          status_text: Type.Optional(
            Type.String({
              description: 'The status description of your request.',
              examples: ['Success'],
            }),
          ),
        },
        { description: 'The error code and status of your request' },
      ),
    ),
    firs_name: Type.Optional(
      Type.String({
        description:
          'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
        examples: ['John'],
      }),
    ),
    international_format_number: Type.Optional(
      Type.String({
        description: 'The `number` in your request in international format.',
        examples: ['447700900000'],
      }),
    ),
    ip_warnings: Type.Optional(
      Type.Union([
        Type.String({
          description: 'This property is deprecated and can safely be ignored.',
          examples: ['unknown'],
        }),
        Type.Null(),
      ]),
    ),
    last_name: Type.Optional(
      Type.String({
        description:
          'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
        examples: ['Smith'],
      }),
    ),
    local_number: Type.Optional(
      Type.Object(
        {
          country_code: Type.Optional(
            Type.String({
              pattern: '[A-Z]{2}',
              description:
                'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
              examples: ['GB'],
            }),
          ),
          country_code_iso3: Type.Optional(
            Type.String({
              pattern: '[A-Z]{3}',
              description:
                'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
              examples: ['GBR'],
            }),
          ),
          country_name: Type.Optional(
            Type.String({
              description: 'The full name of the country that `number` is registered in.',
              examples: ['United Kingdom'],
            }),
          ),
          country_prefix: Type.Optional(
            Type.String({
              description: 'The numeric prefix for the country that `number` is registered in.',
              examples: ['44'],
            }),
          ),
          number: Type.Optional(
            Type.String({
              description:
                'The `number` in your request in the format used by the country the number belongs to.',
              examples: ['07700 900000'],
            }),
          ),
        },
        {
          description:
            'An object containing the `number` in your request in the format used by the country the number belongs to.',
        },
      ),
    ),
    lookup_outcome: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
              description:
                'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n-- | --\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
              examples: ['0'],
            }),
          ),
          lookup_outcome_message: Type.Optional(
            Type.String({
              description: 'Shows if all information about a phone number has been returned.',
              examples: ['Success'],
            }),
          ),
        },
        {
          description:
            'An object indicating whether all information about a phone number has been returned.',
        },
      ),
    ),
    original_carrier: Type.Optional(NiInitialCarrierPropertiesSchema),
    ported: Type.Optional(
      Type.Union([
        Type.Object(
          {
            ported_message: Type.Optional(
              Type.Union(
                [
                  Type.Literal('unknown'),
                  Type.Literal('ported'),
                  Type.Literal('not_ported'),
                  Type.Literal('assumed_not_ported'),
                  Type.Literal('assumed_ported'),
                ],
                {
                  description:
                    'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
                  examples: ['not_ported'],
                },
              ),
            ),
          },
          {
            description:
              'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
          },
        ),
        Type.Null(),
      ]),
    ),
    reachable: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('unknown'),
            Type.Literal('reachable'),
            Type.Literal('undeliverable'),
            Type.Literal('absent'),
            Type.Literal('bad_number'),
            Type.Literal('blacklisted'),
            Type.Literal('null'),
          ],
          {
            description: 'Can you call `number` now. This is applicable to mobile numbers only.',
            examples: ['reachable'],
          },
        ),
        Type.Null(),
      ]),
    ),
    remaining_balance: Type.Optional(
      Type.String({
        description: 'Your account balance in EUR after this request.',
        examples: ['1.23456789'],
      }),
    ),
    request_id: Type.Optional(
      Type.String({
        maxLength: 40,
        description:
          'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      }),
    ),
    request_price: Type.Optional(
      Type.String({
        description:
          'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
        examples: ['0.01500000'],
      }),
    ),
    roaming: Type.Optional(NiRoamingSchema),
    valid_number: Type.Optional(
      Type.Union(
        [
          Type.Literal('unknown'),
          Type.Literal('valid'),
          Type.Literal('not_valid'),
          Type.Literal('inferred_not_valid'),
        ],
        {
          description:
            'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
          examples: ['valid'],
        },
      ),
    ),
  },
  { ref: 'niResponseXmlAdvanced', description: 'Advanced' },
)

export type NiResponseXmlAdvanced = Static<typeof NiResponseXmlAdvancedSchema>

export const NiResponseXmlBasicSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(Type.String({ description: 'The status code', examples: [0] })),
          status_text: Type.Optional(
            Type.String({
              description: 'The status description of your request.',
              examples: ['Success'],
            }),
          ),
        },
        { description: 'The error code and status of your request' },
      ),
    ),
    international_format_number: Type.Optional(
      Type.String({
        description: 'The `number` in your request in international format.',
        examples: ['447700900000'],
      }),
    ),
    local_number: Type.Optional(
      Type.Object(
        {
          country_code: Type.Optional(
            Type.String({
              pattern: '[A-Z]{2}',
              description:
                'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
              examples: ['GB'],
            }),
          ),
          country_code_iso3: Type.Optional(
            Type.String({
              pattern: '[A-Z]{3}',
              description:
                'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
              examples: ['GBR'],
            }),
          ),
          country_name: Type.Optional(
            Type.String({
              description: 'The full name of the country that `number` is registered in.',
              examples: ['United Kingdom'],
            }),
          ),
          country_prefix: Type.Optional(
            Type.String({
              description: 'The numeric prefix for the country that `number` is registered in.',
              examples: ['44'],
            }),
          ),
          number: Type.Optional(
            Type.String({
              description:
                'The `number` in your request in the format used by the country the number belongs to.',
              examples: ['07700 900000'],
            }),
          ),
        },
        {
          description:
            'An object containing the `number` in your request in the format used by the country the number belongs to.',
        },
      ),
    ),
    request_id: Type.Optional(
      Type.String({
        maxLength: 40,
        description:
          'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      }),
    ),
  },
  { ref: 'niResponseXmlBasic', description: 'Basic' },
)

export type NiResponseXmlBasic = Static<typeof NiResponseXmlBasicSchema>

export const NiResponseXmlStandardSchema = Type.Object(
  {
    caller_identity: Type.Optional(
      Type.Object(
        {
          'caller-name': Type.Optional(
            Type.String({
              description:
                'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
              examples: ['John Smith'],
            }),
          ),
          'caller-type': Type.Optional(
            Type.Union(
              [Type.Literal('business'), Type.Literal('consumer'), Type.Literal('unknown')],
              {
                description:
                  'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
                examples: ['consumer'],
              },
            ),
          ),
          caller_name: Type.Optional(
            Type.String({
              description:
                'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
              examples: ['John Smith'],
            }),
          ),
          caller_type: Type.Optional(
            Type.Union(
              [Type.Literal('business'), Type.Literal('consumer'), Type.Literal('unknown')],
              {
                description:
                  'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
                examples: ['consumer'],
              },
            ),
          ),
          firs_name: Type.Optional(
            Type.String({
              description:
                'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
              examples: ['John'],
            }),
          ),
          'first-name': Type.Optional(
            Type.String({
              description:
                'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
              examples: ['John'],
            }),
          ),
          'last-name': Type.Optional(
            Type.String({
              description:
                'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
              examples: ['Smith'],
            }),
          ),
          last_name: Type.Optional(
            Type.String({
              description:
                'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
              examples: ['Smith'],
            }),
          ),
        },
        {
          description:
            'Contains details of the number owner, if `cnam` was set to `true` in the request.',
        },
      ),
    ),
    current_carrier: Type.Optional(Type.Union([NiCurrentCarrierPropertiesSchema, Type.Null()])),
    error: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(Type.String({ description: 'The status code', examples: [0] })),
          status_text: Type.Optional(
            Type.String({
              description: 'The status description of your request.',
              examples: ['Success'],
            }),
          ),
        },
        { description: 'The error code and status of your request' },
      ),
    ),
    international_format_number: Type.Optional(
      Type.String({
        description: 'The `number` in your request in international format.',
        examples: ['447700900000'],
      }),
    ),
    local_number: Type.Optional(
      Type.Object(
        {
          country_code: Type.Optional(
            Type.String({
              pattern: '[A-Z]{2}',
              description:
                'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
              examples: ['GB'],
            }),
          ),
          country_code_iso3: Type.Optional(
            Type.String({
              pattern: '[A-Z]{3}',
              description:
                'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
              examples: ['GBR'],
            }),
          ),
          country_name: Type.Optional(
            Type.String({
              description: 'The full name of the country that `number` is registered in.',
              examples: ['United Kingdom'],
            }),
          ),
          country_prefix: Type.Optional(
            Type.String({
              description: 'The numeric prefix for the country that `number` is registered in.',
              examples: ['44'],
            }),
          ),
          number: Type.Optional(
            Type.String({
              description:
                'The `number` in your request in the format used by the country the number belongs to.',
              examples: ['07700 900000'],
            }),
          ),
        },
        {
          description:
            'An object containing the `number` in your request in the format used by the country the number belongs to.',
        },
      ),
    ),
    original_carrier: Type.Optional(NiInitialCarrierPropertiesSchema),
    ported: Type.Optional(
      Type.Union([
        Type.Object(
          {
            ported_message: Type.Optional(
              Type.Union(
                [
                  Type.Literal('unknown'),
                  Type.Literal('ported'),
                  Type.Literal('not_ported'),
                  Type.Literal('assumed_not_ported'),
                  Type.Literal('assumed_ported'),
                ],
                {
                  description:
                    'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
                  examples: ['not_ported'],
                },
              ),
            ),
          },
          {
            description:
              'If the user has changed carrier for number. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported',
          },
        ),
        Type.Null(),
      ]),
    ),
    remaining_balance: Type.Optional(
      Type.String({
        description: 'Your account balance in EUR after this request.',
        examples: ['1.23456789'],
      }),
    ),
    request_id: Type.Optional(
      Type.String({
        maxLength: 40,
        description:
          'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      }),
    ),
    request_price: Type.Optional(
      Type.String({
        description:
          'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
        examples: ['0.01500000'],
      }),
    ),
  },
  { ref: 'niResponseXmlStandard', description: 'Standard' },
)

export type NiResponseXmlStandard = Static<typeof NiResponseXmlStandardSchema>

export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CnamParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const CountryParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '[A-Z]{2}' })),
)
export const FormatParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
)
export const IpParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NumberParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[0-9-+\\(\\)\\s]*$' })),
)
export const RealTimeDataParamsSchema = resolver(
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
