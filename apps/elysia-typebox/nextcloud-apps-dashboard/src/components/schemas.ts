import { t } from 'elysia'

export const OCSMetaSchema = t.Object({
  status: t.String(),
  statuscode: t.Integer({ maximum: 9007199254740991 }),
  message: t.Optional(t.String()),
  totalitems: t.Optional(t.String()),
  itemsperpage: t.Optional(t.String()),
})

export const WidgetSchema = t.Object({
  id: t.String(),
  title: t.String(),
  order: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  icon_class: t.String(),
  icon_url: t.String(),
  widget_url: t.Union([t.String(), t.Null()]),
  item_icons_round: t.Boolean(),
  item_api_versions: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  reload_interval: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  buttons: t.Optional(t.Array(t.Object({ type: t.String(), text: t.String(), link: t.String() }))),
})

export const WidgetItemSchema = t.Object({
  subtitle: t.String(),
  title: t.String(),
  link: t.String(),
  iconUrl: t.String(),
  overlayIconUrl: t.String(),
  sinceId: t.String(),
})

export const WidgetItemsSchema = t.Object({
  items: t.Array(WidgetItemSchema),
  emptyContentMessage: t.String(),
  halfEmptyContentMessage: t.String(),
})
