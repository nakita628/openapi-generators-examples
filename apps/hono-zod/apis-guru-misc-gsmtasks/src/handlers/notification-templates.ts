import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BlankEnumSchema,
  EventEnumSchema,
  NotificationTemplateSchema,
  PatchedNotificationTemplateSchema,
  RecipientEnumSchema,
  RenderRequestSchema,
  TaskCategoryEnumSchema,
  TaskStateEnumSchema,
} from '../components'

export const notificationTemplatesHandler = new Hono()
  .get(
    '/notification_templates/',
    sValidator(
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
        is_active: z.string().exactOptional(),
        name: z.string().exactOptional(),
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
    '/notification_templates/',
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', NotificationTemplateSchema),
    sValidator(
      'form',
      z.object({
        account: z.url(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        email_reply_to: z.email().max(254).exactOptional(),
        emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email().max(254)),
          )
          .exactOptional(),
        event: z.union([EventEnumSchema, BlankEnumSchema]).exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        is_active: z.stringbool().exactOptional(),
        message: z.string(),
        name: z.string().max(100),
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
        scheduled_time_change: z.stringbool().exactOptional(),
        state: z.union([TaskStateEnumSchema, BlankEnumSchema]).exactOptional(),
        task_category: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                TaskCategoryEnumSchema,
                BlankEnumSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
              ])
              .nullable(),
          )
          .exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        via_app: z.stringbool().exactOptional(),
        via_email: z.stringbool().exactOptional(),
        via_sms: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notification_templates/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notification_templates/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', NotificationTemplateSchema),
    sValidator(
      'form',
      z.object({
        account: z.url(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        email_reply_to: z.email().max(254).exactOptional(),
        emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email().max(254)),
          )
          .exactOptional(),
        event: z.union([EventEnumSchema, BlankEnumSchema]).exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        is_active: z.stringbool().exactOptional(),
        message: z.string(),
        name: z.string().max(100),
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
        scheduled_time_change: z.stringbool().exactOptional(),
        state: z.union([TaskStateEnumSchema, BlankEnumSchema]).exactOptional(),
        task_category: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                TaskCategoryEnumSchema,
                BlankEnumSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
              ])
              .nullable(),
          )
          .exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        via_app: z.stringbool().exactOptional(),
        via_email: z.stringbool().exactOptional(),
        via_sms: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notification_templates/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notification_templates/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', PatchedNotificationTemplateSchema),
    sValidator(
      'form',
      z.object({
        account: z.url().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        email_reply_to: z.email().max(254).exactOptional(),
        emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email().max(254)),
          )
          .exactOptional(),
        event: z.union([EventEnumSchema, BlankEnumSchema]).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        is_active: z.stringbool().exactOptional(),
        message: z.string().exactOptional(),
        name: z.string().max(100).exactOptional(),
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
        scheduled_time_change: z.stringbool().exactOptional(),
        state: z.union([TaskStateEnumSchema, BlankEnumSchema]).exactOptional(),
        task_category: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                TaskCategoryEnumSchema,
                BlankEnumSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
              ])
              .nullable(),
          )
          .exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        via_app: z.stringbool().exactOptional(),
        via_email: z.stringbool().exactOptional(),
        via_sms: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notification_templates/:id/render/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', RenderRequestSchema),
    sValidator('form', RenderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
