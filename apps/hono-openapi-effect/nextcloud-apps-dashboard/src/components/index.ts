import { Schema, SchemaTransformation } from 'effect'

export const OCSMetaSchema = Schema.Struct({
  status: Schema.String,
  statuscode: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
  totalitems: Schema.optionalKey(Schema.String),
  itemsperpage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OCSMeta' })

export type OCSMeta = Schema.Schema.Type<typeof OCSMetaSchema>

export const WidgetSchema = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  order: Schema.Union([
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
  icon_class: Schema.String,
  icon_url: Schema.String,
  widget_url: Schema.NullOr(Schema.String),
  item_icons_round: Schema.Boolean,
  item_api_versions: Schema.Array(
    Schema.Union([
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
  ),
  reload_interval: Schema.Union([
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
  buttons: Schema.optionalKey(
    Schema.Array(Schema.Struct({ type: Schema.String, text: Schema.String, link: Schema.String })),
  ),
}).annotate({ identifier: 'Widget' })

export type Widget = Schema.Schema.Type<typeof WidgetSchema>

export const WidgetItemSchema = Schema.Struct({
  subtitle: Schema.String,
  title: Schema.String,
  link: Schema.String,
  iconUrl: Schema.String,
  overlayIconUrl: Schema.String,
  sinceId: Schema.String,
}).annotate({ identifier: 'WidgetItem' })

export type WidgetItem = Schema.Schema.Type<typeof WidgetItemSchema>

export const WidgetItemsSchema = Schema.Struct({
  items: Schema.Array(WidgetItemSchema),
  emptyContentMessage: Schema.String,
  halfEmptyContentMessage: Schema.String,
}).annotate({ identifier: 'WidgetItems' })

export type WidgetItems = Schema.Schema.Type<typeof WidgetItemsSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
