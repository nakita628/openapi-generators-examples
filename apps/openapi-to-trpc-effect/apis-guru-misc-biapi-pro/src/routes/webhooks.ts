import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AuthProviderSchema, WebhookLogSchema, WebhookSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
          webhooks: Schema.Array(WebhookSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksAuth: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authproviders: Schema.Array(AuthProviderSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksAuth: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(AuthProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksAuth: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(AuthProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksAuthIdAuth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_auth: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksAuthIdAuth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_auth: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksAuthIdAuth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_auth: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_webhook: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksIdWebhook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_webhook: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksIdWebhook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_webhook: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdWebhookAddToData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_webhook: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
          webhooks: Schema.Array(WebhookSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksIdWebhookAddToData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_webhook: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksIdWebhookAddToData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_webhook: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdWebhookAddToDataKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_webhook: Schema.Number.check(Schema.isInt()),
          key: Schema.String,
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksIdWebhookAddToDataKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_webhook: Schema.Number.check(Schema.isInt()),
          key: Schema.String,
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksIdWebhookAddToDataKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_webhook: Schema.Number.check(Schema.isInt()),
          key: Schema.String,
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdWebhookLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_webhook: Schema.Number.check(Schema.isInt()),
          id_user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          min_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          max_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
          webhooklogs: Schema.Array(WebhookLogSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
