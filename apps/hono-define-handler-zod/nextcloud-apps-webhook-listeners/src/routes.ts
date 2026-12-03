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

export const WebhookInfoSchema = z.object({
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

export type WebhookInfo = z.infer<typeof WebhookInfoSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsWebhookListenersApiV1WebhooksHandler = defineHandler({
  query: z.object({ uri: z.string().nullable().default(null).exactOptional() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(WebhookInfoSchema) }) }),
})

export const postOcsV2PhpAppsWebhookListenersApiV1WebhooksHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    httpMethod: z.string().meta({ description: 'HTTP method to use to contact the webhook' }),
    uri: z.string().meta({ description: 'Webhook URI endpoint' }),
    event: z.string().meta({ description: 'Event class name to listen to' }),
    eventFilter: z
      .record(z.string(), z.object({}))
      .nullable()
      .meta({ description: 'Mongo filter to apply to the serialized data to decide if firing' })
      .exactOptional(),
    userIdFilter: z
      .string()
      .nullable()
      .meta({
        description:
          'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
      })
      .exactOptional(),
    headers: z
      .record(z.string(), z.string())
      .nullable()
      .meta({ description: 'Array of headers to send' })
      .exactOptional(),
    authMethod: z
      .enum(['none', 'header'])
      .nullable()
      .meta({ description: 'Authentication method to use' })
      .exactOptional(),
    authData: z
      .record(z.string(), z.object({}))
      .nullable()
      .meta({ description: 'Array of data for authentication' })
      .exactOptional(),
    tokenNeeded: z
      .object({
        user_ids: z.array(z.string()).exactOptional(),
        user_roles: z.array(z.string()).exactOptional(),
      })
      .nullable()
      .default(null)
      .meta({
        description:
          'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
      })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
})

export const getOcsV2PhpAppsWebhookListenersApiV1WebhooksIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
})

export const postOcsV2PhpAppsWebhookListenersApiV1WebhooksIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    httpMethod: z.string().meta({ description: 'HTTP method to use to contact the webhook' }),
    uri: z.string().meta({ description: 'Webhook URI endpoint' }),
    event: z.string().meta({ description: 'Event class name to listen to' }),
    eventFilter: z
      .record(z.string(), z.object({}))
      .nullable()
      .meta({ description: 'Mongo filter to apply to the serialized data to decide if firing' })
      .exactOptional(),
    userIdFilter: z
      .string()
      .nullable()
      .meta({
        description:
          'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
      })
      .exactOptional(),
    headers: z
      .record(z.string(), z.string())
      .nullable()
      .meta({ description: 'Array of headers to send' })
      .exactOptional(),
    authMethod: z
      .enum(['none', 'header'])
      .nullable()
      .meta({ description: 'Authentication method to use' })
      .exactOptional(),
    authData: z
      .record(z.string(), z.object({}))
      .nullable()
      .meta({ description: 'Array of data for authentication' })
      .exactOptional(),
    tokenNeeded: z
      .object({
        user_ids: z.array(z.string()).exactOptional(),
        user_roles: z.array(z.string()).exactOptional(),
      })
      .nullable()
      .default(null)
      .meta({
        description:
          'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
      })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
})

export const deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }),
})

export const deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksByappidAppidHandler = defineHandler({
  param: z.object({ appid: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    }),
  }),
})
