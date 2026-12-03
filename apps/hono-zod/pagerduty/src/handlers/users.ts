import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  StatusUpdateNotificationRuleSchema,
  LicenseReferenceSchema,
  NotificationRuleSchema,
  EmailContactMethodSchema,
  PhoneContactMethodSchema,
  WhatsAppContactMethodSchema,
  PushContactMethodSchema,
  UserSchema,
  NotificationSubscribableSchema,
  HandoffNotificationRuleSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        'team_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        'include[]': z
          .enum(['contact_methods', 'notification_rules', 'teams', 'subdomains'])
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
        from: z.email(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        user: z.intersection(
          UserSchema,
          z.object({
            license: z
              .intersection(
                z.any().meta({ description: 'The License assigned to the User' }),
                LicenseReferenceSchema,
              )
              .exactOptional(),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        'include[]': z
          .enum(['contact_methods', 'notification_rules', 'teams', 'subdomains', 'calendar_urls'])
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        user: z.intersection(
          UserSchema,
          z.object({
            license: z
              .intersection(
                z.any().meta({ description: 'The License assigned to the User' }),
                LicenseReferenceSchema,
              )
              .exactOptional(),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/audit/records',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/contact_methods',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/contact_methods',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        contact_method: z.xor([
          PhoneContactMethodSchema,
          PushContactMethodSchema,
          EmailContactMethodSchema,
          WhatsAppContactMethodSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/contact_methods/:contact_method_id',
    sValidator('param', z.object({ id: z.string(), contact_method_id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/contact_methods/:contact_method_id',
    sValidator('param', z.object({ id: z.string(), contact_method_id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        contact_method: z.xor([
          PhoneContactMethodSchema,
          PushContactMethodSchema,
          EmailContactMethodSchema,
          WhatsAppContactMethodSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/contact_methods/:contact_method_id',
    sValidator('param', z.object({ id: z.string(), contact_method_id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/oauth_delegations',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        delegation_type: z.enum(['mobile', 'web', 'integration']).exactOptional(),
        status: z.enum(['issued', 'revoked']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/oauth_delegations/:delegation_id',
    sValidator('param', z.object({ id: z.string(), delegation_id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/license',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/notification_rules',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        'include[]': z.literal('contact_methods').exactOptional(),
        urgency: z.enum(['high', 'low', 'all']).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/notification_rules',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', z.object({ notification_rule: NotificationRuleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/notification_rules/:notification_rule_id',
    sValidator('param', z.object({ id: z.string(), notification_rule_id: z.string() })),
    sValidator('query', z.object({ 'include[]': z.literal('contact_methods').exactOptional() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/notification_rules/:notification_rule_id',
    sValidator('param', z.object({ id: z.string(), notification_rule_id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', z.object({ notification_rule: NotificationRuleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/notification_rules/:notification_rule_id',
    sValidator('param', z.object({ id: z.string(), notification_rule_id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/notification_subscriptions',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/notification_subscriptions',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator(
      'json',
      z.object({
        subscribables: z
          .array(NotificationSubscribableSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/notification_subscriptions/unsubscribe',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator(
      'json',
      z.object({
        subscribables: z
          .array(NotificationSubscribableSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/oncall_handoff_notification_rules',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/oncall_handoff_notification_rules',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/oncall_handoff_notification_rules/:oncall_handoff_notification_rule_id',
    sValidator(
      'param',
      z.object({ id: z.string(), oncall_handoff_notification_rule_id: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/oncall_handoff_notification_rules/:oncall_handoff_notification_rule_id',
    sValidator(
      'param',
      z.object({ id: z.string(), oncall_handoff_notification_rule_id: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/oncall_handoff_notification_rules/:oncall_handoff_notification_rule_id',
    sValidator(
      'param',
      z.object({ id: z.string(), oncall_handoff_notification_rule_id: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/sessions',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/sessions',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/sessions/:type/:session_id',
    sValidator('param', z.object({ id: z.string(), type: z.string(), session_id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/sessions/:type/:session_id',
    sValidator('param', z.object({ id: z.string(), type: z.string(), session_id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/status_update_notification_rules',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ 'include[]': z.literal('contact_methods').exactOptional() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/status_update_notification_rules',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({ status_update_notification_rule: StatusUpdateNotificationRuleSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/status_update_notification_rules/:status_update_notification_rule_id',
    sValidator(
      'param',
      z.object({ id: z.string(), status_update_notification_rule_id: z.string() }),
    ),
    sValidator('query', z.object({ 'include[]': z.literal('contact_methods').exactOptional() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/status_update_notification_rules/:status_update_notification_rule_id',
    sValidator(
      'param',
      z.object({ id: z.string(), status_update_notification_rule_id: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({ status_update_notification_rule: StatusUpdateNotificationRuleSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/status_update_notification_rules/:status_update_notification_rule_id',
    sValidator(
      'param',
      z.object({ id: z.string(), status_update_notification_rule_id: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/regenerate_private_url_key',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    sValidator(
      'query',
      z.object({
        'include[]': z
          .enum(['contact_methods', 'notification_rules', 'teams', 'subdomains', 'calendar_urls'])
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
