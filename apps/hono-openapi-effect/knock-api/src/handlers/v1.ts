import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  UserSchema,
  UserInAppFeedResponseSchema,
  PreferenceSetRequestSchema,
  ChannelsForSlackProviderResponseSchema,
  RecipientReferenceSchema,
  SchedulesResponseSchema,
  TenantSchema,
  PreferenceCenterSignedUrlResponseSchema,
  CancelWorkflowRequestSchema,
  GuidesResponseSchema,
  TeamsForMsTeamsProviderResponseSchema,
  BulkIdentifyUsersRequestSchema,
  MergeUserRequestSchema,
  CreateSchedulesRequestSchema,
  BulkUpsertSubscriptionsRequestSchema,
  MessageInteractedRequestSchema,
  ListUsersResponseSchema,
  ListMessagesResponseSchema,
  GuideArchivedRequestSchema,
  ListSchedulesResponseSchema,
  PreferenceCenterConfigWithMetadataSchema,
  DeleteSchedulesRequestSchema,
  SetObjectRequestSchema,
  BulkUpdateMessagesForChannelRequestSchema,
  GuideActionResponseSchema,
  BulkDeleteUsersRequestSchema,
  ObjectSchema,
  TriggerWorkflowRequestSchema,
  RemoveAudienceMembersRequestSchema,
  UserInAppFeedSettingsResponseSchema,
  SetTenantRequestSchema,
  ObjectReferenceSchema,
  GuideInteractedRequestSchema,
  NotifyResponseSchema,
  BulkCreateSchedulesRequestSchema,
  PreferenceSetSchema,
  SubscriptionsResponseSchema,
  ChannelsForMsTeamsProviderResponseSchema,
  ListMessageDeliveryLogsResponseSchema,
  NotifyRequestSchema,
  MsTeamsAuthCheckResponseSchema,
  SlackAuthCheckResponseSchema,
  IdentifyUserRequestSchema,
  SetTenantResponseSchema,
  ListWorkflowRecipientRunsResponseSchema,
  ListSubscriptionsResponseSchema,
  MessageContentsSchema,
  ListActivitiesResponseSchema,
  UpdateSchedulesRequestSchema,
  ListMessageEventsResponseSchema,
  BulkDeleteSubscriptionsRequestSchema,
  AddAudienceMembersRequestSchema,
  TriggerWorkflowResponseSchema,
  UpsertSubscriptionsRequestSchema,
  GuideResetRequestSchema,
  BatchMessagesStatusRequestSchema,
  ListTenantsResponseSchema,
  CancelRequestSchema,
  MessageSchema,
  WorkflowRecipientRunDetailSchema,
  GuideSeenRequestSchema,
  ListAudienceMembersResponseSchema,
  BulkSetUserPreferencesRequestSchema,
  BulkSetTenantsRequestSchema,
  ChannelDataRequestSchema,
  GuideUnarchivedRequestSchema,
  ListObjectsResponseSchema,
  BulkOperationSchema,
  DeleteSubscriptionsRequestSchema,
  ChannelDataSchema,
  BulkDeleteObjectsRequestSchema,
  BatchMessagesInteractedRequestSchema,
  BulkSetObjectsRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/objects/:collection/:id',
    describeRoute({
      description:
        'Retrieves a specific object by its ID from the specified collection. Returns the object with all its properties.',
      operationId: 'getObject',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get an object',
      tags: ['Objects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/objects/:collection/:id',
    describeRoute({
      description:
        'Creates a new object or updates an existing one in the specified collection. This operation is used to identify objects with their properties, as well as optional preferences and channel data.',
      operationId: 'setObject',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Set an object',
      tags: ['Objects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(SetObjectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:id',
    describeRoute({
      description:
        'Permanently removes an object from the specified collection. This operation cannot be undone.',
      operationId: 'deleteObject',
      responses: { '204': { description: 'No Content' } },
      summary: 'Delete an object',
      tags: ['Objects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/interacted',
    describeRoute({
      description:
        'Records that a user has interacted with a guide, triggering any associated interacted events.',
      operationId: 'markUserGuideAsInteracted (2)',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GuideActionResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark guide as interacted',
      tags: ['Guides', 'Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(GuideInteractedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/integrations/census/custom-destination',
    describeRoute({
      description: 'Processes a Census custom destination RPC request.',
      operationId: 'processCensusRpcRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The request ID.' }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Unknown.annotate({ description: 'The result of the RPC call.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Process a Census RPC request',
      tags: ['Integrations'],
    }),
    validator(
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
    describeRoute({
      description:
        'Retrieves a paginated list of subscriptions for a specific user, in descending order.',
      operationId: 'listSubscriptionsForUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListSubscriptionsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List user subscriptions',
      tags: ['Subscriptions', 'Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'When invoked for a workflow using a specific workflow key and cancellation key, will cancel any queued workflow runs associated with that key/cancellation key pair. Can optionally be provided one or more recipients to scope the request to.',
      operationId: 'cancelWorkflow (2)',
      responses: { '204': { description: 'No Content' } },
      summary: 'Cancel workflow',
      tags: ['Workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CancelWorkflowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/archived',
    describeRoute({
      description:
        'Records that a guide has been archived by a user, triggering any associated archived events.',
      operationId: 'markUserGuideAsArchived (2)',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GuideActionResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark guide as archived',
      tags: ['Guides', 'Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(GuideArchivedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id/guides/messages/archived',
    describeRoute({
      description:
        'Records that a guide has been unarchived, triggering any associated unarchived events.',
      operationId: 'markUserGuideAsUnarchived',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GuideActionResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark guide as unarchived',
      tags: ['Guides', 'Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(GuideUnarchivedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/preferences/:id/channel_types',
    describeRoute({
      deprecated: true,
      description:
        'Updates the channel types in a specific user preference set. This operation is deprecated.',
      operationId: 'updateUserPreferenceChannelTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreferenceSetSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update channel types in preference set',
      tags: ['Users', 'Preferences'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/objects/:collection/:object_id/preferences/:id/categories',
    describeRoute({
      deprecated: true,
      description: "Updates the category preferences for an object's preference set.",
      operationId: 'updateObjectPreferenceCategories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreferenceSetSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update categories in preference set',
      tags: ['Objects', 'Preferences'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages',
    describeRoute({
      description: 'Returns a paginated list of messages for the current environment.',
      operationId: 'listMessages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListMessagesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List messages',
      tags: ['Messages'],
    }),
    validator(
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
    '/v1/users/:user_id/preferences/:id/channel_types/:type',
    describeRoute({
      deprecated: true,
      description:
        'Updates a single channel type in a specific user preference set. This operation is deprecated.',
      operationId: 'updateUserPreferenceChannelType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreferenceSetSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update channel type in preference set',
      tags: ['Users', 'Preferences'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/ms-teams/:channel_id/channels',
    describeRoute({
      description:
        'List the Microsoft Teams channels within a team. By default, archived and private channels are excluded from the results.',
      operationId: 'listChannelsForMsTeamsProvider',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelsForMsTeamsProviderResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List channels',
      tags: ['Providers', 'Microsoft Teams'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'Marks a message as `interacted` with by the user. This can include any user action on the message, with optional metadata about the specific interaction. Cannot include more than 5 key-value pairs, must not contain nested data. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'markMessageInteracted',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  MessageSchema.annotate({
                    jsonSchemaExamples: [
                      {
                        __typename: 'Message',
                        actors: ['user_123'],
                        archived_at: null,
                        channel_id: '123e4567-e89b-12d3-a456-426614174000',
                        clicked_at: null,
                        data: { foo: 'bar' },
                        engagement_statuses: ['seen', 'interacted'],
                        id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                        inserted_at: '2021-01-01T00:00:00Z',
                        interacted_at: '2025-01-01T00:03:00Z',
                        link_clicked_at: null,
                        metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                        read_at: null,
                        recipient: 'user_123',
                        scheduled_at: null,
                        seen_at: '2025-01-01T00:01:00Z',
                        source: {
                          __typename: 'NotificationSource',
                          categories: ['collaboration'],
                          key: 'comment-created',
                          step_ref: 'email_step_1',
                          version_id: '123e4567-e89b-12d3-a456-426614174000',
                        },
                        status: 'sent',
                        tenant: 'tenant_123',
                        updated_at: '2021-01-01T00:00:00Z',
                        workflow: 'comment-created',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark message as interacted',
      tags: ['Messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(MessageInteractedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id/events',
    describeRoute({
      description: 'Returns a paginated list of events for the specified message.',
      operationId: 'listMessageEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListMessageEventsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List events',
      tags: ['Messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        "Returns a paginated list of messages for a specific user. Messages are sorted with the most recent ones appearing first. Messages outside the account's retention window will not be included in the results.",
      operationId: 'listMessagesForUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListMessagesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List user messages',
      tags: ['Messages', 'Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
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
    describeRoute({
      description: 'Revoke access for a Slack channel.',
      operationId: 'slackProviderRevokeAccess',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ok: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'OK response.',
                        jsonSchemaExamples: ['ok'],
                      }),
                    ),
                  }).annotate({
                    description: 'A response indicating the operation was successful.',
                    jsonSchemaExamples: [{ ok: 'ok' }],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.String.annotate({
                      description: 'The error code.',
                      jsonSchemaExamples: ['authorization'],
                    }),
                    message: Schema.String.annotate({
                      description: 'The error message.',
                      jsonSchemaExamples: ['Access token not set.'],
                    }),
                    status: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The HTTP status code.',
                      jsonSchemaExamples: [403],
                    }),
                    type: Schema.String.annotate({
                      description: 'The error type.',
                      jsonSchemaExamples: ['authentication_error'],
                    }),
                  }).annotate({
                    description: 'Authentication error response',
                    jsonSchemaExamples: [
                      {
                        code: 'authorization',
                        message: 'Access token not set.',
                        status: 403,
                        type: 'authentication_error',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden',
        },
      },
      summary: 'Revoke access',
      tags: ['Providers', 'Slack'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ access_token_object: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/delete',
    describeRoute({
      description: 'Bulk deletes objects from the specified collection.',
      operationId: 'bulkDeleteObjects',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkOperationSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Bulk delete objects',
      tags: ['Objects', 'Bulk operations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(BulkDeleteObjectsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/preferences/:id/workflows',
    describeRoute({
      deprecated: true,
      description:
        'Updates the workflows in a specific user preference set. This operation is deprecated.',
      operationId: 'updateUserPreferenceWorkflows',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreferenceSetSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update workflows in preference set',
      tags: ['Users', 'Preferences'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/guides/:channel_id',
    describeRoute({
      description: 'Returns a list of eligible in-app guides for a specific user and channel.',
      operationId: 'listUserGuides',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GuidesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List guides',
      tags: ['Guides', 'Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, channel_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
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
    describeRoute({
      description:
        'Returns a paginated list of schedules for a specific user, in descending order.',
      operationId: 'listUserSchedules',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListSchedulesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List user schedules',
      tags: ['Schedules', 'Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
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
  .put(
    '/v1/objects/:collection/:object_id/preferences/:id/categories/:key',
    describeRoute({
      deprecated: true,
      description:
        "Updates a specific category preference for an object's preference set. Deprecated.",
      operationId: 'updateObjectPreferenceCategory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreferenceSetSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update a category preference',
      tags: ['Objects', 'Preferences'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/preferences/:id/categories/:key',
    describeRoute({
      deprecated: true,
      description:
        'Updates a single category in a specific user preference set. This operation is deprecated.',
      operationId: 'updateUserPreferenceCategory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreferenceSetSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update category in user preference set',
      tags: ['Users', 'Preferences'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id/content',
    describeRoute({
      description:
        'Returns the fully rendered contents of a message, where the response depends on which channel the message was sent through.',
      operationId: 'getMessageContents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageContentsSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get message content',
      tags: ['Messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/ms-teams/:channel_id/auth_check',
    describeRoute({
      description:
        'Check if a connection to Microsoft Teams has been authorized for a given Microsoft Teams tenant object.',
      operationId: 'msTeamsProviderAuthCheck',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MsTeamsAuthCheckResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Check auth',
      tags: ['Providers', 'Microsoft Teams'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ms_teams_tenant_object: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/providers/ms-teams/:channel_id/revoke_access',
    describeRoute({
      description: 'Remove a Microsoft Entra tenant ID from a Microsoft Teams tenant object.',
      operationId: 'msTeamsProviderRevokeAccess',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ok: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'OK response.',
                        jsonSchemaExamples: ['ok'],
                      }),
                    ),
                  }).annotate({
                    description: 'A response indicating the operation was successful.',
                    jsonSchemaExamples: [{ ok: 'ok' }],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.String.annotate({
                      description: 'The error code.',
                      jsonSchemaExamples: ['authorization'],
                    }),
                    message: Schema.String.annotate({
                      description: 'The error message.',
                      jsonSchemaExamples: ['Access token not set.'],
                    }),
                    status: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The HTTP status code.',
                      jsonSchemaExamples: [403],
                    }),
                    type: Schema.String.annotate({
                      description: 'The error type.',
                      jsonSchemaExamples: ['authentication_error'],
                    }),
                  }).annotate({
                    description: 'Authentication error response',
                    jsonSchemaExamples: [
                      {
                        code: 'authorization',
                        message: 'Access token not set.',
                        status: 403,
                        type: 'authentication_error',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden',
        },
      },
      summary: 'Revoke access',
      tags: ['Providers', 'Microsoft Teams'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ms_teams_tenant_object: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/feeds/:id/settings',
    describeRoute({
      description: 'Returns the feed settings for a user.',
      operationId: 'getUserInAppFeedSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserInAppFeedSettingsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get feed settings',
      tags: ['Feeds', 'Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/engagements/reset',
    describeRoute({
      description:
        "Resets the engagement state of a guide for a user, removing the guide's engagement log entry so the next interaction creates a fresh engagement.",
      operationId: 'resetUserGuideEngagement',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GuideActionResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Reset guide engagement',
      tags: ['Guides', 'Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(GuideResetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:object_id/preferences',
    describeRoute({
      description: 'Returns a paginated list of preference sets for the specified object.',
      operationId: 'listObjectPreferenceSets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(PreferenceSetSchema).annotate({
                    description: 'A list of preference sets for the object',
                    jsonSchemaExamples: [
                      [
                        {
                          categories: {
                            marketing: false,
                            transactional: { channel_types: { email: false } },
                          },
                          channel_types: {
                            email: true,
                            push: false,
                            sms: {
                              conditions: [
                                {
                                  argument: 'US',
                                  operator: 'equal_to',
                                  variable: 'recipient.country_code',
                                },
                              ],
                            },
                          },
                          commercial_subscribed: true,
                          id: 'default',
                          workflows: null,
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List preference sets',
      tags: ['Objects', 'Preferences'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ object_id: Schema.String, collection: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id/activities',
    describeRoute({
      description: 'Returns a paginated list of activities for the specified message.',
      operationId: 'listMessageActivities',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListActivitiesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List activities',
      tags: ['Messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    validator(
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
    describeRoute({
      description: 'List tenants for the current environment.',
      operationId: 'listTenants',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListTenantsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List tenants',
      tags: ['Tenants'],
    }),
    validator(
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
  .put(
    '/v1/objects/:collection/:object_id/preferences/:id/workflows',
    describeRoute({
      deprecated: true,
      description: "Updates the workflow preferences for an object's preference set.",
      operationId: 'updateObjectPreferenceWorkflows',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreferenceSetSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update workflows in preference set',
      tags: ['Objects', 'Preferences'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:id/messages',
    describeRoute({
      description:
        'Returns a paginated list of messages for a specific object in the given collection. Allows filtering by message status and provides various sorting options.',
      operationId: 'listMessagesForObject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListMessagesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List messages',
      tags: ['Messages', 'Objects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, id: Schema.String })),
    ),
    validator(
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
  .post(
    '/v1/notify',
    describeRoute({
      description: 'Triggers a workflow with the given key, actor, recipients, and optional data.',
      operationId: 'triggerWorkflow (2)',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotifyResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Trigger workflow',
      tags: ['Workflow Triggers'],
    }),
    validator('json', Schema.toStandardSchemaV1(NotifyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/messages/batch/archived',
    describeRoute({
      description:
        'Marks the given messages as archived. Archived messages are hidden from the default message list in the feed but can still be accessed and unarchived later.',
      operationId: 'batchMarkMessagesAsArchived',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    MessageSchema.annotate({
                      jsonSchemaExamples: [
                        {
                          __typename: 'Message',
                          actors: ['user_123'],
                          archived_at: '2025-01-01T00:04:00Z',
                          channel_id: '123e4567-e89b-12d3-a456-426614174000',
                          clicked_at: null,
                          data: { foo: 'bar' },
                          engagement_statuses: ['seen', 'archived'],
                          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                          inserted_at: '2021-01-01T00:00:00Z',
                          interacted_at: null,
                          link_clicked_at: null,
                          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                          read_at: null,
                          recipient: 'user_123',
                          scheduled_at: null,
                          seen_at: '2025-01-01T00:01:00Z',
                          source: {
                            __typename: 'NotificationSource',
                            categories: ['collaboration'],
                            key: 'comment-created',
                            version_id: '123e4567-e89b-12d3-a456-426614174000',
                          },
                          status: 'sent',
                          tenant: 'tenant_123',
                          updated_at: '2021-01-01T00:00:00Z',
                          workflow: 'comment-created',
                        },
                      ],
                    }),
                  ).annotate({
                    description: 'The list of messages that were updated.',
                    jsonSchemaExamples: [
                      [
                        {
                          __typename: 'Message',
                          actors: ['user_123'],
                          archived_at: '2025-01-01T00:04:00Z',
                          channel_id: '123e4567-e89b-12d3-a456-426614174000',
                          clicked_at: null,
                          data: { foo: 'bar' },
                          engagement_statuses: ['seen', 'archived'],
                          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                          inserted_at: '2021-01-01T00:00:00Z',
                          interacted_at: null,
                          link_clicked_at: null,
                          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                          read_at: null,
                          recipient: 'user_123',
                          scheduled_at: null,
                          seen_at: '2025-01-01T00:01:00Z',
                          source: {
                            __typename: 'NotificationSource',
                            categories: ['collaboration'],
                            key: 'comment-created',
                            version_id: '123e4567-e89b-12d3-a456-426614174000',
                          },
                          status: 'sent',
                          tenant: 'tenant_123',
                          updated_at: '2021-01-01T00:00:00Z',
                          workflow: 'comment-created',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark messages as archived',
      tags: ['Messages'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/feeds/:id',
    describeRoute({
      description:
        'Returns a paginated list of feed items for a user in reverse chronological order, including metadata about the feed. If the user has not yet been identified within Knock, an empty feed will be returned.\n\nYou can customize the response using [response filters](/integrations/in-app/knock#customizing-api-response-content) to exclude or only include specific properties on your resources.\n\n**Notes:**\n* When making this call from a client-side environment, use your publishable key along with a user token.\n* This endpoint’s rate limit is always scoped per-user and per-environment. This is true even for requests made without a signed user token.\n* Any [attachments](/integrations/email/attachments) present in trigger data are automatically excluded from both the `data` and `activities` fields of `UserInAppFeedResponse`.\n',
      operationId: 'listUserInAppFeedItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserInAppFeedResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List feed items',
      tags: ['Feeds', 'Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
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
    describeRoute({
      description:
        'Marks the given messages as unarchived. This reverses the `archived` state. Archived messages are hidden from the default message list in the feed but can still be accessed and unarchived later.',
      operationId: 'batchMarkMessagesAsUnarchived',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    MessageSchema.annotate({
                      jsonSchemaExamples: [
                        {
                          __typename: 'Message',
                          actors: ['user_123'],
                          archived_at: null,
                          channel_id: '123e4567-e89b-12d3-a456-426614174000',
                          clicked_at: null,
                          data: { foo: 'bar' },
                          engagement_statuses: ['seen'],
                          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                          inserted_at: '2021-01-01T00:00:00Z',
                          interacted_at: null,
                          link_clicked_at: null,
                          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                          read_at: null,
                          recipient: 'user_123',
                          scheduled_at: null,
                          seen_at: '2025-01-01T00:01:00Z',
                          source: {
                            __typename: 'NotificationSource',
                            categories: ['collaboration'],
                            key: 'comment-created',
                            version_id: '123e4567-e89b-12d3-a456-426614174000',
                          },
                          status: 'sent',
                          tenant: 'tenant_123',
                          updated_at: '2021-01-01T00:00:00Z',
                          workflow: 'comment-created',
                        },
                      ],
                    }),
                  ).annotate({
                    description: 'The list of messages that were updated.',
                    jsonSchemaExamples: [
                      [
                        {
                          __typename: 'Message',
                          actors: ['user_123'],
                          archived_at: null,
                          channel_id: '123e4567-e89b-12d3-a456-426614174000',
                          clicked_at: null,
                          data: { foo: 'bar' },
                          engagement_statuses: ['seen'],
                          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                          inserted_at: '2021-01-01T00:00:00Z',
                          interacted_at: null,
                          link_clicked_at: null,
                          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                          read_at: null,
                          recipient: 'user_123',
                          scheduled_at: null,
                          seen_at: '2025-01-01T00:01:00Z',
                          source: {
                            __typename: 'NotificationSource',
                            categories: ['collaboration'],
                            key: 'comment-created',
                            version_id: '123e4567-e89b-12d3-a456-426614174000',
                          },
                          status: 'sent',
                          tenant: 'tenant_123',
                          updated_at: '2021-01-01T00:00:00Z',
                          workflow: 'comment-created',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark messages as unarchived',
      tags: ['Messages'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/ms-teams/:channel_id/teams',
    describeRoute({
      description:
        'Get a list of teams belonging to the Microsoft Entra tenant. By default, archived and private channels are excluded from the results.',
      operationId: 'listTeamsForMsTeamsProvider',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TeamsForMsTeamsProviderResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List teams',
      tags: ['Providers', 'Microsoft Teams'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'Merge two users together, where the user specified with the `from_user_id` param will be merged into the user specified by `user_id`.',
      operationId: 'mergeUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Merge users',
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(MergeUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/subscriptions/delete',
    describeRoute({
      description:
        "Delete subscriptions for many objects in a single collection type. If a subscription for an object in the collection doesn't exist, it will be skipped.",
      operationId: 'bulkDeleteSubscriptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkOperationSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Bulk delete subscriptions',
      tags: ['Objects', 'Subscriptions', 'Bulk operations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(BulkDeleteSubscriptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/preferences/:id/categories',
    describeRoute({
      deprecated: true,
      description:
        'Updates the categories in a specific user preference set. This operation is deprecated.',
      operationId: 'updateUserPreferenceCategories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreferenceSetSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update categories in user preference set',
      tags: ['Users', 'Preferences'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection',
    describeRoute({
      description:
        'Returns a paginated list of objects from the specified collection. Optionally includes preference data for the objects.',
      operationId: 'listObjects',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListObjectsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List objects in a collection',
      tags: ['Objects'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'Retrieve a paginated list of users in the environment. Defaults to 50 users per page.',
      operationId: 'listUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListUsersResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List users',
      tags: ['Users'],
    }),
    validator(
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
    describeRoute({
      description: 'Returns a single workflow recipient run with its associated events.',
      operationId: 'getWorkflowRecipientRun',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowRecipientRunDetailSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a workflow recipient run',
      tags: ['Workflow recipient runs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/messages/:message_id/seen',
    describeRoute({
      description:
        'Marks a message as `seen`. This indicates that the user has viewed the message in their feed or inbox. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'markMessageSeen',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  MessageSchema.annotate({
                    jsonSchemaExamples: [
                      {
                        __typename: 'Message',
                        actors: ['user_123'],
                        archived_at: null,
                        channel_id: '123e4567-e89b-12d3-a456-426614174000',
                        clicked_at: null,
                        data: { foo: 'bar' },
                        engagement_statuses: ['seen'],
                        id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                        inserted_at: '2021-01-01T00:00:00Z',
                        interacted_at: null,
                        link_clicked_at: null,
                        metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                        read_at: null,
                        recipient: 'user_123',
                        scheduled_at: null,
                        seen_at: '2025-01-01T00:01:00Z',
                        source: {
                          __typename: 'NotificationSource',
                          categories: ['collaboration'],
                          key: 'comment-created',
                          step_ref: 'email_step_1',
                          version_id: '123e4567-e89b-12d3-a456-426614174000',
                        },
                        status: 'sent',
                        tenant: 'tenant_123',
                        updated_at: '2021-01-01T00:00:00Z',
                        workflow: 'comment-created',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark message as seen',
      tags: ['Messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/seen',
    describeRoute({
      description:
        'Marks a message as `unseen`. This reverses the `seen` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'markMessageUnseen (2)',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  MessageSchema.annotate({
                    jsonSchemaExamples: [
                      {
                        __typename: 'Message',
                        actors: ['user_123'],
                        archived_at: null,
                        channel_id: '123e4567-e89b-12d3-a456-426614174000',
                        clicked_at: null,
                        data: { foo: 'bar' },
                        engagement_statuses: [],
                        id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                        inserted_at: '2021-01-01T00:00:00Z',
                        interacted_at: null,
                        link_clicked_at: null,
                        metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                        read_at: null,
                        recipient: 'user_123',
                        scheduled_at: null,
                        seen_at: null,
                        source: {
                          __typename: 'NotificationSource',
                          categories: ['collaboration'],
                          key: 'comment-created',
                          step_ref: 'email_step_1',
                          version_id: '123e4567-e89b-12d3-a456-426614174000',
                        },
                        status: 'sent',
                        tenant: 'tenant_123',
                        updated_at: '2021-01-01T00:00:00Z',
                        workflow: 'comment-created',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark message as unseen',
      tags: ['Messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/slack/:channel_id/auth_check',
    describeRoute({
      description: 'Check if a Slack channel is authenticated.',
      operationId: 'slackProviderAuthCheck',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SlackAuthCheckResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Check auth',
      tags: ['Providers', 'Slack'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ access_token_object: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/bulk/delete',
    describeRoute({
      description: 'Permanently deletes up to 1,000 users at a time.',
      operationId: 'bulkDeleteUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkOperationSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Bulk delete users',
      tags: ['Users', 'Bulk operations'],
    }),
    validator('json', Schema.toStandardSchemaV1(BulkDeleteUsersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notify/cancel',
    describeRoute({
      description: 'Cancels a previously triggered workflow using the provided cancellation key.',
      operationId: 'cancelWorkflow',
      responses: { '204': { description: 'No Content' } },
      summary: 'Cancel workflow',
      tags: ['Workflow Triggers'],
    }),
    validator('json', Schema.toStandardSchemaV1(CancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/objects/:collection/:object_id/preferences/:id/channel_types/:type',
    describeRoute({
      deprecated: true,
      description: "Updates a specific channel type preference for an object's preference set.",
      operationId: 'updateObjectPreferenceChannelType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreferenceSetSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update a channel type preference',
      tags: ['Objects', 'Preferences'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/objects/:collection/:object_id/preferences/:id/channel_types',
    describeRoute({
      deprecated: true,
      description: "Updates the channel type preferences for an object's preference set.",
      operationId: 'updateObjectPreferenceChannelTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreferenceSetSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update channel types in preference set',
      tags: ['Objects', 'Preferences'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/bulk/identify',
    describeRoute({
      description:
        'Identifies multiple users in a single operation. Allows creating or updating up to 1,000 users in a single batch with various properties, preferences, and channel data.',
      operationId: 'bulkIdentifyUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkOperationSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Bulk identify users',
      tags: ['Users', 'Bulk operations'],
    }),
    validator('json', Schema.toStandardSchemaV1(BulkIdentifyUsersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tenants/bulk/set',
    describeRoute({
      description: 'Set or update up to 1,000 tenants in a single operation.',
      operationId: 'bulkSetTenants',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkOperationSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Bulk set tenants',
      tags: ['Tenants', 'Bulk operations'],
    }),
    validator('json', Schema.toStandardSchemaV1(BulkSetTenantsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audiences/:key/members',
    describeRoute({
      description: 'Returns a paginated list of members for the specified audience.',
      operationId: 'listAudienceMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListAudienceMembersResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List members',
      tags: ['Audiences'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/audiences/:key/members',
    describeRoute({
      description: 'Adds one or more members to the specified audience.',
      operationId: 'addAudienceMembers',
      responses: { '204': { description: 'No Content' } },
      summary: 'Add members',
      tags: ['Audiences'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(AddAudienceMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audiences/:key/members',
    describeRoute({
      description: 'Removes one or more members from the specified audience.',
      operationId: 'removeAudienceMembers',
      responses: { '204': { description: 'No Content' } },
      summary: 'Remove members',
      tags: ['Audiences'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(RemoveAudienceMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/messages/:message_id/archived',
    describeRoute({
      description:
        'Archives a message for the user. Archived messages are hidden from the default message list in the feed but can still be accessed and unarchived later.',
      operationId: 'archiveMessage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  MessageSchema.annotate({
                    jsonSchemaExamples: [
                      {
                        __typename: 'Message',
                        actors: ['user_123'],
                        archived_at: '2025-01-01T00:04:00Z',
                        channel_id: '123e4567-e89b-12d3-a456-426614174000',
                        clicked_at: null,
                        data: { foo: 'bar' },
                        engagement_statuses: ['seen', 'archived'],
                        id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                        inserted_at: '2021-01-01T00:00:00Z',
                        interacted_at: null,
                        link_clicked_at: null,
                        metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                        read_at: null,
                        recipient: 'user_123',
                        scheduled_at: null,
                        seen_at: '2025-01-01T00:01:00Z',
                        source: {
                          __typename: 'NotificationSource',
                          categories: ['collaboration'],
                          key: 'comment-created',
                          step_ref: 'email_step_1',
                          version_id: '123e4567-e89b-12d3-a456-426614174000',
                        },
                        status: 'sent',
                        tenant: 'tenant_123',
                        updated_at: '2021-01-01T00:00:00Z',
                        workflow: 'comment-created',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive message',
      tags: ['Messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/archived',
    describeRoute({
      description:
        'Removes a message from the archived state, making it visible in the default message list in the feed again.',
      operationId: 'unarchiveMessage (2)',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  MessageSchema.annotate({
                    jsonSchemaExamples: [
                      {
                        __typename: 'Message',
                        actors: ['user_123'],
                        archived_at: null,
                        channel_id: '123e4567-e89b-12d3-a456-426614174000',
                        clicked_at: null,
                        data: { foo: 'bar' },
                        engagement_statuses: ['seen'],
                        id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                        inserted_at: '2021-01-01T00:00:00Z',
                        interacted_at: null,
                        link_clicked_at: null,
                        metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                        read_at: null,
                        recipient: 'user_123',
                        scheduled_at: null,
                        seen_at: '2025-01-01T00:01:00Z',
                        source: {
                          __typename: 'NotificationSource',
                          categories: ['collaboration'],
                          key: 'comment-created',
                          step_ref: 'email_step_1',
                          version_id: '123e4567-e89b-12d3-a456-426614174000',
                        },
                        status: 'sent',
                        tenant: 'tenant_123',
                        updated_at: '2021-01-01T00:00:00Z',
                        workflow: 'comment-created',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Unarchive message',
      tags: ['Messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:key/trigger',
    describeRoute({
      description:
        'Trigger a workflow (specified by the key) to run for the given recipients, using the parameters provided. Returns an identifier for the workflow run request. All workflow runs are executed asynchronously. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `actor`, `recipient`, and `tenant` fields.',
      operationId: 'triggerWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TriggerWorkflowResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Trigger workflow',
      tags: ['Workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TriggerWorkflowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/:message_id/archived',
    describeRoute({
      description:
        'Records that a guide has been archived by a user, triggering any associated archived events.',
      operationId: 'markUserGuideAsArchived',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GuideActionResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark guide as archived',
      tags: ['Guides', 'Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(GuideArchivedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tenants/bulk/delete',
    describeRoute({
      description:
        'Delete up to 1,000 tenants at a time in a single operation. This operation cannot be undone.',
      operationId: 'bulkDeleteTenants',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkOperationSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Bulk delete tenants',
      tags: ['Tenants', 'Bulk operations'],
    }),
    validator(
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
    describeRoute({
      description:
        'Marks a message as `unread`. This reverses the `read` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'markMessageUnread (2)',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  MessageSchema.annotate({
                    jsonSchemaExamples: [
                      {
                        __typename: 'Message',
                        actors: ['user_123'],
                        archived_at: null,
                        channel_id: '123e4567-e89b-12d3-a456-426614174000',
                        clicked_at: null,
                        data: { foo: 'bar' },
                        engagement_statuses: ['seen'],
                        id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                        inserted_at: '2021-01-01T00:00:00Z',
                        interacted_at: null,
                        link_clicked_at: null,
                        metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                        read_at: null,
                        recipient: 'user_123',
                        scheduled_at: null,
                        seen_at: '2025-01-01T00:01:00Z',
                        source: {
                          __typename: 'NotificationSource',
                          categories: ['collaboration'],
                          key: 'comment-created',
                          step_ref: 'email_step_1',
                          version_id: '123e4567-e89b-12d3-a456-426614174000',
                        },
                        status: 'sent',
                        tenant: 'tenant_123',
                        updated_at: '2021-01-01T00:00:00Z',
                        workflow: 'comment-created',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark message as unread',
      tags: ['Messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id',
    describeRoute({
      description: 'Retrieve a specific user by their ID.',
      operationId: 'getUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get user',
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id',
    describeRoute({
      description:
        'Create or update a user with the provided identification data. When you identify an existing user, the system merges the properties you specify with what is currently set on the user, updating only the fields included in your requests.',
      operationId: 'identifyUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Identify user',
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(IdentifyUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id',
    describeRoute({
      description: 'Permanently delete a user and all associated data.',
      operationId: 'deleteUser',
      responses: { '204': { description: 'No Content' } },
      summary: 'Delete user',
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/messages/batch/interacted',
    describeRoute({
      description:
        'Marks the given messages as interacted with by the user. This can include any user action on the message, with optional metadata about the specific interaction. Cannot include more than 5 key-value pairs, must not contain nested data. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'batchMarkMessagesAsInteracted',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    MessageSchema.annotate({
                      jsonSchemaExamples: [
                        {
                          __typename: 'Message',
                          actors: ['user_123'],
                          archived_at: null,
                          channel_id: '123e4567-e89b-12d3-a456-426614174000',
                          clicked_at: null,
                          data: { foo: 'bar' },
                          engagement_statuses: ['seen', 'interacted'],
                          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                          inserted_at: '2021-01-01T00:00:00Z',
                          interacted_at: '2025-01-01T00:03:00Z',
                          link_clicked_at: null,
                          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                          read_at: null,
                          recipient: 'user_123',
                          scheduled_at: null,
                          seen_at: '2025-01-01T00:01:00Z',
                          source: {
                            __typename: 'NotificationSource',
                            categories: ['collaboration'],
                            key: 'comment-created',
                            version_id: '123e4567-e89b-12d3-a456-426614174000',
                          },
                          status: 'sent',
                          tenant: 'tenant_123',
                          updated_at: '2021-01-01T00:00:00Z',
                          workflow: 'comment-created',
                        },
                      ],
                    }),
                  ).annotate({
                    description: 'The list of messages that were updated.',
                    jsonSchemaExamples: [
                      [
                        {
                          __typename: 'Message',
                          actors: ['user_123'],
                          archived_at: null,
                          channel_id: '123e4567-e89b-12d3-a456-426614174000',
                          clicked_at: null,
                          data: { foo: 'bar' },
                          engagement_statuses: ['seen', 'interacted'],
                          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                          inserted_at: '2021-01-01T00:00:00Z',
                          interacted_at: '2025-01-01T00:03:00Z',
                          link_clicked_at: null,
                          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                          read_at: null,
                          recipient: 'user_123',
                          scheduled_at: null,
                          seen_at: '2025-01-01T00:01:00Z',
                          source: {
                            __typename: 'NotificationSource',
                            categories: ['collaboration'],
                            key: 'comment-created',
                            version_id: '123e4567-e89b-12d3-a456-426614174000',
                          },
                          status: 'sent',
                          tenant: 'tenant_123',
                          updated_at: '2021-01-01T00:00:00Z',
                          workflow: 'comment-created',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark messages as interacted',
      tags: ['Messages'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchMessagesInteractedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tenants/:id',
    describeRoute({
      description: 'Get a tenant by ID.',
      operationId: 'getTenant',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TenantSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a tenant',
      tags: ['Tenants'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'Sets a tenant within an environment, performing an upsert operation. Any existing properties will be merged with the incoming properties.',
      operationId: 'setTenant',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SetTenantResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Set a tenant',
      tags: ['Tenants'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(SetTenantRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tenants/:id',
    describeRoute({
      description: 'Delete a tenant and all associated data. This operation cannot be undone.',
      operationId: 'deleteTenant',
      responses: { '204': { description: 'No Content' } },
      summary: 'Delete a tenant',
      tags: ['Tenants'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/guides/messages/seen',
    describeRoute({
      description:
        'Records that a guide has been seen by a user, triggering any associated seen events.',
      operationId: 'markUserGuideAsSeen (2)',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GuideActionResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark guide as seen',
      tags: ['Guides', 'Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(GuideSeenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/unseen',
    describeRoute({
      description:
        'Marks a message as `unseen`. This reverses the `seen` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'markMessageUnseen',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  MessageSchema.annotate({
                    jsonSchemaExamples: [
                      {
                        __typename: 'Message',
                        actors: ['user_123'],
                        archived_at: null,
                        channel_id: '123e4567-e89b-12d3-a456-426614174000',
                        clicked_at: null,
                        data: { foo: 'bar' },
                        engagement_statuses: [],
                        id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                        inserted_at: '2021-01-01T00:00:00Z',
                        interacted_at: null,
                        link_clicked_at: null,
                        metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                        read_at: null,
                        recipient: 'user_123',
                        scheduled_at: null,
                        seen_at: null,
                        source: {
                          __typename: 'NotificationSource',
                          categories: ['collaboration'],
                          key: 'comment-created',
                          step_ref: 'email_step_1',
                          version_id: '123e4567-e89b-12d3-a456-426614174000',
                        },
                        status: 'sent',
                        tenant: 'tenant_123',
                        updated_at: '2021-01-01T00:00:00Z',
                        workflow: 'comment-created',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark message as unseen',
      tags: ['Messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:object_id/subscriptions',
    describeRoute({
      description:
        'List subscriptions for an object. Either list the recipients that subscribe to the provided object, or list the objects that the provided object is subscribed to. Determined by the `mode` query parameter.',
      operationId: 'listSubscriptionsForObject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListSubscriptionsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List subscriptions',
      tags: ['Subscriptions', 'Objects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ object_id: Schema.String, collection: Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      description:
        'Add subscriptions for an object. If a subscription already exists, it will be updated. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `recipient`.',
      operationId: 'addSubscriptionsForObject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Add subscriptions',
      tags: ['Subscriptions', 'Objects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ object_id: Schema.String, collection: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpsertSubscriptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:object_id/subscriptions',
    describeRoute({
      description:
        'Delete subscriptions for the specified recipients from an object. Returns the list of deleted subscriptions.',
      operationId: 'deleteSubscriptionsForObject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete subscriptions',
      tags: ['Subscriptions', 'Objects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ object_id: Schema.String, collection: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeleteSubscriptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/objects/:collection/:object_id/preferences/:id/workflows/:key',
    describeRoute({
      deprecated: true,
      description: "Updates a specific workflow preference for an object's preference set.",
      operationId: 'updateObjectPreferenceWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreferenceSetSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update a workflow preference',
      tags: ['Objects', 'Preferences'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/messages/:message_id/read',
    describeRoute({
      description:
        'Marks a message as `read`. This indicates that the user has read the message content. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'markMessageRead',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  MessageSchema.annotate({
                    jsonSchemaExamples: [
                      {
                        __typename: 'Message',
                        actors: ['user_123'],
                        archived_at: null,
                        channel_id: '123e4567-e89b-12d3-a456-426614174000',
                        clicked_at: null,
                        data: { foo: 'bar' },
                        engagement_statuses: ['seen', 'read'],
                        id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                        inserted_at: '2021-01-01T00:00:00Z',
                        interacted_at: null,
                        link_clicked_at: null,
                        metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                        read_at: '2025-01-01T00:02:00Z',
                        recipient: 'user_123',
                        scheduled_at: null,
                        seen_at: '2025-01-01T00:01:00Z',
                        source: {
                          __typename: 'NotificationSource',
                          categories: ['collaboration'],
                          key: 'comment-created',
                          step_ref: 'email_step_1',
                          version_id: '123e4567-e89b-12d3-a456-426614174000',
                        },
                        status: 'sent',
                        tenant: 'tenant_123',
                        updated_at: '2021-01-01T00:00:00Z',
                        workflow: 'comment-created',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark message as read',
      tags: ['Messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/read',
    describeRoute({
      description:
        'Marks a message as `unread`. This reverses the `read` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'markMessageUnread',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  MessageSchema.annotate({
                    jsonSchemaExamples: [
                      {
                        __typename: 'Message',
                        actors: ['user_123'],
                        archived_at: null,
                        channel_id: '123e4567-e89b-12d3-a456-426614174000',
                        clicked_at: null,
                        data: { foo: 'bar' },
                        engagement_statuses: ['seen'],
                        id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                        inserted_at: '2021-01-01T00:00:00Z',
                        interacted_at: null,
                        link_clicked_at: null,
                        metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                        read_at: null,
                        recipient: 'user_123',
                        scheduled_at: null,
                        seen_at: '2025-01-01T00:01:00Z',
                        source: {
                          __typename: 'NotificationSource',
                          categories: ['collaboration'],
                          key: 'comment-created',
                          step_ref: 'email_step_1',
                          version_id: '123e4567-e89b-12d3-a456-426614174000',
                        },
                        status: 'sent',
                        tenant: 'tenant_123',
                        updated_at: '2021-01-01T00:00:00Z',
                        workflow: 'comment-created',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark message as unread',
      tags: ['Messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/preference_center/config',
    describeRoute({
      description:
        'Returns the preference center config with environment metadata for the given user.',
      operationId: 'getPreferenceCenterConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreferenceCenterConfigWithMetadataSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get preference center config',
      tags: ['Users', 'Preference center'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/channel_data/:channel_id',
    describeRoute({
      description: 'Retrieves the channel data for a specific user and channel ID.',
      operationId: 'getUserChannelData',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChannelDataSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get channel data',
      tags: ['Channel data', 'Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, channel_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/channel_data/:channel_id',
    describeRoute({
      description:
        'Updates or creates channel data for a specific user and channel ID. If no user exists in the current environment for the given `user_id`, Knock will create the user entry as part of this request.',
      operationId: 'setUserChannelData',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChannelDataSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Set channel data',
      tags: ['Channel data', 'Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, channel_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChannelDataRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id/channel_data/:channel_id',
    describeRoute({
      description: 'Deletes channel data for a specific user and channel ID.',
      operationId: 'unsetUserChannelData',
      responses: { '204': { description: 'No Content' } },
      summary: 'Unset channel data',
      tags: ['Channel data', 'Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, channel_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/preferences/:id/workflows/:key',
    describeRoute({
      deprecated: true,
      description:
        'Updates a single workflow in a specific user preference set. This operation is deprecated.',
      operationId: 'updateUserPreferenceWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreferenceSetSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update workflow in user preference set',
      tags: ['Users', 'Preferences'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/schedules',
    describeRoute({
      description:
        'Returns a paginated list of schedules for the current environment, filtered by workflow and optionally by recipients and tenant.',
      operationId: 'listSchedules',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListSchedulesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List schedules',
      tags: ['Schedules'],
    }),
    validator(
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
    describeRoute({
      description:
        'Updates one or more existing schedules with new timing, data, or other properties. All specified schedule IDs will be updated with the same values. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `actor`, `recipient`, and `tenant` fields.',
      operationId: 'updateSchedules',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SchedulesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update schedules',
      tags: ['Schedules'],
    }),
    validator('json', Schema.toStandardSchemaV1(UpdateSchedulesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/schedules',
    describeRoute({
      description:
        'Creates one or more schedules for a workflow with the specified recipients, timing, and data. Schedules can be one-time or recurring. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `actor`, `recipient`, and `tenant` fields.',
      operationId: 'createSchedules',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SchedulesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create schedules',
      tags: ['Schedules'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateSchedulesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/schedules',
    describeRoute({
      description:
        'Permanently deletes one or more schedules identified by the provided schedule IDs. This operation cannot be undone.',
      operationId: 'deleteSchedules',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SchedulesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete schedules',
      tags: ['Schedules'],
    }),
    validator('json', Schema.toStandardSchemaV1(DeleteSchedulesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:object_id/preferences/:id',
    describeRoute({
      description: 'Returns the preference set for the specified object and preference set `id`.',
      operationId: 'getObjectPreferenceSet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreferenceSetSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get object preference set',
      tags: ['Objects', 'Preferences'],
    }),
    validator(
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
    describeRoute({
      description:
        "Sets preferences within the given preference set. By default, this is a destructive operation and will replace any existing preferences with the preferences given. Use '__persistence_strategy': 'merge' to merge with existing preferences instead. If no object exists in the current environment for the given `:collection` and `:object_id`, Knock will create the object as part of this request. The preference set `:id` can be either `default` or a `tenant.id`. Learn more about [per-tenant preferences](/preferences/tenant-preferences).",
      operationId: 'updateObjectPreferenceSet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreferenceSetSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update a preference set',
      tags: ['Objects', 'Preferences'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(PreferenceSetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:object_id/preferences/:id',
    describeRoute({
      description: 'Unsets the preference set for the object, removing it entirely.',
      operationId: 'deleteObjectPreferenceSet',
      responses: { '204': { description: 'No Content' } },
      summary: 'Delete object preference set',
      tags: ['Objects', 'Preferences'],
    }),
    validator(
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
    describeRoute({
      description:
        'Records that a guide has been seen by a user, triggering any associated seen events.',
      operationId: 'markUserGuideAsSeen',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GuideActionResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark guide as seen',
      tags: ['Guides', 'Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(GuideSeenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/objects/:collection/bulk/set',
    describeRoute({
      description: 'Bulk sets up to 1,000 objects at a time in the specified collection.',
      operationId: 'bulkSetObjects',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkOperationSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Bulk set objects',
      tags: ['Objects', 'Bulk operations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(BulkSetObjectsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/integrations/hightouch/embedded-destination',
    describeRoute({
      description: 'Processes a Hightouch embedded destination RPC request.',
      operationId: 'processHightouchRpcRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The request ID.' }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Unknown.annotate({ description: 'The result of the RPC call.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Process a Hightouch RPC request',
      tags: ['Integrations'],
    }),
    validator(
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
    describeRoute({
      description:
        'Marks the given messages as `unseen`. This reverses the `seen` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'batchMarkMessagesAsUnseen',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    MessageSchema.annotate({
                      jsonSchemaExamples: [
                        {
                          __typename: 'Message',
                          actors: ['user_123'],
                          archived_at: null,
                          channel_id: '123e4567-e89b-12d3-a456-426614174000',
                          clicked_at: null,
                          data: { foo: 'bar' },
                          engagement_statuses: [],
                          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                          inserted_at: '2021-01-01T00:00:00Z',
                          interacted_at: null,
                          link_clicked_at: null,
                          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                          read_at: null,
                          recipient: 'user_123',
                          scheduled_at: null,
                          seen_at: null,
                          source: {
                            __typename: 'NotificationSource',
                            categories: ['collaboration'],
                            key: 'comment-created',
                            version_id: '123e4567-e89b-12d3-a456-426614174000',
                          },
                          status: 'sent',
                          tenant: 'tenant_123',
                          updated_at: '2021-01-01T00:00:00Z',
                          workflow: 'comment-created',
                        },
                      ],
                    }),
                  ).annotate({
                    description: 'The list of messages that were updated.',
                    jsonSchemaExamples: [
                      [
                        {
                          __typename: 'Message',
                          actors: ['user_123'],
                          archived_at: null,
                          channel_id: '123e4567-e89b-12d3-a456-426614174000',
                          clicked_at: null,
                          data: { foo: 'bar' },
                          engagement_statuses: [],
                          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                          inserted_at: '2021-01-01T00:00:00Z',
                          interacted_at: null,
                          link_clicked_at: null,
                          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                          read_at: null,
                          recipient: 'user_123',
                          scheduled_at: null,
                          seen_at: null,
                          source: {
                            __typename: 'NotificationSource',
                            categories: ['collaboration'],
                            key: 'comment-created',
                            version_id: '123e4567-e89b-12d3-a456-426614174000',
                          },
                          status: 'sent',
                          tenant: 'tenant_123',
                          updated_at: '2021-01-01T00:00:00Z',
                          workflow: 'comment-created',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark messages as unseen',
      tags: ['Messages'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:id/schedules',
    describeRoute({
      description: 'Returns a paginated list of schedules for an object.',
      operationId: 'listObjectSchedules',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListSchedulesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List object schedules',
      tags: ['Schedules', 'Objects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, collection: Schema.String })),
    ),
    validator(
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
    describeRoute({
      description:
        'Bulk creates up to 1,000 schedules at a time. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `actor`, `recipient`, and `tenant` fields.',
      operationId: 'bulkCreateSchedules',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkOperationSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create schedules in bulk',
      tags: ['Objects', 'Bulk operations'],
    }),
    validator('json', Schema.toStandardSchemaV1(BulkCreateSchedulesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/objects/:collection/:object_id/channel_data/:channel_id',
    describeRoute({
      description: 'Returns the channel data for the specified object and channel.',
      operationId: 'getObjectChannelData',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChannelDataSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get channel data',
      tags: ['Channel data', 'Objects'],
    }),
    validator(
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
    describeRoute({
      description:
        'Sets the channel data for the specified object and channel. If no object exists in the current environment for the given `collection` and `object_id`, Knock will create the object as part of this request.',
      operationId: 'setObjectChannelData',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChannelDataSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Set channel data',
      tags: ['Channel data', 'Objects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_id: Schema.String,
          collection: Schema.String,
          channel_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChannelDataRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/objects/:collection/:object_id/channel_data/:channel_id',
    describeRoute({
      description: 'Unsets the channel data for the specified object and channel.',
      operationId: 'unsetObjectChannelData',
      responses: { '204': { description: 'No Content' } },
      summary: 'Unset channel data',
      tags: ['Channel data', 'Objects'],
    }),
    validator(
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
    describeRoute({
      description:
        'Marks the given messages as `unread`. This reverses the `read` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'batchMarkMessagesAsUnread',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    MessageSchema.annotate({
                      jsonSchemaExamples: [
                        {
                          __typename: 'Message',
                          actors: ['user_123'],
                          archived_at: null,
                          channel_id: '123e4567-e89b-12d3-a456-426614174000',
                          clicked_at: null,
                          data: { foo: 'bar' },
                          engagement_statuses: ['seen'],
                          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                          inserted_at: '2021-01-01T00:00:00Z',
                          interacted_at: null,
                          link_clicked_at: null,
                          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                          read_at: null,
                          recipient: 'user_123',
                          scheduled_at: null,
                          seen_at: '2025-01-01T00:01:00Z',
                          source: {
                            __typename: 'NotificationSource',
                            categories: ['collaboration'],
                            key: 'comment-created',
                            version_id: '123e4567-e89b-12d3-a456-426614174000',
                          },
                          status: 'sent',
                          tenant: 'tenant_123',
                          updated_at: '2021-01-01T00:00:00Z',
                          workflow: 'comment-created',
                        },
                      ],
                    }),
                  ).annotate({
                    description: 'The list of messages that were updated.',
                    jsonSchemaExamples: [
                      [
                        {
                          __typename: 'Message',
                          actors: ['user_123'],
                          archived_at: null,
                          channel_id: '123e4567-e89b-12d3-a456-426614174000',
                          clicked_at: null,
                          data: { foo: 'bar' },
                          engagement_statuses: ['seen'],
                          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                          inserted_at: '2021-01-01T00:00:00Z',
                          interacted_at: null,
                          link_clicked_at: null,
                          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                          read_at: null,
                          recipient: 'user_123',
                          scheduled_at: null,
                          seen_at: '2025-01-01T00:01:00Z',
                          source: {
                            __typename: 'NotificationSource',
                            categories: ['collaboration'],
                            key: 'comment-created',
                            version_id: '123e4567-e89b-12d3-a456-426614174000',
                          },
                          status: 'sent',
                          tenant: 'tenant_123',
                          updated_at: '2021-01-01T00:00:00Z',
                          workflow: 'comment-created',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark messages as unread',
      tags: ['Messages'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/providers/slack/:channel_id/channels',
    describeRoute({
      description: 'List Slack channels for a Slack workspace.',
      operationId: 'listChannelsForSlackProvider',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelsForSlackProviderResponseSchema)),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.String.annotate({
                      description: 'The error code.',
                      jsonSchemaExamples: ['authorization'],
                    }),
                    message: Schema.String.annotate({
                      description: 'The error message.',
                      jsonSchemaExamples: ['Access token not set.'],
                    }),
                    status: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The HTTP status code.',
                      jsonSchemaExamples: [403],
                    }),
                    type: Schema.String.annotate({
                      description: 'The error type.',
                      jsonSchemaExamples: ['authentication_error'],
                    }),
                  }).annotate({
                    description: 'Authentication error response',
                    jsonSchemaExamples: [
                      {
                        code: 'authorization',
                        message: 'Access token not set.',
                        status: 403,
                        type: 'authentication_error',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden',
        },
      },
      summary: 'List channels',
      tags: ['Providers', 'Slack'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'Returns a paginated list of workflow recipient runs for the current environment.',
      operationId: 'listWorkflowRecipientRuns',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListWorkflowRecipientRunsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List workflow recipient runs',
      tags: ['Workflow recipient runs'],
    }),
    validator(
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
    describeRoute({
      description:
        'Marks the given messages as `seen`. This indicates that the user has viewed the message in their feed or inbox. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'batchMarkMessagesAsSeen',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    MessageSchema.annotate({
                      jsonSchemaExamples: [
                        {
                          __typename: 'Message',
                          actors: ['user_123'],
                          archived_at: null,
                          channel_id: '123e4567-e89b-12d3-a456-426614174000',
                          clicked_at: null,
                          data: { foo: 'bar' },
                          engagement_statuses: ['seen'],
                          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                          inserted_at: '2021-01-01T00:00:00Z',
                          interacted_at: null,
                          link_clicked_at: null,
                          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                          read_at: null,
                          recipient: 'user_123',
                          scheduled_at: null,
                          seen_at: '2025-01-01T00:01:00Z',
                          source: {
                            __typename: 'NotificationSource',
                            categories: ['collaboration'],
                            key: 'comment-created',
                            version_id: '123e4567-e89b-12d3-a456-426614174000',
                          },
                          status: 'sent',
                          tenant: 'tenant_123',
                          updated_at: '2021-01-01T00:00:00Z',
                          workflow: 'comment-created',
                        },
                      ],
                    }),
                  ).annotate({
                    description: 'The list of messages that were updated.',
                    jsonSchemaExamples: [
                      [
                        {
                          __typename: 'Message',
                          actors: ['user_123'],
                          archived_at: null,
                          channel_id: '123e4567-e89b-12d3-a456-426614174000',
                          clicked_at: null,
                          data: { foo: 'bar' },
                          engagement_statuses: ['seen'],
                          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                          inserted_at: '2021-01-01T00:00:00Z',
                          interacted_at: null,
                          link_clicked_at: null,
                          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                          read_at: null,
                          recipient: 'user_123',
                          scheduled_at: null,
                          seen_at: '2025-01-01T00:01:00Z',
                          source: {
                            __typename: 'NotificationSource',
                            categories: ['collaboration'],
                            key: 'comment-created',
                            version_id: '123e4567-e89b-12d3-a456-426614174000',
                          },
                          status: 'sent',
                          tenant: 'tenant_123',
                          updated_at: '2021-01-01T00:00:00Z',
                          workflow: 'comment-created',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark messages as seen',
      tags: ['Messages'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/bulk/preferences',
    describeRoute({
      description:
        "Bulk sets the preferences for up to 1,000 users at a time. The preference set `:id` can be either `default` or a `tenant.id`. Learn more about [per-tenant preferences](/preferences/tenant-preferences). Note that this is a destructive operation and will replace any existing users' preferences with the preferences sent.",
      operationId: 'bulkSetUserPreferences',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkOperationSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Bulk set preferences',
      tags: ['Users', 'Bulk operations'],
    }),
    validator('json', Schema.toStandardSchemaV1(BulkSetUserPreferencesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/messages/batch/read',
    describeRoute({
      description:
        'Marks the given messages as `read`. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'batchMarkMessagesAsRead',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    MessageSchema.annotate({
                      jsonSchemaExamples: [
                        {
                          __typename: 'Message',
                          actors: ['user_123'],
                          archived_at: null,
                          channel_id: '123e4567-e89b-12d3-a456-426614174000',
                          clicked_at: null,
                          data: { foo: 'bar' },
                          engagement_statuses: ['seen', 'read'],
                          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                          inserted_at: '2021-01-01T00:00:00Z',
                          interacted_at: null,
                          link_clicked_at: null,
                          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                          read_at: '2025-01-01T00:02:00Z',
                          recipient: 'user_123',
                          scheduled_at: null,
                          seen_at: '2025-01-01T00:01:00Z',
                          source: {
                            __typename: 'NotificationSource',
                            categories: ['collaboration'],
                            key: 'comment-created',
                            version_id: '123e4567-e89b-12d3-a456-426614174000',
                          },
                          status: 'sent',
                          tenant: 'tenant_123',
                          updated_at: '2021-01-01T00:00:00Z',
                          workflow: 'comment-created',
                        },
                      ],
                    }),
                  ).annotate({
                    description: 'The list of messages that were updated.',
                    jsonSchemaExamples: [
                      [
                        {
                          __typename: 'Message',
                          actors: ['user_123'],
                          archived_at: null,
                          channel_id: '123e4567-e89b-12d3-a456-426614174000',
                          clicked_at: null,
                          data: { foo: 'bar' },
                          engagement_statuses: ['seen', 'read'],
                          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                          inserted_at: '2021-01-01T00:00:00Z',
                          interacted_at: null,
                          link_clicked_at: null,
                          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                          read_at: '2025-01-01T00:02:00Z',
                          recipient: 'user_123',
                          scheduled_at: null,
                          seen_at: '2025-01-01T00:01:00Z',
                          source: {
                            __typename: 'NotificationSource',
                            categories: ['collaboration'],
                            key: 'comment-created',
                            version_id: '123e4567-e89b-12d3-a456-426614174000',
                          },
                          status: 'sent',
                          tenant: 'tenant_123',
                          updated_at: '2021-01-01T00:00:00Z',
                          workflow: 'comment-created',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark messages as read',
      tags: ['Messages'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/batch/content',
    describeRoute({
      description: 'Get the contents of multiple messages in a single request.',
      operationId: 'batchGetMessageContents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(MessageContentsSchema).annotate({
                    description: 'A list of `MessageContents`',
                    jsonSchemaExamples: [
                      [
                        {
                          __typename: 'MessageContent',
                          data: {
                            __typename: 'MessageSmsContent',
                            body: 'URGENT: Power failure detected in perimeter fencing. Backup generators failed to engage. Technical team dispatched. Maintain lockdown protocols.',
                            to: '+15553982647',
                          },
                          inserted_at: '1993-06-11T20:30:00Z',
                          message_id: '2w3YUpTTOxuDvZFji8OMsKrG176',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Batch get message contents',
      tags: ['Messages'],
    }),
    validator(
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
    describeRoute({
      description: 'Returns a paginated list of delivery logs for the specified message.',
      operationId: 'listMessageDeliveryLogs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListMessageDeliveryLogsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List delivery logs',
      tags: ['Messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'Records that a user has interacted with a guide, triggering any associated interacted events.',
      operationId: 'markUserGuideAsInteracted',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GuideActionResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Mark guide as interacted',
      tags: ['Guides', 'Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(GuideInteractedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/messages/:message_id',
    describeRoute({
      description: 'Retrieves a specific message by its ID.',
      operationId: 'getMessage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get message',
      tags: ['Messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/channels/:channel_id/messages/bulk/:action',
    describeRoute({
      description:
        'Bulk update the status of messages for a specific channel. The channel is specified by the `channel_id` parameter. The action to perform is specified by the `action` parameter, where the action is a status change action (e.g. `archive`, `unarchive`).',
      operationId: 'bulkUpdateMessagesForChannel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkOperationSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Bulk update message statuses for channel',
      tags: ['Messages', 'Bulk operations'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(BulkUpdateMessagesForChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/messages/:message_id/unarchived',
    describeRoute({
      description:
        'Removes a message from the archived state, making it visible in the default message list in the feed again.',
      operationId: 'unarchiveMessage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  MessageSchema.annotate({
                    jsonSchemaExamples: [
                      {
                        __typename: 'Message',
                        actors: ['user_123'],
                        archived_at: null,
                        channel_id: '123e4567-e89b-12d3-a456-426614174000',
                        clicked_at: null,
                        data: { foo: 'bar' },
                        engagement_statuses: ['seen'],
                        id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
                        inserted_at: '2021-01-01T00:00:00Z',
                        interacted_at: null,
                        link_clicked_at: null,
                        metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
                        read_at: null,
                        recipient: 'user_123',
                        scheduled_at: null,
                        seen_at: '2025-01-01T00:01:00Z',
                        source: {
                          __typename: 'NotificationSource',
                          categories: ['collaboration'],
                          key: 'comment-created',
                          step_ref: 'email_step_1',
                          version_id: '123e4567-e89b-12d3-a456-426614174000',
                        },
                        status: 'sent',
                        tenant: 'tenant_123',
                        updated_at: '2021-01-01T00:00:00Z',
                        workflow: 'comment-created',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Unarchive message',
      tags: ['Messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bulk_operations/:id',
    describeRoute({
      description:
        'Retrieves a bulk operation (if it exists) and displays the current state of it.',
      operationId: 'getBulkOperation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkOperationSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get bulk operation',
      tags: ['Bulk operations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/preferences',
    describeRoute({
      description: 'Retrieves a list of all preference sets for a specific user.',
      operationId: 'listUserPreferenceSets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(PreferenceSetSchema).annotate({
                    description: 'A list of preference sets for the user.',
                    jsonSchemaExamples: [
                      [
                        {
                          categories: {
                            marketing: false,
                            transactional: { channel_types: { email: false } },
                          },
                          channel_types: {
                            email: true,
                            push: false,
                            sms: {
                              conditions: [
                                {
                                  argument: 'US',
                                  operator: 'equal_to',
                                  variable: 'recipient.country_code',
                                },
                              ],
                            },
                          },
                          commercial_subscribed: true,
                          id: 'default',
                          workflows: null,
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List user preference sets',
      tags: ['Users', 'Preferences'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:user_id/preferences/:id',
    describeRoute({
      description:
        'Retrieves a specific preference set for a user identified by the preference set ID.',
      operationId: 'getUserPreferenceSet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreferenceSetSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get user preference set',
      tags: ['Users', 'Preferences'],
    }),
    validator(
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
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/users/:user_id/preferences/:id',
    describeRoute({
      description:
        "Updates a complete preference set for a user. By default, this is a destructive operation and will replace any existing preferences with the preferences given. Use '__persistence_strategy__': 'merge' to merge with existing preferences instead.",
      operationId: 'updateUserPreferenceSet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreferenceSetSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update user preference set',
      tags: ['Users', 'Preferences'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(PreferenceSetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id/preferences/:id',
    describeRoute({
      description: 'Unsets the preference set for the user, removing it entirely.',
      operationId: 'deleteUserPreferenceSet',
      responses: { '204': { description: 'No Content' } },
      summary: 'Delete user preference set',
      tags: ['Users', 'Preferences'],
    }),
    validator(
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
    describeRoute({
      description:
        'Add subscriptions for all objects in a single collection. If a subscription for an object in the collection already exists, it will be updated. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `recipient` field.',
      operationId: 'bulkAddSubscriptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkOperationSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Bulk add subscriptions',
      tags: ['Objects', 'Subscriptions', 'Bulk operations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(BulkUpsertSubscriptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:user_id/preference_center/signed_url',
    describeRoute({
      description:
        'Generates a signed preference center URL and token for the given user in the current environment.',
      operationId: 'generatePreferenceCenterSignedUrl',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreferenceCenterSignedUrlResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create preference center signed URL',
      tags: ['Users', 'Preference center'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
