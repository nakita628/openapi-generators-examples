import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiCredentialsSchema = type({
  'key?': type(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  'serial?': type(
    type(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  ).or('null'),
  '+': 'reject',
})

export type ApiCredentials = typeof ApiCredentialsSchema.infer

export const ApiKeySchema = type({
  'key?': type(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  '+': 'reject',
})

export type ApiKey = typeof ApiKeySchema.infer

export const CountOfSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type CountOf = typeof CountOfSchema.infer

export const CurrentKeySchema = type({ 'current?': 'boolean', '+': 'reject' })

export type CurrentKey = typeof CurrentKeySchema.infer

export const ExpirySchema = type({
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'time?': 'string',
  '+': 'reject',
})

export type Expiry = typeof ExpirySchema.infer

export const FindCredentialsSchema = type({
  'key?': type(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  'serial?': type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
  '+': 'reject',
})

export type FindCredentials = typeof FindCredentialsSchema.infer

export const KeyViewSchema = type({
  action: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  callbackOnModify: 'boolean',
  'callbackUrl?': type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters')),
  ).or('null'),
  commenced: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'current?': 'boolean',
  'custom?': 'unknown | null',
  frequency: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
  ).or('null'),
  'serial?': type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
  'updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type KeyView = typeof KeyViewSchema.infer

export const ProductCreateModifySchema = type({
  'custom?': 'unknown | null',
  'key?': type(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  'name?': 'string | null',
  'serial?': type(
    type(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  ).or('null'),
  '+': 'reject',
})

export type ProductCreateModify = typeof ProductCreateModifySchema.infer

export const SubscriptionViewSchema = type({
  action: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  callbackOnModify: 'boolean',
  'callbackUrl?': type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters')),
  ).or('null'),
  commenced: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'custom?': 'unknown | null',
  frequency: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'keys?': type(type(KeyViewSchema).array()).or('null'),
  'name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
  ).or('null'),
  'updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type SubscriptionView = typeof SubscriptionViewSchema.infer

export const ProductViewSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'custom?': 'unknown | null',
  'name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
  ).or('null'),
  'serial?': type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
  'subscriptions?': type(type(SubscriptionViewSchema).array()).or('null'),
  'updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type ProductView = typeof ProductViewSchema.infer

export const SubscriptionCreateModifySchema = type({
  action: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'callbackOnModify?': 'boolean | null',
  'callbackUrl?': type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters')),
  ).or('null'),
  'custom?': 'unknown | null',
  frequency: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'key?': type(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
  'name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
  ).or('null'),
  'serial?': type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ),
  'startFrom?': 'string | null',
  '+': 'reject',
})

export type SubscriptionCreateModify = typeof SubscriptionCreateModifySchema.infer

export const getV1KeysApiCurrentSerialHandler = defineHandler({
  param: {
    '~standard': type({
      serial: type(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(CurrentKeySchema).or('null')['~standard'] },
})

export const getV1KeysApiCustomSerialHandler = defineHandler({
  param: {
    '~standard': type({
      serial: type(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const getV1KeysApiExpirySerialHandler = defineHandler({
  param: {
    '~standard': type({
      serial: type(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(ExpirySchema).or('null')['~standard'] },
})

export const getV1KeysApiFindSerialHandler = defineHandler({
  param: {
    '~standard': type({
      serial: type(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(KeyViewSchema).or('null')['~standard'] },
})

export const postV1ProductsApiHandler = defineHandler({
  json: { '~standard': type(ProductCreateModifySchema).or('null')['~standard'] },
})

export const patchV1ProductsApiHandler = defineHandler({
  json: { '~standard': type(ProductCreateModifySchema).or('null')['~standard'] },
})

export const postV1ProductsApiCountHandler = defineHandler({
  json: { '~standard': type(ApiKeySchema).or('null')['~standard'] },
  response: { '~standard': type(CountOfSchema).or('null')['~standard'] },
})

export const postV1ProductsApiFindHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
    })['~standard'],
  },
  json: { '~standard': type(FindCredentialsSchema).or('null')['~standard'] },
  response: { '~standard': type(ProductViewSchema).or('null')['~standard'] },
})

export const postV1ProductsApiListHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
    })['~standard'],
  },
  json: { '~standard': type(ApiKeySchema).or('null')['~standard'] },
  response: { '~standard': type(type(ProductViewSchema).array()).or('null')['~standard'] },
})

export const postV1ProductsApiSaveHandler = defineHandler({
  json: { '~standard': type(ProductCreateModifySchema).or('null')['~standard'] },
  response: { '~standard': type(ProductViewSchema).or('null')['~standard'] },
})

export const postV1ProductsApiSerialHandler = defineHandler({
  param: {
    '~standard': type({
      serial: type(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-api-key': type(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const deleteV1ProductsApiSerialHandler = defineHandler({
  param: {
    '~standard': type({
      serial: type(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-api-key': type(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const putV1SubscriptionsApiHandler = defineHandler({
  json: { '~standard': type(SubscriptionCreateModifySchema).or('null')['~standard'] },
})

export const postV1SubscriptionsApiHandler = defineHandler({
  json: { '~standard': type(SubscriptionCreateModifySchema).or('null')['~standard'] },
})

export const postV1SubscriptionsApiCountHandler = defineHandler({
  json: { '~standard': type(ApiCredentialsSchema).or('null')['~standard'] },
  response: { '~standard': type(CountOfSchema).or('null')['~standard'] },
})

export const postV1SubscriptionsApiDisableHandler = defineHandler({
  json: { '~standard': type(FindCredentialsSchema).or('null')['~standard'] },
})

export const patchV1SubscriptionsApiDisableHandler = defineHandler({
  json: { '~standard': type(FindCredentialsSchema).or('null')['~standard'] },
})

export const postV1SubscriptionsApiEnableHandler = defineHandler({
  json: { '~standard': type(FindCredentialsSchema).or('null')['~standard'] },
})

export const patchV1SubscriptionsApiEnableHandler = defineHandler({
  json: { '~standard': type(FindCredentialsSchema).or('null')['~standard'] },
})

export const postV1SubscriptionsApiFindHandler = defineHandler({
  json: { '~standard': type(FindCredentialsSchema).or('null')['~standard'] },
  response: { '~standard': type(SubscriptionViewSchema).or('null')['~standard'] },
})

export const postV1SubscriptionsApiListHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
    })['~standard'],
  },
  json: { '~standard': type(FindCredentialsSchema).or('null')['~standard'] },
  response: { '~standard': type(type(SubscriptionViewSchema).array()).or('null')['~standard'] },
})

export const postV1SubscriptionsApiSaveHandler = defineHandler({
  json: { '~standard': type(SubscriptionCreateModifySchema).or('null')['~standard'] },
  response: { '~standard': type(KeyViewSchema).or('null')['~standard'] },
})

export const postV1SubscriptionsApiSerialHandler = defineHandler({
  param: {
    '~standard': type({
      serial: type(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      keep: type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-api-key': type(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})

export const deleteV1SubscriptionsApiSerialHandler = defineHandler({
  param: {
    '~standard': type({
      serial: type(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      keep: type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-api-key': type(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      ),
    })['~standard'],
  },
})
