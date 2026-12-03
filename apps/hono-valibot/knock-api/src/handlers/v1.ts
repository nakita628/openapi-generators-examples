import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ collection: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/objects/:collection/:id',
    sValidator('param', v.object({ collection: v.string(), id: v.string() })),
    sValidator('json', SetObjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:id',
    sValidator('param', v.object({ collection: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/interacted',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator('json', GuideInteractedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/integrations/census/custom-destination',
    sValidator(
      'json',
      v.object({
        id: v.pipe(v.string(), v.description('The unique identifier for the RPC request.')),
        jsonrpc: v.pipe(v.string(), v.description('The JSON-RPC version.')),
        method: v.pipe(v.string(), v.description('The method name to execute.')),
        params: v.optional(v.pipe(v.any(), v.description('The parameters for the method.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/subscriptions',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('preferences')),
          ),
          'objects[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(RecipientReferenceSchema),
          ),
          after: v.string(),
          before: v.string(),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:key/cancel',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('json', CancelWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/archived',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator('json', GuideArchivedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id/guides/messages/archived',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator('json', GuideUnarchivedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/channel_types', (c) => { throw new Error('Not implemented') })
  .put('/v1/objects/:collection/:object_id/preferences/:id/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/messages',
    sValidator(
      'query',
      v.partial(
        v.object({
          after: v.string(),
          before: v.string(),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          tenant: v.string(),
          channel_id: v.string(),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'queued',
                'sent',
                'delivered',
                'delivery_attempted',
                'undelivered',
                'not_sent',
                'bounced',
              ]),
            ),
          ),
          engagement_status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'seen',
                'unseen',
                'read',
                'unread',
                'archived',
                'unarchived',
                'link_clicked',
                'interacted',
              ]),
            ),
          ),
          message_ids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          workflow_categories: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          source: v.string(),
          workflow_run_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          workflow_recipient_run_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          trigger_data: v.string(),
          'inserted_at.gt': v.string(),
          'inserted_at.gte': v.string(),
          'inserted_at.lt': v.string(),
          'inserted_at.lte': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/channel_types/:type', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/providers/ms-teams/:channel_id/channels',
    sValidator('param', v.object({ channel_id: v.string() })),
    sValidator(
      'query',
      v.object({
        ms_teams_tenant_object: v.string(),
        team_id: v.string(),
        'query_options.$filter': v.optional(v.string()),
        'query_options.$select': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/messages/:message_id/interacted',
    sValidator('param', v.object({ message_id: v.string() })),
    sValidator('json', MessageInteractedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id/events',
    sValidator('param', v.object({ message_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          after: v.string(),
          before: v.string(),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/messages',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          after: v.string(),
          before: v.string(),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          tenant: v.string(),
          channel_id: v.string(),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'queued',
                'sent',
                'delivered',
                'delivery_attempted',
                'undelivered',
                'not_sent',
                'bounced',
              ]),
            ),
          ),
          engagement_status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'seen',
                'unseen',
                'read',
                'unread',
                'archived',
                'unarchived',
                'link_clicked',
                'interacted',
              ]),
            ),
          ),
          message_ids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          workflow_categories: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          source: v.string(),
          workflow_run_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          workflow_recipient_run_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          trigger_data: v.string(),
          'inserted_at.gt': v.string(),
          'inserted_at.gte': v.string(),
          'inserted_at.lt': v.string(),
          'inserted_at.lte': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/providers/slack/:channel_id/revoke_access',
    sValidator('param', v.object({ channel_id: v.string() })),
    sValidator('query', v.object({ access_token_object: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/delete',
    sValidator('param', v.object({ collection: v.string() })),
    sValidator('json', BulkDeleteObjectsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/workflows', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/users/:user_id/guides/:channel_id',
    sValidator(
      'param',
      v.object({
        user_id: v.string(),
        channel_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ tenant: v.string(), data: v.string(), type: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/schedules',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          workflow: v.string(),
          tenant: v.string(),
          after: v.string(),
          before: v.string(),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/objects/:collection/:object_id/preferences/:id/categories/:key', (c) => { throw new Error('Not implemented') })
  .put('/v1/users/:user_id/preferences/:id/categories/:key', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/messages/:message_id/content',
    sValidator('param', v.object({ message_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/ms-teams/:channel_id/auth_check',
    sValidator('param', v.object({ channel_id: v.string() })),
    sValidator('query', v.object({ ms_teams_tenant_object: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/providers/ms-teams/:channel_id/revoke_access',
    sValidator('param', v.object({ channel_id: v.string() })),
    sValidator('query', v.object({ ms_teams_tenant_object: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/feeds/:id/settings',
    sValidator(
      'param',
      v.object({
        user_id: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/engagements/reset',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator('json', GuideResetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:object_id/preferences',
    sValidator('param', v.object({ object_id: v.string(), collection: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id/activities',
    sValidator('param', v.object({ message_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          trigger_data: v.string(),
          after: v.string(),
          before: v.string(),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tenants',
    sValidator(
      'query',
      v.partial(
        v.object({
          tenant_id: v.string(),
          name: v.string(),
          after: v.string(),
          before: v.string(),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/objects/:collection/:object_id/preferences/:id/workflows', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/objects/:collection/:id/messages',
    sValidator('param', v.object({ collection: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          after: v.string(),
          before: v.string(),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          tenant: v.string(),
          channel_id: v.string(),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'queued',
                'sent',
                'delivered',
                'delivery_attempted',
                'undelivered',
                'not_sent',
                'bounced',
              ]),
            ),
          ),
          engagement_status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'seen',
                'unseen',
                'read',
                'unread',
                'archived',
                'unarchived',
                'link_clicked',
                'interacted',
              ]),
            ),
          ),
          message_ids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          workflow_categories: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          source: v.string(),
          workflow_run_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          workflow_recipient_run_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          trigger_data: v.string(),
          'inserted_at.gt': v.string(),
          'inserted_at.gte': v.string(),
          'inserted_at.lt': v.string(),
          'inserted_at.lte': v.string(),
        }),
      ),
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
    sValidator(
      'param',
      v.object({
        user_id: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        status: v.optional(v.picklist(['unread', 'read', 'unseen', 'seen', 'all'])),
        source: v.optional(v.string()),
        tenant: v.optional(v.string()),
        has_tenant: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        workflow_categories: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        archived: v.optional(v.picklist(['exclude', 'include', 'only'])),
        trigger_data: v.optional(v.string()),
        locale: v.optional(v.string()),
        exclude: v.optional(v.string()),
        mode: v.optional(v.picklist(['compact', 'rich']), 'rich'),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'inserted_at.gt': v.optional(v.string()),
        'inserted_at.gte': v.optional(v.string()),
        'inserted_at.lt': v.optional(v.string()),
        'inserted_at.lte': v.optional(v.string()),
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
    sValidator('param', v.object({ channel_id: v.string() })),
    sValidator(
      'query',
      v.object({
        ms_teams_tenant_object: v.string(),
        'query_options.$filter': v.optional(v.string()),
        'query_options.$select': v.optional(v.string()),
        'query_options.$top': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'query_options.$skiptoken': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:user_id/merge',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator('json', MergeUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/subscriptions/delete',
    sValidator('param', v.object({ collection: v.string() })),
    sValidator('json', BulkDeleteSubscriptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/objects/:collection',
    sValidator('param', v.object({ collection: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          after: v.string(),
          before: v.string(),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('preferences')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('preferences')),
          ),
          order: v.picklist(['asc', 'desc']),
          after: v.string(),
          before: v.string(),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflow_recipient_runs/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/messages/:message_id/seen',
    sValidator('param', v.object({ message_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/seen',
    sValidator('param', v.object({ message_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/slack/:channel_id/auth_check',
    sValidator('param', v.object({ channel_id: v.string() })),
    sValidator('query', v.object({ access_token_object: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/users/bulk/delete', sValidator('json', BulkDeleteUsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/notify/cancel', sValidator('json', CancelRequestSchema), (c) => { throw new Error('Not implemented') })
  .put('/v1/objects/:collection/:object_id/preferences/:id/channel_types/:type', (c) => { throw new Error('Not implemented') })
  .put('/v1/objects/:collection/:object_id/preferences/:id/channel_types', (c) => { throw new Error('Not implemented') })
  .post('/v1/users/bulk/identify', sValidator('json', BulkIdentifyUsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/tenants/bulk/set', sValidator('json', BulkSetTenantsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/audiences/:key/members', sValidator('param', v.object({ key: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/audiences/:key/members',
    sValidator('param', v.object({ key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          create_audience: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', AddAudienceMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audiences/:key/members',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('json', RemoveAudienceMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/messages/:message_id/archived',
    sValidator('param', v.object({ message_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/archived',
    sValidator('param', v.object({ message_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:key/trigger',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('json', TriggerWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/:message_id/archived',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator('json', GuideArchivedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tenants/bulk/delete',
    sValidator(
      'query',
      v.object({
        tenant_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/unread',
    sValidator('param', v.object({ message_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/users/:user_id', sValidator('param', v.object({ user_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/users/:user_id',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator('json', IdentifyUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/users/:user_id', sValidator('param', v.object({ user_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/messages/batch/interacted',
    sValidator('json', BatchMessagesInteractedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tenants/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          resolve_full_preference_settings: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/tenants/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          resolve_full_preference_settings: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', SetTenantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/tenants/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/users/:user_id/guides/messages/seen',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator('json', GuideSeenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/unseen',
    sValidator('param', v.object({ message_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:object_id/subscriptions',
    sValidator('param', v.object({ object_id: v.string(), collection: v.string() })),
    sValidator(
      'query',
      v.object({
        mode: v.optional(v.picklist(['recipient', 'object']), 'object'),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('preferences')),
          ),
        ),
        'recipients[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(RecipientReferenceSchema),
          ),
        ),
        'objects[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ObjectReferenceSchema),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/:object_id/subscriptions',
    sValidator('param', v.object({ object_id: v.string(), collection: v.string() })),
    sValidator('json', UpsertSubscriptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:object_id/subscriptions',
    sValidator('param', v.object({ object_id: v.string(), collection: v.string() })),
    sValidator('json', DeleteSubscriptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/objects/:collection/:object_id/preferences/:id/workflows/:key', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/messages/:message_id/read',
    sValidator('param', v.object({ message_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/read',
    sValidator('param', v.object({ message_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/preference_center/config',
    sValidator('param', v.object({ user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/channel_data/:channel_id',
    sValidator(
      'param',
      v.object({
        user_id: v.string(),
        channel_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/channel_data/:channel_id',
    sValidator(
      'param',
      v.object({
        user_id: v.string(),
        channel_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', ChannelDataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id/channel_data/:channel_id',
    sValidator(
      'param',
      v.object({
        user_id: v.string(),
        channel_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/workflows/:key', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/schedules',
    sValidator(
      'query',
      v.object({
        workflow: v.string(),
        'recipients[]': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(RecipientReferenceSchema),
            ),
            v.description('A list of recipient references to filter by.'),
          ),
        ),
        tenant: v.optional(v.string()),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/schedules', sValidator('json', UpdateSchedulesRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/schedules', sValidator('json', CreateSchedulesRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/v1/schedules', sValidator('json', DeleteSchedulesRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/objects/:collection/:object_id/preferences/:id',
    sValidator(
      'param',
      v.object({
        object_id: v.string(),
        collection: v.string(),
        id: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['default'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/objects/:collection/:object_id/preferences/:id',
    sValidator(
      'param',
      v.object({
        object_id: v.string(),
        collection: v.string(),
        id: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['default'] })),
      }),
    ),
    sValidator('json', PreferenceSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:object_id/preferences/:id',
    sValidator(
      'param',
      v.object({
        object_id: v.string(),
        collection: v.string(),
        id: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['default'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/:message_id/seen',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator('json', GuideSeenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/set',
    sValidator('param', v.object({ collection: v.string() })),
    sValidator('json', BulkSetObjectsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/integrations/hightouch/embedded-destination',
    sValidator(
      'json',
      v.object({
        id: v.pipe(v.string(), v.description('The unique identifier for the RPC request.')),
        jsonrpc: v.pipe(v.string(), v.description('The JSON-RPC version.')),
        method: v.pipe(v.string(), v.description('The method name to execute.')),
        params: v.optional(v.pipe(v.any(), v.description('The parameters for the method.'))),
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
    sValidator('param', v.object({ id: v.string(), collection: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          tenant: v.string(),
          workflow: v.string(),
          after: v.string(),
          before: v.string(),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        object_id: v.string(),
        collection: v.string(),
        channel_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/objects/:collection/:object_id/channel_data/:channel_id',
    sValidator(
      'param',
      v.object({
        object_id: v.string(),
        collection: v.string(),
        channel_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', ChannelDataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:object_id/channel_data/:channel_id',
    sValidator(
      'param',
      v.object({
        object_id: v.string(),
        collection: v.string(),
        channel_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
    sValidator('param', v.object({ channel_id: v.string() })),
    sValidator(
      'query',
      v.object({
        access_token_object: v.string(),
        'query_options.cursor': v.optional(v.string()),
        'query_options.limit': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'query_options.exclude_archived': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'query_options.types': v.optional(v.string()),
        'query_options.team_id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflow_recipient_runs',
    sValidator(
      'query',
      v.partial(
        v.object({
          after: v.string(),
          before: v.string(),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          workflow: v.string(),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['queued', 'processing', 'paused', 'completed', 'cancelled', 'exited']),
            ),
          ),
          tenant: v.string(),
          has_errors: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          recipient: RecipientReferenceSchema,
          starting_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          ending_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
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
      v.object({
        message_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id/delivery_logs',
    sValidator('param', v.object({ message_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          after: v.string(),
          before: v.string(),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/:message_id/interacted',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator('json', GuideInteractedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id',
    sValidator('param', v.object({ message_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/channels/:channel_id/messages/bulk/:action',
    sValidator(
      'param',
      v.object({
        channel_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        action: v.picklist([
          'seen',
          'unseen',
          'read',
          'unread',
          'archived',
          'unarchived',
          'interacted',
          'archive',
          'unarchive',
          'delete',
        ]),
      }),
    ),
    sValidator('json', BulkUpdateMessagesForChannelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/unarchived',
    sValidator('param', v.object({ message_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bulk_operations/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/preferences',
    sValidator('param', v.object({ user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/preferences/:id',
    sValidator(
      'param',
      v.object({
        user_id: v.string(),
        id: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['default'] })),
      }),
    ),
    sValidator('query', v.partial(v.object({ tenant: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/preferences/:id',
    sValidator(
      'param',
      v.object({
        user_id: v.string(),
        id: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['default'] })),
      }),
    ),
    sValidator('json', PreferenceSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id/preferences/:id',
    sValidator(
      'param',
      v.object({
        user_id: v.string(),
        id: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['default'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/subscriptions/add',
    sValidator('param', v.object({ collection: v.string() })),
    sValidator('json', BulkUpsertSubscriptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:user_id/preference_center/signed_url',
    sValidator('param', v.object({ user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
