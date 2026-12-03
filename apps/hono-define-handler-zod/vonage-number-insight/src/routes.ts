import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NiAsyncResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  name: z.string(),
  tag: z.string().exactOptional(),
})

export type NiAsyncResponse = z.infer<typeof NiAsyncResponseSchema>

export const NiBasicStatusSchema = z
  .union([z.literal(0), z.literal(1), z.literal(3), z.literal(4), z.literal(5), z.literal(9)])
  .meta({
    description:
      'Code | Text\n-- | --\n0 | Success - request accepted for delivery by .\n1 | Busy - you have made more requests in the last second than are permitted by your account. Please retry.\n3 | Invalid - your request is incomplete and missing some mandatory parameters.\n4 | Invalid credentials - the _api_key_ or _api_secret_ you supplied is either not valid or has been disabled.\n5 | Internal Error - the format of the recipient address is not valid.\n9 | Partner quota exceeded - your account does not have sufficient credit to process this request.\n',
    examples: [0],
  })

export type NiBasicStatus = z.infer<typeof NiBasicStatusSchema>

export const NiCallerIdentitySchema = z
  .object({
    caller_name: z
      .string()
      .meta({
        description:
          'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
        examples: ['John Smith'],
      })
      .exactOptional(),
    caller_type: z
      .enum(['business', 'consumer', 'unknown'])
      .meta({
        description:
          'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
        examples: ['consumer'],
      })
      .exactOptional(),
    first_name: z
      .string()
      .meta({
        description:
          'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
        examples: ['John'],
      })
      .exactOptional(),
    last_name: z
      .string()
      .meta({
        description:
          'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
        examples: ['Smith'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about the network `number` is currently connected to.' })

export type NiCallerIdentity = z.infer<typeof NiCallerIdentitySchema>

export const NiCurrentCarrierPropertiesSchema = z
  .object({
    country: z
      .string()
      .nullable()
      .meta({
        description:
          'The country that `number` is associated with. This is in ISO 3166-1 alpha-2   format.',
        examples: ['GB'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({
        description: 'The full name of the carrier that `number` is associated with.',
        examples: ['Acme Inc'],
      })
      .exactOptional(),
    network_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The [https://en.wikipedia.org/wiki/Mobile_country_code](https://en.wikipedia.org/wiki/Mobile_country_code) for the carrier`number` is associated with. Unreal numbers are marked as`null` and the request is rejected altogether if the number is impossible according to the [E.164](https://en.wikipedia.org/wiki/E.164) guidelines.',
        examples: ['12345'],
      })
      .exactOptional(),
    network_type: z
      .enum([
        'mobile',
        'landline',
        'landline_premium',
        'landline_tollfree',
        'virtual',
        'unknown',
        'pager',
        'null',
      ])
      .nullable()
      .meta({
        description: 'The type of network that `number` is associated with.',
        examples: ['mobile'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Information about the network `number` is currently connected to.' })

export type NiCurrentCarrierProperties = z.infer<typeof NiCurrentCarrierPropertiesSchema>

export const NiInitialCarrierPropertiesSchema = z
  .object({
    country: z
      .string()
      .nullable()
      .meta({
        description:
          'The country that `number` is associated with. This is in ISO 3166-1 alpha-2   format.',
        examples: ['GB'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({
        description: 'The full name of the carrier that `number` is associated with.',
        examples: ['Acme Inc'],
      })
      .exactOptional(),
    network_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The [https://en.wikipedia.org/wiki/Mobile_country_code](https://en.wikipedia.org/wiki/Mobile_country_code) for the carrier`number` is associated with. Unreal numbers are marked as`null` and the request is rejected altogether if the number is impossible according to the [E.164](https://en.wikipedia.org/wiki/E.164) guidelines.',
        examples: ['12345'],
      })
      .exactOptional(),
    network_type: z
      .enum([
        'mobile',
        'landline',
        'landline_premium',
        'landline_tollfree',
        'virtual',
        'unknown',
        'pager',
        'null',
      ])
      .nullable()
      .meta({
        description: 'The type of network that `number` is associated with.',
        examples: ['mobile'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Information about the network `number` was initially connected to.' })

export type NiInitialCarrierProperties = z.infer<typeof NiInitialCarrierPropertiesSchema>

export const NiRealtimeDataSchema = z
  .object({
    active_status: z
      .string()
      .meta({
        description:
          "Whether the end-user's phone number is active within an operator's `network`. Can be `active`, `inactive` or null.",
        examples: ['true'],
      })
      .exactOptional(),
    handset_status: z
      .string()
      .meta({
        description: "Whether the end-user's handset is turned on or off.",
        examples: ['On'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Real time data about the `number`' })

export type NiRealtimeData = z.infer<typeof NiRealtimeDataSchema>

export const NiStandardAdvancedStatusSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(9),
    z.literal(19),
    z.literal(43),
    z.literal(44),
    z.literal(45),
    z.literal(999),
  ])
  .meta({
    description:
      'Code | Text\n-- | --\n0 | Success - request accepted for delivery by .\n1 | Busy - you have made more requests in the last second than are permitted by your account. Please retry.\n3 | Invalid - your request is incomplete and missing some mandatory parameters.\n4 | Invalid credentials - the _api_key_ or _api_secret_ you supplied is either not valid or has been disabled.\n5 | Internal Error - the format of the recipient address is not valid.\n9 | Partner quota exceeded - your account does not have sufficient credit to process this request.\n19 | Facility Not Allowed - your request makes use of a facility that is not enabled on your account.\n43, 44, 45 | Live mobile lookup not returned. Not all return parameters are available.\n999 | Request unparseable.\n',
    examples: [0],
  })

export type NiStandardAdvancedStatus = z.infer<typeof NiStandardAdvancedStatusSchema>

export const NiResponseAsyncSchema = z.object({
  error_text: z
    .string()
    .meta({
      description:
        'The status description of your request. Note: This field is equivalent to `status_message` field in the other endpoints',
      examples: ['Success'],
    })
    .exactOptional(),
  number: z
    .string()
    .meta({ description: 'The `number` in your request', examples: ['447700900000'] })
    .exactOptional(),
  remaining_balance: z
    .string()
    .meta({
      description: 'Your account balance in EUR after this request.',
      examples: ['1.23456789'],
    })
    .exactOptional(),
  request_id: z
    .string()
    .max(40)
    .meta({
      description:
        'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
      examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    })
    .exactOptional(),
  request_price: z
    .string()
    .meta({
      description:
        'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
      examples: ['0.01500000'],
    })
    .exactOptional(),
  status: NiStandardAdvancedStatusSchema.exactOptional(),
})

export type NiResponseAsync = z.infer<typeof NiResponseAsyncSchema>

export const NiRoamingSchema = z
  .object({
    roaming_country_code: z
      .string()
      .meta({
        description:
          'If `number` is `roaming`, this is the [code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country `number` is roaming in.',
        examples: ['US'],
      })
      .exactOptional(),
    roaming_network_code: z
      .string()
      .meta({
        description:
          'If `number` is `roaming`, this is the id of the carrier network `number` is roaming in.',
        examples: ['12345'],
      })
      .exactOptional(),
    roaming_network_name: z
      .string()
      .meta({
        description:
          'If `number` is `roaming`, this is the name of the carrier network `number` is roaming in.',
        examples: ['Acme Inc'],
      })
      .exactOptional(),
    status: z
      .enum(['roaming', 'not_roaming'])
      .meta({ description: 'Is `number` outside its home carrier network.', examples: ['roaming'] })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Information about the roaming status for `number`. This is applicable to mobile numbers only. If unknown, this may return a string of `unknown` instead of an object.',
  })

export type NiRoaming = z.infer<typeof NiRoamingSchema>

export const NiResponseJsonAdvancedAsyncSchema = z
  .object({
    caller_identity: NiCallerIdentitySchema.exactOptional(),
    country_code: z
      .string()
      .regex(/[A-Z]{2}/)
      .meta({
        description:
          'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
        examples: ['GB'],
      }),
    country_code_iso3: z
      .string()
      .regex(/[A-Z]{3}/)
      .meta({
        description:
          'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
        examples: ['GBR'],
      }),
    country_name: z
      .string()
      .meta({
        description: 'The full name of the country that `number` is registered in.',
        examples: ['United Kingdom'],
      }),
    country_prefix: z
      .string()
      .meta({
        description: 'The numeric prefix for the country that `number` is registered in.',
        examples: ['44'],
      }),
    current_carrier: NiCurrentCarrierPropertiesSchema.exactOptional(),
    international_format_number: z
      .string()
      .meta({
        description: 'The `number` in your request in international format.',
        examples: ['447700900000'],
      }),
    lookup_outcome: z
      .union([z.literal(0), z.literal(1), z.literal(2)])
      .meta({
        description:
          'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n--- | ---\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
        examples: [0],
      })
      .exactOptional(),
    lookup_outcome_message: z
      .string()
      .meta({
        description: 'Shows if all information about a phone number has been returned.',
        examples: ['Success'],
      })
      .exactOptional(),
    national_format_number: z
      .string()
      .meta({
        description:
          'The `number` in your request in the format used by the country the number belongs to.',
        examples: ['07700 900000'],
      }),
    original_carrier: NiInitialCarrierPropertiesSchema.exactOptional(),
    ported: z
      .enum(['unknown', 'ported', 'not_ported', 'assumed_not_ported', 'assumed_ported', 'null'])
      .nullable()
      .meta({
        description:
          'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
        examples: ['not_ported'],
      })
      .exactOptional(),
    reachable: z
      .enum([
        'unknown',
        'reachable',
        'undeliverable',
        'absent',
        'bad_number',
        'blacklisted',
        'null',
      ])
      .nullable()
      .meta({
        description: 'Can you call `number` now. This is applicable to mobile numbers only.',
        examples: ['reachable'],
      })
      .exactOptional(),
    refund_price: z
      .string()
      .meta({
        description:
          'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
        examples: ['0.01500000'],
      })
      .exactOptional(),
    remaining_balance: z
      .string()
      .meta({
        description: 'Your account balance in EUR after this request.',
        examples: ['1.23456789'],
      })
      .exactOptional(),
    request_id: z
      .string()
      .max(40)
      .meta({
        description:
          'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      }),
    request_price: z
      .string()
      .meta({ description: 'The amount in EUR charged to your account.', examples: ['0.04000000'] })
      .exactOptional(),
    roaming: NiRoamingSchema.exactOptional(),
    status: NiStandardAdvancedStatusSchema,
    status_message: z
      .string()
      .meta({ description: 'The status description of your request.', examples: ['Success'] }),
    valid_number: z
      .enum(['unknown', 'valid', 'not_valid', 'inferred', 'inferred_not_valid'])
      .meta({
        description:
          'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
        examples: ['valid'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Advanced Response (Async)' })

export type NiResponseJsonAdvancedAsync = z.infer<typeof NiResponseJsonAdvancedAsyncSchema>

export const NiResponseJsonAdvancedRoamingUnknownSchema = z
  .object({
    caller_identity: NiCallerIdentitySchema.exactOptional(),
    country_code: z
      .string()
      .regex(/[A-Z]{2}/)
      .meta({
        description:
          'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
        examples: ['GB'],
      }),
    country_code_iso3: z
      .string()
      .regex(/[A-Z]{3}/)
      .meta({
        description:
          'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
        examples: ['GBR'],
      }),
    country_name: z
      .string()
      .meta({
        description: 'The full name of the country that `number` is registered in.',
        examples: ['United Kingdom'],
      }),
    country_prefix: z
      .string()
      .meta({
        description: 'The numeric prefix for the country that `number` is registered in.',
        examples: ['44'],
      }),
    current_carrier: NiCurrentCarrierPropertiesSchema.exactOptional(),
    international_format_number: z
      .string()
      .meta({
        description: 'The `number` in your request in international format.',
        examples: ['447700900000'],
      }),
    lookup_outcome: z
      .union([z.literal(0), z.literal(1), z.literal(2)])
      .meta({
        description:
          'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n--- | ---\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
        examples: [0],
      })
      .exactOptional(),
    lookup_outcome_message: z
      .string()
      .meta({
        description: 'Shows if all information about a phone number has been returned.',
        examples: ['Success'],
      })
      .exactOptional(),
    national_format_number: z
      .string()
      .meta({
        description:
          'The `number` in your request in the format used by the country the number belongs to.',
        examples: ['07700 900000'],
      }),
    original_carrier: NiInitialCarrierPropertiesSchema.exactOptional(),
    ported: z
      .enum(['unknown', 'ported', 'not_ported', 'assumed_not_ported', 'assumed_ported', 'null'])
      .nullable()
      .meta({
        description:
          'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
        examples: ['not_ported'],
      })
      .exactOptional(),
    reachable: z
      .enum([
        'unknown',
        'reachable',
        'undeliverable',
        'absent',
        'bad_number',
        'blacklisted',
        'null',
      ])
      .nullable()
      .meta({
        description: 'Can you call `number` now. This is applicable to mobile numbers only.',
        examples: ['reachable'],
      })
      .exactOptional(),
    refund_price: z
      .string()
      .meta({
        description:
          'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
        examples: ['0.01500000'],
      })
      .exactOptional(),
    remaining_balance: z
      .string()
      .meta({
        description: 'Your account balance in EUR after this request.',
        examples: ['1.23456789'],
      })
      .exactOptional(),
    request_id: z
      .string()
      .max(40)
      .meta({
        description:
          'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      }),
    request_price: z
      .string()
      .meta({ description: 'The amount in EUR charged to your account.', examples: ['0.04000000'] })
      .exactOptional(),
    roaming: z
      .literal('unknown')
      .meta({ examples: ['unknown'] })
      .exactOptional(),
    status: NiStandardAdvancedStatusSchema,
    status_message: z
      .string()
      .meta({ description: 'The status description of your request.', examples: ['Success'] }),
    valid_number: z
      .enum(['unknown', 'valid', 'not_valid', 'inferred', 'inferred_not_valid'])
      .meta({
        description:
          'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
        examples: ['valid'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Unknown Roaming' })

export type NiResponseJsonAdvancedRoamingUnknown = z.infer<
  typeof NiResponseJsonAdvancedRoamingUnknownSchema
>

export const NiResponseJsonAdvancedSyncSchema = z
  .object({
    caller_identity: NiCallerIdentitySchema.exactOptional(),
    country_code: z
      .string()
      .regex(/[A-Z]{2}/)
      .meta({
        description:
          'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
        examples: ['GB'],
      }),
    country_code_iso3: z
      .string()
      .regex(/[A-Z]{3}/)
      .meta({
        description:
          'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
        examples: ['GBR'],
      }),
    country_name: z
      .string()
      .meta({
        description: 'The full name of the country that `number` is registered in.',
        examples: ['United Kingdom'],
      }),
    country_prefix: z
      .string()
      .meta({
        description: 'The numeric prefix for the country that `number` is registered in.',
        examples: ['44'],
      }),
    current_carrier: NiCurrentCarrierPropertiesSchema.exactOptional(),
    international_format_number: z
      .string()
      .meta({
        description: 'The `number` in your request in international format.',
        examples: ['447700900000'],
      }),
    lookup_outcome: z
      .union([z.literal(0), z.literal(1), z.literal(2)])
      .meta({
        description:
          'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n--- | ---\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
        examples: [0],
      })
      .exactOptional(),
    lookup_outcome_message: z
      .string()
      .meta({
        description: 'Shows if all information about a phone number has been returned.',
        examples: ['Success'],
      })
      .exactOptional(),
    national_format_number: z
      .string()
      .meta({
        description:
          'The `number` in your request in the format used by the country the number belongs to.',
        examples: ['07700 900000'],
      }),
    original_carrier: NiInitialCarrierPropertiesSchema.exactOptional(),
    ported: z
      .enum(['unknown', 'ported', 'not_ported', 'assumed_not_ported', 'assumed_ported', 'null'])
      .nullable()
      .meta({
        description:
          'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
        examples: ['not_ported'],
      })
      .exactOptional(),
    reachable: z
      .enum([
        'unknown',
        'reachable',
        'undeliverable',
        'absent',
        'bad_number',
        'blacklisted',
        'null',
      ])
      .nullable()
      .meta({
        description: 'Can you call `number` now. This is applicable to mobile numbers only.',
        examples: ['reachable'],
      })
      .exactOptional(),
    real_time_data: NiRealtimeDataSchema.exactOptional(),
    refund_price: z
      .string()
      .meta({
        description:
          'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
        examples: ['0.01500000'],
      })
      .exactOptional(),
    remaining_balance: z
      .string()
      .meta({
        description: 'Your account balance in EUR after this request.',
        examples: ['1.23456789'],
      })
      .exactOptional(),
    request_id: z
      .string()
      .max(40)
      .meta({
        description:
          'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      }),
    request_price: z
      .string()
      .meta({ description: 'The amount in EUR charged to your account.', examples: ['0.04000000'] })
      .exactOptional(),
    roaming: NiRoamingSchema.exactOptional(),
    status: NiStandardAdvancedStatusSchema,
    status_message: z
      .string()
      .meta({ description: 'The status description of your request.', examples: ['Success'] }),
    valid_number: z
      .enum(['unknown', 'valid', 'not_valid', 'inferred', 'inferred_not_valid'])
      .meta({
        description:
          'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
        examples: ['valid'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Advanced Response (sync)' })

export type NiResponseJsonAdvancedSync = z.infer<typeof NiResponseJsonAdvancedSyncSchema>

export const NiResponseJsonBasicSchema = z.object({
  country_code: z
    .string()
    .regex(/[A-Z]{2}/)
    .meta({
      description:
        'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
      examples: ['GB'],
    })
    .exactOptional(),
  country_code_iso3: z
    .string()
    .regex(/[A-Z]{3}/)
    .meta({
      description:
        'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
      examples: ['GBR'],
    })
    .exactOptional(),
  country_name: z
    .string()
    .meta({
      description: 'The full name of the country that `number` is registered in.',
      examples: ['United Kingdom'],
    })
    .exactOptional(),
  country_prefix: z
    .string()
    .meta({
      description: 'The numeric prefix for the country that `number` is registered in.',
      examples: ['44'],
    })
    .exactOptional(),
  international_format_number: z
    .string()
    .meta({
      description: 'The `number` in your request in international format.',
      examples: ['447700900000'],
    })
    .exactOptional(),
  national_format_number: z
    .string()
    .meta({
      description:
        'The `number` in your request in the format used by the country the number belongs to.',
      examples: ['07700 900000'],
    })
    .exactOptional(),
  request_id: z
    .string()
    .max(40)
    .meta({
      description:
        'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
      examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    })
    .exactOptional(),
  status: NiBasicStatusSchema.exactOptional(),
  status_message: z
    .string()
    .meta({ description: 'The status description of your request.', examples: ['Success'] })
    .exactOptional(),
})

export type NiResponseJsonBasic = z.infer<typeof NiResponseJsonBasicSchema>

export const NiResponseJsonStandardSchema = z
  .intersection(
    NiResponseJsonBasicSchema,
    z.object({
      caller_identity: NiCallerIdentitySchema.exactOptional(),
      caller_name: z
        .string()
        .meta({
          description:
            'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
          examples: ['John Smith'],
        })
        .exactOptional(),
      caller_type: z
        .enum(['business', 'consumer', 'unknown'])
        .meta({
          description:
            'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
          examples: ['consumer'],
        })
        .exactOptional(),
      current_carrier: NiCurrentCarrierPropertiesSchema.nullable().exactOptional(),
      first_name: z
        .string()
        .meta({
          description:
            'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
          examples: ['John'],
        })
        .exactOptional(),
      last_name: z
        .string()
        .meta({
          description:
            'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
          examples: ['Smith'],
        })
        .exactOptional(),
      original_carrier: NiInitialCarrierPropertiesSchema.exactOptional(),
      ported: z
        .enum(['unknown', 'ported', 'not_ported', 'assumed_not_ported', 'assumed_ported', 'null'])
        .nullable()
        .meta({
          description:
            'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
          examples: ['not_ported'],
        })
        .exactOptional(),
      refund_price: z
        .string()
        .meta({
          description:
            'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
          examples: ['0.01500000'],
        })
        .exactOptional(),
      remaining_balance: z
        .string()
        .meta({
          description: 'Your account balance in EUR after this request.',
          examples: ['1.23456789'],
        })
        .exactOptional(),
      request_price: z
        .string()
        .meta({
          description: 'The amount in EUR charged to your account.',
          examples: ['0.04000000'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Standard Response' })

export type NiResponseJsonStandard = z.infer<typeof NiResponseJsonStandardSchema>

export const NiResponseJsonStandardRoamingUnknownSchema = z
  .intersection(
    NiResponseJsonBasicSchema,
    z.object({
      caller_identity: NiCallerIdentitySchema.exactOptional(),
      caller_name: z
        .string()
        .meta({
          description:
            'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
          examples: ['John Smith'],
        })
        .exactOptional(),
      caller_type: z
        .enum(['business', 'consumer', 'unknown'])
        .meta({
          description:
            'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
          examples: ['consumer'],
        })
        .exactOptional(),
      current_carrier: NiCurrentCarrierPropertiesSchema.nullable().exactOptional(),
      first_name: z
        .string()
        .meta({
          description:
            'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
          examples: ['John'],
        })
        .exactOptional(),
      last_name: z
        .string()
        .meta({
          description:
            'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
          examples: ['Smith'],
        })
        .exactOptional(),
      original_carrier: NiInitialCarrierPropertiesSchema.exactOptional(),
      ported: z
        .enum(['unknown', 'ported', 'not_ported', 'assumed_not_ported', 'assumed_ported', 'null'])
        .nullable()
        .meta({
          description:
            'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
          examples: ['not_ported'],
        })
        .exactOptional(),
      refund_price: z
        .string()
        .meta({
          description:
            'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
          examples: ['0.01500000'],
        })
        .exactOptional(),
      remaining_balance: z
        .string()
        .meta({
          description: 'Your account balance in EUR after this request.',
          examples: ['1.23456789'],
        })
        .exactOptional(),
      request_price: z
        .string()
        .meta({
          description: 'The amount in EUR charged to your account.',
          examples: ['0.04000000'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Unknown Roaming' })

export type NiResponseJsonStandardRoamingUnknown = z.infer<
  typeof NiResponseJsonStandardRoamingUnknownSchema
>

export const NiResponseXmlAdvancedSchema = z
  .object({
    caller_identity: z
      .object({
        'caller-name': z
          .string()
          .meta({
            description:
              'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
            examples: ['John Smith'],
          })
          .exactOptional(),
        'caller-type': z
          .enum(['business', 'consumer', 'unknown'])
          .meta({
            description:
              'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
            examples: ['consumer'],
          })
          .exactOptional(),
        'first-name': z
          .string()
          .meta({
            description:
              'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
            examples: ['John'],
          })
          .exactOptional(),
        'last-name': z
          .string()
          .meta({
            description:
              'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
            examples: ['Smith'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Contains details of the number owner, if `cnam` was set to `true` in the request.',
      })
      .exactOptional(),
    caller_name: z
      .string()
      .meta({
        description:
          'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
        examples: ['John Smith'],
      })
      .exactOptional(),
    caller_type: z
      .enum(['business', 'consumer', 'unknown'])
      .meta({
        description:
          'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
        examples: ['consumer'],
      })
      .exactOptional(),
    current_carrier: NiCurrentCarrierPropertiesSchema.exactOptional(),
    error: z
      .object({
        code: z
          .string()
          .meta({ description: 'The status code', examples: [0] })
          .exactOptional(),
        status_text: z
          .string()
          .meta({ description: 'The status description of your request.', examples: ['Success'] })
          .exactOptional(),
      })
      .meta({ description: 'The error code and status of your request' })
      .exactOptional(),
    firs_name: z
      .string()
      .meta({
        description:
          'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
        examples: ['John'],
      })
      .exactOptional(),
    international_format_number: z
      .string()
      .meta({
        description: 'The `number` in your request in international format.',
        examples: ['447700900000'],
      })
      .exactOptional(),
    ip_warnings: z
      .string()
      .nullable()
      .meta({
        description: 'This property is deprecated and can safely be ignored.',
        examples: ['unknown'],
      })
      .exactOptional(),
    last_name: z
      .string()
      .meta({
        description:
          'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
        examples: ['Smith'],
      })
      .exactOptional(),
    local_number: z
      .object({
        country_code: z
          .string()
          .regex(/[A-Z]{2}/)
          .meta({
            description:
              'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
            examples: ['GB'],
          })
          .exactOptional(),
        country_code_iso3: z
          .string()
          .regex(/[A-Z]{3}/)
          .meta({
            description:
              'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
            examples: ['GBR'],
          })
          .exactOptional(),
        country_name: z
          .string()
          .meta({
            description: 'The full name of the country that `number` is registered in.',
            examples: ['United Kingdom'],
          })
          .exactOptional(),
        country_prefix: z
          .string()
          .meta({
            description: 'The numeric prefix for the country that `number` is registered in.',
            examples: ['44'],
          })
          .exactOptional(),
        number: z
          .string()
          .meta({
            description:
              'The `number` in your request in the format used by the country the number belongs to.',
            examples: ['07700 900000'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'An object containing the `number` in your request in the format used by the country the number belongs to.',
      })
      .exactOptional(),
    lookup_outcome: z
      .object({
        code: z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .meta({
            description:
              'Shows if all information about a phone number has been returned. Possible values:\n\nCode | Text\n-- | --\n0 | Success\n1 | Partial success - some fields populated\n2 | Failed\n',
            examples: ['0'],
          })
          .exactOptional(),
        lookup_outcome_message: z
          .string()
          .meta({
            description: 'Shows if all information about a phone number has been returned.',
            examples: ['Success'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'An object indicating whether all information about a phone number has been returned.',
      })
      .exactOptional(),
    original_carrier: NiInitialCarrierPropertiesSchema.exactOptional(),
    ported: z
      .object({
        ported_message: z
          .enum(['unknown', 'ported', 'not_ported', 'assumed_not_ported', 'assumed_ported'])
          .meta({
            description:
              'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
            examples: ['not_ported'],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
      })
      .exactOptional(),
    reachable: z
      .enum([
        'unknown',
        'reachable',
        'undeliverable',
        'absent',
        'bad_number',
        'blacklisted',
        'null',
      ])
      .nullable()
      .meta({
        description: 'Can you call `number` now. This is applicable to mobile numbers only.',
        examples: ['reachable'],
      })
      .exactOptional(),
    remaining_balance: z
      .string()
      .meta({
        description: 'Your account balance in EUR after this request.',
        examples: ['1.23456789'],
      })
      .exactOptional(),
    request_id: z
      .string()
      .max(40)
      .meta({
        description:
          'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      })
      .exactOptional(),
    request_price: z
      .string()
      .meta({
        description:
          'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
        examples: ['0.01500000'],
      })
      .exactOptional(),
    roaming: NiRoamingSchema.exactOptional(),
    valid_number: z
      .enum(['unknown', 'valid', 'not_valid', 'inferred_not_valid'])
      .meta({
        description:
          'Does `number` exist. `unknown` means the number could not be validated. `valid` means the number is valid. `not_valid` means the number is not valid. `inferred_not_valid` means that the number could not be determined as valid or invalid via an external system and the best guess is that the number is invalid. This is applicable to mobile numbers only.',
        examples: ['valid'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Advanced' })

export type NiResponseXmlAdvanced = z.infer<typeof NiResponseXmlAdvancedSchema>

export const NiResponseXmlBasicSchema = z
  .object({
    error: z
      .object({
        code: z
          .string()
          .meta({ description: 'The status code', examples: [0] })
          .exactOptional(),
        status_text: z
          .string()
          .meta({ description: 'The status description of your request.', examples: ['Success'] })
          .exactOptional(),
      })
      .meta({ description: 'The error code and status of your request' })
      .exactOptional(),
    international_format_number: z
      .string()
      .meta({
        description: 'The `number` in your request in international format.',
        examples: ['447700900000'],
      })
      .exactOptional(),
    local_number: z
      .object({
        country_code: z
          .string()
          .regex(/[A-Z]{2}/)
          .meta({
            description:
              'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
            examples: ['GB'],
          })
          .exactOptional(),
        country_code_iso3: z
          .string()
          .regex(/[A-Z]{3}/)
          .meta({
            description:
              'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
            examples: ['GBR'],
          })
          .exactOptional(),
        country_name: z
          .string()
          .meta({
            description: 'The full name of the country that `number` is registered in.',
            examples: ['United Kingdom'],
          })
          .exactOptional(),
        country_prefix: z
          .string()
          .meta({
            description: 'The numeric prefix for the country that `number` is registered in.',
            examples: ['44'],
          })
          .exactOptional(),
        number: z
          .string()
          .meta({
            description:
              'The `number` in your request in the format used by the country the number belongs to.',
            examples: ['07700 900000'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'An object containing the `number` in your request in the format used by the country the number belongs to.',
      })
      .exactOptional(),
    request_id: z
      .string()
      .max(40)
      .meta({
        description:
          'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Basic' })

export type NiResponseXmlBasic = z.infer<typeof NiResponseXmlBasicSchema>

export const NiResponseXmlStandardSchema = z
  .object({
    caller_identity: z
      .object({
        'caller-name': z
          .string()
          .meta({
            description:
              'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
            examples: ['John Smith'],
          })
          .exactOptional(),
        'caller-type': z
          .enum(['business', 'consumer', 'unknown'])
          .meta({
            description:
              'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
            examples: ['consumer'],
          })
          .exactOptional(),
        caller_name: z
          .string()
          .meta({
            description:
              'Full name of the person or business who owns the phone number. `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
            examples: ['John Smith'],
          })
          .exactOptional(),
        caller_type: z
          .enum(['business', 'consumer', 'unknown'])
          .meta({
            description:
              'The value will be `business` if the owner of a phone number is a business. If the owner is an individual the value will be `consumer`. The value will be `unknown` if this information is not available. This parameter is only present if `cnam` had a value of `true` within the request.',
            examples: ['consumer'],
          })
          .exactOptional(),
        firs_name: z
          .string()
          .meta({
            description:
              'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
            examples: ['John'],
          })
          .exactOptional(),
        'first-name': z
          .string()
          .meta({
            description:
              'First name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
            examples: ['John'],
          })
          .exactOptional(),
        'last-name': z
          .string()
          .meta({
            description:
              'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
            examples: ['Smith'],
          })
          .exactOptional(),
        last_name: z
          .string()
          .meta({
            description:
              'Last name of the person who owns the phone number if the owner is an individual. This parameter is only present if `cnam` had a value of `true` within the request.',
            examples: ['Smith'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Contains details of the number owner, if `cnam` was set to `true` in the request.',
      })
      .exactOptional(),
    current_carrier: NiCurrentCarrierPropertiesSchema.nullable().exactOptional(),
    error: z
      .object({
        code: z
          .string()
          .meta({ description: 'The status code', examples: [0] })
          .exactOptional(),
        status_text: z
          .string()
          .meta({ description: 'The status description of your request.', examples: ['Success'] })
          .exactOptional(),
      })
      .meta({ description: 'The error code and status of your request' })
      .exactOptional(),
    international_format_number: z
      .string()
      .meta({
        description: 'The `number` in your request in international format.',
        examples: ['447700900000'],
      })
      .exactOptional(),
    local_number: z
      .object({
        country_code: z
          .string()
          .regex(/[A-Z]{2}/)
          .meta({
            description:
              'Two character country code for `number`. This is in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
            examples: ['GB'],
          })
          .exactOptional(),
        country_code_iso3: z
          .string()
          .regex(/[A-Z]{3}/)
          .meta({
            description:
              'Three character country code for `number`. This is in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
            examples: ['GBR'],
          })
          .exactOptional(),
        country_name: z
          .string()
          .meta({
            description: 'The full name of the country that `number` is registered in.',
            examples: ['United Kingdom'],
          })
          .exactOptional(),
        country_prefix: z
          .string()
          .meta({
            description: 'The numeric prefix for the country that `number` is registered in.',
            examples: ['44'],
          })
          .exactOptional(),
        number: z
          .string()
          .meta({
            description:
              'The `number` in your request in the format used by the country the number belongs to.',
            examples: ['07700 900000'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'An object containing the `number` in your request in the format used by the country the number belongs to.',
      })
      .exactOptional(),
    original_carrier: NiInitialCarrierPropertiesSchema.exactOptional(),
    ported: z
      .object({
        ported_message: z
          .enum(['unknown', 'ported', 'not_ported', 'assumed_not_ported', 'assumed_ported'])
          .meta({
            description:
              'If the user has changed carrier for `number`. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported.',
            examples: ['not_ported'],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'If the user has changed carrier for number. The assumed status means that the information supplier has replied to the request but has not said explicitly that the number is ported',
      })
      .exactOptional(),
    remaining_balance: z
      .string()
      .meta({
        description: 'Your account balance in EUR after this request.',
        examples: ['1.23456789'],
      })
      .exactOptional(),
    request_id: z
      .string()
      .max(40)
      .meta({
        description:
          'The unique identifier for your request. This is a alphanumeric string up to 40 characters.',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      })
      .exactOptional(),
    request_price: z
      .string()
      .meta({
        description:
          'If there is an internal lookup error, the `refund_price` will reflect the lookup price. If `cnam` is requested for a non-US number the `refund_price` will reflect the `cnam` price. If both of these conditions occur, `refund_price` is the sum of the lookup price and `cnam` price.',
        examples: ['0.01500000'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Standard' })

export type NiResponseXmlStandard = z.infer<typeof NiResponseXmlStandardSchema>

export const CallbackParamsSchema = z.string()
export const CnamParamsSchema = z.stringbool().default(false)
export const CountryParamsSchema = z.string().regex(/[A-Z]{2}/)
export const FormatParamsSchema = z.enum(['json', 'xml'])
export const IpParamsSchema = z.string()
export const NumberParamsSchema = z.string().regex(/^[0-9-+\(\)\s]*$/)
export const RealTimeDataParamsSchema = z.stringbool()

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
  param: z.object({ format: z.enum(['json', 'xml']) }),
  query: z.object({
    callback: z.string(),
    number: z.string().regex(/^[0-9-+\(\)\s]*$/),
    country: z
      .string()
      .regex(/[A-Z]{2}/)
      .exactOptional(),
    cnam: z.stringbool().default(false).exactOptional(),
    ip: z.string().exactOptional(),
  }),
  response: z.xor([NiResponseAsyncSchema]),
})

export const getAdvancedFormatHandler = defineHandler({
  param: z.object({ format: z.enum(['json', 'xml']) }),
  query: z.object({
    real_time_data: z.stringbool().exactOptional(),
    number: z.string().regex(/^[0-9-+\(\)\s]*$/),
    country: z
      .string()
      .regex(/[A-Z]{2}/)
      .exactOptional(),
    cnam: z.stringbool().default(false).exactOptional(),
    ip: z.string().exactOptional(),
  }),
  response: z.xor([NiResponseJsonAdvancedSyncSchema, NiResponseJsonAdvancedRoamingUnknownSchema]),
})

export const getBasicFormatHandler = defineHandler({
  param: z.object({ format: z.enum(['json', 'xml']) }),
  query: z.object({
    number: z.string().regex(/^[0-9-+\(\)\s]*$/),
    country: z
      .string()
      .regex(/[A-Z]{2}/)
      .exactOptional(),
  }),
  response: NiResponseJsonBasicSchema,
})

export const getStandardFormatHandler = defineHandler({
  param: z.object({ format: z.enum(['json', 'xml']) }),
  query: z.object({
    number: z.string().regex(/^[0-9-+\(\)\s]*$/),
    country: z
      .string()
      .regex(/[A-Z]{2}/)
      .exactOptional(),
    cnam: z.stringbool().default(false).exactOptional(),
  }),
  response: z.xor([NiResponseJsonStandardSchema]),
})
