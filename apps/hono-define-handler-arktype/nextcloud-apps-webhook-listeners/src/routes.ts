import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

export type OCSMeta = typeof OCSMetaSchema.infer

export const WebhookInfoSchema = type({
  id: 'string',
  userId: 'string',
  httpMethod: 'string',
  uri: 'string',
  'event?': 'string',
  'eventFilter?': type({ '[string]': type({}) }),
  'userIdFilter?': 'string',
  'headers?': type({ '[string]': 'string' }),
  authMethod: 'string',
  'authData?': type({ '[string]': type({}) }),
  'tokenNeeded?': type(
    type({
      'user_ids?': type({ '[string]': 'string' }),
      'user_roles?': type({ '[string]': 'string' }),
    }),
  ).or('null'),
})

export type WebhookInfo = typeof WebhookInfoSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsWebhookListenersApiV1WebhooksHandler = defineHandler({
  query: { '~standard': type({ 'uri?': 'string | null' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(WebhookInfoSchema).array() }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsWebhookListenersApiV1WebhooksHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      httpMethod: type('string').describe('HTTP method to use to contact the webhook'),
      uri: type('string').describe('Webhook URI endpoint'),
      event: type('string').describe('Event class name to listen to'),
      'eventFilter?': type(type({ '[string]': type({}) }))
        .or('null')
        .describe('Mongo filter to apply to the serialized data to decide if firing'),
      'userIdFilter?': type('string | null').describe(
        'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
      ),
      'headers?': type(type({ '[string]': 'string' }))
        .or('null')
        .describe('Array of headers to send'),
      'authMethod?': type("'none' | 'header' | null").describe('Authentication method to use'),
      'authData?': type(type({ '[string]': type({}) }))
        .or('null')
        .describe('Array of data for authentication'),
      'tokenNeeded?': type(type({ 'user_ids?': 'string[]', 'user_roles?': 'string[]' }))
        .or('null')
        .describe(
          'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: WebhookInfoSchema }) })['~standard'],
  },
})

export const getOcsV2PhpAppsWebhookListenersApiV1WebhooksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: WebhookInfoSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsWebhookListenersApiV1WebhooksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      httpMethod: type('string').describe('HTTP method to use to contact the webhook'),
      uri: type('string').describe('Webhook URI endpoint'),
      event: type('string').describe('Event class name to listen to'),
      'eventFilter?': type(type({ '[string]': type({}) }))
        .or('null')
        .describe('Mongo filter to apply to the serialized data to decide if firing'),
      'userIdFilter?': type('string | null').describe(
        'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
      ),
      'headers?': type(type({ '[string]': 'string' }))
        .or('null')
        .describe('Array of headers to send'),
      'authMethod?': type("'none' | 'header' | null").describe('Authentication method to use'),
      'authData?': type(type({ '[string]': type({}) }))
        .or('null')
        .describe('Array of data for authentication'),
      'tokenNeeded?': type(type({ 'user_ids?': 'string[]', 'user_roles?': 'string[]' }))
        .or('null')
        .describe(
          'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: WebhookInfoSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'boolean' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksByappidAppidHandler = defineHandler({
  param: { '~standard': type({ appid: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    })['~standard'],
  },
})
