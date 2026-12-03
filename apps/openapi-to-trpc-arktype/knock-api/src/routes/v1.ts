import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AWSSNSPushChannelDataDevicesOnlySchema,
  AWSSNSPushChannelDataTargetARNsOnlySchema,
  AudienceMemberRequestSchema,
  BatchMessagesInteractedRequestSchema,
  BatchMessagesStatusRequestSchema,
  BulkCreateSchedulesRequestSchema,
  BulkDeleteUsersRequestSchema,
  BulkIdentifyUsersRequestSchema,
  BulkOperationSchema,
  BulkSetObjectRequestSchema,
  BulkSetTenantsRequestSchema,
  BulkSetUserPreferencesRequestSchema,
  CancelRequestSchema,
  ChannelDataSchema,
  ChannelsForMsTeamsProviderResponseSchema,
  ChannelsForSlackProviderResponseSchema,
  CreateSchedulesRequestSchema,
  DeleteSchedulesRequestSchema,
  DiscordChannelDataSchema,
  GuideActionResponseSchema,
  GuidesResponseSchema,
  InlineChannelDataRequestSchema,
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
  MessageContentsSchema,
  MessageSchema,
  MsTeamsAuthCheckResponseSchema,
  MsTeamsChannelDataSchema,
  NotifyRequestSchema,
  NotifyResponseSchema,
  ObjectReferenceSchema,
  ObjectSchema,
  OneSignalChannelDataPlayerIdsOnlySchema,
  PreferenceCenterConfigWithMetadataSchema,
  PreferenceCenterSignedUrlResponseSchema,
  PreferenceSetChannelTypesSchema,
  PreferenceSetChannelsSchema,
  PreferenceSetCommercialSubscribedSettingSchema,
  PreferenceSetRequestSchema,
  PreferenceSetSchema,
  PreferenceSetWorkflowCategorySettingSchema,
  PushChannelDataDevicesOnlySchema,
  PushChannelDataTokensOnlySchema,
  RecipientReferenceSchema,
  RecipientRequestSchema,
  SchedulesResponseSchema,
  SetTenantResponseSchema,
  SlackAuthCheckResponseSchema,
  SlackChannelDataSchema,
  SubscriptionsResponseSchema,
  TeamsForMsTeamsProviderResponseSchema,
  TenantSchema,
  TriggerWorkflowResponseSchema,
  UpdateSchedulesRequestSchema,
  UserInAppFeedResponseSchema,
  UserInAppFeedSettingsResponseSchema,
  UserSchema,
  WorkflowRecipientRunDetailSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1ObjectsCollectionId: t.procedure
    .input(type({ collection: 'string', id: 'string' }))
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionId: t.procedure
    .input(
      type({
        collection: 'string',
        id: 'string',
        'channel_data?': InlineChannelDataRequestSchema,
        'locale?': type('string | null').describe(
          'The locale of the object. Used for [message localization](/concepts/translations).',
        ),
        'name?': type('string | null').describe('An optional name for the object.'),
        'preferences?': InlinePreferenceSetRequestSchema,
        'timezone?': type('string | null').describe(
          'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
        ),
      }),
    )
    .output(ObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectsCollectionId: t.procedure
    .input(type({ collection: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesInteracted: t.procedure
    .input(
      type({
        user_id: 'string',
        channel_id: type('string.uuid').describe('The unique identifier for the channel.'),
        guide_id: type('string.uuid').describe('The unique identifier for the guide.'),
        guide_key: type('string').describe('The key of the guide.'),
        guide_step_ref: type('string').describe('The step reference of the guide.'),
        'metadata?': type('unknown').describe('Metadata about the interaction.'),
        'tenant?': type('string').describe('The tenant ID of the guide.'),
      }),
    )
    .output(GuideActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationsCensusCustomDestination: t.procedure
    .input(
      type({
        id: type('string').describe('The unique identifier for the RPC request.'),
        jsonrpc: type('string').describe('The JSON-RPC version.'),
        method: type('string').describe('The method name to execute.'),
        'params?': type('unknown').describe('The parameters for the method.'),
      }),
    )
    .output(
      type({
        'id?': type('string').describe('The request ID.'),
        'result?': type('unknown').describe('The result of the RPC call.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdSubscriptions: t.procedure
    .input(
      type({
        user_id: 'string',
        'include?': "'preferences'[]",
        'objects[]?': type(RecipientReferenceSchema).array(),
        'after?': 'string',
        'before?': 'string',
        'page_size?': 'number.integer',
      }),
    )
    .output(ListSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsKeyCancel: t.procedure
    .input(
      type({
        key: 'string',
        cancellation_key: type('string').describe(
          'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
        ),
        'recipients?': type(type(RecipientReferenceSchema).array())
          .or('null')
          .describe(
            'A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesArchived: t.procedure
    .input(
      type({
        user_id: 'string',
        channel_id: type('string.uuid').describe('The unique identifier for the channel.'),
        guide_id: type('string.uuid').describe('The unique identifier for the guide.'),
        guide_key: type('string').describe('The key of the guide.'),
        guide_step_ref: type('string').describe('The step reference of the guide.'),
        'is_final?': type('boolean').describe('Whether the guide is final.'),
        'tenant?': type('string').describe('The tenant ID of the guide.'),
        'unthrottled?': type('boolean').describe(
          "Whether the guide bypasses its guide group's throttle settings. When true, archiving the guide does not open a new throttle window.",
        ),
      }),
    )
    .output(GuideActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersUserIdGuidesMessagesArchived: t.procedure
    .input(
      type({
        user_id: 'string',
        guide_key: type('string').describe('The key of the guide.'),
        'tenant?': type('string').describe('The tenant ID of the guide.'),
      }),
    )
    .output(GuideActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesIdChannelTypes: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesIdCategories: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Messages: t.procedure
    .input(
      type({
        'after?': 'string',
        'before?': 'string',
        'page_size?': 'number.integer',
        'tenant?': 'string',
        'channel_id?': 'string',
        'status?': type(
          "'queued' | 'sent' | 'delivered' | 'delivery_attempted' | 'undelivered' | 'not_sent' | 'bounced'",
        ).array(),
        'engagement_status?': type(
          "'seen' | 'unseen' | 'read' | 'unread' | 'archived' | 'unarchived' | 'link_clicked' | 'interacted'",
        ).array(),
        'message_ids?': 'string[]',
        'workflow_categories?': 'string[]',
        'source?': 'string',
        'workflow_run_id?': 'string.uuid',
        'workflow_recipient_run_id?': 'string.uuid',
        'trigger_data?': 'string',
        'inserted_at.gt?': 'string',
        'inserted_at.gte?': 'string',
        'inserted_at.lt?': 'string',
        'inserted_at.lte?': 'string',
      }),
    )
    .output(ListMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesIdChannelTypesType: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProvidersMsTeamsChannelIdChannels: t.procedure
    .input(
      type({
        channel_id: 'string',
        ms_teams_tenant_object: 'string',
        team_id: 'string',
        'query_options.$filter?': 'string',
        'query_options.$select?': 'string',
      }),
    )
    .output(ChannelsForMsTeamsProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MessagesMessageIdInteracted: t.procedure
    .input(
      type({
        message_id: 'string',
        'metadata?': type('unknown').describe('Metadata about the interaction.'),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessagesMessageIdEvents: t.procedure
    .input(
      type({
        message_id: 'string',
        'after?': 'string',
        'before?': 'string',
        'page_size?': 'number.integer',
      }),
    )
    .output(ListMessageEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdMessages: t.procedure
    .input(
      type({
        'after?': 'string',
        'before?': 'string',
        'page_size?': 'number.integer',
        'tenant?': 'string',
        'channel_id?': 'string',
        'status?': type(
          "'queued' | 'sent' | 'delivered' | 'delivery_attempted' | 'undelivered' | 'not_sent' | 'bounced'",
        ).array(),
        'engagement_status?': type(
          "'seen' | 'unseen' | 'read' | 'unread' | 'archived' | 'unarchived' | 'link_clicked' | 'interacted'",
        ).array(),
        'message_ids?': 'string[]',
        'workflow_categories?': 'string[]',
        'source?': 'string',
        'workflow_run_id?': 'string.uuid',
        'workflow_recipient_run_id?': 'string.uuid',
        'trigger_data?': 'string',
        'inserted_at.gt?': 'string',
        'inserted_at.gte?': 'string',
        'inserted_at.lt?': 'string',
        'inserted_at.lte?': 'string',
        user_id: 'string',
      }),
    )
    .output(ListMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProvidersSlackChannelIdRevokeAccess: t.procedure
    .input(type({ channel_id: 'string', access_token_object: 'string' }))
    .output(
      type({ 'ok?': type('string').describe('OK response.') }).describe(
        'A response indicating the operation was successful.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectsCollectionBulkDelete: t.procedure
    .input(
      type({
        collection: 'string',
        object_ids: type('string[]').describe('List of object IDs to delete.'),
      }),
    )
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesIdWorkflows: t.procedure.output(PreferenceSetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UsersUserIdGuidesChannelId: t.procedure
    .input(
      type({
        user_id: 'string',
        channel_id: 'string.uuid',
        'tenant?': 'string',
        'data?': 'string',
        'type?': 'string',
      }),
    )
    .output(GuidesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdSchedules: t.procedure
    .input(
      type({
        user_id: 'string',
        'workflow?': 'string',
        'tenant?': 'string',
        'after?': 'string',
        'before?': 'string',
        'page_size?': 'number.integer',
      }),
    )
    .output(ListSchedulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesIdCategoriesKey: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesIdCategoriesKey: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessagesMessageIdContent: t.procedure
    .input(type({ message_id: 'string' }))
    .output(MessageContentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProvidersMsTeamsChannelIdAuthCheck: t.procedure
    .input(type({ channel_id: 'string', ms_teams_tenant_object: 'string' }))
    .output(MsTeamsAuthCheckResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProvidersMsTeamsChannelIdRevokeAccess: t.procedure
    .input(type({ channel_id: 'string', ms_teams_tenant_object: 'string' }))
    .output(
      type({ 'ok?': type('string').describe('OK response.') }).describe(
        'A response indicating the operation was successful.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdFeedsIdSettings: t.procedure
    .input(type({ user_id: 'string', id: 'string.uuid' }))
    .output(UserInAppFeedSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesEngagementsReset: t.procedure
    .input(
      type({
        user_id: 'string',
        guide_key: type('string').describe('The key of the guide.'),
        'tenant?': type('string').describe('The tenant ID of the guide.'),
      }),
    )
    .output(GuideActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectsCollectionObjectIdPreferences: t.procedure
    .input(type({ object_id: 'string', collection: 'string' }))
    .output(type(PreferenceSetSchema).array().describe('A list of preference sets for the object'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessagesMessageIdActivities: t.procedure
    .input(
      type({
        message_id: 'string',
        'trigger_data?': 'string',
        'after?': 'string',
        'before?': 'string',
        'page_size?': 'number.integer',
      }),
    )
    .output(ListActivitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tenants: t.procedure
    .input(
      type({
        'tenant_id?': 'string',
        'name?': 'string',
        'after?': 'string',
        'before?': 'string',
        'page_size?': 'number.integer',
      }),
    )
    .output(ListTenantsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesIdWorkflows: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectsCollectionIdMessages: t.procedure
    .input(
      type({
        'after?': 'string',
        'before?': 'string',
        'page_size?': 'number.integer',
        'tenant?': 'string',
        'channel_id?': 'string',
        'status?': type(
          "'queued' | 'sent' | 'delivered' | 'delivery_attempted' | 'undelivered' | 'not_sent' | 'bounced'",
        ).array(),
        'engagement_status?': type(
          "'seen' | 'unseen' | 'read' | 'unread' | 'archived' | 'unarchived' | 'link_clicked' | 'interacted'",
        ).array(),
        'message_ids?': 'string[]',
        'workflow_categories?': 'string[]',
        'source?': 'string',
        'workflow_run_id?': 'string.uuid',
        'workflow_recipient_run_id?': 'string.uuid',
        'trigger_data?': 'string',
        'inserted_at.gt?': 'string',
        'inserted_at.gte?': 'string',
        'inserted_at.lt?': 'string',
        'inserted_at.lte?': 'string',
        collection: 'string',
        id: 'string',
      }),
    )
    .output(ListMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Notify: t.procedure
    .input(NotifyRequestSchema)
    .output(NotifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchArchived: t.procedure
    .input(BatchMessagesStatusRequestSchema)
    .output(type(MessageSchema).array().describe('The list of messages that were updated.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdFeedsId: t.procedure
    .input(
      type({
        user_id: 'string',
        id: 'string.uuid',
        'status?': "'unread' | 'read' | 'unseen' | 'seen' | 'all'",
        'source?': 'string',
        'tenant?': 'string',
        'has_tenant?': 'boolean',
        'workflow_categories?': 'string[]',
        'archived?': "'exclude' | 'include' | 'only'",
        'trigger_data?': 'string',
        'locale?': 'string',
        'exclude?': 'string',
        'mode?': "'compact' | 'rich'",
        'after?': 'string',
        'before?': 'string',
        'page_size?': 'number.integer',
        'inserted_at.gt?': 'string',
        'inserted_at.gte?': 'string',
        'inserted_at.lt?': 'string',
        'inserted_at.lte?': 'string',
      }),
    )
    .output(UserInAppFeedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchUnarchived: t.procedure
    .input(BatchMessagesStatusRequestSchema)
    .output(type(MessageSchema).array().describe('The list of messages that were updated.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProvidersMsTeamsChannelIdTeams: t.procedure
    .input(
      type({
        channel_id: 'string',
        ms_teams_tenant_object: 'string',
        'query_options.$filter?': 'string',
        'query_options.$select?': 'string',
        'query_options.$top?': 'number.integer',
        'query_options.$skiptoken?': 'string',
      }),
    )
    .output(TeamsForMsTeamsProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersUserIdMerge: t.procedure
    .input(
      type({
        user_id: 'string',
        from_user_id: type('string').describe('The user ID to merge from.'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectsCollectionBulkSubscriptionsDelete: t.procedure
    .input(
      type({
        collection: 'string',
        subscriptions: type(
          type({
            id: type('string').describe('Unique identifier for the object.'),
            recipients: type(RecipientReferenceSchema)
              .array()
              .describe(
                'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
              ),
          }).describe('A list of subscriptions. 1 subscribed-to id, and N subscriber recipients.'),
        )
          .array()
          .describe('A nested list of subscriptions.'),
      }),
    )
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesIdCategories: t.procedure.output(PreferenceSetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObjectsCollection: t.procedure
    .input(
      type({
        'after?': 'string',
        'before?': 'string',
        'page_size?': 'number.integer',
        collection: 'string',
        'include?': "'preferences'[]",
      }),
    )
    .output(ListObjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Users: t.procedure
    .input(
      type({
        'include?': "'preferences'[]",
        'order?': "'asc' | 'desc'",
        'after?': 'string',
        'before?': 'string',
        'page_size?': 'number.integer',
      }),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowRecipientRunsId: t.procedure
    .input(type({ id: 'string' }))
    .output(WorkflowRecipientRunDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MessagesMessageIdSeen: t.procedure
    .input(type({ message_id: 'string' }))
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdSeen: t.procedure
    .input(type({ message_id: 'string' }))
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProvidersSlackChannelIdAuthCheck: t.procedure
    .input(type({ channel_id: 'string', access_token_object: 'string' }))
    .output(SlackAuthCheckResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersBulkDelete: t.procedure
    .input(BulkDeleteUsersRequestSchema)
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotifyCancel: t.procedure.input(CancelRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1ObjectsCollectionObjectIdPreferencesIdChannelTypesType: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesIdChannelTypes: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersBulkIdentify: t.procedure
    .input(BulkIdentifyUsersRequestSchema)
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TenantsBulkSet: t.procedure
    .input(BulkSetTenantsRequestSchema)
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudiencesKeyMembers: t.procedure
    .input(type({ key: 'string' }))
    .output(ListAudienceMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudiencesKeyMembers: t.procedure
    .input(
      type({
        key: 'string',
        'create_audience?': 'boolean',
        members: type(AudienceMemberRequestSchema)
          .array()
          .describe(
            'A list of audience members to add. You can add up to 1,000 members per request.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudiencesKeyMembers: t.procedure
    .input(
      type({
        key: 'string',
        members: type(AudienceMemberRequestSchema)
          .array()
          .describe(
            'A list of audience members to remove. You can remove up to 1,000 members per request.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MessagesMessageIdArchived: t.procedure
    .input(type({ message_id: 'string' }))
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdArchived: t.procedure
    .input(type({ message_id: 'string' }))
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsKeyTrigger: t.procedure
    .input(
      type({
        key: 'string',
        'actor?': type(RecipientRequestSchema)
          .or('unknown | null')
          .describe(
            'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
          ),
        'cancellation_key?': type('string | null').describe(
          'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
        ),
        'data?': type('unknown | null').describe(
          'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
        ),
        recipients: type(RecipientRequestSchema)
          .array()
          .describe(
            'The recipients to trigger the workflow for. Can inline identify users, objects, or use a list of user IDs. Limited to 1,000 recipients.',
          ),
        'settings?': type(
          type({
            'sandbox_mode?': type('boolean | null').describe(
              'When set to true, overrides the sandbox mode for all channels in this workflow run, messages are not delivered to the underlying providers. If false or not set, the workflow delivers messages normally.',
            ),
            'skip_delay?': type('boolean | null').describe(
              'When set to true, skips all delay steps in the workflow for this trigger request. If false or not set, delay steps execute normally.',
            ),
          }),
        )
          .or('null')
          .describe('Optional settings that control how this workflow trigger is executed.'),
        'tenant?': type(InlineTenantRequestSchema)
          .or('unknown | null')
          .describe(
            'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
          ),
      }),
    )
    .output(TriggerWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesMessageIdArchived: t.procedure
    .input(
      type({
        user_id: 'string',
        channel_id: type('string.uuid').describe('The unique identifier for the channel.'),
        guide_id: type('string.uuid').describe('The unique identifier for the guide.'),
        guide_key: type('string').describe('The key of the guide.'),
        guide_step_ref: type('string').describe('The step reference of the guide.'),
        'is_final?': type('boolean').describe('Whether the guide is final.'),
        'tenant?': type('string').describe('The tenant ID of the guide.'),
        'unthrottled?': type('boolean').describe(
          "Whether the guide bypasses its guide group's throttle settings. When true, archiving the guide does not open a new throttle window.",
        ),
      }),
    )
    .output(GuideActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TenantsBulkDelete: t.procedure
    .input(type({ tenant_ids: 'string[]' }))
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdUnread: t.procedure
    .input(type({ message_id: 'string' }))
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserId: t.procedure
    .input(type({ user_id: 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserId: t.procedure
    .input(
      type({
        user_id: 'string',
        'avatar?': type('string | null').describe('A URL for the avatar of the user.'),
        'channel_data?': type(InlineChannelDataRequestSchema)
          .or('null')
          .describe(
            "Channel-specific information that's needed to deliver a notification to an end provider.",
          ),
        'created_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The creation date of the user from your system.'),
        'email?': type('string | null').describe('The primary email address for the user.'),
        'locale?': type('string | null').describe(
          'The locale of the user. Used for [message localization](/concepts/translations).',
        ),
        'name?': type('string | null').describe('Display name of the user.'),
        'phone_number?': type('string | null').describe(
          'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
        ),
        'preferences?': type(InlinePreferenceSetRequestSchema)
          .or('null')
          .describe('A set of preferences for the user.'),
        'timezone?': type('string | null').describe(
          'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersUserId: t.procedure.input(type({ user_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1MessagesBatchInteracted: t.procedure
    .input(BatchMessagesInteractedRequestSchema)
    .output(type(MessageSchema).array().describe('The list of messages that were updated.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TenantsId: t.procedure
    .input(type({ id: 'string', 'resolve_full_preference_settings?': 'boolean' }))
    .output(TenantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TenantsId: t.procedure
    .input(
      type({
        id: 'string',
        'resolve_full_preference_settings?': 'boolean',
        'channel_data?': type('unknown | null')
          .or(InlineChannelDataRequestSchema)
          .describe('The channel data for the tenant.'),
        'name?': type('string | null').describe('An optional name for the tenant.'),
        'settings?': type({
          'branding?': type({
            'icon_url?': type('string | null').describe(
              'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
            ),
            'logo_url?': type('string | null').describe(
              'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
            ),
            'primary_color?': type('string | null').describe(
              'The primary color for the tenant, provided as a hex value.',
            ),
            'primary_color_contrast?': type('string | null').describe(
              'The primary color contrast for the tenant, provided as a hex value.',
            ),
          }).describe('The branding for the tenant.'),
          'preference_set?': type('unknown | null')
            .or(PreferenceSetRequestSchema)
            .describe(
              'The preference set for the tenant. Used to override the default preference set.',
            ),
        }).describe('The settings for the tenant. Includes branding and preference set.'),
      }),
    )
    .output(SetTenantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TenantsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1UsersUserIdGuidesMessagesSeen: t.procedure
    .input(
      type({
        user_id: 'string',
        channel_id: type('string.uuid').describe('The unique identifier for the channel.'),
        content: type('unknown').describe('The content of the guide.'),
        'data?': type('unknown').describe('The data of the guide.'),
        guide_id: type('string.uuid').describe('The unique identifier for the guide.'),
        guide_key: type('string').describe('The key of the guide.'),
        guide_step_ref: type('string').describe('The step reference of the guide.'),
        'tenant?': type('string').describe('The tenant ID of the guide.'),
      }),
    )
    .output(GuideActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdUnseen: t.procedure
    .input(type({ message_id: 'string' }))
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectsCollectionObjectIdSubscriptions: t.procedure
    .input(
      type({
        'mode?': "'recipient' | 'object'",
        'include?': "'preferences'[]",
        'recipients[]?': type(RecipientReferenceSchema).array(),
        'objects[]?': type(ObjectReferenceSchema).array(),
        object_id: 'string',
        collection: 'string',
        'after?': 'string',
        'before?': 'string',
        'page_size?': 'number.integer',
      }),
    )
    .output(ListSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectsCollectionObjectIdSubscriptions: t.procedure
    .input(
      type({
        object_id: 'string',
        collection: 'string',
        'properties?': type('unknown | null').describe(
          'The custom properties associated with the subscription relationship.',
        ),
        recipients: type(RecipientRequestSchema)
          .array()
          .describe(
            'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
          ),
      }),
    )
    .output(SubscriptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectsCollectionObjectIdSubscriptions: t.procedure
    .input(
      type({
        object_id: 'string',
        collection: 'string',
        recipients: type(RecipientReferenceSchema)
          .array()
          .describe(
            'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
          ),
      }),
    )
    .output(SubscriptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesIdWorkflowsKey: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MessagesMessageIdRead: t.procedure
    .input(type({ message_id: 'string' }))
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdRead: t.procedure
    .input(type({ message_id: 'string' }))
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdPreferenceCenterConfig: t.procedure
    .input(type({ user_id: 'string' }))
    .output(PreferenceCenterConfigWithMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdChannelDataChannelId: t.procedure
    .input(type({ user_id: 'string', channel_id: 'string.uuid' }))
    .output(ChannelDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdChannelDataChannelId: t.procedure
    .input(
      type({
        user_id: 'string',
        channel_id: 'string.uuid',
        data: type(
          type(
            type(
              type(
                type(
                  type(
                    type(PushChannelDataTokensOnlySchema).or(PushChannelDataDevicesOnlySchema),
                  ).or(AWSSNSPushChannelDataTargetARNsOnlySchema),
                ).or(AWSSNSPushChannelDataDevicesOnlySchema),
              ).or(OneSignalChannelDataPlayerIdsOnlySchema),
            ).or(SlackChannelDataSchema),
          ).or(MsTeamsChannelDataSchema),
        )
          .or(DiscordChannelDataSchema)
          .describe('Channel data for a given channel type.'),
      }),
    )
    .output(ChannelDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersUserIdChannelDataChannelId: t.procedure
    .input(type({ user_id: 'string', channel_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesIdWorkflowsKey: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Schedules: t.procedure
    .input(
      type({
        workflow: 'string',
        'recipients[]?': type(RecipientReferenceSchema)
          .array()
          .describe('A list of recipient references to filter by.'),
        'tenant?': 'string',
        'after?': 'string',
        'before?': 'string',
        'page_size?': 'number.integer',
      }),
    )
    .output(ListSchedulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Schedules: t.procedure
    .input(UpdateSchedulesRequestSchema)
    .output(SchedulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Schedules: t.procedure
    .input(CreateSchedulesRequestSchema)
    .output(SchedulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Schedules: t.procedure
    .input(DeleteSchedulesRequestSchema)
    .output(SchedulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectsCollectionObjectIdPreferencesId: t.procedure
    .input(type({ object_id: 'string', collection: 'string', id: 'string' }))
    .output(PreferenceSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesId: t.procedure
    .input(
      type({
        object_id: 'string',
        collection: 'string',
        id: 'string',
        '__persistence_strategy__?': type("'merge' | 'replace'").describe(
          "Controls how the preference set is persisted. 'replace' will completely replace the preference set, 'merge' will merge with existing preferences.",
        ),
        'categories?': type(
          type({ '[string]': PreferenceSetWorkflowCategorySettingSchema }).describe(
            'An object where the key is the category and the values are the preference settings for that category.',
          ),
        )
          .or('unknown | null')
          .describe(
            'An object where the key is the category and the values are the preference settings for that category.',
          ),
        'channel_types?': type(PreferenceSetChannelTypesSchema)
          .or('unknown | null')
          .describe(
            'An object where the key is the channel type and the values are the preference settings for that channel type.',
          ),
        'channels?': type(PreferenceSetChannelsSchema)
          .or('unknown | null')
          .describe(
            'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
          ),
        'commercial_subscribed?': type(
          type('boolean').or(PreferenceSetCommercialSubscribedSettingSchema),
        )
          .or('unknown | null')
          .describe(
            'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
          ),
        'workflows?': type(
          type({ '[string]': PreferenceSetWorkflowCategorySettingSchema }).describe(
            'An object where the key is the workflow key and the values are the preference settings for that workflow.',
          ),
        )
          .or('unknown | null')
          .describe(
            'An object where the key is the workflow key and the values are the preference settings for that workflow.',
          ),
      }),
    )
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectsCollectionObjectIdPreferencesId: t.procedure
    .input(type({ object_id: 'string', collection: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesMessageIdSeen: t.procedure
    .input(
      type({
        user_id: 'string',
        channel_id: type('string.uuid').describe('The unique identifier for the channel.'),
        content: type('unknown').describe('The content of the guide.'),
        'data?': type('unknown').describe('The data of the guide.'),
        guide_id: type('string.uuid').describe('The unique identifier for the guide.'),
        guide_key: type('string').describe('The key of the guide.'),
        guide_step_ref: type('string').describe('The step reference of the guide.'),
        'tenant?': type('string').describe('The tenant ID of the guide.'),
      }),
    )
    .output(GuideActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectsCollectionBulkSet: t.procedure
    .input(
      type({
        collection: 'string',
        objects: type(BulkSetObjectRequestSchema).array().describe('A list of objects.'),
      }),
    )
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationsHightouchEmbeddedDestination: t.procedure
    .input(
      type({
        id: type('string').describe('The unique identifier for the RPC request.'),
        jsonrpc: type('string').describe('The JSON-RPC version.'),
        method: type('string').describe('The method name to execute.'),
        'params?': type('unknown').describe('The parameters for the method.'),
      }),
    )
    .output(
      type({
        'id?': type('string').describe('The request ID.'),
        'result?': type('unknown').describe('The result of the RPC call.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchUnseen: t.procedure
    .input(BatchMessagesStatusRequestSchema)
    .output(type(MessageSchema).array().describe('The list of messages that were updated.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectsCollectionIdSchedules: t.procedure
    .input(
      type({
        id: 'string',
        collection: 'string',
        'tenant?': 'string',
        'workflow?': 'string',
        'after?': 'string',
        'before?': 'string',
        'page_size?': 'number.integer',
      }),
    )
    .output(ListSchedulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SchedulesBulkCreate: t.procedure
    .input(BulkCreateSchedulesRequestSchema)
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectsCollectionObjectIdChannelDataChannelId: t.procedure
    .input(type({ object_id: 'string', collection: 'string', channel_id: 'string.uuid' }))
    .output(ChannelDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdChannelDataChannelId: t.procedure
    .input(
      type({
        object_id: 'string',
        collection: 'string',
        channel_id: 'string.uuid',
        data: type(
          type(
            type(
              type(
                type(
                  type(
                    type(PushChannelDataTokensOnlySchema).or(PushChannelDataDevicesOnlySchema),
                  ).or(AWSSNSPushChannelDataTargetARNsOnlySchema),
                ).or(AWSSNSPushChannelDataDevicesOnlySchema),
              ).or(OneSignalChannelDataPlayerIdsOnlySchema),
            ).or(SlackChannelDataSchema),
          ).or(MsTeamsChannelDataSchema),
        )
          .or(DiscordChannelDataSchema)
          .describe('Channel data for a given channel type.'),
      }),
    )
    .output(ChannelDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectsCollectionObjectIdChannelDataChannelId: t.procedure
    .input(type({ object_id: 'string', collection: 'string', channel_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchUnread: t.procedure
    .input(BatchMessagesStatusRequestSchema)
    .output(type(MessageSchema).array().describe('The list of messages that were updated.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProvidersSlackChannelIdChannels: t.procedure
    .input(
      type({
        channel_id: 'string',
        access_token_object: 'string',
        'query_options.cursor?': 'string',
        'query_options.limit?': 'number.integer',
        'query_options.exclude_archived?': 'boolean',
        'query_options.types?': 'string',
        'query_options.team_id?': 'string',
      }),
    )
    .output(ChannelsForSlackProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowRecipientRuns: t.procedure
    .input(
      type({
        'after?': 'string',
        'before?': 'string',
        'page_size?': 'number.integer',
        'workflow?': 'string',
        'status?': type(
          "'queued' | 'processing' | 'paused' | 'completed' | 'cancelled' | 'exited'",
        ).array(),
        'tenant?': 'string',
        'has_errors?': 'boolean',
        'recipient?': RecipientReferenceSchema,
        'starting_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ending_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ListWorkflowRecipientRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchSeen: t.procedure
    .input(BatchMessagesStatusRequestSchema)
    .output(type(MessageSchema).array().describe('The list of messages that were updated.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersBulkPreferences: t.procedure
    .input(BulkSetUserPreferencesRequestSchema)
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchRead: t.procedure
    .input(BatchMessagesStatusRequestSchema)
    .output(type(MessageSchema).array().describe('The list of messages that were updated.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessagesBatchContent: t.procedure
    .input(type({ message_ids: 'string[]' }))
    .output(type(MessageContentsSchema).array().describe('A list of `MessageContents`'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessagesMessageIdDeliveryLogs: t.procedure
    .input(
      type({
        message_id: 'string',
        'after?': 'string',
        'before?': 'string',
        'page_size?': 'number.integer',
      }),
    )
    .output(ListMessageDeliveryLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesMessageIdInteracted: t.procedure
    .input(
      type({
        user_id: 'string',
        channel_id: type('string.uuid').describe('The unique identifier for the channel.'),
        guide_id: type('string.uuid').describe('The unique identifier for the guide.'),
        guide_key: type('string').describe('The key of the guide.'),
        guide_step_ref: type('string').describe('The step reference of the guide.'),
        'metadata?': type('unknown').describe('Metadata about the interaction.'),
        'tenant?': type('string').describe('The tenant ID of the guide.'),
      }),
    )
    .output(GuideActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessagesMessageId: t.procedure
    .input(type({ message_id: 'string' }))
    .output(MessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChannelsChannelIdMessagesBulkAction: t.procedure
    .input(
      type({
        channel_id: 'string.uuid',
        action:
          "'seen' | 'unseen' | 'read' | 'unread' | 'archived' | 'unarchived' | 'interacted' | 'archive' | 'unarchive' | 'delete'",
        'archived?': type("'exclude' | 'include' | 'only'").describe(
          'Limits the results to messages with the given archived status.',
        ),
        'delivery_status?': type(
          "'queued' | 'sent' | 'delivered' | 'delivery_attempted' | 'undelivered' | 'not_sent' | 'bounced'",
        ).describe('Limits the results to messages with the given delivery status.'),
        'engagement_status?': type(
          "'seen' | 'unseen' | 'read' | 'unread' | 'archived' | 'unarchived' | 'link_clicked' | 'interacted'",
        ).describe('Limits the results to messages with the given engagement status.'),
        'has_tenant?': type('boolean').describe(
          'Limits the results to messages that have a tenant or not.',
        ),
        'newer_than?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Limits the results to messages inserted after the given date.'),
        'older_than?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Limits the results to messages inserted before the given date.'),
        'recipient_ids?': type('string[]').describe(
          'Limits the results to messages with the given recipient IDs.',
        ),
        'tenants?': type('string[]').describe(
          'Limits the results to messages with the given tenant IDs.',
        ),
        'trigger_data?': type('string').describe(
          'Limits the results to only messages that were generated with the given data. See [trigger data filtering](/api-reference/overview/trigger-data-filtering) for more information.',
        ),
        'workflows?': type('string[]').describe(
          'Limits the results to messages with the given workflow keys.',
        ),
      }),
    )
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdUnarchived: t.procedure
    .input(type({ message_id: 'string' }))
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BulkOperationsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(BulkOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdPreferences: t.procedure
    .input(type({ user_id: 'string' }))
    .output(type(PreferenceSetSchema).array().describe('A list of preference sets for the user.'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdPreferencesId: t.procedure
    .input(type({ user_id: 'string', id: 'string', 'tenant?': 'string' }))
    .output(PreferenceSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesId: t.procedure
    .input(
      type({
        user_id: 'string',
        id: 'string',
        '__persistence_strategy__?': type("'merge' | 'replace'").describe(
          "Controls how the preference set is persisted. 'replace' will completely replace the preference set, 'merge' will merge with existing preferences.",
        ),
        'categories?': type(
          type({ '[string]': PreferenceSetWorkflowCategorySettingSchema }).describe(
            'An object where the key is the category and the values are the preference settings for that category.',
          ),
        )
          .or('unknown | null')
          .describe(
            'An object where the key is the category and the values are the preference settings for that category.',
          ),
        'channel_types?': type(PreferenceSetChannelTypesSchema)
          .or('unknown | null')
          .describe(
            'An object where the key is the channel type and the values are the preference settings for that channel type.',
          ),
        'channels?': type(PreferenceSetChannelsSchema)
          .or('unknown | null')
          .describe(
            'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
          ),
        'commercial_subscribed?': type(
          type('boolean').or(PreferenceSetCommercialSubscribedSettingSchema),
        )
          .or('unknown | null')
          .describe(
            'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
          ),
        'workflows?': type(
          type({ '[string]': PreferenceSetWorkflowCategorySettingSchema }).describe(
            'An object where the key is the workflow key and the values are the preference settings for that workflow.',
          ),
        )
          .or('unknown | null')
          .describe(
            'An object where the key is the workflow key and the values are the preference settings for that workflow.',
          ),
      }),
    )
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersUserIdPreferencesId: t.procedure
    .input(type({ user_id: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectsCollectionBulkSubscriptionsAdd: t.procedure
    .input(
      type({
        collection: 'string',
        subscriptions: type(
          type({
            id: type('string').describe('Unique identifier for the object.'),
            'properties?': type('unknown | null').describe(
              'The custom properties associated with the subscription relationship.',
            ),
            recipients: type(RecipientRequestSchema)
              .array()
              .describe(
                'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
              ),
          }).describe('A list of subscriptions. 1 subscribed-to id, and N subscriber recipients.'),
        )
          .array()
          .describe('A nested list of subscriptions.'),
      }),
    )
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersUserIdPreferenceCenterSignedUrl: t.procedure
    .input(type({ user_id: 'string' }))
    .output(PreferenceCenterSignedUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
