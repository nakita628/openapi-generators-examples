import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CarrierSchema = z.object({
  country: z.string().exactOptional(),
  name: z.string().exactOptional(),
  network_code: z.string().exactOptional(),
  network_type: z
    .enum([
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
    ])
    .exactOptional(),
})

export type Carrier = z.infer<typeof CarrierSchema>

export const MnpSchema = z.object({
  country: z.string().exactOptional(),
  international_formatted: z.string().exactOptional(),
  isPorted: z.boolean().exactOptional(),
  mccmnc: z.string().exactOptional(),
  national_format: z.string().exactOptional(),
  network: z.string().exactOptional(),
  number: z.string().exactOptional(),
})

export type Mnp = z.infer<typeof MnpSchema>

export const RoamingSchema = z.object({
  roaming_country_code: z.string().exactOptional(),
  roaming_network_code: z.string().exactOptional(),
  roaming_network_name: z.string().exactOptional(),
  status: z.enum(['unknown', 'roaming', 'not_roaming']).exactOptional(),
})

export type Roaming = z.infer<typeof RoamingSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }

export const getAnalyticsHandler = defineHandler({
  query: z.object({
    start: z.string().exactOptional(),
    end: z.string().exactOptional(),
    label: z.string().exactOptional(),
    subaccounts: z.string().exactOptional(),
    group_by: z.enum(['date', 'label', 'subaccount', 'country']).exactOptional(),
  }),
  response: z.object({
    date: z.string().exactOptional(),
    direct: z.int().exactOptional(),
    economy: z.int().exactOptional(),
    hlr: z.int().exactOptional(),
    inbound: z.int().exactOptional(),
    mnp: z.int().exactOptional(),
    usage_eur: z.float32().exactOptional(),
    voice: z.int().exactOptional(),
  }),
})

export const getBalanceHandler = defineHandler({})

export const getContactsHandler = defineHandler({
  query: z.object({
    action: z.literal('read'),
    json: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.union([z.literal(0), z.literal(1)]),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.string().meta({ examples: ['"1";"Tommy Tester";"0049179876543210"'] }),
})

export const postContactsHandler = defineHandler({
  query: z.object({
    action: z.enum(['del', 'write']),
    json: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.union([z.literal(0), z.literal(1)]),
      )
      .default(0)
      .exactOptional(),
    id: z.string().exactOptional(),
    nick: z.string().exactOptional(),
    empfaenger: z.string().exactOptional(),
    email: z.string().exactOptional(),
  }),
  response: z.string().meta({ examples: [152] }),
})

export const getHooksHandler = defineHandler({
  query: z.object({ action: z.literal('read') }),
  response: z.object({
    hooks: z
      .array(
        z.object({
          created: z.string().exactOptional(),
          event_type: z.string().exactOptional(),
          id: z.string().exactOptional(),
          request_method: z.string().exactOptional(),
          target_url: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postHooksHandler = defineHandler({
  query: z.object({
    action: z.enum(['subscribe', 'unsubscribe']),
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    target_url: z.string().exactOptional(),
    event_type: z.enum(['all', 'sms_mo', 'dlr', 'voice_status']).exactOptional(),
    request_method: z.enum(['POST', 'JSON', 'GET']).default('POST').exactOptional(),
  }),
  response: z.object({ id: z.int().exactOptional(), success: z.boolean().exactOptional() }),
})

export const postLookupHandler = defineHandler({
  query: z.object({
    type: z.string(),
    number: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    json: z.string().exactOptional(),
  }),
})

export const postLookupCnamHandler = defineHandler({
  query: z.object({
    number: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
})

export const postLookupFormatHandler = defineHandler({
  query: z.object({
    number: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
})

export const postLookupHlrHandler = defineHandler({
  query: z.object({
    number: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
})

export const postLookupMnpHandler = defineHandler({
  query: z.object({
    number: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    json: z.string().exactOptional(),
  }),
})

export const getPricingHandler = defineHandler({
  query: z.object({ country: z.string().exactOptional(), format: z.string().exactOptional() }),
})

export const postSmsHandler = defineHandler({
  query: z.object({
    text: z.string(),
    to: z.string(),
    from: z.string().exactOptional(),
    foreign_id: z
      .string()
      .regex(/^[A-Z|a-z|0-9|.|\-|_|@]+/)
      .exactOptional(),
    label: z
      .string()
      .regex(/^[A-Z|a-z|0-9|.|\-|_|@]+/)
      .exactOptional(),
    udh: z.string().exactOptional(),
    delay: z.string().exactOptional(),
    debug: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.union([z.literal(1), z.literal(0)]),
      )
      .default(0)
      .exactOptional(),
    no_reload: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.union([z.literal(1), z.literal(0)]),
      )
      .default(0)
      .exactOptional(),
    unicode: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.union([z.literal(1), z.literal(0)]),
      )
      .default(0)
      .exactOptional(),
    flash: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.union([z.literal(1), z.literal(0)]),
      )
      .default(0)
      .exactOptional(),
    utf8: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.union([z.literal(1), z.literal(0)]),
      )
      .default(0)
      .exactOptional(),
    details: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.union([z.literal(1), z.literal(0)]),
      )
      .default(0)
      .exactOptional(),
    return_msg_id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.union([z.literal(1), z.literal(0)]),
      )
      .default(0)
      .exactOptional(),
    json: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.union([z.literal(1), z.literal(0)]),
      )
      .default(0)
      .exactOptional(),
    performance_tracking: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.union([z.literal(1), z.literal(0)]),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.object({
    balance: z.float32().exactOptional(),
    debug: z.string().exactOptional(),
    messages: z
      .array(
        z.object({
          encoding: z.string().exactOptional(),
          error: z.string().exactOptional(),
          error_text: z.string().exactOptional(),
          id: z.string().exactOptional(),
          messages: z.array(z.string()).exactOptional(),
          parts: z.int().exactOptional(),
          price: z.int().exactOptional(),
          recipient: z.string().exactOptional(),
          sender: z.string().exactOptional(),
          success: z.boolean().exactOptional(),
          text: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    sms_type: z.enum(['economy', 'direct']).exactOptional(),
    success: z.string().exactOptional(),
    total_price: z.float32().exactOptional(),
  }),
})

export const getStatusHandler = defineHandler({ query: z.object({ msg_id: z.string() }) })

export const postValidateForVoiceHandler = defineHandler({
  query: z.object({ number: z.string(), callback: z.url().exactOptional() }),
  response: z.object({
    code: z.string().exactOptional(),
    error: z.string().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postVoiceHandler = defineHandler({
  query: z.object({
    to: z.string(),
    text: z.string().max(10000),
    xml: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.union([z.literal(1), z.literal(0)]),
      )
      .exactOptional(),
    from: z.string().exactOptional(),
  }),
})
