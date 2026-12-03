import { type } from 'arktype'

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

export type OCSMetaSchema = typeof OCSMetaSchema.infer

export const WidgetSchema = type({
  id: 'string',
  title: 'string',
  order: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  icon_class: 'string',
  icon_url: 'string',
  widget_url: 'string | null',
  item_icons_round: 'boolean',
  item_api_versions: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  reload_interval: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'buttons?': type(type({ type: 'string', text: 'string', link: 'string' })).array(),
})

export type WidgetSchema = typeof WidgetSchema.infer

export const WidgetItemSchema = type({
  subtitle: 'string',
  title: 'string',
  link: 'string',
  iconUrl: 'string',
  overlayIconUrl: 'string',
  sinceId: 'string',
})

export type WidgetItemSchema = typeof WidgetItemSchema.infer

export const WidgetItemsSchema = type({
  items: type(WidgetItemSchema).array(),
  emptyContentMessage: 'string',
  halfEmptyContentMessage: 'string',
})

export type WidgetItemsSchema = typeof WidgetItemsSchema.infer
