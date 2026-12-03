import { t, type UnwrapSchema } from 'elysia'
import { SendEmailRequestSchema } from '../../components/schemas'

export const EmailsModel = {
  emailsListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  emailsSendHeaders: t.Object({ 'idempotency-key': t.Optional(t.String({ maxLength: 256 })) }),
  emailsGetParams: t.Object({ email_id: t.String() }),
  emailsUpdateParams: t.Object({ email_id: t.String() }),
  emailsCancelParams: t.Object({ email_id: t.String() }),
  emailsShareParams: t.Object({ email_id: t.String() }),
  emailsSendBatchHeaders: t.Object({ 'idempotency-key': t.Optional(t.String({ maxLength: 256 })) }),
  emailsSendBatchBody: t.Array(SendEmailRequestSchema),
  emailsListAttachmentsParams: t.Object({ email_id: t.String({ format: 'uuid' }) }),
  emailsListAttachmentsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    after: t.Optional(t.String({ format: 'uuid' })),
    before: t.Optional(t.String({ format: 'uuid' })),
  }),
  emailsGetAttachmentParams: t.Object({
    email_id: t.String({ format: 'uuid' }),
    attachment_id: t.String({ format: 'uuid' }),
  }),
  emailsListReceivingQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    after: t.Optional(t.String({ format: 'uuid' })),
    before: t.Optional(t.String({ format: 'uuid' })),
    to: t.Optional(t.Array(t.String(), { maxItems: 20 })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
  }),
  emailsGetReceivingParams: t.Object({ email_id: t.String({ format: 'uuid' }) }),
  emailsListReceivingAttachmentsParams: t.Object({ email_id: t.String({ format: 'uuid' }) }),
  emailsListReceivingAttachmentsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    after: t.Optional(t.String({ format: 'uuid' })),
    before: t.Optional(t.String({ format: 'uuid' })),
  }),
  emailsGetReceivingAttachmentParams: t.Object({
    email_id: t.String({ format: 'uuid' }),
    attachment_id: t.String({ format: 'uuid' }),
  }),
  emailsMetricsQuery: t.Object({
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    timezone: t.Optional(t.String({ default: 'UTC' })),
    granularity: t.Optional(
      t.UnionEnum(['hourly', 'daily', 'weekly', 'monthly'], { default: 'daily' }),
    ),
    metrics: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'received',
            'delivered',
            'complained',
            'suppressed',
            'bounced',
            'bounced_transient',
            'bounced_permanent',
            'bounced_undetermined',
            'opened',
            'clicked',
            'unsubscribed',
            'delivery_delayed',
            'failed',
            'sent',
            'unique_opened',
            'unique_clicked',
            'delivery_rate',
            'open_rate',
            'click_rate',
            'bounce_rate',
            'complaint_rate',
            'unsubscribe_rate',
          ],
          { default: undefined },
        ),
      ),
    ),
    dimensions: t.Optional(
      t.Array(t.UnionEnum(['period', 'domain', 'email', 'broadcast'], { default: undefined })),
    ),
    domain_id: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    email_id: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    broadcast_id: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  }),
} as const

export type EmailsModel = { [k in keyof typeof EmailsModel]: UnwrapSchema<(typeof EmailsModel)[k]> }
