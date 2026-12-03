import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreateWebhookRequestSchema,
  CreateWebhookResponseSchema,
  DeleteWebhookResponseSchema,
  DeliveryUrlSchema,
  DescriptionSchema,
  ExecuteWebhookEventRequestSchema,
  ExecuteWebhookEventsRequestSchema,
  ExecuteWebhookResponseSchema,
  GetWebhookEventLogsResponseSchema,
  GetWebhookResponseSchema,
  GetWebhooksResponseSchema,
  ResolveWebhookEventRequestSchema,
  ResolveWebhookEventsRequestSchema,
  ResolveWebhookResponseSchema,
  StatusSchema,
  UpdateWebhookResponseSchema,
  WebhookEventLogsFilterSchema,
  WebhookEventTypeSchema,
} from '../components'

const t = initTRPC.create()

export const webhookRouter = t.router({
  getWebhookLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          filter: Schema.optionalKey(WebhookEventLogsFilterSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetWebhookEventLogsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookWIdServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          serviceId: Schema.String,
          e: Schema.optionalKey(Schema.String),
          body: Schema.Union([ResolveWebhookEventRequestSchema, ResolveWebhookEventsRequestSchema]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResolveWebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetWebhooksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWebhookRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateWebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookWebhooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetWebhookResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhookWebhooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteWebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhookWebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          delivery_url: Schema.optionalKey(DeliveryUrlSchema),
          description: Schema.optionalKey(DescriptionSchema),
          events: Schema.optionalKey(
            Schema.Array(WebhookEventTypeSchema).annotate({
              description:
                'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
              jsonSchemaExamples: [['vault.connection.created', 'vault.connection.updated']],
            }),
          ),
          status: Schema.optionalKey(StatusSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateWebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookWebhooksIdExecuteServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          serviceId: Schema.String,
          body: Schema.Union([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExecuteWebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookWebhooksIdXServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          serviceId: Schema.String,
          l_id: Schema.optionalKey(Schema.String),
          e: Schema.optionalKey(Schema.String),
          body: Schema.Union([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExecuteWebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
