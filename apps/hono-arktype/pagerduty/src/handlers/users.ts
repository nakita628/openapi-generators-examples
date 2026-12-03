import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'query?': 'string',
        'team_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include[]?': "'contact_methods' | 'notification_rules' | 'teams' | 'subdomains'",
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator(
      'header',
      type({ accept: 'string', 'content-type': "'application/json'", from: 'string.email' }),
    ),
    sValidator(
      'json',
      type({
        user: type(UserSchema).and(
          type({
            'license?': type(type('unknown').describe('The License assigned to the User')).and(
              LicenseReferenceSchema,
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'include[]?':
          "'contact_methods' | 'notification_rules' | 'teams' | 'subdomains' | 'calendar_urls'",
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        user: type(UserSchema).and(
          type({
            'license?': type(type('unknown').describe('The License assigned to the User')).and(
              LicenseReferenceSchema,
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/audit/records',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/contact_methods',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/contact_methods',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        contact_method: type(
          type(type(PhoneContactMethodSchema).or(PushContactMethodSchema)).or(
            EmailContactMethodSchema,
          ),
        ).or(WhatsAppContactMethodSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/contact_methods/:contact_method_id',
    sValidator('param', type({ id: 'string', contact_method_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/contact_methods/:contact_method_id',
    sValidator('param', type({ id: 'string', contact_method_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        contact_method: type(
          type(type(PhoneContactMethodSchema).or(PushContactMethodSchema)).or(
            EmailContactMethodSchema,
          ),
        ).or(WhatsAppContactMethodSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/contact_methods/:contact_method_id',
    sValidator('param', type({ id: 'string', contact_method_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/oauth_delegations',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'delegation_type?': "'mobile' | 'web' | 'integration'",
        'status?': "'issued' | 'revoked'",
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/oauth_delegations/:delegation_id',
    sValidator('param', type({ id: 'string', delegation_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/license',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/notification_rules',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({ 'include[]?': "'contact_methods'", 'urgency?': "'high' | 'low' | 'all'" }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/notification_rules',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ notification_rule: NotificationRuleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/notification_rules/:notification_rule_id',
    sValidator('param', type({ id: 'string', notification_rule_id: 'string' })),
    sValidator('query', type({ 'include[]?': "'contact_methods'" })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/notification_rules/:notification_rule_id',
    sValidator('param', type({ id: 'string', notification_rule_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ notification_rule: NotificationRuleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/notification_rules/:notification_rule_id',
    sValidator('param', type({ id: 'string', notification_rule_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/notification_subscriptions',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/notification_subscriptions',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator(
      'json',
      type({
        subscribables: type(type(NotificationSubscribableSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/notification_subscriptions/unsubscribe',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator(
      'json',
      type({
        subscribables: type(type(NotificationSubscribableSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/oncall_handoff_notification_rules',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/oncall_handoff_notification_rules',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/oncall_handoff_notification_rules/:oncall_handoff_notification_rule_id',
    sValidator('param', type({ id: 'string', oncall_handoff_notification_rule_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/oncall_handoff_notification_rules/:oncall_handoff_notification_rule_id',
    sValidator('param', type({ id: 'string', oncall_handoff_notification_rule_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/oncall_handoff_notification_rules/:oncall_handoff_notification_rule_id',
    sValidator('param', type({ id: 'string', oncall_handoff_notification_rule_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/sessions',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/sessions',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/sessions/:type/:session_id',
    sValidator('param', type({ id: 'string', type: 'string', session_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/sessions/:type/:session_id',
    sValidator('param', type({ id: 'string', type: 'string', session_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/status_update_notification_rules',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include[]?': "'contact_methods'" })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/status_update_notification_rules',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({ status_update_notification_rule: StatusUpdateNotificationRuleSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/status_update_notification_rules/:status_update_notification_rule_id',
    sValidator('param', type({ id: 'string', status_update_notification_rule_id: 'string' })),
    sValidator('query', type({ 'include[]?': "'contact_methods'" })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/status_update_notification_rules/:status_update_notification_rule_id',
    sValidator('param', type({ id: 'string', status_update_notification_rule_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({ status_update_notification_rule: StatusUpdateNotificationRuleSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/status_update_notification_rules/:status_update_notification_rule_id',
    sValidator('param', type({ id: 'string', status_update_notification_rule_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/regenerate_private_url_key',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    sValidator(
      'query',
      type({
        'include[]?':
          "'contact_methods' | 'notification_rules' | 'teams' | 'subdomains' | 'calendar_urls'",
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
