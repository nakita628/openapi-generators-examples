import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  SendEmailRequestSchema,
  SendEmailResponseSchema,
  UpdateEmailOptionsSchema,
  ShareEmailOptionsSchema,
  ShareEmailResponseSchema,
  EmailSchema,
  ListEmailsResponseSchema,
  GetEmailsMetricsResponseSchema,
  CreateBatchEmailsResponseSchema,
  RetrievedAttachmentSchema,
  ListAttachmentsResponseSchema,
  GetReceivedEmailResponseSchema,
  ListReceivedEmailsResponseSchema,
} from '../components'

export const emailsHandler = new Hono()
  .get(
    '/emails',
    describeRoute({
      operationId: 'emails/list',
      tags: ['Emails'],
      summary: 'Retrieve a list of emails',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListEmailsResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails',
    describeRoute({
      operationId: 'emails/send',
      tags: ['Emails'],
      summary: 'Send an email',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SendEmailResponseSchema) } },
        },
      },
    }),
    validator('header', z.object({ 'idempotency-key': z.string().max(256).exactOptional() })),
    validator('json', SendEmailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/:email_id',
    describeRoute({
      operationId: 'emails/get',
      tags: ['Emails'],
      summary: 'Retrieve a single email',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EmailSchema) } },
        },
      },
    }),
    validator('param', z.object({ email_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/emails/:email_id',
    describeRoute({
      operationId: 'emails/update',
      tags: ['Emails'],
      summary: 'Update a single email',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UpdateEmailOptionsSchema) } },
        },
      },
    }),
    validator('param', z.object({ email_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails/:email_id/cancel',
    describeRoute({
      operationId: 'emails/cancel',
      tags: ['Emails'],
      summary: 'Cancel the schedule of the e-mail.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EmailSchema) } },
        },
      },
    }),
    validator('param', z.object({ email_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails/:email_id/share',
    describeRoute({
      operationId: 'emails/share',
      tags: ['Emails'],
      summary: 'Create a shareable link for a sent or received email.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ShareEmailResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ email_id: z.string() })),
    validator('json', ShareEmailOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails/batch',
    describeRoute({
      operationId: 'emails/send-batch',
      tags: ['Emails'],
      summary: 'Trigger up to 100 batch emails at once.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CreateBatchEmailsResponseSchema) } },
        },
      },
    }),
    validator('header', z.object({ 'idempotency-key': z.string().max(256).exactOptional() })),
    validator('json', z.array(SendEmailRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/:email_id/attachments',
    describeRoute({
      operationId: 'emails/list-attachments',
      tags: ['Emails'],
      summary: 'Retrieve a list of attachments for a sent email',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListAttachmentsResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ email_id: z.uuid() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        after: z.uuid().exactOptional(),
        before: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/:email_id/attachments/:attachment_id',
    describeRoute({
      operationId: 'emails/get-attachment',
      tags: ['Emails'],
      summary: 'Retrieve a single attachment for a sent email',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(RetrievedAttachmentSchema) } },
        },
      },
    }),
    validator('param', z.object({ email_id: z.uuid(), attachment_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/receiving',
    describeRoute({
      operationId: 'emails/list-receiving',
      tags: ['Receiving Emails'],
      summary: 'Retrieve a list of received emails',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListReceivedEmailsResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        after: z.uuid().exactOptional(),
        before: z.uuid().exactOptional(),
        to: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(20),
          )
          .exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/receiving/:email_id',
    describeRoute({
      operationId: 'emails/get-receiving',
      tags: ['Receiving Emails'],
      summary: 'Retrieve a single received email',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(GetReceivedEmailResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ email_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/receiving/:email_id/attachments',
    describeRoute({
      operationId: 'emails/list-receiving-attachments',
      tags: ['Receiving Emails'],
      summary: 'Retrieve a list of attachments for a received email',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListAttachmentsResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ email_id: z.uuid() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        after: z.uuid().exactOptional(),
        before: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/receiving/:email_id/attachments/:attachment_id',
    describeRoute({
      operationId: 'emails/get-receiving-attachment',
      tags: ['Receiving Emails'],
      summary: 'Retrieve a single attachment for a received email',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(RetrievedAttachmentSchema) } },
        },
      },
    }),
    validator('param', z.object({ email_id: z.uuid(), attachment_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/metrics',
    describeRoute({
      operationId: 'emails/metrics',
      tags: ['Emails'],
      summary: 'Retrieve account-level email metrics',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(GetEmailsMetricsResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        timezone: z.string().default('UTC').exactOptional(),
        granularity: z
          .enum(['hourly', 'daily', 'weekly', 'monthly'])
          .default('daily')
          .exactOptional(),
        metrics: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
        dimensions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['period', 'domain', 'email', 'broadcast'])),
          )
          .exactOptional(),
        domain_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        email_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        broadcast_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
