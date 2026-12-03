import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CarrierSchema = v.partial(
  v.object({
    country: v.string(),
    name: v.string(),
    network_code: v.string(),
    network_type: v.picklist([
      'fixed_line',
      'fixed_line_or_mobile',
      'mobile',
      'pager',
      'personal_number',
      'premium_rate',
      'shared_cost',
      'toll_free',
      'uan',
      'unknown',
      'voicemail',
      'voip',
    ]),
  }),
)

export type Carrier = v.InferOutput<typeof CarrierSchema>

export const MnpSchema = v.partial(
  v.object({
    country: v.string(),
    international_formatted: v.string(),
    isPorted: v.boolean(),
    mccmnc: v.string(),
    national_format: v.string(),
    network: v.string(),
    number: v.string(),
  }),
)

export type Mnp = v.InferOutput<typeof MnpSchema>

export const RoamingSchema = v.partial(
  v.object({
    roaming_country_code: v.string(),
    roaming_network_code: v.string(),
    roaming_network_name: v.string(),
    status: v.picklist(['unknown', 'roaming', 'not_roaming']),
  }),
)

export type Roaming = v.InferOutput<typeof RoamingSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }

export const getAnalyticsHandler = defineHandler({
  query: v.partial(
    v.object({
      start: v.string(),
      end: v.string(),
      label: v.string(),
      subaccounts: v.string(),
      group_by: v.picklist(['date', 'label', 'subaccount', 'country']),
    }),
  ),
  response: v.partial(
    v.object({
      date: v.string(),
      direct: v.pipe(v.number(), v.integer()),
      economy: v.pipe(v.number(), v.integer()),
      hlr: v.pipe(v.number(), v.integer()),
      inbound: v.pipe(v.number(), v.integer()),
      mnp: v.pipe(v.number(), v.integer()),
      usage_eur: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      voice: v.pipe(v.number(), v.integer()),
    }),
  ),
})

export const getBalanceHandler = defineHandler({})

export const getContactsHandler = defineHandler({
  query: v.object({
    action: v.literal('read'),
    json: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: v.pipe(v.string(), v.metadata({ examples: ['"1";"Tommy Tester";"0049179876543210"'] })),
})

export const postContactsHandler = defineHandler({
  query: v.object({
    action: v.picklist(['del', 'write']),
    json: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    id: v.optional(v.string()),
    nick: v.optional(v.string()),
    empfaenger: v.optional(v.string()),
    email: v.optional(v.string()),
  }),
  response: v.pipe(v.string(), v.metadata({ examples: [152] })),
})

export const getHooksHandler = defineHandler({
  query: v.object({ action: v.literal('read') }),
  response: v.partial(
    v.object({
      hooks: v.array(
        v.partial(
          v.object({
            created: v.string(),
            event_type: v.string(),
            id: v.string(),
            request_method: v.string(),
            target_url: v.string(),
          }),
        ),
      ),
      success: v.boolean(),
    }),
  ),
})

export const postHooksHandler = defineHandler({
  query: v.object({
    action: v.picklist(['subscribe', 'unsubscribe']),
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    target_url: v.optional(v.string()),
    event_type: v.optional(v.picklist(['all', 'sms_mo', 'dlr', 'voice_status'])),
    request_method: v.optional(v.picklist(['POST', 'JSON', 'GET']), 'POST'),
  }),
  response: v.partial(v.object({ id: v.pipe(v.number(), v.integer()), success: v.boolean() })),
})

export const postLookupHandler = defineHandler({
  query: v.object({
    type: v.string(),
    number: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    json: v.optional(v.string()),
  }),
})

export const postLookupCnamHandler = defineHandler({
  query: v.object({
    number: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
})

export const postLookupFormatHandler = defineHandler({
  query: v.object({
    number: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
})

export const postLookupHlrHandler = defineHandler({
  query: v.object({
    number: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
})

export const postLookupMnpHandler = defineHandler({
  query: v.object({
    number: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    json: v.optional(v.string()),
  }),
})

export const getPricingHandler = defineHandler({
  query: v.partial(v.object({ country: v.string(), format: v.string() })),
})

export const postSmsHandler = defineHandler({
  query: v.object({
    text: v.string(),
    to: v.string(),
    from: v.optional(v.string()),
    foreign_id: v.optional(v.pipe(v.string(), v.regex(/^[A-Z|a-z|0-9|.|\-|_|@]+/))),
    label: v.optional(v.pipe(v.string(), v.regex(/^[A-Z|a-z|0-9|.|\-|_|@]+/))),
    udh: v.optional(v.string()),
    delay: v.optional(v.string()),
    debug: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [1, 0] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(0)]),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    no_reload: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [1, 0] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(0)]),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    unicode: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [1, 0] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(0)]),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    flash: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [1, 0] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(0)]),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    utf8: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [1, 0] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(0)]),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    details: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [1, 0] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(0)]),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    return_msg_id: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [1, 0] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(0)]),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    json: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [1, 0] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(0)]),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    performance_tracking: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [1, 0] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(0)]),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: v.partial(
    v.object({
      balance: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      debug: v.string(),
      messages: v.array(
        v.partial(
          v.object({
            encoding: v.string(),
            error: v.string(),
            error_text: v.string(),
            id: v.string(),
            messages: v.array(v.string()),
            parts: v.pipe(v.number(), v.integer()),
            price: v.pipe(v.number(), v.integer()),
            recipient: v.string(),
            sender: v.string(),
            success: v.boolean(),
            text: v.string(),
          }),
        ),
      ),
      sms_type: v.picklist(['economy', 'direct']),
      success: v.string(),
      total_price: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  ),
})

export const getStatusHandler = defineHandler({ query: v.object({ msg_id: v.string() }) })

export const postValidateForVoiceHandler = defineHandler({
  query: v.object({ number: v.string(), callback: v.optional(v.pipe(v.string(), v.url())) }),
  response: v.partial(v.object({ code: v.string(), error: v.string(), success: v.boolean() })),
})

export const postVoiceHandler = defineHandler({
  query: v.object({
    to: v.string(),
    text: v.pipe(v.string(), v.maxCodePoints(10000)),
    xml: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1, 0] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(1), v.literal(0)]),
      ),
    ),
    from: v.optional(v.string()),
  }),
})
