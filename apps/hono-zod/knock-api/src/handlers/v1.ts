import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  PreferenceSetRequestSchema,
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
    sValidator('param', z.object({ collection: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/objects/:collection/:id',
    sValidator('param', z.object({ collection: z.string(), id: z.string() })),
    sValidator('json', SetObjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:id',
    sValidator('param', z.object({ collection: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/interacted',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator('json', GuideInteractedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/integrations/census/custom-destination',
    sValidator(
      'json',
      z.object({
        id: z.string().meta({ description: 'The unique identifier for the RPC request.' }),
        jsonrpc: z.string().meta({ description: 'The JSON-RPC version.' }),
        method: z.string().meta({ description: 'The method name to execute.' }),
        params: z.any().meta({ description: 'The parameters for the method.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/subscriptions',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('preferences')),
          )
          .exactOptional(),
        'objects[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .union([
                  z
                    .string()
                    .meta({
                      description:
                        'The ID of the user which is used as the reference for the recipient.',
                      examples: ['user_123'],
                    }),
                  z
                    .object({
                      collection: z
                        .string()
                        .meta({
                          description: 'The collection the recipient object belongs to.',
                          examples: ['projects'],
                        })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({
                          description: 'An identifier for the recipient object.',
                          examples: ['project_123'],
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'A reference to a recipient object.',
                      examples: [{ collection: 'projects', id: 'project_123' }],
                    }),
                ])
                .meta({
                  description:
                    'A reference to a recipient, either a user identifier (string) or an object reference (ID, collection).',
                  examples: ['user_123'],
                }),
            ),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:key/cancel',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('json', CancelWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/archived',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator('json', GuideArchivedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id/guides/messages/archived',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator('json', GuideUnarchivedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/channel_types', (c) => { throw new Error('Not implemented') })
  .put('/v1/objects/:collection/:object_id/preferences/:id/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/messages',
    sValidator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tenant: z.string().exactOptional(),
        channel_id: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'queued',
                'sent',
                'delivered',
                'delivery_attempted',
                'undelivered',
                'not_sent',
                'bounced',
              ]),
            ),
          )
          .exactOptional(),
        engagement_status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        message_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        workflow_categories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        source: z.string().exactOptional(),
        workflow_run_id: z.uuid().exactOptional(),
        workflow_recipient_run_id: z.uuid().exactOptional(),
        trigger_data: z.string().exactOptional(),
        'inserted_at.gt': z.string().exactOptional(),
        'inserted_at.gte': z.string().exactOptional(),
        'inserted_at.lt': z.string().exactOptional(),
        'inserted_at.lte': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/channel_types/:type', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/providers/ms-teams/:channel_id/channels',
    sValidator('param', z.object({ channel_id: z.string() })),
    sValidator(
      'query',
      z.object({
        ms_teams_tenant_object: z.string(),
        team_id: z.string(),
        'query_options.$filter': z.string().exactOptional(),
        'query_options.$select': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/messages/:message_id/interacted',
    sValidator('param', z.object({ message_id: z.string() })),
    sValidator('json', MessageInteractedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id/events',
    sValidator('param', z.object({ message_id: z.string() })),
    sValidator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/messages',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tenant: z.string().exactOptional(),
        channel_id: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'queued',
                'sent',
                'delivered',
                'delivery_attempted',
                'undelivered',
                'not_sent',
                'bounced',
              ]),
            ),
          )
          .exactOptional(),
        engagement_status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        message_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        workflow_categories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        source: z.string().exactOptional(),
        workflow_run_id: z.uuid().exactOptional(),
        workflow_recipient_run_id: z.uuid().exactOptional(),
        trigger_data: z.string().exactOptional(),
        'inserted_at.gt': z.string().exactOptional(),
        'inserted_at.gte': z.string().exactOptional(),
        'inserted_at.lt': z.string().exactOptional(),
        'inserted_at.lte': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/providers/slack/:channel_id/revoke_access',
    sValidator('param', z.object({ channel_id: z.string() })),
    sValidator('query', z.object({ access_token_object: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/delete',
    sValidator('param', z.object({ collection: z.string() })),
    sValidator('json', BulkDeleteObjectsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/workflows', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/users/:user_id/guides/:channel_id',
    sValidator('param', z.object({ user_id: z.string(), channel_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        tenant: z.string().exactOptional(),
        data: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/schedules',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'query',
      z.object({
        workflow: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/objects/:collection/:object_id/preferences/:id/categories/:key', (c) => { throw new Error('Not implemented') })
  .put('/v1/users/:user_id/preferences/:id/categories/:key', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/messages/:message_id/content',
    sValidator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/ms-teams/:channel_id/auth_check',
    sValidator('param', z.object({ channel_id: z.string() })),
    sValidator('query', z.object({ ms_teams_tenant_object: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/providers/ms-teams/:channel_id/revoke_access',
    sValidator('param', z.object({ channel_id: z.string() })),
    sValidator('query', z.object({ ms_teams_tenant_object: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/feeds/:id/settings',
    sValidator('param', z.object({ user_id: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/engagements/reset',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator('json', GuideResetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:object_id/preferences',
    sValidator('param', z.object({ object_id: z.string(), collection: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id/activities',
    sValidator('param', z.object({ message_id: z.string() })),
    sValidator(
      'query',
      z.object({
        trigger_data: z.string().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tenants',
    sValidator(
      'query',
      z.object({
        tenant_id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/objects/:collection/:object_id/preferences/:id/workflows', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/objects/:collection/:id/messages',
    sValidator('param', z.object({ collection: z.string(), id: z.string() })),
    sValidator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tenant: z.string().exactOptional(),
        channel_id: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'queued',
                'sent',
                'delivered',
                'delivery_attempted',
                'undelivered',
                'not_sent',
                'bounced',
              ]),
            ),
          )
          .exactOptional(),
        engagement_status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        message_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        workflow_categories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        source: z.string().exactOptional(),
        workflow_run_id: z.uuid().exactOptional(),
        workflow_recipient_run_id: z.uuid().exactOptional(),
        trigger_data: z.string().exactOptional(),
        'inserted_at.gt': z.string().exactOptional(),
        'inserted_at.gte': z.string().exactOptional(),
        'inserted_at.lt': z.string().exactOptional(),
        'inserted_at.lte': z.string().exactOptional(),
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
    sValidator('param', z.object({ user_id: z.string(), id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        status: z.enum(['unread', 'read', 'unseen', 'seen', 'all']).exactOptional(),
        source: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        has_tenant: z.stringbool().exactOptional(),
        workflow_categories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        archived: z.enum(['exclude', 'include', 'only']).exactOptional(),
        trigger_data: z.string().exactOptional(),
        locale: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        mode: z.enum(['compact', 'rich']).default('rich').exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'inserted_at.gt': z.string().exactOptional(),
        'inserted_at.gte': z.string().exactOptional(),
        'inserted_at.lt': z.string().exactOptional(),
        'inserted_at.lte': z.string().exactOptional(),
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
    sValidator('param', z.object({ channel_id: z.string() })),
    sValidator(
      'query',
      z.object({
        ms_teams_tenant_object: z.string(),
        'query_options.$filter': z.string().exactOptional(),
        'query_options.$select': z.string().exactOptional(),
        'query_options.$top': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'query_options.$skiptoken': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:user_id/merge',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator('json', MergeUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/subscriptions/delete',
    sValidator('param', z.object({ collection: z.string() })),
    sValidator('json', BulkDeleteSubscriptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/objects/:collection',
    sValidator('param', z.object({ collection: z.string() })),
    sValidator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('preferences')),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users',
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('preferences')),
          )
          .exactOptional(),
        order: z.enum(['asc', 'desc']).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflow_recipient_runs/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/messages/:message_id/seen',
    sValidator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/seen',
    sValidator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/slack/:channel_id/auth_check',
    sValidator('param', z.object({ channel_id: z.string() })),
    sValidator('query', z.object({ access_token_object: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/users/bulk/delete', sValidator('json', BulkDeleteUsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/notify/cancel', sValidator('json', CancelRequestSchema), (c) => { throw new Error('Not implemented') })
  .put('/v1/objects/:collection/:object_id/preferences/:id/channel_types/:type', (c) => { throw new Error('Not implemented') })
  .put('/v1/objects/:collection/:object_id/preferences/:id/channel_types', (c) => { throw new Error('Not implemented') })
  .post('/v1/users/bulk/identify', sValidator('json', BulkIdentifyUsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/tenants/bulk/set', sValidator('json', BulkSetTenantsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/audiences/:key/members', sValidator('param', z.object({ key: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/audiences/:key/members',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('query', z.object({ create_audience: z.stringbool().exactOptional() })),
    sValidator('json', AddAudienceMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audiences/:key/members',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('json', RemoveAudienceMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/messages/:message_id/archived',
    sValidator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/archived',
    sValidator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:key/trigger',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('json', TriggerWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/:message_id/archived',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator('json', GuideArchivedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tenants/bulk/delete',
    sValidator(
      'query',
      z.object({
        tenant_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/unread',
    sValidator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/users/:user_id', sValidator('param', z.object({ user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/users/:user_id',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator('json', IdentifyUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/users/:user_id', sValidator('param', z.object({ user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/messages/batch/interacted',
    sValidator('json', BatchMessagesInteractedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tenants/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ resolve_full_preference_settings: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/tenants/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ resolve_full_preference_settings: z.stringbool().exactOptional() }),
    ),
    sValidator('json', SetTenantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/tenants/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/users/:user_id/guides/messages/seen',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator('json', GuideSeenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/unseen',
    sValidator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:object_id/subscriptions',
    sValidator('param', z.object({ object_id: z.string(), collection: z.string() })),
    sValidator(
      'query',
      z.object({
        mode: z.enum(['recipient', 'object']).default('object').exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('preferences')),
          )
          .exactOptional(),
        'recipients[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .union([
                  z
                    .string()
                    .meta({
                      description:
                        'The ID of the user which is used as the reference for the recipient.',
                      examples: ['user_123'],
                    }),
                  z
                    .object({
                      collection: z
                        .string()
                        .meta({
                          description: 'The collection the recipient object belongs to.',
                          examples: ['projects'],
                        })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({
                          description: 'An identifier for the recipient object.',
                          examples: ['project_123'],
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'A reference to a recipient object.',
                      examples: [{ collection: 'projects', id: 'project_123' }],
                    }),
                ])
                .meta({
                  description:
                    'A reference to a recipient, either a user identifier (string) or an object reference (ID, collection).',
                  examples: ['user_123'],
                }),
            ),
          )
          .exactOptional(),
        'objects[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ObjectReferenceSchema),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/:object_id/subscriptions',
    sValidator('param', z.object({ object_id: z.string(), collection: z.string() })),
    sValidator('json', UpsertSubscriptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:object_id/subscriptions',
    sValidator('param', z.object({ object_id: z.string(), collection: z.string() })),
    sValidator('json', DeleteSubscriptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/objects/:collection/:object_id/preferences/:id/workflows/:key', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/messages/:message_id/read',
    sValidator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/read',
    sValidator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/preference_center/config',
    sValidator('param', z.object({ user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/channel_data/:channel_id',
    sValidator('param', z.object({ user_id: z.string(), channel_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/channel_data/:channel_id',
    sValidator('param', z.object({ user_id: z.string(), channel_id: z.uuid() })),
    sValidator('json', ChannelDataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id/channel_data/:channel_id',
    sValidator('param', z.object({ user_id: z.string(), channel_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/workflows/:key', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/schedules',
    sValidator(
      'query',
      z.object({
        workflow: z.string(),
        'recipients[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .union([
                  z
                    .string()
                    .meta({
                      description:
                        'The ID of the user which is used as the reference for the recipient.',
                      examples: ['user_123'],
                    }),
                  z
                    .object({
                      collection: z
                        .string()
                        .meta({
                          description: 'The collection the recipient object belongs to.',
                          examples: ['projects'],
                        })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({
                          description: 'An identifier for the recipient object.',
                          examples: ['project_123'],
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'A reference to a recipient object.',
                      examples: [{ collection: 'projects', id: 'project_123' }],
                    }),
                ])
                .meta({
                  description:
                    'A reference to a recipient, either a user identifier (string) or an object reference (ID, collection).',
                  examples: ['user_123'],
                }),
            ),
          )
          .meta({ description: 'A list of recipient references to filter by.' })
          .exactOptional(),
        tenant: z.string().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        object_id: z.string(),
        collection: z.string(),
        id: z
          .string()
          .default('default')
          .meta({ examples: ['default'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/objects/:collection/:object_id/preferences/:id',
    sValidator(
      'param',
      z.object({
        object_id: z.string(),
        collection: z.string(),
        id: z
          .string()
          .default('default')
          .meta({ examples: ['default'] }),
      }),
    ),
    sValidator('json', PreferenceSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:object_id/preferences/:id',
    sValidator(
      'param',
      z.object({
        object_id: z.string(),
        collection: z.string(),
        id: z
          .string()
          .default('default')
          .meta({ examples: ['default'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/:message_id/seen',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator('json', GuideSeenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/set',
    sValidator('param', z.object({ collection: z.string() })),
    sValidator('json', BulkSetObjectsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/integrations/hightouch/embedded-destination',
    sValidator(
      'json',
      z.object({
        id: z.string().meta({ description: 'The unique identifier for the RPC request.' }),
        jsonrpc: z.string().meta({ description: 'The JSON-RPC version.' }),
        method: z.string().meta({ description: 'The method name to execute.' }),
        params: z.any().meta({ description: 'The parameters for the method.' }).exactOptional(),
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
    sValidator('param', z.object({ id: z.string(), collection: z.string() })),
    sValidator(
      'query',
      z.object({
        tenant: z.string().exactOptional(),
        workflow: z.string().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({ object_id: z.string(), collection: z.string(), channel_id: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/objects/:collection/:object_id/channel_data/:channel_id',
    sValidator(
      'param',
      z.object({ object_id: z.string(), collection: z.string(), channel_id: z.uuid() }),
    ),
    sValidator('json', ChannelDataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:object_id/channel_data/:channel_id',
    sValidator(
      'param',
      z.object({ object_id: z.string(), collection: z.string(), channel_id: z.uuid() }),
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
    sValidator('param', z.object({ channel_id: z.string() })),
    sValidator(
      'query',
      z.object({
        access_token_object: z.string(),
        'query_options.cursor': z.string().exactOptional(),
        'query_options.limit': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'query_options.exclude_archived': z.stringbool().exactOptional(),
        'query_options.types': z.string().exactOptional(),
        'query_options.team_id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflow_recipient_runs',
    sValidator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        workflow: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['queued', 'processing', 'paused', 'completed', 'cancelled', 'exited'])),
          )
          .exactOptional(),
        tenant: z.string().exactOptional(),
        has_errors: z.stringbool().exactOptional(),
        recipient: z
          .union([
            z
              .string()
              .meta({
                description: 'The ID of the user which is used as the reference for the recipient.',
                examples: ['user_123'],
              }),
            z
              .object({
                collection: z
                  .string()
                  .meta({
                    description: 'The collection the recipient object belongs to.',
                    examples: ['projects'],
                  })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({
                    description: 'An identifier for the recipient object.',
                    examples: ['project_123'],
                  })
                  .exactOptional(),
              })
              .meta({
                description: 'A reference to a recipient object.',
                examples: [{ collection: 'projects', id: 'project_123' }],
              }),
          ])
          .meta({
            description:
              'A reference to a recipient, either a user identifier (string) or an object reference (ID, collection).',
            examples: ['user_123'],
          })
          .exactOptional(),
        starting_at: z.iso.datetime({ offset: true }).exactOptional(),
        ending_at: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        message_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id/delivery_logs',
    sValidator('param', z.object({ message_id: z.string() })),
    sValidator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/:message_id/interacted',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator('json', GuideInteractedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id',
    sValidator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/channels/:channel_id/messages/bulk/:action',
    sValidator(
      'param',
      z.object({
        channel_id: z.uuid(),
        action: z.enum([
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
    sValidator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/bulk_operations/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/users/:user_id/preferences',
    sValidator('param', z.object({ user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/preferences/:id',
    sValidator(
      'param',
      z.object({
        user_id: z.string(),
        id: z
          .string()
          .default('default')
          .meta({ examples: ['default'] }),
      }),
    ),
    sValidator('query', z.object({ tenant: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/preferences/:id',
    sValidator(
      'param',
      z.object({
        user_id: z.string(),
        id: z
          .string()
          .default('default')
          .meta({ examples: ['default'] }),
      }),
    ),
    sValidator('json', PreferenceSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id/preferences/:id',
    sValidator(
      'param',
      z.object({
        user_id: z.string(),
        id: z
          .string()
          .default('default')
          .meta({ examples: ['default'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/subscriptions/add',
    sValidator('param', z.object({ collection: z.string() })),
    sValidator('json', BulkUpsertSubscriptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:user_id/preference_center/signed_url',
    sValidator('param', z.object({ user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
