import * as v from 'valibot'

export const OCSMetaSchema = v.pipe(
  v.object({
    status: v.string(),
    statuscode: v.pipe(v.number(), v.integer()),
    message: v.optional(v.string()),
    totalitems: v.optional(v.string()),
    itemsperpage: v.optional(v.string()),
  }),
  v.metadata({ ref: 'OCSMeta' }),
)

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const WebhookInfoSchema = v.pipe(
  v.object({
    id: v.string(),
    userId: v.string(),
    httpMethod: v.string(),
    uri: v.string(),
    event: v.optional(v.string()),
    eventFilter: v.optional(v.record(v.string(), v.object({}))),
    userIdFilter: v.optional(v.string()),
    headers: v.optional(v.record(v.string(), v.string())),
    authMethod: v.string(),
    authData: v.optional(v.record(v.string(), v.object({}))),
    tokenNeeded: v.optional(
      v.nullable(
        v.partial(
          v.object({
            user_ids: v.record(v.string(), v.string()),
            user_roles: v.record(v.string(), v.string()),
          }),
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'WebhookInfo' }),
)

export type WebhookInfo = v.InferOutput<typeof WebhookInfoSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
