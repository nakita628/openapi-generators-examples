import { Type, type Static } from 'typebox'

export const OCSMetaSchema = Type.Object(
  {
    status: Type.String(),
    statuscode: Type.Integer(),
    message: Type.Optional(Type.String()),
    totalitems: Type.Optional(Type.String()),
    itemsperpage: Type.Optional(Type.String()),
  },
  { ref: 'OCSMeta' },
)

export type OCSMeta = Static<typeof OCSMetaSchema>

export const WidgetSchema = Type.Object(
  {
    id: Type.String(),
    title: Type.String(),
    order: Type.Integer(),
    icon_class: Type.String(),
    icon_url: Type.String(),
    widget_url: Type.Union([Type.String(), Type.Null()]),
    item_icons_round: Type.Boolean(),
    item_api_versions: Type.Array(Type.Integer()),
    reload_interval: Type.Integer(),
    buttons: Type.Optional(
      Type.Array(Type.Object({ type: Type.String(), text: Type.String(), link: Type.String() })),
    ),
  },
  { ref: 'Widget' },
)

export type Widget = Static<typeof WidgetSchema>

export const WidgetItemSchema = Type.Object(
  {
    subtitle: Type.String(),
    title: Type.String(),
    link: Type.String(),
    iconUrl: Type.String(),
    overlayIconUrl: Type.String(),
    sinceId: Type.String(),
  },
  { ref: 'WidgetItem' },
)

export type WidgetItem = Static<typeof WidgetItemSchema>

export const WidgetItemsSchema = Type.Object(
  {
    items: Type.Array(WidgetItemSchema),
    emptyContentMessage: Type.String(),
    halfEmptyContentMessage: Type.String(),
  },
  { ref: 'WidgetItems' },
)

export type WidgetItems = Static<typeof WidgetItemsSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
