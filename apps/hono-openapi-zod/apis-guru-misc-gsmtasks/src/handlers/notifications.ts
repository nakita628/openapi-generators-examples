import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AssigneeProximityEnumSchema,
  BlankEnumSchema,
  EventEnumSchema,
  MethodEnumSchema,
  NotificationSchema,
  PaginatedNotificationListSchema,
  RecipientEnumSchema,
  TaskStateEnumSchema,
} from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications/',
    describeRoute({
      operationId: 'notifications_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(PaginatedNotificationListSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(PaginatedNotificationListSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['notifications'],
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
        format: z.enum(['json', 'xlsx']).exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        recipient: z.enum(['account', 'assignee', 'orderer', 'contact', 'client']).exactOptional(),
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
        task: z.string().exactOptional(),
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
        via_app: z.string().exactOptional(),
        via_email: z.string().exactOptional(),
        via_sms: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/',
    describeRoute({
      operationId: 'notifications_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(NotificationSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(NotificationSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['notifications'],
    }),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', NotificationSchema),
    validator(
      'form',
      z.object({
        add_tracking_link: z.stringbool().exactOptional(),
        assignee_proximity: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                AssigneeProximityEnumSchema,
                BlankEnumSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
              ])
              .nullable(),
          )
          .exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        emails: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.email()),
              )
              .nullable(),
          )
          .exactOptional(),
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
        id: z.uuid().meta({ readOnly: true }),
        message: z.string().exactOptional(),
        method: MethodEnumSchema.meta({ readOnly: true }),
        phones: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(128)),
          )
          .exactOptional(),
        recipient: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                RecipientEnumSchema,
                BlankEnumSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
              ])
              .nullable(),
          )
          .exactOptional(),
        sent_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        sms_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ readOnly: true }),
        state: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                TaskStateEnumSchema,
                BlankEnumSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
              ])
              .nullable(),
          )
          .exactOptional(),
        task: z.url(),
        template: z.url().nullable().exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        via_app: z.stringbool().meta({ readOnly: true }),
        via_email: z.stringbool().meta({ readOnly: true }),
        via_sms: z.stringbool().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id/',
    describeRoute({
      operationId: 'notifications_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(NotificationSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(NotificationSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['notifications'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
