import { Elysia, t } from 'elysia'
import {
  AWSSNSPushChannelDataDevicesOnlySchema,
  AWSSNSPushChannelDataFullSchema,
  AWSSNSPushChannelDataTargetARNsOnlySchema,
  ActivitySchema,
  AddAudienceMembersRequestSchema,
  AudienceMemberSchema,
  AudienceMemberRequestSchema,
  BatchMessagesInteractedRequestSchema,
  BatchMessagesStatusRequestSchema,
  BlockSchema,
  BulkCreateSchedulesRequestSchema,
  BulkDeleteObjectsRequestSchema,
  BulkDeleteSubscriptionsRequestSchema,
  BulkDeleteUsersRequestSchema,
  BulkIdentifyUsersRequestSchema,
  BulkOperationSchema,
  BulkPreferenceSetRequestSchema,
  BulkSetObjectRequestSchema,
  BulkSetObjectsRequestSchema,
  BulkSetTenantsRequestSchema,
  BulkSetUserPreferencesRequestSchema,
  BulkUpdateMessagesForChannelRequestSchema,
  BulkUpsertSubscriptionsRequestSchema,
  CancelRequestSchema,
  CancelWorkflowRequestSchema,
  ChannelDataSchema,
  ChannelDataRequestSchema,
  ChannelsForMsTeamsProviderResponseSchema,
  ChannelsForSlackProviderResponseSchema,
  ConditionSchema,
  CreateSchedulesRequestSchema,
  DeleteSchedulesRequestSchema,
  DeleteSubscriptionsRequestSchema,
  DiscordChannelConnectionSchema,
  DiscordChannelDataSchema,
  DiscordIncomingWebhookConnectionSchema,
  GuideActionResponseSchema,
  GuideArchivedRequestSchema,
  GuideInteractedRequestSchema,
  GuideResetRequestSchema,
  GuideSeenRequestSchema,
  GuideUnarchivedRequestSchema,
  GuidesResponseSchema,
  IdentifyUserRequestSchema,
  InAppFeedItemSchema,
  InlineChannelDataRequestSchema,
  InlineIdentifyObjectRequestSchema,
  InlineIdentifyUserRequestSchema,
  InlinePreferenceSetRequestSchema,
  InlineTenantRequestSchema,
  ListActivitiesResponseSchema,
  ListAudienceMembersResponseSchema,
  ListMessageDeliveryLogsResponseSchema,
  ListMessageEventsResponseSchema,
  ListMessagesResponseSchema,
  ListObjectsResponseSchema,
  ListSchedulesResponseSchema,
  ListSubscriptionsResponseSchema,
  ListTenantsResponseSchema,
  ListUsersResponseSchema,
  ListWorkflowRecipientRunsResponseSchema,
  MergeUserRequestSchema,
  MessageSchema,
  MessageChatContentSchema,
  MessageContentsSchema,
  MessageDeliveryLogSchema,
  MessageDeliveryLogRequestSchema,
  MessageDeliveryLogResponseSchema,
  MessageEmailContentSchema,
  MessageEventSchema,
  MessageInAppFeedButtonSetBlockSchema,
  MessageInAppFeedContentSchema,
  MessageInAppFeedContentBlockSchema,
  MessageInteractedRequestSchema,
  MessagePushContentSchema,
  MessageSmsContentSchema,
  MsTeamsAuthCheckResponseSchema,
  MsTeamsChannelDataSchema,
  MsTeamsIncomingWebhookConnectionSchema,
  MsTeamsTokenConnectionSchema,
  NotifyRequestSchema,
  NotifyResponseSchema,
  ObjectSchema,
  ObjectReferenceSchema,
  OneSignalChannelDataPlayerIdsOnlySchema,
  PageInfoSchema,
  PreferenceCenterBrandingConfigSchema,
  PreferenceCenterConfigDataSchema,
  PreferenceCenterConfigRowSchema,
  PreferenceCenterConfigWithMetadataSchema,
  PreferenceCenterSignedUrlResponseSchema,
  PreferenceSetSchema,
  PreferenceSetChannelSettingSchema,
  PreferenceSetChannelTypeSettingSchema,
  PreferenceSetChannelTypesSchema,
  PreferenceSetChannelsSchema,
  PreferenceSetCommercialSubscribedSettingSchema,
  PreferenceSetRequestSchema,
  PreferenceSetWorkflowCategorySettingSchema,
  PushChannelDataDevicesOnlySchema,
  PushChannelDataFullSchema,
  PushChannelDataTokensOnlySchema,
  RecipientSchema,
  RecipientReferenceSchema,
  RecipientRequestSchema,
  RemoveAudienceMembersRequestSchema,
  ScheduleSchema,
  ScheduleRepeatRuleSchema,
  SchedulesResponseSchema,
  SetObjectRequestSchema,
  SetTenantRequestSchema,
  SetTenantResponseSchema,
  SlackAuthCheckResponseSchema,
  SlackChannelDataSchema,
  SlackIncomingWebhookConnectionSchema,
  SlackTokenConnectionSchema,
  SubscriptionSchema,
  SubscriptionsResponseSchema,
  TeamsForMsTeamsProviderResponseSchema,
  TenantSchema,
  TenantRequestSchema,
  TriggerWorkflowRequestSchema,
  TriggerWorkflowResponseSchema,
  UpdateSchedulesRequestSchema,
  UpsertSubscriptionsRequestSchema,
  UserSchema,
  UserInAppFeedResponseSchema,
  UserInAppFeedSettingsResponseSchema,
  WorkflowRecipientRunSchema,
  WorkflowRecipientRunDetailSchema,
  WorkflowRecipientRunEventSchema,
  WorkflowRecipientRunTriggerSourceSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AWSSNSPushChannelDataDevicesOnly: AWSSNSPushChannelDataDevicesOnlySchema,
    AWSSNSPushChannelDataFull: AWSSNSPushChannelDataFullSchema,
    AWSSNSPushChannelDataTargetARNsOnly: AWSSNSPushChannelDataTargetARNsOnlySchema,
    Activity: ActivitySchema,
    AddAudienceMembersRequest: AddAudienceMembersRequestSchema,
    AudienceMember: AudienceMemberSchema,
    AudienceMemberRequest: AudienceMemberRequestSchema,
    BatchMessagesInteractedRequest: BatchMessagesInteractedRequestSchema,
    BatchMessagesStatusRequest: BatchMessagesStatusRequestSchema,
    Block: BlockSchema,
    BulkCreateSchedulesRequest: BulkCreateSchedulesRequestSchema,
    BulkDeleteObjectsRequest: BulkDeleteObjectsRequestSchema,
    BulkDeleteSubscriptionsRequest: BulkDeleteSubscriptionsRequestSchema,
    BulkDeleteUsersRequest: BulkDeleteUsersRequestSchema,
    BulkIdentifyUsersRequest: BulkIdentifyUsersRequestSchema,
    BulkOperation: BulkOperationSchema,
    BulkPreferenceSetRequest: BulkPreferenceSetRequestSchema,
    BulkSetObjectRequest: BulkSetObjectRequestSchema,
    BulkSetObjectsRequest: BulkSetObjectsRequestSchema,
    BulkSetTenantsRequest: BulkSetTenantsRequestSchema,
    BulkSetUserPreferencesRequest: BulkSetUserPreferencesRequestSchema,
    BulkUpdateMessagesForChannelRequest: BulkUpdateMessagesForChannelRequestSchema,
    BulkUpsertSubscriptionsRequest: BulkUpsertSubscriptionsRequestSchema,
    CancelRequest: CancelRequestSchema,
    CancelWorkflowRequest: CancelWorkflowRequestSchema,
    ChannelData: ChannelDataSchema,
    ChannelDataRequest: ChannelDataRequestSchema,
    ChannelsForMsTeamsProviderResponse: ChannelsForMsTeamsProviderResponseSchema,
    ChannelsForSlackProviderResponse: ChannelsForSlackProviderResponseSchema,
    Condition: ConditionSchema,
    CreateSchedulesRequest: CreateSchedulesRequestSchema,
    DeleteSchedulesRequest: DeleteSchedulesRequestSchema,
    DeleteSubscriptionsRequest: DeleteSubscriptionsRequestSchema,
    DiscordChannelConnection: DiscordChannelConnectionSchema,
    DiscordChannelData: DiscordChannelDataSchema,
    DiscordIncomingWebhookConnection: DiscordIncomingWebhookConnectionSchema,
    GuideActionResponse: GuideActionResponseSchema,
    GuideArchivedRequest: GuideArchivedRequestSchema,
    GuideInteractedRequest: GuideInteractedRequestSchema,
    GuideResetRequest: GuideResetRequestSchema,
    GuideSeenRequest: GuideSeenRequestSchema,
    GuideUnarchivedRequest: GuideUnarchivedRequestSchema,
    GuidesResponse: GuidesResponseSchema,
    IdentifyUserRequest: IdentifyUserRequestSchema,
    InAppFeedItem: InAppFeedItemSchema,
    InlineChannelDataRequest: InlineChannelDataRequestSchema,
    InlineIdentifyObjectRequest: InlineIdentifyObjectRequestSchema,
    InlineIdentifyUserRequest: InlineIdentifyUserRequestSchema,
    InlinePreferenceSetRequest: InlinePreferenceSetRequestSchema,
    InlineTenantRequest: InlineTenantRequestSchema,
    ListActivitiesResponse: ListActivitiesResponseSchema,
    ListAudienceMembersResponse: ListAudienceMembersResponseSchema,
    ListMessageDeliveryLogsResponse: ListMessageDeliveryLogsResponseSchema,
    ListMessageEventsResponse: ListMessageEventsResponseSchema,
    ListMessagesResponse: ListMessagesResponseSchema,
    ListObjectsResponse: ListObjectsResponseSchema,
    ListSchedulesResponse: ListSchedulesResponseSchema,
    ListSubscriptionsResponse: ListSubscriptionsResponseSchema,
    ListTenantsResponse: ListTenantsResponseSchema,
    ListUsersResponse: ListUsersResponseSchema,
    ListWorkflowRecipientRunsResponse: ListWorkflowRecipientRunsResponseSchema,
    MergeUserRequest: MergeUserRequestSchema,
    Message: MessageSchema,
    MessageChatContent: MessageChatContentSchema,
    MessageContents: MessageContentsSchema,
    MessageDeliveryLog: MessageDeliveryLogSchema,
    MessageDeliveryLogRequest: MessageDeliveryLogRequestSchema,
    MessageDeliveryLogResponse: MessageDeliveryLogResponseSchema,
    MessageEmailContent: MessageEmailContentSchema,
    MessageEvent: MessageEventSchema,
    MessageInAppFeedButtonSetBlock: MessageInAppFeedButtonSetBlockSchema,
    MessageInAppFeedContent: MessageInAppFeedContentSchema,
    MessageInAppFeedContentBlock: MessageInAppFeedContentBlockSchema,
    MessageInteractedRequest: MessageInteractedRequestSchema,
    MessagePushContent: MessagePushContentSchema,
    MessageSmsContent: MessageSmsContentSchema,
    MsTeamsAuthCheckResponse: MsTeamsAuthCheckResponseSchema,
    MsTeamsChannelData: MsTeamsChannelDataSchema,
    MsTeamsIncomingWebhookConnection: MsTeamsIncomingWebhookConnectionSchema,
    MsTeamsTokenConnection: MsTeamsTokenConnectionSchema,
    NotifyRequest: NotifyRequestSchema,
    NotifyResponse: NotifyResponseSchema,
    Object: ObjectSchema,
    ObjectReference: ObjectReferenceSchema,
    OneSignalChannelDataPlayerIdsOnly: OneSignalChannelDataPlayerIdsOnlySchema,
    PageInfo: PageInfoSchema,
    PreferenceCenterBrandingConfig: PreferenceCenterBrandingConfigSchema,
    PreferenceCenterConfigData: PreferenceCenterConfigDataSchema,
    PreferenceCenterConfigRow: PreferenceCenterConfigRowSchema,
    PreferenceCenterConfigWithMetadata: PreferenceCenterConfigWithMetadataSchema,
    PreferenceCenterSignedUrlResponse: PreferenceCenterSignedUrlResponseSchema,
    PreferenceSet: PreferenceSetSchema,
    PreferenceSetChannelSetting: PreferenceSetChannelSettingSchema,
    PreferenceSetChannelTypeSetting: PreferenceSetChannelTypeSettingSchema,
    PreferenceSetChannelTypes: PreferenceSetChannelTypesSchema,
    PreferenceSetChannels: PreferenceSetChannelsSchema,
    PreferenceSetCommercialSubscribedSetting: PreferenceSetCommercialSubscribedSettingSchema,
    PreferenceSetRequest: PreferenceSetRequestSchema,
    PreferenceSetWorkflowCategorySetting: PreferenceSetWorkflowCategorySettingSchema,
    PushChannelDataDevicesOnly: PushChannelDataDevicesOnlySchema,
    PushChannelDataFull: PushChannelDataFullSchema,
    PushChannelDataTokensOnly: PushChannelDataTokensOnlySchema,
    Recipient: RecipientSchema,
    RecipientReference: RecipientReferenceSchema,
    RecipientRequest: RecipientRequestSchema,
    RemoveAudienceMembersRequest: RemoveAudienceMembersRequestSchema,
    Schedule: ScheduleSchema,
    ScheduleRepeatRule: ScheduleRepeatRuleSchema,
    SchedulesResponse: SchedulesResponseSchema,
    SetObjectRequest: SetObjectRequestSchema,
    SetTenantRequest: SetTenantRequestSchema,
    SetTenantResponse: SetTenantResponseSchema,
    SlackAuthCheckResponse: SlackAuthCheckResponseSchema,
    SlackChannelData: SlackChannelDataSchema,
    SlackIncomingWebhookConnection: SlackIncomingWebhookConnectionSchema,
    SlackTokenConnection: SlackTokenConnectionSchema,
    Subscription: SubscriptionSchema,
    SubscriptionsResponse: SubscriptionsResponseSchema,
    TeamsForMsTeamsProviderResponse: TeamsForMsTeamsProviderResponseSchema,
    Tenant: TenantSchema,
    TenantRequest: TenantRequestSchema,
    TriggerWorkflowRequest: TriggerWorkflowRequestSchema,
    TriggerWorkflowResponse: TriggerWorkflowResponseSchema,
    UpdateSchedulesRequest: UpdateSchedulesRequestSchema,
    UpsertSubscriptionsRequest: UpsertSubscriptionsRequestSchema,
    User: UserSchema,
    UserInAppFeedResponse: UserInAppFeedResponseSchema,
    UserInAppFeedSettingsResponse: UserInAppFeedSettingsResponseSchema,
    WorkflowRecipientRun: WorkflowRecipientRunSchema,
    WorkflowRecipientRunDetail: WorkflowRecipientRunDetailSchema,
    WorkflowRecipientRunEvent: WorkflowRecipientRunEventSchema,
    WorkflowRecipientRunTriggerSource: WorkflowRecipientRunTriggerSourceSchema,
  })
  .get('/v1/objects/:collection/:object_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getObjectParams,
    response: { 200: 'Object' },
    detail: {
      tags: ['Objects'],
      summary: 'Get an object',
      description:
        'Retrieves a specific object by its ID from the specified collection. Returns the object with all its properties.',
      operationId: 'getObject',
    },
  })
  .put('/v1/objects/:collection/:object_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.setObjectParams,
    body: 'SetObjectRequest',
    response: { 200: 'Object' },
    detail: {
      tags: ['Objects'],
      summary: 'Set an object',
      description:
        'Creates a new object or updates an existing one in the specified collection. This operation is used to identify objects with their properties, as well as optional preferences and channel data.',
      operationId: 'setObject',
    },
  })
  .delete('/v1/objects/:collection/:object_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteObjectParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects'],
      summary: 'Delete an object',
      description:
        'Permanently removes an object from the specified collection. This operation cannot be undone.',
      operationId: 'deleteObject',
    },
  })
  .put('/v1/users/:user_id/guides/messages/interacted', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.markUserGuideAsInteracted2Params,
    body: 'GuideInteractedRequest',
    response: { 200: 'GuideActionResponse' },
    detail: {
      tags: ['Guides', 'Users'],
      summary: 'Mark guide as interacted',
      description:
        'Records that a user has interacted with a guide, triggering any associated interacted events.',
      operationId: 'markUserGuideAsInteracted (2)',
    },
  })
  .post('/v1/integrations/census/custom-destination', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.processCensusRpcRequestBody,
    response: { 200: V1Model.processCensusRpcRequestResponse200 },
    detail: {
      tags: ['Integrations'],
      summary: 'Process a Census RPC request',
      description: 'Processes a Census custom destination RPC request.',
      operationId: 'processCensusRpcRequest',
    },
  })
  .get('/v1/users/:user_id/subscriptions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listSubscriptionsForUserParams,
    query: V1Model.listSubscriptionsForUserQuery,
    response: { 200: 'ListSubscriptionsResponse' },
    detail: {
      tags: ['Subscriptions', 'Users'],
      summary: 'List user subscriptions',
      description:
        'Retrieves a paginated list of subscriptions for a specific user, in descending order.',
      operationId: 'listSubscriptionsForUser',
    },
  })
  .post('/v1/workflows/:key/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cancelWorkflow2Params,
    body: 'CancelWorkflowRequest',
    response: { 204: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Cancel workflow',
      description:
        'When invoked for a workflow using a specific workflow key and cancellation key, will cancel any queued workflow runs associated with that key/cancellation key pair. Can optionally be provided one or more recipients to scope the request to.',
      operationId: 'cancelWorkflow (2)',
    },
  })
  .put('/v1/users/:user_id/guides/messages/archived', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.markUserGuideAsArchived2Params,
    body: 'GuideArchivedRequest',
    response: { 200: 'GuideActionResponse' },
    detail: {
      tags: ['Guides', 'Users'],
      summary: 'Mark guide as archived',
      description:
        'Records that a guide has been archived by a user, triggering any associated archived events.',
      operationId: 'markUserGuideAsArchived (2)',
    },
  })
  .delete('/v1/users/:user_id/guides/messages/archived', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.markUserGuideAsUnarchivedParams,
    body: 'GuideUnarchivedRequest',
    response: { 200: 'GuideActionResponse' },
    detail: {
      tags: ['Guides', 'Users'],
      summary: 'Mark guide as unarchived',
      description:
        'Records that a guide has been unarchived, triggering any associated unarchived events.',
      operationId: 'markUserGuideAsUnarchived',
    },
  })
  .put('/v1/users/:user_id/preferences/:id/channel_types', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PreferenceSet' },
    detail: {
      tags: ['Users', 'Preferences'],
      summary: 'Update channel types in preference set',
      description:
        'Updates the channel types in a specific user preference set. This operation is deprecated.',
      operationId: 'updateUserPreferenceChannelTypes',
    },
  })
  .put('/v1/objects/:collection/:object_id/preferences/:id/categories', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PreferenceSet' },
    detail: {
      tags: ['Objects', 'Preferences'],
      summary: 'Update categories in preference set',
      description: "Updates the category preferences for an object's preference set.",
      operationId: 'updateObjectPreferenceCategories',
    },
  })
  .get('/v1/messages', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listMessagesQuery,
    response: { 200: 'ListMessagesResponse' },
    detail: {
      tags: ['Messages'],
      summary: 'List messages',
      description: 'Returns a paginated list of messages for the current environment.',
      operationId: 'listMessages',
    },
  })
  .put('/v1/users/:user_id/preferences/:id/channel_types/:type', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PreferenceSet' },
    detail: {
      tags: ['Users', 'Preferences'],
      summary: 'Update channel type in preference set',
      description:
        'Updates a single channel type in a specific user preference set. This operation is deprecated.',
      operationId: 'updateUserPreferenceChannelType',
    },
  })
  .get('/v1/providers/ms-teams/:channel_id/channels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listChannelsForMsTeamsProviderParams,
    query: V1Model.listChannelsForMsTeamsProviderQuery,
    response: { 200: 'ChannelsForMsTeamsProviderResponse' },
    detail: {
      tags: ['Providers', 'Microsoft Teams'],
      summary: 'List channels',
      description:
        'List the Microsoft Teams channels within a team. By default, archived and private channels are excluded from the results.',
      operationId: 'listChannelsForMsTeamsProvider',
    },
  })
  .put('/v1/messages/:message_id/interacted', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.markMessageInteractedParams,
    body: 'MessageInteractedRequest',
    response: { 200: V1Model.markMessageInteractedResponse200 },
    detail: {
      tags: ['Messages'],
      summary: 'Mark message as interacted',
      description:
        'Marks a message as `interacted` with by the user. This can include any user action on the message, with optional metadata about the specific interaction. Cannot include more than 5 key-value pairs, must not contain nested data. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'markMessageInteracted',
    },
  })
  .get('/v1/messages/:message_id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listMessageEventsParams,
    query: V1Model.listMessageEventsQuery,
    response: { 200: 'ListMessageEventsResponse' },
    detail: {
      tags: ['Messages'],
      summary: 'List events',
      description: 'Returns a paginated list of events for the specified message.',
      operationId: 'listMessageEvents',
    },
  })
  .get('/v1/users/:user_id/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listMessagesForUserParams,
    query: V1Model.listMessagesForUserQuery,
    response: { 200: 'ListMessagesResponse' },
    detail: {
      tags: ['Messages', 'Users'],
      summary: 'List user messages',
      description:
        "Returns a paginated list of messages for a specific user. Messages are sorted with the most recent ones appearing first. Messages outside the account's retention window will not be included in the results.",
      operationId: 'listMessagesForUser',
    },
  })
  .put('/v1/providers/slack/:channel_id/revoke_access', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.slackProviderRevokeAccessParams,
    query: V1Model.slackProviderRevokeAccessQuery,
    response: {
      200: V1Model.slackProviderRevokeAccessResponse200,
      403: V1Model.slackProviderRevokeAccessResponse403,
    },
    detail: {
      tags: ['Providers', 'Slack'],
      summary: 'Revoke access',
      description: 'Revoke access for a Slack channel.',
      operationId: 'slackProviderRevokeAccess',
    },
  })
  .post('/v1/objects/:collection/bulk/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.bulkDeleteObjectsParams,
    body: 'BulkDeleteObjectsRequest',
    response: { 200: 'BulkOperation' },
    detail: {
      tags: ['Objects', 'Bulk operations'],
      summary: 'Bulk delete objects',
      description: 'Bulk deletes objects from the specified collection.',
      operationId: 'bulkDeleteObjects',
    },
  })
  .put('/v1/users/:user_id/preferences/:id/workflows', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PreferenceSet' },
    detail: {
      tags: ['Users', 'Preferences'],
      summary: 'Update workflows in preference set',
      description:
        'Updates the workflows in a specific user preference set. This operation is deprecated.',
      operationId: 'updateUserPreferenceWorkflows',
    },
  })
  .get('/v1/users/:user_id/guides/:channel_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listUserGuidesParams,
    query: V1Model.listUserGuidesQuery,
    response: { 200: 'GuidesResponse' },
    detail: {
      tags: ['Guides', 'Users'],
      summary: 'List guides',
      description: 'Returns a list of eligible in-app guides for a specific user and channel.',
      operationId: 'listUserGuides',
    },
  })
  .get('/v1/users/:user_id/schedules', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listUserSchedulesParams,
    query: V1Model.listUserSchedulesQuery,
    response: { 200: 'ListSchedulesResponse' },
    detail: {
      tags: ['Schedules', 'Users'],
      summary: 'List user schedules',
      description:
        'Returns a paginated list of schedules for a specific user, in descending order.',
      operationId: 'listUserSchedules',
    },
  })
  .put('/v1/objects/:collection/:object_id/preferences/:id/categories/:key', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PreferenceSet' },
    detail: {
      tags: ['Objects', 'Preferences'],
      summary: 'Update a category preference',
      description:
        "Updates a specific category preference for an object's preference set. Deprecated.",
      operationId: 'updateObjectPreferenceCategory',
    },
  })
  .put('/v1/users/:user_id/preferences/:id/categories/:key', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PreferenceSet' },
    detail: {
      tags: ['Users', 'Preferences'],
      summary: 'Update category in user preference set',
      description:
        'Updates a single category in a specific user preference set. This operation is deprecated.',
      operationId: 'updateUserPreferenceCategory',
    },
  })
  .get('/v1/messages/:message_id/content', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getMessageContentsParams,
    response: { 200: 'MessageContents' },
    detail: {
      tags: ['Messages'],
      summary: 'Get message content',
      description:
        'Returns the fully rendered contents of a message, where the response depends on which channel the message was sent through.',
      operationId: 'getMessageContents',
    },
  })
  .get('/v1/providers/ms-teams/:channel_id/auth_check', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.msTeamsProviderAuthCheckParams,
    query: V1Model.msTeamsProviderAuthCheckQuery,
    response: { 200: 'MsTeamsAuthCheckResponse' },
    detail: {
      tags: ['Providers', 'Microsoft Teams'],
      summary: 'Check auth',
      description:
        'Check if a connection to Microsoft Teams has been authorized for a given Microsoft Teams tenant object.',
      operationId: 'msTeamsProviderAuthCheck',
    },
  })
  .put('/v1/providers/ms-teams/:channel_id/revoke_access', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.msTeamsProviderRevokeAccessParams,
    query: V1Model.msTeamsProviderRevokeAccessQuery,
    response: {
      200: V1Model.msTeamsProviderRevokeAccessResponse200,
      403: V1Model.msTeamsProviderRevokeAccessResponse403,
    },
    detail: {
      tags: ['Providers', 'Microsoft Teams'],
      summary: 'Revoke access',
      description: 'Remove a Microsoft Entra tenant ID from a Microsoft Teams tenant object.',
      operationId: 'msTeamsProviderRevokeAccess',
    },
  })
  .get('/v1/users/:user_id/feeds/:id/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getUserInAppFeedSettingsParams,
    response: { 200: 'UserInAppFeedSettingsResponse' },
    detail: {
      tags: ['Feeds', 'Users'],
      summary: 'Get feed settings',
      description: 'Returns the feed settings for a user.',
      operationId: 'getUserInAppFeedSettings',
    },
  })
  .put('/v1/users/:user_id/guides/engagements/reset', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.resetUserGuideEngagementParams,
    body: 'GuideResetRequest',
    response: { 200: 'GuideActionResponse' },
    detail: {
      tags: ['Guides', 'Users'],
      summary: 'Reset guide engagement',
      description:
        "Resets the engagement state of a guide for a user, removing the guide's engagement log entry so the next interaction creates a fresh engagement.",
      operationId: 'resetUserGuideEngagement',
    },
  })
  .get('/v1/objects/:collection/:object_id/preferences', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.listObjectPreferenceSetsParams,
    response: { 200: V1Model.listObjectPreferenceSetsResponse200 },
    detail: {
      tags: ['Objects', 'Preferences'],
      summary: 'List preference sets',
      description: 'Returns a paginated list of preference sets for the specified object.',
      operationId: 'listObjectPreferenceSets',
    },
  })
  .get('/v1/messages/:message_id/activities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listMessageActivitiesParams,
    query: V1Model.listMessageActivitiesQuery,
    response: { 200: 'ListActivitiesResponse' },
    detail: {
      tags: ['Messages'],
      summary: 'List activities',
      description: 'Returns a paginated list of activities for the specified message.',
      operationId: 'listMessageActivities',
    },
  })
  .get('/v1/tenants', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listTenantsQuery,
    response: { 200: 'ListTenantsResponse' },
    detail: {
      tags: ['Tenants'],
      summary: 'List tenants',
      description: 'List tenants for the current environment.',
      operationId: 'listTenants',
    },
  })
  .put('/v1/objects/:collection/:object_id/preferences/:id/workflows', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PreferenceSet' },
    detail: {
      tags: ['Objects', 'Preferences'],
      summary: 'Update workflows in preference set',
      description: "Updates the workflow preferences for an object's preference set.",
      operationId: 'updateObjectPreferenceWorkflows',
    },
  })
  .get('/v1/objects/:collection/:object_id/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listMessagesForObjectParams,
    query: V1Model.listMessagesForObjectQuery,
    response: { 200: 'ListMessagesResponse' },
    detail: {
      tags: ['Messages', 'Objects'],
      summary: 'List messages',
      description:
        'Returns a paginated list of messages for a specific object in the given collection. Allows filtering by message status and provides various sorting options.',
      operationId: 'listMessagesForObject',
    },
  })
  .post('/v1/notify', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotifyRequest',
    response: { 200: 'NotifyResponse' },
    detail: {
      tags: ['Workflow Triggers'],
      summary: 'Trigger workflow',
      description: 'Triggers a workflow with the given key, actor, recipients, and optional data.',
      operationId: 'triggerWorkflow (2)',
    },
  })
  .post('/v1/messages/batch/archived', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchMessagesStatusRequest',
    response: { 200: V1Model.batchMarkMessagesAsArchivedResponse200 },
    detail: {
      tags: ['Messages'],
      summary: 'Mark messages as archived',
      description:
        'Marks the given messages as archived. Archived messages are hidden from the default message list in the feed but can still be accessed and unarchived later.',
      operationId: 'batchMarkMessagesAsArchived',
    },
  })
  .get('/v1/users/:user_id/feeds/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listUserInAppFeedItemsParams,
    query: V1Model.listUserInAppFeedItemsQuery,
    response: { 200: 'UserInAppFeedResponse' },
    detail: {
      tags: ['Feeds', 'Users'],
      summary: 'List feed items',
      description:
        'Returns a paginated list of feed items for a user in reverse chronological order, including metadata about the feed. If the user has not yet been identified within Knock, an empty feed will be returned.\n\nYou can customize the response using [response filters](/integrations/in-app/knock#customizing-api-response-content) to exclude or only include specific properties on your resources.\n\n**Notes:**\n* When making this call from a client-side environment, use your publishable key along with a user token.\n* This endpoint’s rate limit is always scoped per-user and per-environment. This is true even for requests made without a signed user token.\n* Any [attachments](/integrations/email/attachments) present in trigger data are automatically excluded from both the `data` and `activities` fields of `UserInAppFeedResponse`.\n',
      operationId: 'listUserInAppFeedItems',
    },
  })
  .post('/v1/messages/batch/unarchived', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchMessagesStatusRequest',
    response: { 200: V1Model.batchMarkMessagesAsUnarchivedResponse200 },
    detail: {
      tags: ['Messages'],
      summary: 'Mark messages as unarchived',
      description:
        'Marks the given messages as unarchived. This reverses the `archived` state. Archived messages are hidden from the default message list in the feed but can still be accessed and unarchived later.',
      operationId: 'batchMarkMessagesAsUnarchived',
    },
  })
  .get('/v1/providers/ms-teams/:channel_id/teams', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listTeamsForMsTeamsProviderParams,
    query: V1Model.listTeamsForMsTeamsProviderQuery,
    response: { 200: 'TeamsForMsTeamsProviderResponse' },
    detail: {
      tags: ['Providers', 'Microsoft Teams'],
      summary: 'List teams',
      description:
        'Get a list of teams belonging to the Microsoft Entra tenant. By default, archived and private channels are excluded from the results.',
      operationId: 'listTeamsForMsTeamsProvider',
    },
  })
  .post('/v1/users/:user_id/merge', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.mergeUserParams,
    body: 'MergeUserRequest',
    response: { 200: 'User' },
    detail: {
      tags: ['Users'],
      summary: 'Merge users',
      description:
        'Merge two users together, where the user specified with the `from_user_id` param will be merged into the user specified by `user_id`.',
      operationId: 'mergeUser',
    },
  })
  .post('/v1/objects/:collection/bulk/subscriptions/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.bulkDeleteSubscriptionsParams,
    body: 'BulkDeleteSubscriptionsRequest',
    response: { 200: 'BulkOperation' },
    detail: {
      tags: ['Objects', 'Subscriptions', 'Bulk operations'],
      summary: 'Bulk delete subscriptions',
      description:
        "Delete subscriptions for many objects in a single collection type. If a subscription for an object in the collection doesn't exist, it will be skipped.",
      operationId: 'bulkDeleteSubscriptions',
    },
  })
  .put('/v1/users/:user_id/preferences/:id/categories', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PreferenceSet' },
    detail: {
      tags: ['Users', 'Preferences'],
      summary: 'Update categories in user preference set',
      description:
        'Updates the categories in a specific user preference set. This operation is deprecated.',
      operationId: 'updateUserPreferenceCategories',
    },
  })
  .get('/v1/objects/:collection', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listObjectsParams,
    query: V1Model.listObjectsQuery,
    response: { 200: 'ListObjectsResponse' },
    detail: {
      tags: ['Objects'],
      summary: 'List objects in a collection',
      description:
        'Returns a paginated list of objects from the specified collection. Optionally includes preference data for the objects.',
      operationId: 'listObjects',
    },
  })
  .get('/v1/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listUsersQuery,
    response: { 200: 'ListUsersResponse' },
    detail: {
      tags: ['Users'],
      summary: 'List users',
      description:
        'Retrieve a paginated list of users in the environment. Defaults to 50 users per page.',
      operationId: 'listUsers',
    },
  })
  .get('/v1/workflow_recipient_runs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getWorkflowRecipientRunParams,
    response: { 200: 'WorkflowRecipientRunDetail' },
    detail: {
      tags: ['Workflow recipient runs'],
      summary: 'Get a workflow recipient run',
      description: 'Returns a single workflow recipient run with its associated events.',
      operationId: 'getWorkflowRecipientRun',
    },
  })
  .put('/v1/messages/:message_id/seen', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.markMessageSeenParams,
    response: { 200: V1Model.markMessageSeenResponse200 },
    detail: {
      tags: ['Messages'],
      summary: 'Mark message as seen',
      description:
        'Marks a message as `seen`. This indicates that the user has viewed the message in their feed or inbox. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'markMessageSeen',
    },
  })
  .delete('/v1/messages/:message_id/seen', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.markMessageUnseen2Params,
    response: { 200: V1Model.markMessageUnseen2Response200 },
    detail: {
      tags: ['Messages'],
      summary: 'Mark message as unseen',
      description:
        'Marks a message as `unseen`. This reverses the `seen` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'markMessageUnseen (2)',
    },
  })
  .get('/v1/providers/slack/:channel_id/auth_check', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.slackProviderAuthCheckParams,
    query: V1Model.slackProviderAuthCheckQuery,
    response: { 200: 'SlackAuthCheckResponse' },
    detail: {
      tags: ['Providers', 'Slack'],
      summary: 'Check auth',
      description: 'Check if a Slack channel is authenticated.',
      operationId: 'slackProviderAuthCheck',
    },
  })
  .post('/v1/users/bulk/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkDeleteUsersRequest',
    response: { 200: 'BulkOperation' },
    detail: {
      tags: ['Users', 'Bulk operations'],
      summary: 'Bulk delete users',
      description: 'Permanently deletes up to 1,000 users at a time.',
      operationId: 'bulkDeleteUsers',
    },
  })
  .post('/v1/notify/cancel', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CancelRequest',
    response: { 204: t.Void() },
    detail: {
      tags: ['Workflow Triggers'],
      summary: 'Cancel workflow',
      description: 'Cancels a previously triggered workflow using the provided cancellation key.',
      operationId: 'cancelWorkflow',
    },
  })
  .put('/v1/objects/:collection/:object_id/preferences/:id/channel_types/:type', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PreferenceSet' },
    detail: {
      tags: ['Objects', 'Preferences'],
      summary: 'Update a channel type preference',
      description: "Updates a specific channel type preference for an object's preference set.",
      operationId: 'updateObjectPreferenceChannelType',
    },
  })
  .put('/v1/objects/:collection/:object_id/preferences/:id/channel_types', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PreferenceSet' },
    detail: {
      tags: ['Objects', 'Preferences'],
      summary: 'Update channel types in preference set',
      description: "Updates the channel type preferences for an object's preference set.",
      operationId: 'updateObjectPreferenceChannelTypes',
    },
  })
  .post('/v1/users/bulk/identify', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkIdentifyUsersRequest',
    response: { 200: 'BulkOperation' },
    detail: {
      tags: ['Users', 'Bulk operations'],
      summary: 'Bulk identify users',
      description:
        'Identifies multiple users in a single operation. Allows creating or updating up to 1,000 users in a single batch with various properties, preferences, and channel data.',
      operationId: 'bulkIdentifyUsers',
    },
  })
  .post('/v1/tenants/bulk/set', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkSetTenantsRequest',
    response: { 200: 'BulkOperation' },
    detail: {
      tags: ['Tenants', 'Bulk operations'],
      summary: 'Bulk set tenants',
      description: 'Set or update up to 1,000 tenants in a single operation.',
      operationId: 'bulkSetTenants',
    },
  })
  .get('/v1/audiences/:key/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.listAudienceMembersParams,
    response: { 200: 'ListAudienceMembersResponse' },
    detail: {
      tags: ['Audiences'],
      summary: 'List members',
      description: 'Returns a paginated list of members for the specified audience.',
      operationId: 'listAudienceMembers',
    },
  })
  .post('/v1/audiences/:key/members', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.addAudienceMembersParams,
    query: V1Model.addAudienceMembersQuery,
    body: 'AddAudienceMembersRequest',
    response: { 204: t.Void() },
    detail: {
      tags: ['Audiences'],
      summary: 'Add members',
      description: 'Adds one or more members to the specified audience.',
      operationId: 'addAudienceMembers',
    },
  })
  .delete('/v1/audiences/:key/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.removeAudienceMembersParams,
    body: 'RemoveAudienceMembersRequest',
    response: { 204: t.Void() },
    detail: {
      tags: ['Audiences'],
      summary: 'Remove members',
      description: 'Removes one or more members from the specified audience.',
      operationId: 'removeAudienceMembers',
    },
  })
  .put('/v1/messages/:message_id/archived', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.archiveMessageParams,
    response: { 200: V1Model.archiveMessageResponse200 },
    detail: {
      tags: ['Messages'],
      summary: 'Archive message',
      description:
        'Archives a message for the user. Archived messages are hidden from the default message list in the feed but can still be accessed and unarchived later.',
      operationId: 'archiveMessage',
    },
  })
  .delete('/v1/messages/:message_id/archived', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.unarchiveMessage2Params,
    response: { 200: V1Model.unarchiveMessage2Response200 },
    detail: {
      tags: ['Messages'],
      summary: 'Unarchive message',
      description:
        'Removes a message from the archived state, making it visible in the default message list in the feed again.',
      operationId: 'unarchiveMessage (2)',
    },
  })
  .post('/v1/workflows/:key/trigger', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.triggerWorkflowParams,
    body: 'TriggerWorkflowRequest',
    response: { 200: 'TriggerWorkflowResponse' },
    detail: {
      tags: ['Workflows'],
      summary: 'Trigger workflow',
      description:
        'Trigger a workflow (specified by the key) to run for the given recipients, using the parameters provided. Returns an identifier for the workflow run request. All workflow runs are executed asynchronously. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `actor`, `recipient`, and `tenant` fields.',
      operationId: 'triggerWorkflow',
    },
  })
  .put('/v1/users/:user_id/guides/messages/:message_id/archived', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.markUserGuideAsArchivedParams,
    body: 'GuideArchivedRequest',
    response: { 200: 'GuideActionResponse' },
    detail: {
      tags: ['Guides', 'Users'],
      summary: 'Mark guide as archived',
      description:
        'Records that a guide has been archived by a user, triggering any associated archived events.',
      operationId: 'markUserGuideAsArchived',
    },
  })
  .post('/v1/tenants/bulk/delete', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.bulkDeleteTenantsQuery,
    response: { 200: 'BulkOperation' },
    detail: {
      tags: ['Tenants', 'Bulk operations'],
      summary: 'Bulk delete tenants',
      description:
        'Delete up to 1,000 tenants at a time in a single operation. This operation cannot be undone.',
      operationId: 'bulkDeleteTenants',
    },
  })
  .delete('/v1/messages/:message_id/unread', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.markMessageUnread2Params,
    response: { 200: V1Model.markMessageUnread2Response200 },
    detail: {
      tags: ['Messages'],
      summary: 'Mark message as unread',
      description:
        'Marks a message as `unread`. This reverses the `read` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'markMessageUnread (2)',
    },
  })
  .get('/v1/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getUserParams,
    response: { 200: 'User' },
    detail: {
      tags: ['Users'],
      summary: 'Get user',
      description: 'Retrieve a specific user by their ID.',
      operationId: 'getUser',
    },
  })
  .put('/v1/users/:user_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.identifyUserParams,
    body: 'IdentifyUserRequest',
    response: { 200: 'User' },
    detail: {
      tags: ['Users'],
      summary: 'Identify user',
      description:
        'Create or update a user with the provided identification data. When you identify an existing user, the system merges the properties you specify with what is currently set on the user, updating only the fields included in your requests.',
      operationId: 'identifyUser',
    },
  })
  .delete('/v1/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteUserParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Delete user',
      description: 'Permanently delete a user and all associated data.',
      operationId: 'deleteUser',
    },
  })
  .post('/v1/messages/batch/interacted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchMessagesInteractedRequest',
    response: { 200: V1Model.batchMarkMessagesAsInteractedResponse200 },
    detail: {
      tags: ['Messages'],
      summary: 'Mark messages as interacted',
      description:
        'Marks the given messages as interacted with by the user. This can include any user action on the message, with optional metadata about the specific interaction. Cannot include more than 5 key-value pairs, must not contain nested data. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'batchMarkMessagesAsInteracted',
    },
  })
  .get('/v1/tenants/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTenantParams,
    query: V1Model.getTenantQuery,
    response: { 200: 'Tenant' },
    detail: {
      tags: ['Tenants'],
      summary: 'Get a tenant',
      description: 'Get a tenant by ID.',
      operationId: 'getTenant',
    },
  })
  .put('/v1/tenants/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.setTenantParams,
    query: V1Model.setTenantQuery,
    body: 'SetTenantRequest',
    response: { 200: 'SetTenantResponse' },
    detail: {
      tags: ['Tenants'],
      summary: 'Set a tenant',
      description:
        'Sets a tenant within an environment, performing an upsert operation. Any existing properties will be merged with the incoming properties.',
      operationId: 'setTenant',
    },
  })
  .delete('/v1/tenants/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteTenantParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Tenants'],
      summary: 'Delete a tenant',
      description: 'Delete a tenant and all associated data. This operation cannot be undone.',
      operationId: 'deleteTenant',
    },
  })
  .put('/v1/users/:user_id/guides/messages/seen', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.markUserGuideAsSeen2Params,
    body: 'GuideSeenRequest',
    response: { 200: 'GuideActionResponse' },
    detail: {
      tags: ['Guides', 'Users'],
      summary: 'Mark guide as seen',
      description:
        'Records that a guide has been seen by a user, triggering any associated seen events.',
      operationId: 'markUserGuideAsSeen (2)',
    },
  })
  .delete('/v1/messages/:message_id/unseen', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.markMessageUnseenParams,
    response: { 200: V1Model.markMessageUnseenResponse200 },
    detail: {
      tags: ['Messages'],
      summary: 'Mark message as unseen',
      description:
        'Marks a message as `unseen`. This reverses the `seen` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'markMessageUnseen',
    },
  })
  .get('/v1/objects/:collection/:object_id/subscriptions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listSubscriptionsForObjectParams,
    query: V1Model.listSubscriptionsForObjectQuery,
    response: { 200: 'ListSubscriptionsResponse' },
    detail: {
      tags: ['Subscriptions', 'Objects'],
      summary: 'List subscriptions',
      description:
        'List subscriptions for an object. Either list the recipients that subscribe to the provided object, or list the objects that the provided object is subscribed to. Determined by the `mode` query parameter.',
      operationId: 'listSubscriptionsForObject',
    },
  })
  .post('/v1/objects/:collection/:object_id/subscriptions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.addSubscriptionsForObjectParams,
    body: 'UpsertSubscriptionsRequest',
    response: { 200: 'SubscriptionsResponse' },
    detail: {
      tags: ['Subscriptions', 'Objects'],
      summary: 'Add subscriptions',
      description:
        'Add subscriptions for an object. If a subscription already exists, it will be updated. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `recipient`.',
      operationId: 'addSubscriptionsForObject',
    },
  })
  .delete('/v1/objects/:collection/:object_id/subscriptions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteSubscriptionsForObjectParams,
    body: 'DeleteSubscriptionsRequest',
    response: { 200: 'SubscriptionsResponse' },
    detail: {
      tags: ['Subscriptions', 'Objects'],
      summary: 'Delete subscriptions',
      description:
        'Delete subscriptions for the specified recipients from an object. Returns the list of deleted subscriptions.',
      operationId: 'deleteSubscriptionsForObject',
    },
  })
  .put('/v1/objects/:collection/:object_id/preferences/:id/workflows/:key', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PreferenceSet' },
    detail: {
      tags: ['Objects', 'Preferences'],
      summary: 'Update a workflow preference',
      description: "Updates a specific workflow preference for an object's preference set.",
      operationId: 'updateObjectPreferenceWorkflow',
    },
  })
  .put('/v1/messages/:message_id/read', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.markMessageReadParams,
    response: { 200: V1Model.markMessageReadResponse200 },
    detail: {
      tags: ['Messages'],
      summary: 'Mark message as read',
      description:
        'Marks a message as `read`. This indicates that the user has read the message content. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'markMessageRead',
    },
  })
  .delete('/v1/messages/:message_id/read', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.markMessageUnreadParams,
    response: { 200: V1Model.markMessageUnreadResponse200 },
    detail: {
      tags: ['Messages'],
      summary: 'Mark message as unread',
      description:
        'Marks a message as `unread`. This reverses the `read` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'markMessageUnread',
    },
  })
  .get('/v1/users/:user_id/preference_center/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPreferenceCenterConfigParams,
    response: { 200: 'PreferenceCenterConfigWithMetadata' },
    detail: {
      tags: ['Users', 'Preference center'],
      summary: 'Get preference center config',
      description:
        'Returns the preference center config with environment metadata for the given user.',
      operationId: 'getPreferenceCenterConfig',
    },
  })
  .get('/v1/users/:user_id/channel_data/:channel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getUserChannelDataParams,
    response: { 200: 'ChannelData' },
    detail: {
      tags: ['Channel data', 'Users'],
      summary: 'Get channel data',
      description: 'Retrieves the channel data for a specific user and channel ID.',
      operationId: 'getUserChannelData',
    },
  })
  .put('/v1/users/:user_id/channel_data/:channel_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.setUserChannelDataParams,
    body: 'ChannelDataRequest',
    response: { 200: 'ChannelData' },
    detail: {
      tags: ['Channel data', 'Users'],
      summary: 'Set channel data',
      description:
        'Updates or creates channel data for a specific user and channel ID. If no user exists in the current environment for the given `user_id`, Knock will create the user entry as part of this request.',
      operationId: 'setUserChannelData',
    },
  })
  .delete('/v1/users/:user_id/channel_data/:channel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.unsetUserChannelDataParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Channel data', 'Users'],
      summary: 'Unset channel data',
      description: 'Deletes channel data for a specific user and channel ID.',
      operationId: 'unsetUserChannelData',
    },
  })
  .put('/v1/users/:user_id/preferences/:id/workflows/:key', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PreferenceSet' },
    detail: {
      tags: ['Users', 'Preferences'],
      summary: 'Update workflow in user preference set',
      description:
        'Updates a single workflow in a specific user preference set. This operation is deprecated.',
      operationId: 'updateUserPreferenceWorkflow',
    },
  })
  .get('/v1/schedules', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listSchedulesQuery,
    response: { 200: 'ListSchedulesResponse' },
    detail: {
      tags: ['Schedules'],
      summary: 'List schedules',
      description:
        'Returns a paginated list of schedules for the current environment, filtered by workflow and optionally by recipients and tenant.',
      operationId: 'listSchedules',
    },
  })
  .put('/v1/schedules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateSchedulesRequest',
    response: { 200: 'SchedulesResponse' },
    detail: {
      tags: ['Schedules'],
      summary: 'Update schedules',
      description:
        'Updates one or more existing schedules with new timing, data, or other properties. All specified schedule IDs will be updated with the same values. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `actor`, `recipient`, and `tenant` fields.',
      operationId: 'updateSchedules',
    },
  })
  .post('/v1/schedules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateSchedulesRequest',
    response: { 200: 'SchedulesResponse' },
    detail: {
      tags: ['Schedules'],
      summary: 'Create schedules',
      description:
        'Creates one or more schedules for a workflow with the specified recipients, timing, and data. Schedules can be one-time or recurring. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `actor`, `recipient`, and `tenant` fields.',
      operationId: 'createSchedules',
    },
  })
  .delete('/v1/schedules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteSchedulesRequest',
    response: { 200: 'SchedulesResponse' },
    detail: {
      tags: ['Schedules'],
      summary: 'Delete schedules',
      description:
        'Permanently deletes one or more schedules identified by the provided schedule IDs. This operation cannot be undone.',
      operationId: 'deleteSchedules',
    },
  })
  .get('/v1/objects/:collection/:object_id/preferences/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getObjectPreferenceSetParams,
    response: { 200: 'PreferenceSet' },
    detail: {
      tags: ['Objects', 'Preferences'],
      summary: 'Get object preference set',
      description: 'Returns the preference set for the specified object and preference set `id`.',
      operationId: 'getObjectPreferenceSet',
    },
  })
  .put('/v1/objects/:collection/:object_id/preferences/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateObjectPreferenceSetParams,
    body: 'PreferenceSetRequest',
    response: { 200: 'PreferenceSet' },
    detail: {
      tags: ['Objects', 'Preferences'],
      summary: 'Update a preference set',
      description:
        "Sets preferences within the given preference set. By default, this is a destructive operation and will replace any existing preferences with the preferences given. Use '__persistence_strategy': 'merge' to merge with existing preferences instead. If no object exists in the current environment for the given `:collection` and `:object_id`, Knock will create the object as part of this request. The preference set `:id` can be either `default` or a `tenant.id`. Learn more about [per-tenant preferences](/preferences/tenant-preferences).",
      operationId: 'updateObjectPreferenceSet',
    },
  })
  .delete('/v1/objects/:collection/:object_id/preferences/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteObjectPreferenceSetParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Preferences'],
      summary: 'Delete object preference set',
      description: 'Unsets the preference set for the object, removing it entirely.',
      operationId: 'deleteObjectPreferenceSet',
    },
  })
  .put('/v1/users/:user_id/guides/messages/:message_id/seen', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.markUserGuideAsSeenParams,
    body: 'GuideSeenRequest',
    response: { 200: 'GuideActionResponse' },
    detail: {
      tags: ['Guides', 'Users'],
      summary: 'Mark guide as seen',
      description:
        'Records that a guide has been seen by a user, triggering any associated seen events.',
      operationId: 'markUserGuideAsSeen',
    },
  })
  .post('/v1/objects/:collection/bulk/set', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.bulkSetObjectsParams,
    body: 'BulkSetObjectsRequest',
    response: { 200: 'BulkOperation' },
    detail: {
      tags: ['Objects', 'Bulk operations'],
      summary: 'Bulk set objects',
      description: 'Bulk sets up to 1,000 objects at a time in the specified collection.',
      operationId: 'bulkSetObjects',
    },
  })
  .post('/v1/integrations/hightouch/embedded-destination', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.processHightouchRpcRequestBody,
    response: { 200: V1Model.processHightouchRpcRequestResponse200 },
    detail: {
      tags: ['Integrations'],
      summary: 'Process a Hightouch RPC request',
      description: 'Processes a Hightouch embedded destination RPC request.',
      operationId: 'processHightouchRpcRequest',
    },
  })
  .post('/v1/messages/batch/unseen', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchMessagesStatusRequest',
    response: { 200: V1Model.batchMarkMessagesAsUnseenResponse200 },
    detail: {
      tags: ['Messages'],
      summary: 'Mark messages as unseen',
      description:
        'Marks the given messages as `unseen`. This reverses the `seen` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'batchMarkMessagesAsUnseen',
    },
  })
  .get('/v1/objects/:collection/:object_id/schedules', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listObjectSchedulesParams,
    query: V1Model.listObjectSchedulesQuery,
    response: { 200: 'ListSchedulesResponse' },
    detail: {
      tags: ['Schedules', 'Objects'],
      summary: 'List object schedules',
      description: 'Returns a paginated list of schedules for an object.',
      operationId: 'listObjectSchedules',
    },
  })
  .post('/v1/schedules/bulk/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkCreateSchedulesRequest',
    response: { 200: 'BulkOperation' },
    detail: {
      tags: ['Objects', 'Bulk operations'],
      summary: 'Create schedules in bulk',
      description:
        'Bulk creates up to 1,000 schedules at a time. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `actor`, `recipient`, and `tenant` fields.',
      operationId: 'bulkCreateSchedules',
    },
  })
  .get('/v1/objects/:collection/:object_id/channel_data/:channel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getObjectChannelDataParams,
    response: { 200: 'ChannelData' },
    detail: {
      tags: ['Channel data', 'Objects'],
      summary: 'Get channel data',
      description: 'Returns the channel data for the specified object and channel.',
      operationId: 'getObjectChannelData',
    },
  })
  .put('/v1/objects/:collection/:object_id/channel_data/:channel_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.setObjectChannelDataParams,
    body: 'ChannelDataRequest',
    response: { 200: 'ChannelData' },
    detail: {
      tags: ['Channel data', 'Objects'],
      summary: 'Set channel data',
      description:
        'Sets the channel data for the specified object and channel. If no object exists in the current environment for the given `collection` and `object_id`, Knock will create the object as part of this request.',
      operationId: 'setObjectChannelData',
    },
  })
  .delete('/v1/objects/:collection/:object_id/channel_data/:channel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.unsetObjectChannelDataParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Channel data', 'Objects'],
      summary: 'Unset channel data',
      description: 'Unsets the channel data for the specified object and channel.',
      operationId: 'unsetObjectChannelData',
    },
  })
  .post('/v1/messages/batch/unread', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchMessagesStatusRequest',
    response: { 200: V1Model.batchMarkMessagesAsUnreadResponse200 },
    detail: {
      tags: ['Messages'],
      summary: 'Mark messages as unread',
      description:
        'Marks the given messages as `unread`. This reverses the `read` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'batchMarkMessagesAsUnread',
    },
  })
  .get('/v1/providers/slack/:channel_id/channels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listChannelsForSlackProviderParams,
    query: V1Model.listChannelsForSlackProviderQuery,
    response: {
      200: 'ChannelsForSlackProviderResponse',
      403: V1Model.listChannelsForSlackProviderResponse403,
    },
    detail: {
      tags: ['Providers', 'Slack'],
      summary: 'List channels',
      description: 'List Slack channels for a Slack workspace.',
      operationId: 'listChannelsForSlackProvider',
    },
  })
  .get('/v1/workflow_recipient_runs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listWorkflowRecipientRunsQuery,
    response: { 200: 'ListWorkflowRecipientRunsResponse' },
    detail: {
      tags: ['Workflow recipient runs'],
      summary: 'List workflow recipient runs',
      description:
        'Returns a paginated list of workflow recipient runs for the current environment.',
      operationId: 'listWorkflowRecipientRuns',
    },
  })
  .post('/v1/messages/batch/seen', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchMessagesStatusRequest',
    response: { 200: V1Model.batchMarkMessagesAsSeenResponse200 },
    detail: {
      tags: ['Messages'],
      summary: 'Mark messages as seen',
      description:
        'Marks the given messages as `seen`. This indicates that the user has viewed the message in their feed or inbox. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'batchMarkMessagesAsSeen',
    },
  })
  .post('/v1/users/bulk/preferences', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkSetUserPreferencesRequest',
    response: { 200: 'BulkOperation' },
    detail: {
      tags: ['Users', 'Bulk operations'],
      summary: 'Bulk set preferences',
      description:
        "Bulk sets the preferences for up to 1,000 users at a time. The preference set `:id` can be either `default` or a `tenant.id`. Learn more about [per-tenant preferences](/preferences/tenant-preferences). Note that this is a destructive operation and will replace any existing users' preferences with the preferences sent.",
      operationId: 'bulkSetUserPreferences',
    },
  })
  .post('/v1/messages/batch/read', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchMessagesStatusRequest',
    response: { 200: V1Model.batchMarkMessagesAsReadResponse200 },
    detail: {
      tags: ['Messages'],
      summary: 'Mark messages as read',
      description:
        'Marks the given messages as `read`. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
      operationId: 'batchMarkMessagesAsRead',
    },
  })
  .get('/v1/messages/batch/content', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.batchGetMessageContentsQuery,
    response: { 200: V1Model.batchGetMessageContentsResponse200 },
    detail: {
      tags: ['Messages'],
      summary: 'Batch get message contents',
      description: 'Get the contents of multiple messages in a single request.',
      operationId: 'batchGetMessageContents',
    },
  })
  .get('/v1/messages/:message_id/delivery_logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listMessageDeliveryLogsParams,
    query: V1Model.listMessageDeliveryLogsQuery,
    response: { 200: 'ListMessageDeliveryLogsResponse' },
    detail: {
      tags: ['Messages'],
      summary: 'List delivery logs',
      description: 'Returns a paginated list of delivery logs for the specified message.',
      operationId: 'listMessageDeliveryLogs',
    },
  })
  .put('/v1/users/:user_id/guides/messages/:message_id/interacted', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.markUserGuideAsInteractedParams,
    body: 'GuideInteractedRequest',
    response: { 200: 'GuideActionResponse' },
    detail: {
      tags: ['Guides', 'Users'],
      summary: 'Mark guide as interacted',
      description:
        'Records that a user has interacted with a guide, triggering any associated interacted events.',
      operationId: 'markUserGuideAsInteracted',
    },
  })
  .get('/v1/messages/:message_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getMessageParams,
    response: { 200: 'Message' },
    detail: {
      tags: ['Messages'],
      summary: 'Get message',
      description: 'Retrieves a specific message by its ID.',
      operationId: 'getMessage',
    },
  })
  .post('/v1/channels/:channel_id/messages/bulk/:action', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.bulkUpdateMessagesForChannelParams,
    body: 'BulkUpdateMessagesForChannelRequest',
    response: { 200: 'BulkOperation' },
    detail: {
      tags: ['Messages', 'Bulk operations'],
      summary: 'Bulk update message statuses for channel',
      description:
        'Bulk update the status of messages for a specific channel. The channel is specified by the `channel_id` parameter. The action to perform is specified by the `action` parameter, where the action is a status change action (e.g. `archive`, `unarchive`).',
      operationId: 'bulkUpdateMessagesForChannel',
    },
  })
  .delete('/v1/messages/:message_id/unarchived', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.unarchiveMessageParams,
    response: { 200: V1Model.unarchiveMessageResponse200 },
    detail: {
      tags: ['Messages'],
      summary: 'Unarchive message',
      description:
        'Removes a message from the archived state, making it visible in the default message list in the feed again.',
      operationId: 'unarchiveMessage',
    },
  })
  .get('/v1/bulk_operations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getBulkOperationParams,
    response: { 200: 'BulkOperation' },
    detail: {
      tags: ['Bulk operations'],
      summary: 'Get bulk operation',
      description:
        'Retrieves a bulk operation (if it exists) and displays the current state of it.',
      operationId: 'getBulkOperation',
    },
  })
  .get('/v1/users/:user_id/preferences', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.listUserPreferenceSetsParams,
    response: { 200: V1Model.listUserPreferenceSetsResponse200 },
    detail: {
      tags: ['Users', 'Preferences'],
      summary: 'List user preference sets',
      description: 'Retrieves a list of all preference sets for a specific user.',
      operationId: 'listUserPreferenceSets',
    },
  })
  .get('/v1/users/:user_id/preferences/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getUserPreferenceSetParams,
    query: V1Model.getUserPreferenceSetQuery,
    response: { 200: 'PreferenceSet' },
    detail: {
      tags: ['Users', 'Preferences'],
      summary: 'Get user preference set',
      description:
        'Retrieves a specific preference set for a user identified by the preference set ID.',
      operationId: 'getUserPreferenceSet',
    },
  })
  .put('/v1/users/:user_id/preferences/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateUserPreferenceSetParams,
    body: 'PreferenceSetRequest',
    response: { 200: 'PreferenceSet' },
    detail: {
      tags: ['Users', 'Preferences'],
      summary: 'Update user preference set',
      description:
        "Updates a complete preference set for a user. By default, this is a destructive operation and will replace any existing preferences with the preferences given. Use '__persistence_strategy__': 'merge' to merge with existing preferences instead.",
      operationId: 'updateUserPreferenceSet',
    },
  })
  .delete('/v1/users/:user_id/preferences/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteUserPreferenceSetParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Users', 'Preferences'],
      summary: 'Delete user preference set',
      description: 'Unsets the preference set for the user, removing it entirely.',
      operationId: 'deleteUserPreferenceSet',
    },
  })
  .post('/v1/objects/:collection/bulk/subscriptions/add', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.bulkAddSubscriptionsParams,
    body: 'BulkUpsertSubscriptionsRequest',
    response: { 200: 'BulkOperation' },
    detail: {
      tags: ['Objects', 'Subscriptions', 'Bulk operations'],
      summary: 'Bulk add subscriptions',
      description:
        'Add subscriptions for all objects in a single collection. If a subscription for an object in the collection already exists, it will be updated. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `recipient` field.',
      operationId: 'bulkAddSubscriptions',
    },
  })
  .post('/v1/users/:user_id/preference_center/signed_url', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.generatePreferenceCenterSignedUrlParams,
    response: { 200: 'PreferenceCenterSignedUrlResponse' },
    detail: {
      tags: ['Users', 'Preference center'],
      summary: 'Create preference center signed URL',
      description:
        'Generates a signed preference center URL and token for the given user in the current environment.',
      operationId: 'generatePreferenceCenterSignedUrl',
    },
  })
