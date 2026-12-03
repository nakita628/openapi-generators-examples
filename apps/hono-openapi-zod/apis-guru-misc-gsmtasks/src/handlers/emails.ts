import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EmailSchema,
  EmailStateEnumSchema,
  PaginatedEmailListSchema,
  PatchedEmailSchema,
} from '../components'

export const emailsHandler = new Hono()
  .get(
    '/emails/',
    describeRoute({
      operationId: 'emails_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(PaginatedEmailListSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(PaginatedEmailListSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['emails'],
    }),
    validator(
      'query',
      z.object({
        account: z.string().exactOptional(),
        created_at__date: z.iso.date().exactOptional(),
        created_at__date_or_isnull: z.iso.date().exactOptional(),
        created_at__gt: z.string().exactOptional(),
        created_at__gt_or_isnull: z.string().exactOptional(),
        created_at__gte: z.string().exactOptional(),
        created_at__gte_or_isnull: z.string().exactOptional(),
        created_at__lt: z.string().exactOptional(),
        created_at__lt_or_isnull: z.string().exactOptional(),
        created_at__lte: z.string().exactOptional(),
        created_at__lte_or_isnull: z.string().exactOptional(),
        cursor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        external_id: z.string().exactOptional(),
        external_id__icontains: z.string().exactOptional(),
        failed_at__date: z.iso.date().exactOptional(),
        failed_at__date_or_isnull: z.iso.date().exactOptional(),
        failed_at__gt: z.string().exactOptional(),
        failed_at__gt_or_isnull: z.string().exactOptional(),
        failed_at__gte: z.string().exactOptional(),
        failed_at__gte_or_isnull: z.string().exactOptional(),
        failed_at__lt: z.string().exactOptional(),
        failed_at__lt_or_isnull: z.string().exactOptional(),
        failed_at__lte: z.string().exactOptional(),
        failed_at__lte_or_isnull: z.string().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        from_email: z.string().exactOptional(),
        from_email__icontains: z.string().exactOptional(),
        id: z.string().exactOptional(),
        message: z.string().exactOptional(),
        message__icontains: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        received_at__date: z.iso.date().exactOptional(),
        received_at__date_or_isnull: z.iso.date().exactOptional(),
        received_at__gt: z.string().exactOptional(),
        received_at__gt_or_isnull: z.string().exactOptional(),
        received_at__gte: z.string().exactOptional(),
        received_at__gte_or_isnull: z.string().exactOptional(),
        received_at__lt: z.string().exactOptional(),
        received_at__lt_or_isnull: z.string().exactOptional(),
        received_at__lte: z.string().exactOptional(),
        received_at__lte_or_isnull: z.string().exactOptional(),
        reply_to_email: z.string().exactOptional(),
        reply_to_email__icontains: z.string().exactOptional(),
        search: z.string().exactOptional(),
        sent_at__date: z.iso.date().exactOptional(),
        sent_at__date_or_isnull: z.iso.date().exactOptional(),
        sent_at__gt: z.string().exactOptional(),
        sent_at__gt_or_isnull: z.string().exactOptional(),
        sent_at__gte: z.string().exactOptional(),
        sent_at__gte_or_isnull: z.string().exactOptional(),
        sent_at__lt: z.string().exactOptional(),
        sent_at__lt_or_isnull: z.string().exactOptional(),
        sent_at__lte: z.string().exactOptional(),
        sent_at__lte_or_isnull: z.string().exactOptional(),
        state: z.enum(['queued', 'over_quota', 'sent', 'failed', 'received']).exactOptional(),
        state__in: z.string().exactOptional(),
        subject: z.string().exactOptional(),
        subject__icontains: z.string().exactOptional(),
        updated_at__date: z.iso.date().exactOptional(),
        updated_at__date_or_isnull: z.iso.date().exactOptional(),
        updated_at__gt: z.string().exactOptional(),
        updated_at__gt_or_isnull: z.string().exactOptional(),
        updated_at__gte: z.string().exactOptional(),
        updated_at__gte_or_isnull: z.string().exactOptional(),
        updated_at__lt: z.string().exactOptional(),
        updated_at__lt_or_isnull: z.string().exactOptional(),
        updated_at__lte: z.string().exactOptional(),
        updated_at__lte_or_isnull: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails/',
    describeRoute({
      operationId: 'emails_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(EmailSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(EmailSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['emails'],
    }),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', EmailSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        external_id: z.string().max(34).exactOptional(),
        failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        from_email: z.email().max(254).exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        message: z.string(),
        notification: z.url().meta({ readOnly: true }),
        received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        reply_to_email: z.email().max(254).exactOptional(),
        sender: z.url().meta({ readOnly: true }),
        sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        state: EmailStateEnumSchema.meta({ readOnly: true }),
        subject: z.string().max(250),
        to_emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email().max(254)),
          )
          .exactOptional(),
        url: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/:id/',
    describeRoute({
      operationId: 'emails_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(EmailSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(EmailSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['emails'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/emails/:id/',
    describeRoute({
      operationId: 'emails_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(EmailSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(EmailSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['emails'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', EmailSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        external_id: z.string().max(34).exactOptional(),
        failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        from_email: z.email().max(254).exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        message: z.string(),
        notification: z.url().meta({ readOnly: true }),
        received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        reply_to_email: z.email().max(254).exactOptional(),
        sender: z.url().meta({ readOnly: true }),
        sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        state: EmailStateEnumSchema.meta({ readOnly: true }),
        subject: z.string().max(250),
        to_emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email().max(254)),
          )
          .exactOptional(),
        url: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/emails/:id/',
    describeRoute({
      operationId: 'emails_destroy',
      responses: { '204': { description: 'No response body' } },
      security: [{ tokenAuth: [] }],
      tags: ['emails'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/emails/:id/',
    describeRoute({
      operationId: 'emails_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(EmailSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(EmailSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['emails'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', PatchedEmailSchema),
    validator(
      'form',
      z.object({
        account: z.url().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        external_id: z.string().max(34).exactOptional(),
        failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        from_email: z.email().max(254).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        message: z.string().exactOptional(),
        notification: z.url().meta({ readOnly: true }).exactOptional(),
        received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        reply_to_email: z.email().max(254).exactOptional(),
        sender: z.url().meta({ readOnly: true }).exactOptional(),
        sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        state: EmailStateEnumSchema.meta({ readOnly: true }).exactOptional(),
        subject: z.string().max(250).exactOptional(),
        to_emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email().max(254)),
          )
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails/:id/resend/',
    describeRoute({
      operationId: 'emails_resend_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(EmailSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(EmailSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['emails'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', EmailSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        external_id: z.string().max(34).exactOptional(),
        failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        from_email: z.email().max(254).exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        message: z.string(),
        notification: z.url().meta({ readOnly: true }),
        received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        reply_to_email: z.email().max(254).exactOptional(),
        sender: z.url().meta({ readOnly: true }),
        sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        state: EmailStateEnumSchema.meta({ readOnly: true }),
        subject: z.string().max(250),
        to_emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email().max(254)),
          )
          .exactOptional(),
        url: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
