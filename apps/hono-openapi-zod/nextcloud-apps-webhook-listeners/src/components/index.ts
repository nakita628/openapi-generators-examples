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

export const WebhookInfoSchema = z
  .object({
    id: z.string(),
    userId: z.string(),
    httpMethod: z.string(),
    uri: z.string(),
    event: z.string().exactOptional(),
    eventFilter: z.record(z.string(), z.object({})).exactOptional(),
    userIdFilter: z.string().exactOptional(),
    headers: z.record(z.string(), z.string()).exactOptional(),
    authMethod: z.string(),
    authData: z.record(z.string(), z.object({})).exactOptional(),
    tokenNeeded: z
      .object({
        user_ids: z.record(z.string(), z.string()).exactOptional(),
        user_roles: z.record(z.string(), z.string()).exactOptional(),
      })
      .nullable()
      .exactOptional(),
  })
  .meta({ ref: 'WebhookInfo' })

export type WebhookInfo = z.infer<typeof WebhookInfoSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
