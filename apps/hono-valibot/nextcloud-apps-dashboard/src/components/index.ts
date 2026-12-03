import * as v from 'valibot'

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const WidgetSchema = v.object({
  id: v.string(),
  title: v.string(),
  order: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  icon_class: v.string(),
  icon_url: v.string(),
  widget_url: v.nullable(v.string()),
  item_icons_round: v.boolean(),
  item_api_versions: v.array(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  reload_interval: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  buttons: v.optional(v.array(v.object({ type: v.string(), text: v.string(), link: v.string() }))),
})

export type Widget = v.InferOutput<typeof WidgetSchema>

export const WidgetItemSchema = v.object({
  subtitle: v.string(),
  title: v.string(),
  link: v.string(),
  iconUrl: v.string(),
  overlayIconUrl: v.string(),
  sinceId: v.string(),
})

export type WidgetItem = v.InferOutput<typeof WidgetItemSchema>

export const WidgetItemsSchema = v.object({
  items: v.array(WidgetItemSchema),
  emptyContentMessage: v.string(),
  halfEmptyContentMessage: v.string(),
})

export type WidgetItems = v.InferOutput<typeof WidgetItemsSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
