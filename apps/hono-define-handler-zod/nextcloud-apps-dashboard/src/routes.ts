import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const WidgetSchema = z.object({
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

export type Widget = z.infer<typeof WidgetSchema>

export const WidgetItemSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  link: z.string(),
  iconUrl: z.string(),
  overlayIconUrl: z.string(),
  sinceId: z.string(),
})

export type WidgetItem = z.infer<typeof WidgetItemSchema>

export const WidgetItemsSchema = z.object({
  items: z.array(WidgetItemSchema),
  emptyContentMessage: z.string(),
  halfEmptyContentMessage: z.string(),
})

export type WidgetItems = z.infer<typeof WidgetItemsSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsDashboardApiV1WidgetItemsHandler = defineHandler({
  query: z.object({
    sinceIds: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(30n)).default(7n).exactOptional(),
    'widgets[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.array(WidgetItemSchema)) }),
  }),
})

export const getOcsV2PhpAppsDashboardApiV2WidgetItemsHandler = defineHandler({
  query: z.object({
    sinceIds: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(30n)).default(7n).exactOptional(),
    'widgets[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), WidgetItemsSchema) }),
  }),
})

export const getOcsV2PhpAppsDashboardApiV1WidgetsHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), WidgetSchema) }),
  }),
})

export const getOcsV2PhpAppsDashboardApiV3LayoutHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ layout: z.array(z.string()) }) }),
  }),
})

export const postOcsV2PhpAppsDashboardApiV3LayoutHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ layout: z.array(z.string()).meta({ description: 'The new layout' }) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ layout: z.array(z.string()) }) }),
  }),
})

export const getOcsV2PhpAppsDashboardApiV3StatusesHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ statuses: z.array(z.string()) }) }),
  }),
})

export const postOcsV2PhpAppsDashboardApiV3StatusesHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ statuses: z.array(z.string()).meta({ description: 'The new statuses' }) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ statuses: z.array(z.string()) }) }),
  }),
})
