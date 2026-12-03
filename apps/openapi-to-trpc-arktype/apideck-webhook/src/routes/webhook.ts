import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
      type({
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'filter?': WebhookEventLogsFilterSchema,
      }),
    )
    .output(GetWebhookEventLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookWIdServiceId: t.procedure
    .input(
      type({
        id: 'string',
        serviceId: 'string',
        'e?': 'string',
        body: type(ResolveWebhookEventRequestSchema).or(ResolveWebhookEventsRequestSchema),
      }),
    )
    .output(ResolveWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookWebhooks: t.procedure
    .input(
      type({ 'cursor?': 'string | null', 'limit?': 'number.integer >= 1 & number.integer <= 200' }),
    )
    .output(GetWebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookWebhooks: t.procedure
    .input(CreateWebhookRequestSchema)
    .output(CreateWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookWebhooksId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetWebhookResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhookWebhooksId: t.procedure
    .input(type({ id: 'string' }))
    .output(DeleteWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhookWebhooksId: t.procedure
    .input(
      type({
        id: 'string',
        'delivery_url?': DeliveryUrlSchema,
        'description?': DescriptionSchema,
        'events?': type(WebhookEventTypeSchema)
          .array()
          .describe(
            'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
          ),
        'status?': StatusSchema,
      }),
    )
    .output(UpdateWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookWebhooksIdExecuteServiceId: t.procedure
    .input(
      type({
        id: 'string',
        serviceId: 'string',
        body: type(ExecuteWebhookEventRequestSchema).or(ExecuteWebhookEventsRequestSchema),
      }),
    )
    .output(ExecuteWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookWebhooksIdXServiceId: t.procedure
    .input(
      type({
        id: 'string',
        serviceId: 'string',
        'l_id?': 'string',
        'e?': 'string',
        body: type(ExecuteWebhookEventRequestSchema).or(ExecuteWebhookEventsRequestSchema),
      }),
    )
    .output(ExecuteWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
