import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CarrierSchema = type({
  'country?': 'string',
  'name?': 'string',
  'network_code?': 'string',
  'network_type?':
    "'fixed_line' | 'fixed_line_or_mobile' | 'mobile' | 'pager' | 'personal_number' | 'premium_rate' | 'shared_cost' | 'toll_free' | 'uan' | 'unknown' | 'voicemail' | 'voip'",
})

export type Carrier = typeof CarrierSchema.infer

export const MnpSchema = type({
  'country?': 'string',
  'international_formatted?': 'string',
  'isPorted?': 'boolean',
  'mccmnc?': 'string',
  'national_format?': 'string',
  'network?': 'string',
  'number?': 'string',
})

export type Mnp = typeof MnpSchema.infer

export const RoamingSchema = type({
  'roaming_country_code?': 'string',
  'roaming_network_code?': 'string',
  'roaming_network_name?': 'string',
  'status?': "'unknown' | 'roaming' | 'not_roaming'",
})

export type Roaming = typeof RoamingSchema.infer

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }

export const getAnalyticsHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': 'string',
      'end?': 'string',
      'label?': 'string',
      'subaccounts?': 'string',
      'group_by?': "'date' | 'label' | 'subaccount' | 'country'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'date?': 'string',
      'direct?': 'number.integer',
      'economy?': 'number.integer',
      'hlr?': 'number.integer',
      'inbound?': 'number.integer',
      'mnp?': 'number.integer',
      'usage_eur?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'voice?': 'number.integer',
    })['~standard'],
  },
})

export const getBalanceHandler = defineHandler({})

export const getContactsHandler = defineHandler({
  query: {
    '~standard': type({
      action: "'read'",
      'json?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const postContactsHandler = defineHandler({
  query: {
    '~standard': type({
      action: "'del' | 'write'",
      'json?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1'),
      'id?': 'string',
      'nick?': 'string',
      'empfaenger?': 'string',
      'email?': 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getHooksHandler = defineHandler({
  query: { '~standard': type({ action: "'read'" })['~standard'] },
  response: {
    '~standard': type({
      'hooks?': type(
        type({
          'created?': 'string',
          'event_type?': 'string',
          'id?': 'string',
          'request_method?': 'string',
          'target_url?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postHooksHandler = defineHandler({
  query: {
    '~standard': type({
      action: "'subscribe' | 'unsubscribe'",
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'target_url?': 'string',
      'event_type?': "'all' | 'sms_mo' | 'dlr' | 'voice_status'",
      'request_method?': "'POST' | 'JSON' | 'GET'",
    })['~standard'],
  },
  response: { '~standard': type({ 'id?': 'number.integer', 'success?': 'boolean' })['~standard'] },
})

export const postLookupHandler = defineHandler({
  query: {
    '~standard': type({
      type: 'string',
      number: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'json?': 'string',
    })['~standard'],
  },
})

export const postLookupCnamHandler = defineHandler({
  query: {
    '~standard': type({
      number: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const postLookupFormatHandler = defineHandler({
  query: {
    '~standard': type({
      number: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const postLookupHlrHandler = defineHandler({
  query: {
    '~standard': type({
      number: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const postLookupMnpHandler = defineHandler({
  query: {
    '~standard': type({
      number: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'json?': 'string',
    })['~standard'],
  },
})

export const getPricingHandler = defineHandler({
  query: { '~standard': type({ 'country?': 'string', 'format?': 'string' })['~standard'] },
})

export const postSmsHandler = defineHandler({
  query: {
    '~standard': type({
      text: 'string',
      to: 'string',
      'from?': 'string',
      'foreign_id?': type('string').and(/^[A-Z|a-z|0-9|.|\-|_|@]+/),
      'label?': type('string').and(/^[A-Z|a-z|0-9|.|\-|_|@]+/),
      'udh?': 'string',
      'delay?': 'string',
      'debug?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'no_reload?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'unicode?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'flash?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'utf8?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'details?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'return_msg_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'json?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'performance_tracking?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'balance?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'debug?': 'string',
      'messages?': type(
        type({
          'encoding?': 'string',
          'error?': 'string',
          'error_text?': 'string',
          'id?': 'string',
          'messages?': 'string[]',
          'parts?': 'number.integer',
          'price?': 'number.integer',
          'recipient?': 'string',
          'sender?': 'string',
          'success?': 'boolean',
          'text?': 'string',
        }),
      ).array(),
      'sms_type?': "'economy' | 'direct'",
      'success?': 'string',
      'total_price?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    })['~standard'],
  },
})

export const getStatusHandler = defineHandler({
  query: { '~standard': type({ msg_id: 'string' })['~standard'] },
})

export const postValidateForVoiceHandler = defineHandler({
  query: { '~standard': type({ number: 'string', 'callback?': 'string.url' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'string', 'error?': 'string', 'success?': 'boolean' })[
      '~standard'
    ],
  },
})

export const postVoiceHandler = defineHandler({
  query: {
    '~standard': type({
      to: 'string',
      text: type('string').narrow(
        (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
      ),
      'xml?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'from?': 'string',
    })['~standard'],
  },
})
