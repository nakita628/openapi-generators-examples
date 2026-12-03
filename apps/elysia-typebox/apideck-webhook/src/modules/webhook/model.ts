import { t, type UnwrapSchema } from 'elysia'
import {
  ExecuteWebhookEventRequestSchema,
  ExecuteWebhookEventsRequestSchema,
  ResolveWebhookEventRequestSchema,
  ResolveWebhookEventsRequestSchema,
  WebhookEventLogsFilterSchema,
} from '../../components/schemas'

export const WebhookModel = {
  eventLogsAllQuery: t.Object({
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
    filter: t.Optional(WebhookEventLogsFilterSchema),
  }),
  eventLogsAllHeaders: t.Object({ 'x-apideck-app-id': t.String() }),
  webhooksResolveParams: t.Object({ id: t.String(), serviceId: t.String() }),
  webhooksResolveQuery: t.Object({ e: t.Optional(t.String()) }),
  webhooksResolveBody: t.Union([
    ResolveWebhookEventRequestSchema,
    ResolveWebhookEventsRequestSchema,
  ]),
  webhooksAllQuery: t.Object({
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
  }),
  webhooksAllHeaders: t.Object({ 'x-apideck-app-id': t.String() }),
  webhooksAddHeaders: t.Object({ 'x-apideck-app-id': t.String() }),
  webhooksOneParams: t.Object({ id: t.String() }),
  webhooksOneHeaders: t.Object({ 'x-apideck-app-id': t.String() }),
  webhooksDeleteParams: t.Object({ id: t.String() }),
  webhooksDeleteHeaders: t.Object({ 'x-apideck-app-id': t.String() }),
  webhooksUpdateParams: t.Object({ id: t.String() }),
  webhooksUpdateHeaders: t.Object({ 'x-apideck-app-id': t.String() }),
  webhooksExecuteParams: t.Object({ id: t.String(), serviceId: t.String() }),
  webhooksExecuteBody: t.Union([
    ExecuteWebhookEventRequestSchema,
    ExecuteWebhookEventsRequestSchema,
  ]),
  webhooksShortExecuteParams: t.Object({ id: t.String(), serviceId: t.String() }),
  webhooksShortExecuteQuery: t.Object({ l_id: t.Optional(t.String()), e: t.Optional(t.String()) }),
  webhooksShortExecuteBody: t.Union([
    ExecuteWebhookEventRequestSchema,
    ExecuteWebhookEventsRequestSchema,
  ]),
} as const

export type WebhookModel = {
  [k in keyof typeof WebhookModel]: UnwrapSchema<(typeof WebhookModel)[k]>
}
