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
