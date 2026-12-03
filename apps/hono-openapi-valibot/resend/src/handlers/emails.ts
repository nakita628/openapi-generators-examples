import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          after: v.string(),
          before: v.string(),
        }),
      ),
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
    validator(
      'header',
      v.partial(v.object({ 'idempotency-key': v.pipe(v.string(), v.maxCodePoints(256)) })),
    ),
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
    validator('param', v.object({ email_id: v.string() })),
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
    validator('param', v.object({ email_id: v.string() })),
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
    validator('param', v.object({ email_id: v.string() })),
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
    validator('param', v.object({ email_id: v.string() })),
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
    validator(
      'header',
      v.partial(v.object({ 'idempotency-key': v.pipe(v.string(), v.maxCodePoints(256)) })),
    ),
    validator('json', v.array(SendEmailRequestSchema)),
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
    validator(
      'param',
      v.object({
        email_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          after: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          before: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        email_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          after: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          before: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          to: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(20),
          ),
          start_date: v.string(),
          end_date: v.string(),
        }),
      ),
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
    validator(
      'param',
      v.object({
        email_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        email_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          after: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          before: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        email_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
      v.object({
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        timezone: v.optional(v.string(), 'UTC'),
        granularity: v.optional(v.picklist(['hourly', 'daily', 'weekly', 'monthly']), 'daily'),
        metrics: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        ),
        dimensions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['period', 'domain', 'email', 'broadcast'])),
          ),
        ),
        domain_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
        email_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
        broadcast_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
