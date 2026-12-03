import * as v from 'valibot'

export const ApiCredentialsSchema = v.pipe(
  v.partial(
    v.strictObject({
      key: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      serial: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ApiCredentials' }),
)

export type ApiCredentials = v.InferOutput<typeof ApiCredentialsSchema>

export const ApiKeySchema = v.pipe(
  v.partial(
    v.strictObject({
      key: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  ),
  v.metadata({ ref: 'ApiKey' }),
)

export type ApiKey = v.InferOutput<typeof ApiKeySchema>

export const CountOfSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'CountOf' }),
)

export type CountOf = v.InferOutput<typeof CountOfSchema>

export const CurrentKeySchema = v.pipe(
  v.partial(v.strictObject({ current: v.boolean() })),
  v.metadata({ ref: 'CurrentKey' }),
)

export type CurrentKey = v.InferOutput<typeof CurrentKeySchema>

export const ExpirySchema = v.pipe(
  v.partial(
    v.strictObject({
      expires: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      time: v.string(),
    }),
  ),
  v.metadata({ ref: 'Expiry' }),
)

export type Expiry = v.InferOutput<typeof ExpirySchema>

export const FindCredentialsSchema = v.pipe(
  v.partial(
    v.strictObject({
      key: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      serial: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  ),
  v.metadata({ ref: 'FindCredentials' }),
)

export type FindCredentials = v.InferOutput<typeof FindCredentialsSchema>

export const KeyViewSchema = v.pipe(
  v.strictObject({
    action: v.pipe(v.string(), v.minCodePoints(1)),
    callbackOnModify: v.boolean(),
    callbackUrl: v.optional(
      v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(0), v.maxCodePoints(800))),
    ),
    commenced: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.minCodePoints(1),
    ),
    created: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    current: v.optional(v.boolean()),
    custom: v.optional(v.nullable(v.any())),
    frequency: v.pipe(v.string(), v.minCodePoints(1)),
    name: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(80)))),
    serial: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    ),
    updated: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'KeyView' }),
)

export type KeyView = v.InferOutput<typeof KeyViewSchema>

export const ProductCreateModifySchema = v.pipe(
  v.partial(
    v.strictObject({
      custom: v.nullable(v.any()),
      key: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      name: v.nullable(v.string()),
      serial: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ProductCreateModify' }),
)

export type ProductCreateModify = v.InferOutput<typeof ProductCreateModifySchema>

export const SubscriptionViewSchema = v.pipe(
  v.strictObject({
    action: v.pipe(v.string(), v.minCodePoints(1)),
    callbackOnModify: v.boolean(),
    callbackUrl: v.optional(
      v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(0), v.maxCodePoints(800))),
    ),
    commenced: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.minCodePoints(1),
    ),
    created: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    custom: v.optional(v.nullable(v.any())),
    frequency: v.pipe(v.string(), v.minCodePoints(1)),
    keys: v.optional(v.nullable(v.array(KeyViewSchema))),
    name: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(80)))),
    updated: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'SubscriptionView' }),
)

export type SubscriptionView = v.InferOutput<typeof SubscriptionViewSchema>

export const ProductViewSchema = v.pipe(
  v.partial(
    v.strictObject({
      created: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      custom: v.nullable(v.any()),
      name: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(80))),
      serial: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      subscriptions: v.nullable(v.array(SubscriptionViewSchema)),
      updated: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ProductView' }),
)

export type ProductView = v.InferOutput<typeof ProductViewSchema>

export const SubscriptionCreateModifySchema = v.pipe(
  v.strictObject({
    action: v.pipe(v.string(), v.minCodePoints(1)),
    callbackOnModify: v.optional(v.nullable(v.boolean())),
    callbackUrl: v.optional(
      v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(0), v.maxCodePoints(800))),
    ),
    custom: v.optional(v.nullable(v.any())),
    frequency: v.pipe(v.string(), v.minCodePoints(1)),
    key: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    ),
    name: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(80)))),
    serial: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    ),
    startFrom: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'SubscriptionCreateModify' }),
)

export type SubscriptionCreateModify = v.InferOutput<typeof SubscriptionCreateModifySchema>
