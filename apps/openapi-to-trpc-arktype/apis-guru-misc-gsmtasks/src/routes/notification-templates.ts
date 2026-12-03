import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BlankEnumSchema,
  EventEnumSchema,
  NotificationTemplateSchema,
  NullEnumSchema,
  PaginatedNotificationTemplateListSchema,
  RecipientEnumSchema,
  RenderRequestSchema,
  TaskCategoryEnumSchema,
  TaskStateEnumSchema,
} from '../components'

const t = initTRPC.create()

export const notificationTemplatesRouter = t.router({
  getNotificationTemplates: t.procedure
    .input(
      type({
        'account?': 'string',
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': 'string',
        'created_at__gt_or_isnull?': 'string',
        'created_at__gte?': 'string',
        'created_at__gte_or_isnull?': 'string',
        'created_at__lt?': 'string',
        'created_at__lt_or_isnull?': 'string',
        'created_at__lte?': 'string',
        'created_at__lte_or_isnull?': 'string',
        'cursor?': 'number.integer',
        'event?':
          "'create' | 'assign' | 'unassign' | 'reject' | 'accept' | 'unaccept' | 'transit' | 'activate' | 'complete' | 'fail' | 'cancel' | 'assignee_near' | 'assignee_away' | 'updated'",
        'format?': "'json' | 'xlsx'",
        'is_active?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page_size?': 'number.integer',
        'recipient?': "'account' | 'assignee' | 'orderer' | 'contact' | 'client'",
        'search?': 'string',
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': 'string',
        'updated_at__gt_or_isnull?': 'string',
        'updated_at__gte?': 'string',
        'updated_at__gte_or_isnull?': 'string',
        'updated_at__lt?': 'string',
        'updated_at__lt_or_isnull?': 'string',
        'updated_at__lte?': 'string',
        'updated_at__lte_or_isnull?': 'string',
        'via_app?': 'string',
        'via_email?': 'string',
        'via_sms?': 'string',
      }),
    )
    .output(PaginatedNotificationTemplateListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationTemplates: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        account: 'string.url',
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'email_reply_to?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        'event?': type(EventEnumSchema).or(BlankEnumSchema),
        id: 'string.uuid',
        'is_active?': 'boolean',
        message: 'string',
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'phones?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        ).array(),
        'recipient?': type(
          type(type(RecipientEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
        ).or('null'),
        'scheduled_time_change?': 'boolean',
        'state?': type(TaskStateEnumSchema).or(BlankEnumSchema),
        'task_category?': type(
          type(type(TaskCategoryEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
        ).or('null'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: 'string.url',
        'via_app?': 'boolean',
        'via_email?': 'boolean',
        'via_sms?': 'boolean',
      }),
    )
    .output(NotificationTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationTemplatesId: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .output(NotificationTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationTemplatesId: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        id: 'string.uuid',
        account: 'string.url',
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'email_reply_to?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        'event?': type(EventEnumSchema).or(BlankEnumSchema),
        'is_active?': 'boolean',
        message: 'string',
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'phones?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        ).array(),
        'recipient?': type(
          type(type(RecipientEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
        ).or('null'),
        'scheduled_time_change?': 'boolean',
        'state?': type(TaskStateEnumSchema).or(BlankEnumSchema),
        'task_category?': type(
          type(type(TaskCategoryEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
        ).or('null'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: 'string.url',
        'via_app?': 'boolean',
        'via_email?': 'boolean',
        'via_sms?': 'boolean',
      }),
    )
    .output(NotificationTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationTemplatesId: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationTemplatesId: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        id: 'string.uuid',
        'account?': 'string.url',
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'email_reply_to?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        'event?': type(EventEnumSchema).or(BlankEnumSchema),
        'is_active?': 'boolean',
        'message?': 'string',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'phones?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        ).array(),
        'recipient?': type(
          type(type(RecipientEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
        ).or('null'),
        'scheduled_time_change?': 'boolean',
        'state?': type(TaskStateEnumSchema).or(BlankEnumSchema),
        'task_category?': type(
          type(type(TaskCategoryEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
        ).or('null'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': 'string.url',
        'via_app?': 'boolean',
        'via_email?': 'boolean',
        'via_sms?': 'boolean',
      }),
    )
    .output(NotificationTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationTemplatesIdRender: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid', task: 'string.url' }))
    .output(RenderRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
