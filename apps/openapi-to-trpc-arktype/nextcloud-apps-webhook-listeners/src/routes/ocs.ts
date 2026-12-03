import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OCSMetaSchema, WebhookInfoSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsWebhookListenersApiV1Webhooks: t.procedure
    .input(type({ 'uri?': 'string | null' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(WebhookInfoSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsWebhookListenersApiV1Webhooks: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWebhookListenersApiV1WebhooksId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsWebhookListenersApiV1WebhooksId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'boolean' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksByappidAppid: t.procedure
    .input(type({ appid: 'string' }))
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
