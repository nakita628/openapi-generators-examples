import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const WebhookInfoSchema = v.object({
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
})

export type WebhookInfo = v.InferOutput<typeof WebhookInfoSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsWebhookListenersApiV1WebhooksHandler = defineHandler({
  query: v.object({ uri: v.optional(v.nullable(v.string()), null) }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(WebhookInfoSchema) }) }),
})

export const postOcsV2PhpAppsWebhookListenersApiV1WebhooksHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    httpMethod: v.pipe(v.string(), v.description('HTTP method to use to contact the webhook')),
    uri: v.pipe(v.string(), v.description('Webhook URI endpoint')),
    event: v.pipe(v.string(), v.description('Event class name to listen to')),
    eventFilter: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.object({}))),
        v.description('Mongo filter to apply to the serialized data to decide if firing'),
      ),
    ),
    userIdFilter: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
        ),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('Array of headers to send'),
      ),
    ),
    authMethod: v.optional(
      v.pipe(
        v.nullable(v.picklist(['none', 'header'])),
        v.description('Authentication method to use'),
      ),
    ),
    authData: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.object({}))),
        v.description('Array of data for authentication'),
      ),
    ),
    tokenNeeded: v.pipe(
      v.optional(
        v.nullable(
          v.partial(v.object({ user_ids: v.array(v.string()), user_roles: v.array(v.string()) })),
        ),
        null,
      ),
      v.description(
        'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
      ),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
})

export const getOcsV2PhpAppsWebhookListenersApiV1WebhooksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
})

export const postOcsV2PhpAppsWebhookListenersApiV1WebhooksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    httpMethod: v.pipe(v.string(), v.description('HTTP method to use to contact the webhook')),
    uri: v.pipe(v.string(), v.description('Webhook URI endpoint')),
    event: v.pipe(v.string(), v.description('Event class name to listen to')),
    eventFilter: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.object({}))),
        v.description('Mongo filter to apply to the serialized data to decide if firing'),
      ),
    ),
    userIdFilter: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
        ),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('Array of headers to send'),
      ),
    ),
    authMethod: v.optional(
      v.pipe(
        v.nullable(v.picklist(['none', 'header'])),
        v.description('Authentication method to use'),
      ),
    ),
    authData: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.object({}))),
        v.description('Array of data for authentication'),
      ),
    ),
    tokenNeeded: v.pipe(
      v.optional(
        v.nullable(
          v.partial(v.object({ user_ids: v.array(v.string()), user_roles: v.array(v.string()) })),
        ),
        null,
      ),
      v.description(
        'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
      ),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
})

export const deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }),
})

export const deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksByappidAppidHandler = defineHandler({
  param: v.object({ appid: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  }),
})
