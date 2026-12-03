import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateBatchEmailsResponseSchema,
  EmailSchema,
  GetEmailsMetricsResponseSchema,
  GetReceivedEmailResponseSchema,
  ListAttachmentsResponseSchema,
  ListEmailsResponseSchema,
  ListReceivedEmailsResponseSchema,
  RetrievedAttachmentSchema,
  SendEmailRequestSchema,
  SendEmailResponseSchema,
  ShareEmailResponseSchema,
  UpdateEmailOptionsSchema,
} from '../components'

const t = initTRPC.create()

export const emailsRouter = t.router({
  getEmails: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ListEmailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmails: t.procedure
    .input(SendEmailRequestSchema)
    .output(SendEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsEmailId: t.procedure
    .input(type({ email_id: 'string' }))
    .output(EmailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmailsEmailId: t.procedure
    .input(type({ email_id: 'string' }))
    .output(UpdateEmailOptionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailsEmailIdCancel: t.procedure
    .input(type({ email_id: 'string' }))
    .output(EmailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailsEmailIdShare: t.procedure
    .input(
      type({
        email_id: 'string',
        'expires_in?': type('string').describe(
          'How long the link stays valid for, as a duration like `10m`, `2 hours`, or `1 day`. Defaults to `48h` and cannot exceed 48 hours.',
        ),
      }),
    )
    .output(ShareEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailsBatch: t.procedure
    .input(type(SendEmailRequestSchema).array())
    .output(CreateBatchEmailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsEmailIdAttachments: t.procedure
    .input(
      type({
        email_id: 'string.uuid',
        'limit?': 'number.integer',
        'after?': 'string.uuid',
        'before?': 'string.uuid',
      }),
    )
    .output(ListAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsEmailIdAttachmentsAttachmentId: t.procedure
    .input(type({ email_id: 'string.uuid', attachment_id: 'string.uuid' }))
    .output(RetrievedAttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsReceiving: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'after?': 'string.uuid',
        'before?': 'string.uuid',
        'to?': type('string[]').and(type('unknown[] <= 20')),
        'start_date?': 'string',
        'end_date?': 'string',
      }),
    )
    .output(ListReceivedEmailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsReceivingEmailId: t.procedure
    .input(type({ email_id: 'string.uuid' }))
    .output(GetReceivedEmailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsReceivingEmailIdAttachments: t.procedure
    .input(
      type({
        email_id: 'string.uuid',
        'limit?': 'number.integer',
        'after?': 'string.uuid',
        'before?': 'string.uuid',
      }),
    )
    .output(ListAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsReceivingEmailIdAttachmentsAttachmentId: t.procedure
    .input(type({ email_id: 'string.uuid', attachment_id: 'string.uuid' }))
    .output(RetrievedAttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsMetrics: t.procedure
    .input(
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'timezone?': 'string',
        'granularity?': "'hourly' | 'daily' | 'weekly' | 'monthly'",
        'metrics?': type(
          type.enumerated(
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
          ),
        ).array(),
        'dimensions?': type("'period' | 'domain' | 'email' | 'broadcast'").array(),
        'domain_id?': 'string.uuid[]',
        'email_id?': 'string.uuid[]',
        'broadcast_id?': 'string.uuid[]',
      }),
    )
    .output(GetEmailsMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
