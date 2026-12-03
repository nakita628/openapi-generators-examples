import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/objects/:collection/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SetObjectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/interacted',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GuideInteractedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/integrations/census/custom-destination',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The unique identifier for the RPC request.' }),
          jsonrpc: Schema.String.annotate({ description: 'The JSON-RPC version.' }),
          method: Schema.String.annotate({ description: 'The method name to execute.' }),
          params: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'The parameters for the method.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/subscriptions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('preferences'))),
            ),
          ),
          'objects[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(RecipientReferenceSchema)),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:key/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CancelWorkflowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/archived',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GuideArchivedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id/guides/messages/archived',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GuideUnarchivedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/channel_types', (c) => { throw new Error('Not implemented') })
  .put('/v1/objects/:collection/:object_id/preferences/:id/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/messages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tenant: Schema.optionalKey(Schema.String),
          channel_id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
          engagement_status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
          message_ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          workflow_categories: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          source: Schema.optionalKey(Schema.String),
          workflow_run_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          workflow_recipient_run_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          trigger_data: Schema.optionalKey(Schema.String),
          'inserted_at.gt': Schema.optionalKey(Schema.String),
          'inserted_at.gte': Schema.optionalKey(Schema.String),
          'inserted_at.lt': Schema.optionalKey(Schema.String),
          'inserted_at.lte': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/channel_types/:type', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/providers/ms-teams/:channel_id/channels',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ms_teams_tenant_object: Schema.String,
          team_id: Schema.String,
          'query_options.$filter': Schema.optionalKey(Schema.String),
          'query_options.$select': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/messages/:message_id/interacted',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(MessageInteractedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id/events',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/messages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tenant: Schema.optionalKey(Schema.String),
          channel_id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
          engagement_status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
          message_ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          workflow_categories: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          source: Schema.optionalKey(Schema.String),
          workflow_run_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          workflow_recipient_run_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          trigger_data: Schema.optionalKey(Schema.String),
          'inserted_at.gt': Schema.optionalKey(Schema.String),
          'inserted_at.gte': Schema.optionalKey(Schema.String),
          'inserted_at.lt': Schema.optionalKey(Schema.String),
          'inserted_at.lte': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/providers/slack/:channel_id/revoke_access',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ access_token_object: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/delete',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BulkDeleteObjectsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/workflows', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/users/:user_id/guides/:channel_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, channel_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/schedules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/ms-teams/:channel_id/auth_check',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ms_teams_tenant_object: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/providers/ms-teams/:channel_id/revoke_access',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ms_teams_tenant_object: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/feeds/:id/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/engagements/reset',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GuideResetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:object_id/preferences',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ object_id: Schema.String, collection: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id/activities',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trigger_data: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant_id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/objects/:collection/:object_id/preferences/:id/workflows', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/objects/:collection/:id/messages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tenant: Schema.optionalKey(Schema.String),
          channel_id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
          engagement_status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
          message_ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          workflow_categories: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          source: Schema.optionalKey(Schema.String),
          workflow_run_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          workflow_recipient_run_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          trigger_data: Schema.optionalKey(Schema.String),
          'inserted_at.gt': Schema.optionalKey(Schema.String),
          'inserted_at.gte': Schema.optionalKey(Schema.String),
          'inserted_at.lt': Schema.optionalKey(Schema.String),
          'inserted_at.lte': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/notify', sValidator('json', Schema.toStandardSchemaV1(NotifyRequestSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/messages/batch/archived',
    sValidator('json', Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/feeds/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.Literals(['unread', 'read', 'unseen', 'seen', 'all'])),
          source: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          has_tenant: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          workflow_categories: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          archived: Schema.optionalKey(Schema.Literals(['exclude', 'include', 'only'])),
          trigger_data: Schema.optionalKey(Schema.String),
          locale: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
          mode: Schema.Literals(['compact', 'rich']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('rich')),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'inserted_at.gt': Schema.optionalKey(Schema.String),
          'inserted_at.gte': Schema.optionalKey(Schema.String),
          'inserted_at.lt': Schema.optionalKey(Schema.String),
          'inserted_at.lte': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/messages/batch/unarchived',
    sValidator('json', Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/ms-teams/:channel_id/teams',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ms_teams_tenant_object: Schema.String,
          'query_options.$filter': Schema.optionalKey(Schema.String),
          'query_options.$select': Schema.optionalKey(Schema.String),
          'query_options.$top': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'query_options.$skiptoken': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:user_id/merge',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(MergeUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/subscriptions/delete',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BulkDeleteSubscriptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/objects/:collection',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('preferences'))),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('preferences'))),
            ),
          ),
          order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflow_recipient_runs/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/messages/:message_id/seen',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/seen',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/slack/:channel_id/auth_check',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ access_token_object: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/bulk/delete',
    sValidator('json', Schema.toStandardSchemaV1(BulkDeleteUsersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notify/cancel',
    sValidator('json', Schema.toStandardSchemaV1(CancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/objects/:collection/:object_id/preferences/:id/channel_types/:type', (c) => { throw new Error('Not implemented') })
  .put('/v1/objects/:collection/:object_id/preferences/:id/channel_types', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/users/bulk/identify',
    sValidator('json', Schema.toStandardSchemaV1(BulkIdentifyUsersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tenants/bulk/set',
    sValidator('json', Schema.toStandardSchemaV1(BulkSetTenantsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audiences/:key/members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audiences/:key/members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          create_audience: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddAudienceMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audiences/:key/members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RemoveAudienceMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/messages/:message_id/archived',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/archived',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:key/trigger',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TriggerWorkflowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/:message_id/archived',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GuideArchivedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tenants/bulk/delete',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant_ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/unread',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(IdentifyUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/messages/batch/interacted',
    sValidator('json', Schema.toStandardSchemaV1(BatchMessagesInteractedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tenants/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resolve_full_preference_settings: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/tenants/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resolve_full_preference_settings: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SetTenantRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tenants/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/seen',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GuideSeenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/unseen',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:object_id/subscriptions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ object_id: Schema.String, collection: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.Literals(['recipient', 'object']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('object')),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('preferences'))),
            ),
          ),
          'recipients[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(RecipientReferenceSchema)),
            ),
          ),
          'objects[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ObjectReferenceSchema)),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/:object_id/subscriptions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ object_id: Schema.String, collection: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpsertSubscriptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:object_id/subscriptions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ object_id: Schema.String, collection: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeleteSubscriptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/objects/:collection/:object_id/preferences/:id/workflows/:key', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/messages/:message_id/read',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/read',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/preference_center/config',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/channel_data/:channel_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, channel_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/channel_data/:channel_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, channel_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChannelDataRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id/channel_data/:channel_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, channel_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/users/:user_id/preferences/:id/workflows/:key', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/schedules',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow: Schema.String,
          'recipients[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(RecipientReferenceSchema)),
            ).annotate({ description: 'A list of recipient references to filter by.' }),
          ),
          tenant: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/schedules',
    sValidator('json', Schema.toStandardSchemaV1(UpdateSchedulesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/schedules',
    sValidator('json', Schema.toStandardSchemaV1(CreateSchedulesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/schedules',
    sValidator('json', Schema.toStandardSchemaV1(DeleteSchedulesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:object_id/preferences/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_id: Schema.String,
          collection: Schema.String,
          id: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ).annotate({ jsonSchemaExamples: ['default'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/objects/:collection/:object_id/preferences/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_id: Schema.String,
          collection: Schema.String,
          id: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ).annotate({ jsonSchemaExamples: ['default'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PreferenceSetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:object_id/preferences/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_id: Schema.String,
          collection: Schema.String,
          id: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ).annotate({ jsonSchemaExamples: ['default'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/:message_id/seen',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GuideSeenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/set',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BulkSetObjectsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/integrations/hightouch/embedded-destination',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The unique identifier for the RPC request.' }),
          jsonrpc: Schema.String.annotate({ description: 'The JSON-RPC version.' }),
          method: Schema.String.annotate({ description: 'The method name to execute.' }),
          params: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'The parameters for the method.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/messages/batch/unseen',
    sValidator('json', Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:id/schedules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, collection: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.optionalKey(Schema.String),
          workflow: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/schedules/bulk/create',
    sValidator('json', Schema.toStandardSchemaV1(BulkCreateSchedulesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:object_id/channel_data/:channel_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_id: Schema.String,
          collection: Schema.String,
          channel_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/objects/:collection/:object_id/channel_data/:channel_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_id: Schema.String,
          collection: Schema.String,
          channel_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChannelDataRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:object_id/channel_data/:channel_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_id: Schema.String,
          collection: Schema.String,
          channel_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/messages/batch/unread',
    sValidator('json', Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/slack/:channel_id/channels',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token_object: Schema.String,
          'query_options.cursor': Schema.optionalKey(Schema.String),
          'query_options.limit': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'query_options.exclude_archived': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'query_options.types': Schema.optionalKey(Schema.String),
          'query_options.team_id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflow_recipient_runs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          workflow: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'queued',
                    'processing',
                    'paused',
                    'completed',
                    'cancelled',
                    'exited',
                  ]),
                ),
              ),
            ),
          ),
          tenant: Schema.optionalKey(Schema.String),
          has_errors: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          recipient: Schema.optionalKey(RecipientReferenceSchema),
          starting_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ending_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/messages/batch/seen',
    sValidator('json', Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/bulk/preferences',
    sValidator('json', Schema.toStandardSchemaV1(BulkSetUserPreferencesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/messages/batch/read',
    sValidator('json', Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/batch/content',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id/delivery_logs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/:message_id/interacted',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GuideInteractedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/channels/:channel_id/messages/bulk/:action',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.String.check(Schema.isUUID()),
          action: Schema.Literals([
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
    ),
    sValidator('json', Schema.toStandardSchemaV1(BulkUpdateMessagesForChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/unarchived',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bulk_operations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/preferences',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/preferences/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          id: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ).annotate({ jsonSchemaExamples: ['default'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/preferences/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          id: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ).annotate({ jsonSchemaExamples: ['default'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PreferenceSetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id/preferences/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          id: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ).annotate({ jsonSchemaExamples: ['default'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/subscriptions/add',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BulkUpsertSubscriptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:user_id/preference_center/signed_url',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
