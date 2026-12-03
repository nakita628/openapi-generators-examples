import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateWebhookRequestSchema,
  ExecuteWebhookEventRequestSchema,
  ExecuteWebhookEventsRequestSchema,
  ResolveWebhookEventRequestSchema,
  ResolveWebhookEventsRequestSchema,
  UpdateWebhookRequestSchema,
  WebhookEventLogsFilterSchema,
} from '../components'

export const webhookHandler = new Hono()
  .get(
    '/webhook/logs',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(WebhookEventLogsFilterSchema),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-apideck-app-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/w/:id/:serviceId',
    tbValidator('param', Type.Object({ id: Type.String(), serviceId: Type.String() })),
    tbValidator('query', Type.Object({ e: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Union([ResolveWebhookEventRequestSchema, ResolveWebhookEventsRequestSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook/webhooks',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-apideck-app-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/webhooks',
    tbValidator('header', Type.Object({ 'x-apideck-app-id': Type.String() })),
    tbValidator('json', CreateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook/webhooks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-apideck-app-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook/webhooks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-apideck-app-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhook/webhooks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-apideck-app-id': Type.String() })),
    tbValidator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/webhooks/:id/execute/:serviceId',
    tbValidator('param', Type.Object({ id: Type.String(), serviceId: Type.String() })),
    tbValidator(
      'json',
      Type.Union([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/webhooks/:id/x/:serviceId',
    tbValidator('param', Type.Object({ id: Type.String(), serviceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ l_id: Type.Optional(Type.String()), e: Type.Optional(Type.String()) }),
    ),
    tbValidator(
      'json',
      Type.Union([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
