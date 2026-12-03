import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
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
    validator(
      'header',
      type({
        'idempotency-key?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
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
    validator('param', type({ email_id: 'string' })),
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
    validator('param', type({ email_id: 'string' })),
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
    validator('param', type({ email_id: 'string' })),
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
    validator('param', type({ email_id: 'string' })),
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
      type({
        'idempotency-key?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    ),
    validator('json', type(SendEmailRequestSchema).array()),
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
    validator('param', type({ email_id: 'string.uuid' })),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'after?': 'string.uuid',
        'before?': 'string.uuid',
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
    validator('param', type({ email_id: 'string.uuid', attachment_id: 'string.uuid' })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'after?': 'string.uuid',
        'before?': 'string.uuid',
        'to?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 20')),
        ),
        'start_date?': 'string',
        'end_date?': 'string',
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
    validator('param', type({ email_id: 'string.uuid' })),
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
    validator('param', type({ email_id: 'string.uuid' })),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'after?': 'string.uuid',
        'before?': 'string.uuid',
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
    validator('param', type({ email_id: 'string.uuid', attachment_id: 'string.uuid' })),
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
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'timezone?': 'string',
        'granularity?': "'hourly' | 'daily' | 'weekly' | 'monthly'",
        'metrics?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'dimensions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'period' | 'domain' | 'email' | 'broadcast'").array(),
        ),
        'domain_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'email_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'broadcast_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
