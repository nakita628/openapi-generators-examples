import { t, type UnwrapSchema } from 'elysia'
import {
  EmptyResponseSchema,
  NextPageSchema,
  WebhookRequestSchema,
  WebhookResponseSchema,
  WebhookUpdateRequestSchema,
} from '../../components/schemas'

export const WebhooksModel = {
  getWebhooksQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.String()),
    workspace: t.String(),
    resource: t.Optional(t.String()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'active',
            'created_at',
            'delivery_retry_count',
            'failure_deletion_timestamp',
            'filters',
            'filters.action',
            'filters.fields',
            'filters.resource_subtype',
            'last_failure_at',
            'last_failure_content',
            'last_success_at',
            'next_attempt_after',
            'offset',
            'path',
            'resource',
            'resource.name',
            'target',
            'uri',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getWebhooksResponse200: t.Object({
    data: t.Optional(t.Array(WebhookResponseSchema)),
    next_page: t.Optional(NextPageSchema),
  }),
  createWebhookQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'active',
            'created_at',
            'delivery_retry_count',
            'failure_deletion_timestamp',
            'filters',
            'filters.action',
            'filters.fields',
            'filters.resource_subtype',
            'last_failure_at',
            'last_failure_content',
            'last_success_at',
            'next_attempt_after',
            'resource',
            'resource.name',
            'target',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  createWebhookBody: t.Object({ data: t.Optional(WebhookRequestSchema) }),
  createWebhookResponse201: t.Object({
    data: t.Optional(WebhookResponseSchema),
    'X-Hook-Secret': t.Optional(
      t.String({
        example: 'b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81',
        description: 'The secret to be used to verify future webhook event signatures.',
      }),
    ),
  }),
  getWebhookParams: t.Object({ webhook_gid: t.String() }),
  getWebhookQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'active',
            'created_at',
            'delivery_retry_count',
            'failure_deletion_timestamp',
            'filters',
            'filters.action',
            'filters.fields',
            'filters.resource_subtype',
            'last_failure_at',
            'last_failure_content',
            'last_success_at',
            'next_attempt_after',
            'resource',
            'resource.name',
            'target',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getWebhookResponse200: t.Object({ data: t.Optional(WebhookResponseSchema) }),
  updateWebhookParams: t.Object({ webhook_gid: t.String() }),
  updateWebhookQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'active',
            'created_at',
            'delivery_retry_count',
            'failure_deletion_timestamp',
            'filters',
            'filters.action',
            'filters.fields',
            'filters.resource_subtype',
            'last_failure_at',
            'last_failure_content',
            'last_success_at',
            'next_attempt_after',
            'resource',
            'resource.name',
            'target',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  updateWebhookBody: t.Object({ data: t.Optional(WebhookUpdateRequestSchema) }),
  updateWebhookResponse200: t.Object({ data: t.Optional(WebhookResponseSchema) }),
  deleteWebhookParams: t.Object({ webhook_gid: t.String() }),
  deleteWebhookQuery: t.Object({ opt_pretty: t.Optional(t.Boolean()) }),
  deleteWebhookResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
