import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BlankEnumSchema,
  EventEnumSchema,
  PaginatedPushNotificationListSchema,
  PatchedPushNotificationSchema,
  PushNotificationSchema,
  PushNotificationStateEnumSchema,
} from '../components'

export const pushNotificationsHandler = new Hono()
  .get(
    '/push_notifications/',
    describeRoute({
      operationId: 'push_notifications_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(PaginatedPushNotificationListSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(PaginatedPushNotificationListSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['push_notifications'],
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
        event: z
          .enum([
            'create',
            'assign',
            'unassign',
            'reject',
            'accept',
            'unaccept',
            'transit',
            'activate',
            'complete',
            'fail',
            'cancel',
            'assignee_near',
            'assignee_away',
            'updated',
          ])
          .exactOptional(),
        event__in: z.string().exactOptional(),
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
        pending_at__date: z.iso.date().exactOptional(),
        pending_at__date_or_isnull: z.iso.date().exactOptional(),
        pending_at__gt: z.string().exactOptional(),
        pending_at__gt_or_isnull: z.string().exactOptional(),
        pending_at__gte: z.string().exactOptional(),
        pending_at__gte_or_isnull: z.string().exactOptional(),
        pending_at__lt: z.string().exactOptional(),
        pending_at__lt_or_isnull: z.string().exactOptional(),
        pending_at__lte: z.string().exactOptional(),
        pending_at__lte_or_isnull: z.string().exactOptional(),
        search: z.string().exactOptional(),
        state: z.enum(['queued', 'pending', 'failed', 'sent']).exactOptional(),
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
    '/push_notifications/',
    describeRoute({
      operationId: 'push_notifications_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(PushNotificationSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(PushNotificationSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['push_notifications'],
    }),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', PushNotificationSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        error: z.string().nullable().exactOptional(),
        event: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                EventEnumSchema,
                BlankEnumSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
              ])
              .nullable(),
          )
          .exactOptional(),
        external_id: z.uuid().nullable().exactOptional(),
        failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        message: z.string(),
        notification: z.url().meta({ readOnly: true }),
        pending_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        recipient: z.url().meta({ readOnly: true }),
        sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        state: PushNotificationStateEnumSchema.meta({ readOnly: true }),
        subject: z.string().exactOptional(),
        task: z.url().meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push_notifications/:id/',
    describeRoute({
      operationId: 'push_notifications_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(PushNotificationSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(PushNotificationSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['push_notifications'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/push_notifications/:id/',
    describeRoute({
      operationId: 'push_notifications_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(PushNotificationSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(PushNotificationSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['push_notifications'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', PushNotificationSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        error: z.string().nullable().exactOptional(),
        event: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                EventEnumSchema,
                BlankEnumSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
              ])
              .nullable(),
          )
          .exactOptional(),
        external_id: z.uuid().nullable().exactOptional(),
        failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        message: z.string(),
        notification: z.url().meta({ readOnly: true }),
        pending_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        recipient: z.url().meta({ readOnly: true }),
        sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        state: PushNotificationStateEnumSchema.meta({ readOnly: true }),
        subject: z.string().exactOptional(),
        task: z.url().meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push_notifications/:id/',
    describeRoute({
      operationId: 'push_notifications_destroy',
      responses: { '204': { description: 'No response body' } },
      security: [{ tokenAuth: [] }],
      tags: ['push_notifications'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/push_notifications/:id/',
    describeRoute({
      operationId: 'push_notifications_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(PushNotificationSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(PushNotificationSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['push_notifications'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', PatchedPushNotificationSchema),
    validator(
      'form',
      z.object({
        account: z.url().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        error: z.string().nullable().exactOptional(),
        event: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                EventEnumSchema,
                BlankEnumSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
              ])
              .nullable(),
          )
          .exactOptional(),
        external_id: z.uuid().nullable().exactOptional(),
        failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        message: z.string().exactOptional(),
        notification: z.url().meta({ readOnly: true }).exactOptional(),
        pending_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        recipient: z.url().meta({ readOnly: true }).exactOptional(),
        sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        state: PushNotificationStateEnumSchema.meta({ readOnly: true }).exactOptional(),
        subject: z.string().exactOptional(),
        task: z.url().meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push_notifications/:id/resend/',
    describeRoute({
      operationId: 'push_notifications_resend_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(PushNotificationSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(PushNotificationSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['push_notifications'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', PushNotificationSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        error: z.string().nullable().exactOptional(),
        event: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                EventEnumSchema,
                BlankEnumSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
              ])
              .nullable(),
          )
          .exactOptional(),
        external_id: z.uuid().nullable().exactOptional(),
        failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        message: z.string(),
        notification: z.url().meta({ readOnly: true }),
        pending_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        recipient: z.url().meta({ readOnly: true }),
        sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        state: PushNotificationStateEnumSchema.meta({ readOnly: true }),
        subject: z.string().exactOptional(),
        task: z.url().meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
