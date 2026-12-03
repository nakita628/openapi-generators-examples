import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  PreferenceSetRequestSchema,
  RecipientReferenceSchema,
  CancelWorkflowRequestSchema,
  BulkIdentifyUsersRequestSchema,
  MergeUserRequestSchema,
  CreateSchedulesRequestSchema,
  BulkUpsertSubscriptionsRequestSchema,
  MessageInteractedRequestSchema,
  GuideArchivedRequestSchema,
  DeleteSchedulesRequestSchema,
  SetObjectRequestSchema,
  BulkUpdateMessagesForChannelRequestSchema,
  BulkDeleteUsersRequestSchema,
  TriggerWorkflowRequestSchema,
  RemoveAudienceMembersRequestSchema,
  SetTenantRequestSchema,
  ObjectReferenceSchema,
  GuideInteractedRequestSchema,
  BulkCreateSchedulesRequestSchema,
  NotifyRequestSchema,
  IdentifyUserRequestSchema,
  UpdateSchedulesRequestSchema,
  BulkDeleteSubscriptionsRequestSchema,
  AddAudienceMembersRequestSchema,
  UpsertSubscriptionsRequestSchema,
  GuideResetRequestSchema,
  BatchMessagesStatusRequestSchema,
  CancelRequestSchema,
  GuideSeenRequestSchema,
  BulkSetUserPreferencesRequestSchema,
  BulkSetTenantsRequestSchema,
  ChannelDataRequestSchema,
  GuideUnarchivedRequestSchema,
  DeleteSubscriptionsRequestSchema,
  BulkDeleteObjectsRequestSchema,
  BatchMessagesInteractedRequestSchema,
  BulkSetObjectsRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/objects/:collection/:id',
    sValidator('param', type({ collection: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/objects/:collection/:id',
    sValidator('param', type({ collection: 'string', id: 'string' })),
    sValidator('json', SetObjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:id',
    sValidator('param', type({ collection: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/interacted',
    sValidator('param', type({ user_id: 'string' })),
    sValidator('json', GuideInteractedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/integrations/census/custom-destination',
    sValidator(
      'json',
      type({
        id: type('string').describe('The unique identifier for the RPC request.'),
        jsonrpc: type('string').describe('The JSON-RPC version.'),
        method: type('string').describe('The method name to execute.'),
        'params?': type('unknown').describe('The parameters for the method.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/subscriptions',
    sValidator('param', type({ user_id: 'string' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'preferences'[]"),
        'objects[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RecipientReferenceSchema).array(),
        ),
        'after?': 'string',
        'before?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:key/cancel',
    sValidator('param', type({ key: 'string' })),
    sValidator('json', CancelWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/archived',
    sValidator('param', type({ user_id: 'string' })),
    sValidator('json', GuideArchivedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id/guides/messages/archived',
    sValidator('param', type({ user_id: 'string' })),
    sValidator('json', GuideUnarchivedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/channel_types', (c) => { throw new Error('Not implemented') })
  .put('/v1/objects/:collection/:object_id/preferences/:id/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/messages',
    sValidator(
      'query',
      type({
        'after?': 'string',
        'before?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tenant?': 'string',
        'channel_id?': 'string',
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'queued' | 'sent' | 'delivered' | 'delivery_attempted' | 'undelivered' | 'not_sent' | 'bounced'",
          ).array(),
        ),
        'engagement_status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'seen' | 'unseen' | 'read' | 'unread' | 'archived' | 'unarchived' | 'link_clicked' | 'interacted'",
          ).array(),
        ),
        'message_ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'workflow_categories?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'source?': 'string',
        'workflow_run_id?': 'string.uuid',
        'workflow_recipient_run_id?': 'string.uuid',
        'trigger_data?': 'string',
        'inserted_at.gt?': 'string',
        'inserted_at.gte?': 'string',
        'inserted_at.lt?': 'string',
        'inserted_at.lte?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/channel_types/:type', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/providers/ms-teams/:channel_id/channels',
    sValidator('param', type({ channel_id: 'string' })),
    sValidator(
      'query',
      type({
        ms_teams_tenant_object: 'string',
        team_id: 'string',
        'query_options.$filter?': 'string',
        'query_options.$select?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/messages/:message_id/interacted',
    sValidator('param', type({ message_id: 'string' })),
    sValidator('json', MessageInteractedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id/events',
    sValidator('param', type({ message_id: 'string' })),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'before?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/messages',
    sValidator('param', type({ user_id: 'string' })),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'before?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tenant?': 'string',
        'channel_id?': 'string',
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'queued' | 'sent' | 'delivered' | 'delivery_attempted' | 'undelivered' | 'not_sent' | 'bounced'",
          ).array(),
        ),
        'engagement_status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'seen' | 'unseen' | 'read' | 'unread' | 'archived' | 'unarchived' | 'link_clicked' | 'interacted'",
          ).array(),
        ),
        'message_ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'workflow_categories?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'source?': 'string',
        'workflow_run_id?': 'string.uuid',
        'workflow_recipient_run_id?': 'string.uuid',
        'trigger_data?': 'string',
        'inserted_at.gt?': 'string',
        'inserted_at.gte?': 'string',
        'inserted_at.lt?': 'string',
        'inserted_at.lte?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/providers/slack/:channel_id/revoke_access',
    sValidator('param', type({ channel_id: 'string' })),
    sValidator('query', type({ access_token_object: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/delete',
    sValidator('param', type({ collection: 'string' })),
    sValidator('json', BulkDeleteObjectsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/workflows', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/users/:user_id/guides/:channel_id',
    sValidator('param', type({ user_id: 'string', channel_id: 'string.uuid' })),
    sValidator('query', type({ 'tenant?': 'string', 'data?': 'string', 'type?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/schedules',
    sValidator('param', type({ user_id: 'string' })),
    sValidator(
      'query',
      type({
        'workflow?': 'string',
        'tenant?': 'string',
        'after?': 'string',
        'before?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/objects/:collection/:object_id/preferences/:id/categories/:key', (c) => { throw new Error('Not implemented') })
  .put('/v1/users/:user_id/preferences/:id/categories/:key', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/messages/:message_id/content',
    sValidator('param', type({ message_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/ms-teams/:channel_id/auth_check',
    sValidator('param', type({ channel_id: 'string' })),
    sValidator('query', type({ ms_teams_tenant_object: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/providers/ms-teams/:channel_id/revoke_access',
    sValidator('param', type({ channel_id: 'string' })),
    sValidator('query', type({ ms_teams_tenant_object: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/feeds/:id/settings',
    sValidator('param', type({ user_id: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/engagements/reset',
    sValidator('param', type({ user_id: 'string' })),
    sValidator('json', GuideResetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:object_id/preferences',
    sValidator('param', type({ object_id: 'string', collection: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id/activities',
    sValidator('param', type({ message_id: 'string' })),
    sValidator(
      'query',
      type({
        'trigger_data?': 'string',
        'after?': 'string',
        'before?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tenants',
    sValidator(
      'query',
      type({
        'tenant_id?': 'string',
        'name?': 'string',
        'after?': 'string',
        'before?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/objects/:collection/:object_id/preferences/:id/workflows', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/objects/:collection/:id/messages',
    sValidator('param', type({ collection: 'string', id: 'string' })),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'before?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tenant?': 'string',
        'channel_id?': 'string',
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'queued' | 'sent' | 'delivered' | 'delivery_attempted' | 'undelivered' | 'not_sent' | 'bounced'",
          ).array(),
        ),
        'engagement_status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'seen' | 'unseen' | 'read' | 'unread' | 'archived' | 'unarchived' | 'link_clicked' | 'interacted'",
          ).array(),
        ),
        'message_ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'workflow_categories?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'source?': 'string',
        'workflow_run_id?': 'string.uuid',
        'workflow_recipient_run_id?': 'string.uuid',
        'trigger_data?': 'string',
        'inserted_at.gt?': 'string',
        'inserted_at.gte?': 'string',
        'inserted_at.lt?': 'string',
        'inserted_at.lte?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/notify', sValidator('json', NotifyRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/messages/batch/archived',
    sValidator('json', BatchMessagesStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/feeds/:id',
    sValidator('param', type({ user_id: 'string', id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'status?': "'unread' | 'read' | 'unseen' | 'seen' | 'all'",
        'source?': 'string',
        'tenant?': 'string',
        'has_tenant?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'workflow_categories?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'archived?': "'exclude' | 'include' | 'only'",
        'trigger_data?': 'string',
        'locale?': 'string',
        'exclude?': 'string',
        'mode?': "'compact' | 'rich'",
        'after?': 'string',
        'before?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'inserted_at.gt?': 'string',
        'inserted_at.gte?': 'string',
        'inserted_at.lt?': 'string',
        'inserted_at.lte?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/messages/batch/unarchived',
    sValidator('json', BatchMessagesStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/ms-teams/:channel_id/teams',
    sValidator('param', type({ channel_id: 'string' })),
    sValidator(
      'query',
      type({
        ms_teams_tenant_object: 'string',
        'query_options.$filter?': 'string',
        'query_options.$select?': 'string',
        'query_options.$top?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'query_options.$skiptoken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:user_id/merge',
    sValidator('param', type({ user_id: 'string' })),
    sValidator('json', MergeUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/subscriptions/delete',
    sValidator('param', type({ collection: 'string' })),
    sValidator('json', BulkDeleteSubscriptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/objects/:collection',
    sValidator('param', type({ collection: 'string' })),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'before?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'preferences'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users',
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'preferences'[]"),
        'order?': "'asc' | 'desc'",
        'after?': 'string',
        'before?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/workflow_recipient_runs/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/messages/:message_id/seen',
    sValidator('param', type({ message_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/seen',
    sValidator('param', type({ message_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/slack/:channel_id/auth_check',
    sValidator('param', type({ channel_id: 'string' })),
    sValidator('query', type({ access_token_object: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/users/bulk/delete', sValidator('json', BulkDeleteUsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/notify/cancel', sValidator('json', CancelRequestSchema), (c) => { throw new Error('Not implemented') })
  .put('/v1/objects/:collection/:object_id/preferences/:id/channel_types/:type', (c) => { throw new Error('Not implemented') })
  .put('/v1/objects/:collection/:object_id/preferences/:id/channel_types', (c) => { throw new Error('Not implemented') })
  .post('/v1/users/bulk/identify', sValidator('json', BulkIdentifyUsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/tenants/bulk/set', sValidator('json', BulkSetTenantsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/audiences/:key/members', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/audiences/:key/members',
    sValidator('param', type({ key: 'string' })),
    sValidator(
      'query',
      type({
        'create_audience?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', AddAudienceMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audiences/:key/members',
    sValidator('param', type({ key: 'string' })),
    sValidator('json', RemoveAudienceMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/messages/:message_id/archived',
    sValidator('param', type({ message_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/archived',
    sValidator('param', type({ message_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:key/trigger',
    sValidator('param', type({ key: 'string' })),
    sValidator('json', TriggerWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/:message_id/archived',
    sValidator('param', type({ user_id: 'string' })),
    sValidator('json', GuideArchivedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tenants/bulk/delete',
    sValidator(
      'query',
      type({
        tenant_ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/unread',
    sValidator('param', type({ message_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/users/:user_id', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/users/:user_id',
    sValidator('param', type({ user_id: 'string' })),
    sValidator('json', IdentifyUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/users/:user_id', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/messages/batch/interacted',
    sValidator('json', BatchMessagesInteractedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tenants/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'resolve_full_preference_settings?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/tenants/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'resolve_full_preference_settings?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('json', SetTenantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/tenants/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/users/:user_id/guides/messages/seen',
    sValidator('param', type({ user_id: 'string' })),
    sValidator('json', GuideSeenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/unseen',
    sValidator('param', type({ message_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:object_id/subscriptions',
    sValidator('param', type({ object_id: 'string', collection: 'string' })),
    sValidator(
      'query',
      type({
        'mode?': "'recipient' | 'object'",
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'preferences'[]"),
        'recipients[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RecipientReferenceSchema).array(),
        ),
        'objects[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ObjectReferenceSchema).array(),
        ),
        'after?': 'string',
        'before?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/:object_id/subscriptions',
    sValidator('param', type({ object_id: 'string', collection: 'string' })),
    sValidator('json', UpsertSubscriptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:object_id/subscriptions',
    sValidator('param', type({ object_id: 'string', collection: 'string' })),
    sValidator('json', DeleteSubscriptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/objects/:collection/:object_id/preferences/:id/workflows/:key', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/messages/:message_id/read',
    sValidator('param', type({ message_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/read',
    sValidator('param', type({ message_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/preference_center/config',
    sValidator('param', type({ user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/channel_data/:channel_id',
    sValidator('param', type({ user_id: 'string', channel_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/channel_data/:channel_id',
    sValidator('param', type({ user_id: 'string', channel_id: 'string.uuid' })),
    sValidator('json', ChannelDataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id/channel_data/:channel_id',
    sValidator('param', type({ user_id: 'string', channel_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/workflows/:key', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/schedules',
    sValidator(
      'query',
      type({
        workflow: 'string',
        'recipients[]?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(RecipientReferenceSchema).array(),
          )
          .describe('A list of recipient references to filter by.'),
        'tenant?': 'string',
        'after?': 'string',
        'before?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/schedules', sValidator('json', UpdateSchedulesRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/schedules', sValidator('json', CreateSchedulesRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/v1/schedules', sValidator('json', DeleteSchedulesRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/objects/:collection/:object_id/preferences/:id',
    sValidator('param', type({ object_id: 'string', collection: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/objects/:collection/:object_id/preferences/:id',
    sValidator('param', type({ object_id: 'string', collection: 'string', id: 'string' })),
    sValidator('json', PreferenceSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:object_id/preferences/:id',
    sValidator('param', type({ object_id: 'string', collection: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/:message_id/seen',
    sValidator('param', type({ user_id: 'string' })),
    sValidator('json', GuideSeenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/set',
    sValidator('param', type({ collection: 'string' })),
    sValidator('json', BulkSetObjectsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/integrations/hightouch/embedded-destination',
    sValidator(
      'json',
      type({
        id: type('string').describe('The unique identifier for the RPC request.'),
        jsonrpc: type('string').describe('The JSON-RPC version.'),
        method: type('string').describe('The method name to execute.'),
        'params?': type('unknown').describe('The parameters for the method.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/messages/batch/unseen',
    sValidator('json', BatchMessagesStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:id/schedules',
    sValidator('param', type({ id: 'string', collection: 'string' })),
    sValidator(
      'query',
      type({
        'tenant?': 'string',
        'workflow?': 'string',
        'after?': 'string',
        'before?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/schedules/bulk/create',
    sValidator('json', BulkCreateSchedulesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:object_id/channel_data/:channel_id',
    sValidator(
      'param',
      type({ object_id: 'string', collection: 'string', channel_id: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/objects/:collection/:object_id/channel_data/:channel_id',
    sValidator(
      'param',
      type({ object_id: 'string', collection: 'string', channel_id: 'string.uuid' }),
    ),
    sValidator('json', ChannelDataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:object_id/channel_data/:channel_id',
    sValidator(
      'param',
      type({ object_id: 'string', collection: 'string', channel_id: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/messages/batch/unread',
    sValidator('json', BatchMessagesStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/slack/:channel_id/channels',
    sValidator('param', type({ channel_id: 'string' })),
    sValidator(
      'query',
      type({
        access_token_object: 'string',
        'query_options.cursor?': 'string',
        'query_options.limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'query_options.exclude_archived?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'query_options.types?': 'string',
        'query_options.team_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflow_recipient_runs',
    sValidator(
      'query',
      type({
        'after?': 'string',
        'before?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'workflow?': 'string',
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'queued' | 'processing' | 'paused' | 'completed' | 'cancelled' | 'exited'").array(),
        ),
        'tenant?': 'string',
        'has_errors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recipient?': RecipientReferenceSchema,
        'starting_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ending_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/messages/batch/seen', sValidator('json', BatchMessagesStatusRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/users/bulk/preferences',
    sValidator('json', BulkSetUserPreferencesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/messages/batch/read', sValidator('json', BatchMessagesStatusRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/messages/batch/content',
    sValidator(
      'query',
      type({
        message_ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id/delivery_logs',
    sValidator('param', type({ message_id: 'string' })),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'before?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/:message_id/interacted',
    sValidator('param', type({ user_id: 'string' })),
    sValidator('json', GuideInteractedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/messages/:message_id', sValidator('param', type({ message_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/channels/:channel_id/messages/bulk/:action',
    sValidator(
      'param',
      type({
        channel_id: 'string.uuid',
        action:
          "'seen' | 'unseen' | 'read' | 'unread' | 'archived' | 'unarchived' | 'interacted' | 'archive' | 'unarchive' | 'delete'",
      }),
    ),
    sValidator('json', BulkUpdateMessagesForChannelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/unarchived',
    sValidator('param', type({ message_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/bulk_operations/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/users/:user_id/preferences',
    sValidator('param', type({ user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/preferences/:id',
    sValidator('param', type({ user_id: 'string', id: 'string' })),
    sValidator('query', type({ 'tenant?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/preferences/:id',
    sValidator('param', type({ user_id: 'string', id: 'string' })),
    sValidator('json', PreferenceSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id/preferences/:id',
    sValidator('param', type({ user_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/subscriptions/add',
    sValidator('param', type({ collection: 'string' })),
    sValidator('json', BulkUpsertSubscriptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:user_id/preference_center/signed_url',
    sValidator('param', type({ user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
