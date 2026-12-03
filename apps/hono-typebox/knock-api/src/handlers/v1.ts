import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ collection: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/objects/:collection/:id',
    tbValidator('param', Type.Object({ collection: Type.String(), id: Type.String() })),
    tbValidator('json', SetObjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:id',
    tbValidator('param', Type.Object({ collection: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/interacted',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator('json', GuideInteractedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/integrations/census/custom-destination',
    tbValidator(
      'json',
      Type.Object({
        id: Type.String({ description: 'The unique identifier for the RPC request.' }),
        jsonrpc: Type.String({ description: 'The JSON-RPC version.' }),
        method: Type.String({ description: 'The method name to execute.' }),
        params: Type.Optional(Type.Any({ description: 'The parameters for the method.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/subscriptions',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.Array(Type.Literal('preferences'))),
        'objects[]': Type.Optional(Type.Array(RecipientReferenceSchema)),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:key/cancel',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator('json', CancelWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/archived',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator('json', GuideArchivedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id/guides/messages/archived',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator('json', GuideUnarchivedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/channel_types', (c) => { throw new Error('Not implemented') })
  .put('/v1/objects/:collection/:object_id/preferences/:id/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/messages',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
        tenant: Type.Optional(Type.String()),
        channel_id: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('queued'),
              Type.Literal('sent'),
              Type.Literal('delivered'),
              Type.Literal('delivery_attempted'),
              Type.Literal('undelivered'),
              Type.Literal('not_sent'),
              Type.Literal('bounced'),
            ]),
          ),
        ),
        engagement_status: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('seen'),
              Type.Literal('unseen'),
              Type.Literal('read'),
              Type.Literal('unread'),
              Type.Literal('archived'),
              Type.Literal('unarchived'),
              Type.Literal('link_clicked'),
              Type.Literal('interacted'),
            ]),
          ),
        ),
        message_ids: Type.Optional(Type.Array(Type.String())),
        workflow_categories: Type.Optional(Type.Array(Type.String())),
        source: Type.Optional(Type.String()),
        workflow_run_id: Type.Optional(Type.String({ format: 'uuid' })),
        workflow_recipient_run_id: Type.Optional(Type.String({ format: 'uuid' })),
        trigger_data: Type.Optional(Type.String()),
        'inserted_at.gt': Type.Optional(Type.String()),
        'inserted_at.gte': Type.Optional(Type.String()),
        'inserted_at.lt': Type.Optional(Type.String()),
        'inserted_at.lte': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/channel_types/:type', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/providers/ms-teams/:channel_id/channels',
    tbValidator('param', Type.Object({ channel_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ms_teams_tenant_object: Type.String(),
        team_id: Type.String(),
        'query_options.$filter': Type.Optional(Type.String()),
        'query_options.$select': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/messages/:message_id/interacted',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    tbValidator('json', MessageInteractedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id/events',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/messages',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
        tenant: Type.Optional(Type.String()),
        channel_id: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('queued'),
              Type.Literal('sent'),
              Type.Literal('delivered'),
              Type.Literal('delivery_attempted'),
              Type.Literal('undelivered'),
              Type.Literal('not_sent'),
              Type.Literal('bounced'),
            ]),
          ),
        ),
        engagement_status: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('seen'),
              Type.Literal('unseen'),
              Type.Literal('read'),
              Type.Literal('unread'),
              Type.Literal('archived'),
              Type.Literal('unarchived'),
              Type.Literal('link_clicked'),
              Type.Literal('interacted'),
            ]),
          ),
        ),
        message_ids: Type.Optional(Type.Array(Type.String())),
        workflow_categories: Type.Optional(Type.Array(Type.String())),
        source: Type.Optional(Type.String()),
        workflow_run_id: Type.Optional(Type.String({ format: 'uuid' })),
        workflow_recipient_run_id: Type.Optional(Type.String({ format: 'uuid' })),
        trigger_data: Type.Optional(Type.String()),
        'inserted_at.gt': Type.Optional(Type.String()),
        'inserted_at.gte': Type.Optional(Type.String()),
        'inserted_at.lt': Type.Optional(Type.String()),
        'inserted_at.lte': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/providers/slack/:channel_id/revoke_access',
    tbValidator('param', Type.Object({ channel_id: Type.String() })),
    tbValidator('query', Type.Object({ access_token_object: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/delete',
    tbValidator('param', Type.Object({ collection: Type.String() })),
    tbValidator('json', BulkDeleteObjectsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/workflows', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/users/:user_id/guides/:channel_id',
    tbValidator(
      'param',
      Type.Object({ user_id: Type.String(), channel_id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        tenant: Type.Optional(Type.String()),
        data: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/schedules',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        workflow: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/objects/:collection/:object_id/preferences/:id/categories/:key', (c) => { throw new Error('Not implemented') })
  .put('/v1/users/:user_id/preferences/:id/categories/:key', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/messages/:message_id/content',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/ms-teams/:channel_id/auth_check',
    tbValidator('param', Type.Object({ channel_id: Type.String() })),
    tbValidator('query', Type.Object({ ms_teams_tenant_object: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/providers/ms-teams/:channel_id/revoke_access',
    tbValidator('param', Type.Object({ channel_id: Type.String() })),
    tbValidator('query', Type.Object({ ms_teams_tenant_object: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/feeds/:id/settings',
    tbValidator(
      'param',
      Type.Object({ user_id: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/engagements/reset',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator('json', GuideResetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:object_id/preferences',
    tbValidator('param', Type.Object({ object_id: Type.String(), collection: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id/activities',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        trigger_data: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tenants',
    tbValidator(
      'query',
      Type.Object({
        tenant_id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/objects/:collection/:object_id/preferences/:id/workflows', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/objects/:collection/:id/messages',
    tbValidator('param', Type.Object({ collection: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
        tenant: Type.Optional(Type.String()),
        channel_id: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('queued'),
              Type.Literal('sent'),
              Type.Literal('delivered'),
              Type.Literal('delivery_attempted'),
              Type.Literal('undelivered'),
              Type.Literal('not_sent'),
              Type.Literal('bounced'),
            ]),
          ),
        ),
        engagement_status: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('seen'),
              Type.Literal('unseen'),
              Type.Literal('read'),
              Type.Literal('unread'),
              Type.Literal('archived'),
              Type.Literal('unarchived'),
              Type.Literal('link_clicked'),
              Type.Literal('interacted'),
            ]),
          ),
        ),
        message_ids: Type.Optional(Type.Array(Type.String())),
        workflow_categories: Type.Optional(Type.Array(Type.String())),
        source: Type.Optional(Type.String()),
        workflow_run_id: Type.Optional(Type.String({ format: 'uuid' })),
        workflow_recipient_run_id: Type.Optional(Type.String({ format: 'uuid' })),
        trigger_data: Type.Optional(Type.String()),
        'inserted_at.gt': Type.Optional(Type.String()),
        'inserted_at.gte': Type.Optional(Type.String()),
        'inserted_at.lt': Type.Optional(Type.String()),
        'inserted_at.lte': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/notify', tbValidator('json', NotifyRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/messages/batch/archived',
    tbValidator('json', BatchMessagesStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/feeds/:id',
    tbValidator(
      'param',
      Type.Object({ user_id: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([
            Type.Literal('unread'),
            Type.Literal('read'),
            Type.Literal('unseen'),
            Type.Literal('seen'),
            Type.Literal('all'),
          ]),
        ),
        source: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
        has_tenant: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        workflow_categories: Type.Optional(Type.Array(Type.String())),
        archived: Type.Optional(
          Type.Union([Type.Literal('exclude'), Type.Literal('include'), Type.Literal('only')]),
        ),
        trigger_data: Type.Optional(Type.String()),
        locale: Type.Optional(Type.String()),
        exclude: Type.Optional(Type.String()),
        mode: Type.Optional(
          Type.Union([Type.Literal('compact'), Type.Literal('rich')], { default: 'rich' }),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
        'inserted_at.gt': Type.Optional(Type.String()),
        'inserted_at.gte': Type.Optional(Type.String()),
        'inserted_at.lt': Type.Optional(Type.String()),
        'inserted_at.lte': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/messages/batch/unarchived',
    tbValidator('json', BatchMessagesStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/ms-teams/:channel_id/teams',
    tbValidator('param', Type.Object({ channel_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ms_teams_tenant_object: Type.String(),
        'query_options.$filter': Type.Optional(Type.String()),
        'query_options.$select': Type.Optional(Type.String()),
        'query_options.$top': Type.Optional(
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
        'query_options.$skiptoken': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:user_id/merge',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator('json', MergeUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/subscriptions/delete',
    tbValidator('param', Type.Object({ collection: Type.String() })),
    tbValidator('json', BulkDeleteSubscriptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/objects/:collection',
    tbValidator('param', Type.Object({ collection: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
        include: Type.Optional(Type.Array(Type.Literal('preferences'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.Array(Type.Literal('preferences'))),
        order: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflow_recipient_runs/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/messages/:message_id/seen',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/seen',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/slack/:channel_id/auth_check',
    tbValidator('param', Type.Object({ channel_id: Type.String() })),
    tbValidator('query', Type.Object({ access_token_object: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/users/bulk/delete', tbValidator('json', BulkDeleteUsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/notify/cancel', tbValidator('json', CancelRequestSchema), (c) => { throw new Error('Not implemented') })
  .put('/v1/objects/:collection/:object_id/preferences/:id/channel_types/:type', (c) => { throw new Error('Not implemented') })
  .put('/v1/objects/:collection/:object_id/preferences/:id/channel_types', (c) => { throw new Error('Not implemented') })
  .post('/v1/users/bulk/identify', tbValidator('json', BulkIdentifyUsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/tenants/bulk/set', tbValidator('json', BulkSetTenantsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/audiences/:key/members',
    tbValidator('param', Type.Object({ key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audiences/:key/members',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        create_audience: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', AddAudienceMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audiences/:key/members',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator('json', RemoveAudienceMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/messages/:message_id/archived',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/archived',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:key/trigger',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator('json', TriggerWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/:message_id/archived',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator('json', GuideArchivedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tenants/bulk/delete',
    tbValidator('query', Type.Object({ tenant_ids: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/unread',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator('json', IdentifyUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/messages/batch/interacted',
    tbValidator('json', BatchMessagesInteractedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tenants/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        resolve_full_preference_settings: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/tenants/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        resolve_full_preference_settings: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', SetTenantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/tenants/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/users/:user_id/guides/messages/seen',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator('json', GuideSeenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/unseen',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:object_id/subscriptions',
    tbValidator('param', Type.Object({ object_id: Type.String(), collection: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        mode: Type.Optional(
          Type.Union([Type.Literal('recipient'), Type.Literal('object')], { default: 'object' }),
        ),
        include: Type.Optional(Type.Array(Type.Literal('preferences'))),
        'recipients[]': Type.Optional(Type.Array(RecipientReferenceSchema)),
        'objects[]': Type.Optional(Type.Array(ObjectReferenceSchema)),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/:object_id/subscriptions',
    tbValidator('param', Type.Object({ object_id: Type.String(), collection: Type.String() })),
    tbValidator('json', UpsertSubscriptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:object_id/subscriptions',
    tbValidator('param', Type.Object({ object_id: Type.String(), collection: Type.String() })),
    tbValidator('json', DeleteSubscriptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/objects/:collection/:object_id/preferences/:id/workflows/:key', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/messages/:message_id/read',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/read',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/preference_center/config',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/channel_data/:channel_id',
    tbValidator(
      'param',
      Type.Object({ user_id: Type.String(), channel_id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/channel_data/:channel_id',
    tbValidator(
      'param',
      Type.Object({ user_id: Type.String(), channel_id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('json', ChannelDataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id/channel_data/:channel_id',
    tbValidator(
      'param',
      Type.Object({ user_id: Type.String(), channel_id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/workflows/:key', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/schedules',
    tbValidator(
      'query',
      Type.Object({
        workflow: Type.String(),
        'recipients[]': Type.Optional(
          Type.Array(RecipientReferenceSchema, {
            description: 'A list of recipient references to filter by.',
          }),
        ),
        tenant: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/schedules', tbValidator('json', UpdateSchedulesRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/schedules', tbValidator('json', CreateSchedulesRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/v1/schedules', tbValidator('json', DeleteSchedulesRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/objects/:collection/:object_id/preferences/:id',
    tbValidator(
      'param',
      Type.Object({
        object_id: Type.String(),
        collection: Type.String(),
        id: Type.Optional(Type.String({ examples: ['default'], default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/objects/:collection/:object_id/preferences/:id',
    tbValidator(
      'param',
      Type.Object({
        object_id: Type.String(),
        collection: Type.String(),
        id: Type.Optional(Type.String({ examples: ['default'], default: 'default' })),
      }),
    ),
    tbValidator('json', PreferenceSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:object_id/preferences/:id',
    tbValidator(
      'param',
      Type.Object({
        object_id: Type.String(),
        collection: Type.String(),
        id: Type.Optional(Type.String({ examples: ['default'], default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/:message_id/seen',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator('json', GuideSeenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/set',
    tbValidator('param', Type.Object({ collection: Type.String() })),
    tbValidator('json', BulkSetObjectsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/integrations/hightouch/embedded-destination',
    tbValidator(
      'json',
      Type.Object({
        id: Type.String({ description: 'The unique identifier for the RPC request.' }),
        jsonrpc: Type.String({ description: 'The JSON-RPC version.' }),
        method: Type.String({ description: 'The method name to execute.' }),
        params: Type.Optional(Type.Any({ description: 'The parameters for the method.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/messages/batch/unseen',
    tbValidator('json', BatchMessagesStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:id/schedules',
    tbValidator('param', Type.Object({ id: Type.String(), collection: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        tenant: Type.Optional(Type.String()),
        workflow: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/schedules/bulk/create',
    tbValidator('json', BulkCreateSchedulesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:object_id/channel_data/:channel_id',
    tbValidator(
      'param',
      Type.Object({
        object_id: Type.String(),
        collection: Type.String(),
        channel_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/objects/:collection/:object_id/channel_data/:channel_id',
    tbValidator(
      'param',
      Type.Object({
        object_id: Type.String(),
        collection: Type.String(),
        channel_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ChannelDataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:object_id/channel_data/:channel_id',
    tbValidator(
      'param',
      Type.Object({
        object_id: Type.String(),
        collection: Type.String(),
        channel_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/messages/batch/unread',
    tbValidator('json', BatchMessagesStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/slack/:channel_id/channels',
    tbValidator('param', Type.Object({ channel_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        access_token_object: Type.String(),
        'query_options.cursor': Type.Optional(Type.String()),
        'query_options.limit': Type.Optional(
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
        'query_options.exclude_archived': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'query_options.types': Type.Optional(Type.String()),
        'query_options.team_id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflow_recipient_runs',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
        workflow: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('queued'),
              Type.Literal('processing'),
              Type.Literal('paused'),
              Type.Literal('completed'),
              Type.Literal('cancelled'),
              Type.Literal('exited'),
            ]),
          ),
        ),
        tenant: Type.Optional(Type.String()),
        has_errors: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        recipient: Type.Optional(RecipientReferenceSchema),
        starting_at: Type.Optional(Type.String({ format: 'date-time' })),
        ending_at: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/messages/batch/seen', tbValidator('json', BatchMessagesStatusRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/users/bulk/preferences',
    tbValidator('json', BulkSetUserPreferencesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/messages/batch/read', tbValidator('json', BatchMessagesStatusRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/messages/batch/content',
    tbValidator('query', Type.Object({ message_ids: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id/delivery_logs',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/:message_id/interacted',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator('json', GuideInteractedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/channels/:channel_id/messages/bulk/:action',
    tbValidator(
      'param',
      Type.Object({
        channel_id: Type.String({ format: 'uuid' }),
        action: Type.Union([
          Type.Literal('seen'),
          Type.Literal('unseen'),
          Type.Literal('read'),
          Type.Literal('unread'),
          Type.Literal('archived'),
          Type.Literal('unarchived'),
          Type.Literal('interacted'),
          Type.Literal('archive'),
          Type.Literal('unarchive'),
          Type.Literal('delete'),
        ]),
      }),
    ),
    tbValidator('json', BulkUpdateMessagesForChannelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/unarchived',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bulk_operations/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/preferences',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/preferences/:id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Type.String(),
        id: Type.Optional(Type.String({ examples: ['default'], default: 'default' })),
      }),
    ),
    tbValidator('query', Type.Object({ tenant: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/preferences/:id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Type.String(),
        id: Type.Optional(Type.String({ examples: ['default'], default: 'default' })),
      }),
    ),
    tbValidator('json', PreferenceSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id/preferences/:id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Type.String(),
        id: Type.Optional(Type.String({ examples: ['default'], default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/subscriptions/add',
    tbValidator('param', Type.Object({ collection: Type.String() })),
    tbValidator('json', BulkUpsertSubscriptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:user_id/preference_center/signed_url',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
