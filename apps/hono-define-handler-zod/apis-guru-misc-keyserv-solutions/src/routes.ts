import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiCredentialsSchema = z.strictObject({
  key: z.guid().exactOptional(),
  serial: z.guid().nullable().exactOptional(),
})

export type ApiCredentials = z.infer<typeof ApiCredentialsSchema>

export const ApiKeySchema = z.strictObject({ key: z.guid().exactOptional() })

export type ApiKey = z.infer<typeof ApiKeySchema>

export const CountOfSchema = z.strictObject({ count: z.int32().exactOptional() })

export type CountOf = z.infer<typeof CountOfSchema>

export const CurrentKeySchema = z.strictObject({ current: z.boolean().exactOptional() })

export type CurrentKey = z.infer<typeof CurrentKeySchema>

export const ExpirySchema = z.strictObject({
  expires: z.iso.datetime({ offset: true }).exactOptional(),
  time: z.string().exactOptional(),
})

export type Expiry = z.infer<typeof ExpirySchema>

export const FindCredentialsSchema = z.strictObject({
  key: z.guid().exactOptional(),
  serial: z.guid().exactOptional(),
})

export type FindCredentials = z.infer<typeof FindCredentialsSchema>

export const KeyViewSchema = z.strictObject({
  action: z.string().min(1),
  callbackOnModify: z.boolean(),
  callbackUrl: z.url().min(0).max(800).nullable().exactOptional(),
  commenced: z.iso.datetime({ offset: true }).min(1),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  current: z.boolean().exactOptional(),
  custom: z.any().nullable().exactOptional(),
  frequency: z.string().min(1),
  name: z.string().min(0).max(80).nullable().exactOptional(),
  serial: z.guid().exactOptional(),
  updated: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type KeyView = z.infer<typeof KeyViewSchema>

export const ProductCreateModifySchema = z.strictObject({
  custom: z.any().nullable().exactOptional(),
  key: z.guid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  serial: z.guid().nullable().exactOptional(),
})

export type ProductCreateModify = z.infer<typeof ProductCreateModifySchema>

export const SubscriptionViewSchema = z.strictObject({
  action: z.string().min(1),
  callbackOnModify: z.boolean(),
  callbackUrl: z.url().min(0).max(800).nullable().exactOptional(),
  commenced: z.iso.datetime({ offset: true }).min(1),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  custom: z.any().nullable().exactOptional(),
  frequency: z.string().min(1),
  keys: z.array(KeyViewSchema).nullable().exactOptional(),
  name: z.string().min(0).max(80).nullable().exactOptional(),
  updated: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type SubscriptionView = z.infer<typeof SubscriptionViewSchema>

export const ProductViewSchema = z.strictObject({
  created: z.iso.datetime({ offset: true }).exactOptional(),
  custom: z.any().nullable().exactOptional(),
  name: z.string().min(0).max(80).nullable().exactOptional(),
  serial: z.guid().exactOptional(),
  subscriptions: z.array(SubscriptionViewSchema).nullable().exactOptional(),
  updated: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type ProductView = z.infer<typeof ProductViewSchema>

export const SubscriptionCreateModifySchema = z.strictObject({
  action: z.string().min(1),
  callbackOnModify: z.boolean().nullable().exactOptional(),
  callbackUrl: z.url().min(0).max(800).nullable().exactOptional(),
  custom: z.any().nullable().exactOptional(),
  frequency: z.string().min(1),
  key: z.guid().exactOptional(),
  name: z.string().min(0).max(80).nullable().exactOptional(),
  serial: z.guid().exactOptional(),
  startFrom: z.string().nullable().exactOptional(),
})

export type SubscriptionCreateModify = z.infer<typeof SubscriptionCreateModifySchema>

export const getV1KeysApiCurrentSerialHandler = defineHandler({
  param: z.object({ serial: z.guid() }),
  response: z.xor([CurrentKeySchema]).nullable(),
})

export const getV1KeysApiCustomSerialHandler = defineHandler({
  param: z.object({ serial: z.guid() }),
})

export const getV1KeysApiExpirySerialHandler = defineHandler({
  param: z.object({ serial: z.guid() }),
  response: z.xor([ExpirySchema]).nullable(),
})

export const getV1KeysApiFindSerialHandler = defineHandler({
  param: z.object({ serial: z.guid() }),
  response: z.xor([KeyViewSchema]).nullable(),
})

export const postV1ProductsApiHandler = defineHandler({
  json: z.xor([ProductCreateModifySchema]).nullable(),
})

export const patchV1ProductsApiHandler = defineHandler({
  json: z.xor([ProductCreateModifySchema]).nullable(),
})

export const postV1ProductsApiCountHandler = defineHandler({
  json: z.xor([ApiKeySchema]).nullable(),
  response: z.xor([CountOfSchema]).nullable(),
})

export const postV1ProductsApiFindHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
  json: z.xor([FindCredentialsSchema]).nullable(),
  response: z.xor([ProductViewSchema]).nullable(),
})

export const postV1ProductsApiListHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
  json: z.xor([ApiKeySchema]).nullable(),
  response: z.array(ProductViewSchema).nullable(),
})

export const postV1ProductsApiSaveHandler = defineHandler({
  json: z.xor([ProductCreateModifySchema]).nullable(),
  response: z.xor([ProductViewSchema]).nullable(),
})

export const postV1ProductsApiSerialHandler = defineHandler({
  param: z.object({ serial: z.guid() }),
  header: z.object({ 'x-api-key': z.guid() }),
})

export const deleteV1ProductsApiSerialHandler = defineHandler({
  param: z.object({ serial: z.guid() }),
  header: z.object({ 'x-api-key': z.guid() }),
})

export const putV1SubscriptionsApiHandler = defineHandler({
  json: z.xor([SubscriptionCreateModifySchema]).nullable(),
})

export const postV1SubscriptionsApiHandler = defineHandler({
  json: z.xor([SubscriptionCreateModifySchema]).nullable(),
})

export const postV1SubscriptionsApiCountHandler = defineHandler({
  json: z.xor([ApiCredentialsSchema]).nullable(),
  response: z.xor([CountOfSchema]).nullable(),
})

export const postV1SubscriptionsApiDisableHandler = defineHandler({
  json: z.xor([FindCredentialsSchema]).nullable(),
})

export const patchV1SubscriptionsApiDisableHandler = defineHandler({
  json: z.xor([FindCredentialsSchema]).nullable(),
})

export const postV1SubscriptionsApiEnableHandler = defineHandler({
  json: z.xor([FindCredentialsSchema]).nullable(),
})

export const patchV1SubscriptionsApiEnableHandler = defineHandler({
  json: z.xor([FindCredentialsSchema]).nullable(),
})

export const postV1SubscriptionsApiFindHandler = defineHandler({
  json: z.xor([FindCredentialsSchema]).nullable(),
  response: z.xor([SubscriptionViewSchema]).nullable(),
})

export const postV1SubscriptionsApiListHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
  json: z.xor([FindCredentialsSchema]).nullable(),
  response: z.array(SubscriptionViewSchema).nullable(),
})

export const postV1SubscriptionsApiSaveHandler = defineHandler({
  json: z.xor([SubscriptionCreateModifySchema]).nullable(),
  response: z.xor([KeyViewSchema]).nullable(),
})

export const postV1SubscriptionsApiSerialHandler = defineHandler({
  param: z.object({ serial: z.guid() }),
  query: z.object({
    keep: z.preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable()),
  }),
  header: z.object({ 'x-api-key': z.guid() }),
})

export const deleteV1SubscriptionsApiSerialHandler = defineHandler({
  param: z.object({ serial: z.guid() }),
  query: z.object({
    keep: z.preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable()),
  }),
  header: z.object({ 'x-api-key': z.guid() }),
})
