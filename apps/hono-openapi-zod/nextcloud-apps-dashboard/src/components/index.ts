import * as z from 'zod'

export const OCSMetaSchema = z
  .object({
    status: z.string(),
    statuscode: z.int(),
    message: z.string().exactOptional(),
    totalitems: z.string().exactOptional(),
    itemsperpage: z.string().exactOptional(),
  })
  .meta({ ref: 'OCSMeta' })

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const WidgetSchema = z
  .object({
    id: z.string(),
    title: z.string(),
    order: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    icon_class: z.string(),
    icon_url: z.string(),
    widget_url: z.string().nullable(),
    item_icons_round: z.boolean(),
    item_api_versions: z.array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    ),
    reload_interval: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    buttons: z
      .array(z.object({ type: z.string(), text: z.string(), link: z.string() }))
      .exactOptional(),
  })
  .meta({ ref: 'Widget' })

export type Widget = z.infer<typeof WidgetSchema>

export const WidgetItemSchema = z
  .object({
    subtitle: z.string(),
    title: z.string(),
    link: z.string(),
    iconUrl: z.string(),
    overlayIconUrl: z.string(),
    sinceId: z.string(),
  })
  .meta({ ref: 'WidgetItem' })

export type WidgetItem = z.infer<typeof WidgetItemSchema>

export const WidgetItemsSchema = z
  .object({
    items: z.array(WidgetItemSchema),
    emptyContentMessage: z.string(),
    halfEmptyContentMessage: z.string(),
  })
  .meta({ ref: 'WidgetItems' })

export type WidgetItems = z.infer<typeof WidgetItemsSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
