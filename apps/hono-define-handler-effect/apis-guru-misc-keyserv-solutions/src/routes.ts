import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ApiCredentialsSchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    serial: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['key', 'serial'].includes(key))),
)

export type ApiCredentials = Schema.Schema.Type<typeof ApiCredentialsSchema>

export const ApiKeySchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['key'].includes(key))))

export type ApiKey = Schema.Schema.Type<typeof ApiKeySchema>

export const CountOfSchema = Schema.StructWithRest(
  Schema.Struct({ count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['count'].includes(key))))

export type CountOf = Schema.Schema.Type<typeof CountOfSchema>

export const CurrentKeySchema = Schema.StructWithRest(
  Schema.Struct({ current: Schema.optionalKey(Schema.Boolean) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['current'].includes(key))))

export type CurrentKey = Schema.Schema.Type<typeof CurrentKeySchema>

export const ExpirySchema = Schema.StructWithRest(
  Schema.Struct({
    expires: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    time: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['expires', 'time'].includes(key)),
  ),
)

export type Expiry = Schema.Schema.Type<typeof ExpirySchema>

export const FindCredentialsSchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    serial: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['key', 'serial'].includes(key))),
)

export type FindCredentials = Schema.Schema.Type<typeof FindCredentialsSchema>

export const KeyViewSchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    callbackOnModify: Schema.Boolean,
    callbackUrl: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => URL.canParse(input)),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 800, {
            expected: 'a string of at most 800 characters',
          }),
        ),
      ),
    ),
    commenced: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    current: Schema.optionalKey(Schema.Boolean),
    custom: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    frequency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 80, {
            expected: 'a string of at most 80 characters',
          }),
        ),
      ),
    ),
    serial: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    updated: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'action',
        'callbackOnModify',
        'callbackUrl',
        'commenced',
        'created',
        'current',
        'custom',
        'frequency',
        'name',
        'serial',
        'updated',
      ].includes(key),
    ),
  ),
)

export type KeyView = Schema.Schema.Type<typeof KeyViewSchema>

export const ProductCreateModifySchema = Schema.StructWithRest(
  Schema.Struct({
    custom: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    key: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serial: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['custom', 'key', 'name', 'serial'].includes(key)),
  ),
)

export type ProductCreateModify = Schema.Schema.Type<typeof ProductCreateModifySchema>

export const SubscriptionViewSchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    callbackOnModify: Schema.Boolean,
    callbackUrl: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => URL.canParse(input)),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 800, {
            expected: 'a string of at most 800 characters',
          }),
        ),
      ),
    ),
    commenced: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    custom: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    frequency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    keys: Schema.optionalKey(Schema.NullOr(Schema.Array(KeyViewSchema))),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 80, {
            expected: 'a string of at most 80 characters',
          }),
        ),
      ),
    ),
    updated: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'action',
        'callbackOnModify',
        'callbackUrl',
        'commenced',
        'created',
        'custom',
        'frequency',
        'keys',
        'name',
        'updated',
      ].includes(key),
    ),
  ),
)

export type SubscriptionView = Schema.Schema.Type<typeof SubscriptionViewSchema>

export const ProductViewSchema = Schema.StructWithRest(
  Schema.Struct({
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    custom: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 80, {
            expected: 'a string of at most 80 characters',
          }),
        ),
      ),
    ),
    serial: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    subscriptions: Schema.optionalKey(Schema.NullOr(Schema.Array(SubscriptionViewSchema))),
    updated: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['created', 'custom', 'name', 'serial', 'subscriptions', 'updated'].includes(key),
    ),
  ),
)

export type ProductView = Schema.Schema.Type<typeof ProductViewSchema>

export const SubscriptionCreateModifySchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    callbackOnModify: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    callbackUrl: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => URL.canParse(input)),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 800, {
            expected: 'a string of at most 800 characters',
          }),
        ),
      ),
    ),
    custom: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    frequency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    key: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 80, {
            expected: 'a string of at most 80 characters',
          }),
        ),
      ),
    ),
    serial: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
    startFrom: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'action',
        'callbackOnModify',
        'callbackUrl',
        'custom',
        'frequency',
        'key',
        'name',
        'serial',
        'startFrom',
      ].includes(key),
    ),
  ),
)

export type SubscriptionCreateModify = Schema.Schema.Type<typeof SubscriptionCreateModifySchema>

export const getV1KeysApiCurrentSerialHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      serial: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([CurrentKeySchema]))),
})

export const getV1KeysApiCustomSerialHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      serial: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const getV1KeysApiExpirySerialHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      serial: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ExpirySchema]))),
})

export const getV1KeysApiFindSerialHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      serial: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([KeyViewSchema]))),
})

export const postV1ProductsApiHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ProductCreateModifySchema]))),
})

export const patchV1ProductsApiHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ProductCreateModifySchema]))),
})

export const postV1ProductsApiCountHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ApiKeySchema]))),
  response: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([CountOfSchema]))),
})

export const postV1ProductsApiFindHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([FindCredentialsSchema]))),
  response: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ProductViewSchema]))),
})

export const postV1ProductsApiListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ApiKeySchema]))),
  response: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Array(ProductViewSchema))),
})

export const postV1ProductsApiSaveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ProductCreateModifySchema]))),
  response: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ProductViewSchema]))),
})

export const postV1ProductsApiSerialHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      serial: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const deleteV1ProductsApiSerialHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      serial: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const putV1SubscriptionsApiHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([SubscriptionCreateModifySchema]))),
})

export const postV1SubscriptionsApiHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([SubscriptionCreateModifySchema]))),
})

export const postV1SubscriptionsApiCountHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ApiCredentialsSchema]))),
  response: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([CountOfSchema]))),
})

export const postV1SubscriptionsApiDisableHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([FindCredentialsSchema]))),
})

export const patchV1SubscriptionsApiDisableHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([FindCredentialsSchema]))),
})

export const postV1SubscriptionsApiEnableHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([FindCredentialsSchema]))),
})

export const patchV1SubscriptionsApiEnableHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([FindCredentialsSchema]))),
})

export const postV1SubscriptionsApiFindHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([FindCredentialsSchema]))),
  response: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([SubscriptionViewSchema]))),
})

export const postV1SubscriptionsApiListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([FindCredentialsSchema]))),
  response: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Array(SubscriptionViewSchema))),
})

export const postV1SubscriptionsApiSaveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([SubscriptionCreateModifySchema]))),
  response: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([KeyViewSchema]))),
})

export const postV1SubscriptionsApiSerialHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      serial: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      keep: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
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
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})

export const deleteV1SubscriptionsApiSerialHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      serial: Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      keep: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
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
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String.check(
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  ),
})
