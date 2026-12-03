import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': { schema: resolver(toStandardSchemaV1(ListEmailsResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SendEmailResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'idempotency-key': Type.Optional(Type.String({ maxLength: 256 })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(SendEmailRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmailSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ email_id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateEmailOptionsSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ email_id: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmailSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ email_id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ShareEmailResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ email_id: Type.String() }))),
    validator('json', toStandardSchemaV1(ShareEmailOptionsSchema)),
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
              schema: resolver(toStandardSchemaV1(CreateBatchEmailsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'idempotency-key': Type.Optional(Type.String({ maxLength: 256 })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Array(SendEmailRequestSchema))),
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
              schema: resolver(toStandardSchemaV1(ListAttachmentsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ email_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String({ format: 'uuid' })),
          before: Type.Optional(Type.String({ format: 'uuid' })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(RetrievedAttachmentSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          email_id: Type.String({ format: 'uuid' }),
          attachment_id: Type.String({ format: 'uuid' }),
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
              schema: resolver(toStandardSchemaV1(ListReceivedEmailsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String({ format: 'uuid' })),
          before: Type.Optional(Type.String({ format: 'uuid' })),
          to: Type.Optional(Type.Array(Type.String(), { maxItems: 20 })),
          start_date: Type.Optional(Type.String()),
          end_date: Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(GetReceivedEmailResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ email_id: Type.String({ format: 'uuid' }) })),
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
              schema: resolver(toStandardSchemaV1(ListAttachmentsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ email_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String({ format: 'uuid' })),
          before: Type.Optional(Type.String({ format: 'uuid' })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(RetrievedAttachmentSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          email_id: Type.String({ format: 'uuid' }),
          attachment_id: Type.String({ format: 'uuid' }),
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
              schema: resolver(toStandardSchemaV1(GetEmailsMetricsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.Optional(Type.String()),
          end_date: Type.Optional(Type.String()),
          timezone: Type.Optional(Type.String({ default: 'UTC' })),
          granularity: Type.Optional(
            Type.Union(
              [
                Type.Literal('hourly'),
                Type.Literal('daily'),
                Type.Literal('weekly'),
                Type.Literal('monthly'),
              ],
              { default: 'daily' },
            ),
          ),
          metrics: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('received'),
                Type.Literal('delivered'),
                Type.Literal('complained'),
                Type.Literal('suppressed'),
                Type.Literal('bounced'),
                Type.Literal('bounced_transient'),
                Type.Literal('bounced_permanent'),
                Type.Literal('bounced_undetermined'),
                Type.Literal('opened'),
                Type.Literal('clicked'),
                Type.Literal('unsubscribed'),
                Type.Literal('delivery_delayed'),
                Type.Literal('failed'),
                Type.Literal('sent'),
                Type.Literal('unique_opened'),
                Type.Literal('unique_clicked'),
                Type.Literal('delivery_rate'),
                Type.Literal('open_rate'),
                Type.Literal('click_rate'),
                Type.Literal('bounce_rate'),
                Type.Literal('complaint_rate'),
                Type.Literal('unsubscribe_rate'),
              ]),
            ),
          ),
          dimensions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('period'),
                Type.Literal('domain'),
                Type.Literal('email'),
                Type.Literal('broadcast'),
              ]),
            ),
          ),
          domain_id: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
          email_id: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
          broadcast_id: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
