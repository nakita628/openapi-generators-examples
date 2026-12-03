import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        'team_ids[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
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
        offset: Type.Optional(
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
        total: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'include[]': Type.Optional(
          Type.Union([
            Type.Literal('contact_methods'),
            Type.Literal('notification_rules'),
            Type.Literal('teams'),
            Type.Literal('subdomains'),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
        from: Type.String({ format: 'email' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        user: Type.Intersect([
          UserSchema,
          Type.Object({
            license: Type.Optional(
              Type.Intersect([
                Type.Any({ description: 'The License assigned to the User' }),
                LicenseReferenceSchema,
              ]),
            ),
          }),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'include[]': Type.Optional(
          Type.Union([
            Type.Literal('contact_methods'),
            Type.Literal('notification_rules'),
            Type.Literal('teams'),
            Type.Literal('subdomains'),
            Type.Literal('calendar_urls'),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        user: Type.Intersect([
          UserSchema,
          Type.Object({
            license: Type.Optional(
              Type.Intersect([
                Type.Any({ description: 'The License assigned to the User' }),
                LicenseReferenceSchema,
              ]),
            ),
          }),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/audit/records',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
        cursor: Type.Optional(Type.String()),
        since: Type.Optional(Type.String({ format: 'date-time' })),
        until: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/contact_methods',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/contact_methods',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        contact_method: Type.Union([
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
    tbValidator('param', Type.Object({ id: Type.String(), contact_method_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/contact_methods/:contact_method_id',
    tbValidator('param', Type.Object({ id: Type.String(), contact_method_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        contact_method: Type.Union([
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
    tbValidator('param', Type.Object({ id: Type.String(), contact_method_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/oauth_delegations',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        delegation_type: Type.Optional(
          Type.Union([Type.Literal('mobile'), Type.Literal('web'), Type.Literal('integration')]),
        ),
        status: Type.Optional(Type.Union([Type.Literal('issued'), Type.Literal('revoked')])),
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
        cursor: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/oauth_delegations/:delegation_id',
    tbValidator('param', Type.Object({ id: Type.String(), delegation_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/license',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/notification_rules',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'include[]': Type.Optional(Type.Literal('contact_methods')),
        urgency: Type.Optional(
          Type.Union([Type.Literal('high'), Type.Literal('low'), Type.Literal('all')]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/notification_rules',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ notification_rule: NotificationRuleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/notification_rules/:notification_rule_id',
    tbValidator('param', Type.Object({ id: Type.String(), notification_rule_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'include[]': Type.Optional(Type.Literal('contact_methods')) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/notification_rules/:notification_rule_id',
    tbValidator('param', Type.Object({ id: Type.String(), notification_rule_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ notification_rule: NotificationRuleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/notification_rules/:notification_rule_id',
    tbValidator('param', Type.Object({ id: Type.String(), notification_rule_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/notification_subscriptions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/notification_subscriptions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        subscribables: Type.Array(NotificationSubscribableSchema, {
          minItems: 1,
          uniqueItems: true,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/notification_subscriptions/unsubscribe',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        subscribables: Type.Array(NotificationSubscribableSchema, {
          minItems: 1,
          uniqueItems: true,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/oncall_handoff_notification_rules',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/oncall_handoff_notification_rules',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/oncall_handoff_notification_rules/:oncall_handoff_notification_rule_id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), oncall_handoff_notification_rule_id: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/oncall_handoff_notification_rules/:oncall_handoff_notification_rule_id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), oncall_handoff_notification_rule_id: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/oncall_handoff_notification_rules/:oncall_handoff_notification_rule_id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), oncall_handoff_notification_rule_id: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/sessions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/sessions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/sessions/:type/:session_id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), type: Type.String(), session_id: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/sessions/:type/:session_id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), type: Type.String(), session_id: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/status_update_notification_rules',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'include[]': Type.Optional(Type.Literal('contact_methods')) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/status_update_notification_rules',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ status_update_notification_rule: StatusUpdateNotificationRuleSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/status_update_notification_rules/:status_update_notification_rule_id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), status_update_notification_rule_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({ 'include[]': Type.Optional(Type.Literal('contact_methods')) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/status_update_notification_rules/:status_update_notification_rule_id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), status_update_notification_rule_id: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ status_update_notification_rule: StatusUpdateNotificationRuleSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/status_update_notification_rules/:status_update_notification_rule_id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), status_update_notification_rule_id: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/regenerate_private_url_key',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    tbValidator(
      'query',
      Type.Object({
        'include[]': Type.Optional(
          Type.Union([
            Type.Literal('contact_methods'),
            Type.Literal('notification_rules'),
            Type.Literal('teams'),
            Type.Literal('subdomains'),
            Type.Literal('calendar_urls'),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
