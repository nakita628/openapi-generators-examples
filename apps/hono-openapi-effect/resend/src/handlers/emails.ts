import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListEmailsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SendEmailResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SendEmailRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmailSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateEmailOptionsSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmailSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShareEmailResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ShareEmailOptionsSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateBatchEmailsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(SendEmailRequestSchema))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListAttachmentsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          after: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          before: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrievedAttachmentSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_id: Schema.String.check(Schema.isUUID()),
          attachment_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListReceivedEmailsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          after: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          before: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          to: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(20))),
            ),
          ),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetReceivedEmailResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListAttachmentsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          after: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          before: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrievedAttachmentSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_id: Schema.String.check(Schema.isUUID()),
          attachment_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetEmailsMetricsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          timezone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
          granularity: Schema.Literals(['hourly', 'daily', 'weekly', 'monthly']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('daily')),
          ),
          metrics: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
          ),
          dimensions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['period', 'domain', 'email', 'broadcast'])),
              ),
            ),
          ),
          domain_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          email_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          broadcast_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
