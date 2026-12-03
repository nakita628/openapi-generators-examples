import { Hono } from 'hono'
import {
  getV1ObjectsCollectionIdHandler,
  putV1ObjectsCollectionIdHandler,
  deleteV1ObjectsCollectionIdHandler,
  putV1UsersUserIdGuidesMessagesInteractedHandler,
  postV1IntegrationsCensusCustomDestinationHandler,
  getV1UsersUserIdSubscriptionsHandler,
  postV1WorkflowsKeyCancelHandler,
  putV1UsersUserIdGuidesMessagesArchivedHandler,
  deleteV1UsersUserIdGuidesMessagesArchivedHandler,
  putV1UsersUserIdPreferencesIdChannelTypesHandler,
  putV1ObjectsCollectionObjectIdPreferencesIdCategoriesHandler,
  getV1MessagesHandler,
  putV1UsersUserIdPreferencesIdChannelTypesTypeHandler,
  getV1ProvidersMsTeamsChannelIdChannelsHandler,
  putV1MessagesMessageIdInteractedHandler,
  getV1MessagesMessageIdEventsHandler,
  getV1UsersUserIdMessagesHandler,
  putV1ProvidersSlackChannelIdRevokeAccessHandler,
  postV1ObjectsCollectionBulkDeleteHandler,
  putV1UsersUserIdPreferencesIdWorkflowsHandler,
  getV1UsersUserIdGuidesChannelIdHandler,
  getV1UsersUserIdSchedulesHandler,
  putV1ObjectsCollectionObjectIdPreferencesIdCategoriesKeyHandler,
  putV1UsersUserIdPreferencesIdCategoriesKeyHandler,
  getV1MessagesMessageIdContentHandler,
  getV1ProvidersMsTeamsChannelIdAuthCheckHandler,
  putV1ProvidersMsTeamsChannelIdRevokeAccessHandler,
  getV1UsersUserIdFeedsIdSettingsHandler,
  putV1UsersUserIdGuidesEngagementsResetHandler,
  getV1ObjectsCollectionObjectIdPreferencesHandler,
  getV1MessagesMessageIdActivitiesHandler,
  getV1TenantsHandler,
  putV1ObjectsCollectionObjectIdPreferencesIdWorkflowsHandler,
  getV1ObjectsCollectionIdMessagesHandler,
  postV1NotifyHandler,
  postV1MessagesBatchArchivedHandler,
  getV1UsersUserIdFeedsIdHandler,
  postV1MessagesBatchUnarchivedHandler,
  getV1ProvidersMsTeamsChannelIdTeamsHandler,
  postV1UsersUserIdMergeHandler,
  postV1ObjectsCollectionBulkSubscriptionsDeleteHandler,
  putV1UsersUserIdPreferencesIdCategoriesHandler,
  getV1ObjectsCollectionHandler,
  getV1UsersHandler,
  getV1WorkflowRecipientRunsIdHandler,
  putV1MessagesMessageIdSeenHandler,
  deleteV1MessagesMessageIdSeenHandler,
  getV1ProvidersSlackChannelIdAuthCheckHandler,
  postV1UsersBulkDeleteHandler,
  postV1NotifyCancelHandler,
  putV1ObjectsCollectionObjectIdPreferencesIdChannelTypesTypeHandler,
  putV1ObjectsCollectionObjectIdPreferencesIdChannelTypesHandler,
  postV1UsersBulkIdentifyHandler,
  postV1TenantsBulkSetHandler,
  getV1AudiencesKeyMembersHandler,
  postV1AudiencesKeyMembersHandler,
  deleteV1AudiencesKeyMembersHandler,
  putV1MessagesMessageIdArchivedHandler,
  deleteV1MessagesMessageIdArchivedHandler,
  postV1WorkflowsKeyTriggerHandler,
  putV1UsersUserIdGuidesMessagesMessageIdArchivedHandler,
  postV1TenantsBulkDeleteHandler,
  deleteV1MessagesMessageIdUnreadHandler,
  getV1UsersUserIdHandler,
  putV1UsersUserIdHandler,
  deleteV1UsersUserIdHandler,
  postV1MessagesBatchInteractedHandler,
  getV1TenantsIdHandler,
  putV1TenantsIdHandler,
  deleteV1TenantsIdHandler,
  putV1UsersUserIdGuidesMessagesSeenHandler,
  deleteV1MessagesMessageIdUnseenHandler,
  getV1ObjectsCollectionObjectIdSubscriptionsHandler,
  postV1ObjectsCollectionObjectIdSubscriptionsHandler,
  deleteV1ObjectsCollectionObjectIdSubscriptionsHandler,
  putV1ObjectsCollectionObjectIdPreferencesIdWorkflowsKeyHandler,
  putV1MessagesMessageIdReadHandler,
  deleteV1MessagesMessageIdReadHandler,
  getV1UsersUserIdPreferenceCenterConfigHandler,
  getV1UsersUserIdChannelDataChannelIdHandler,
  putV1UsersUserIdChannelDataChannelIdHandler,
  deleteV1UsersUserIdChannelDataChannelIdHandler,
  putV1UsersUserIdPreferencesIdWorkflowsKeyHandler,
  getV1SchedulesHandler,
  putV1SchedulesHandler,
  postV1SchedulesHandler,
  deleteV1SchedulesHandler,
  getV1ObjectsCollectionObjectIdPreferencesIdHandler,
  putV1ObjectsCollectionObjectIdPreferencesIdHandler,
  deleteV1ObjectsCollectionObjectIdPreferencesIdHandler,
  putV1UsersUserIdGuidesMessagesMessageIdSeenHandler,
  postV1ObjectsCollectionBulkSetHandler,
  postV1IntegrationsHightouchEmbeddedDestinationHandler,
  postV1MessagesBatchUnseenHandler,
  getV1ObjectsCollectionIdSchedulesHandler,
  postV1SchedulesBulkCreateHandler,
  getV1ObjectsCollectionObjectIdChannelDataChannelIdHandler,
  putV1ObjectsCollectionObjectIdChannelDataChannelIdHandler,
  deleteV1ObjectsCollectionObjectIdChannelDataChannelIdHandler,
  postV1MessagesBatchUnreadHandler,
  getV1ProvidersSlackChannelIdChannelsHandler,
  getV1WorkflowRecipientRunsHandler,
  postV1MessagesBatchSeenHandler,
  postV1UsersBulkPreferencesHandler,
  postV1MessagesBatchReadHandler,
  getV1MessagesBatchContentHandler,
  getV1MessagesMessageIdDeliveryLogsHandler,
  putV1UsersUserIdGuidesMessagesMessageIdInteractedHandler,
  getV1MessagesMessageIdHandler,
  postV1ChannelsChannelIdMessagesBulkActionHandler,
  deleteV1MessagesMessageIdUnarchivedHandler,
  getV1BulkOperationsIdHandler,
  getV1UsersUserIdPreferencesHandler,
  getV1UsersUserIdPreferencesIdHandler,
  putV1UsersUserIdPreferencesIdHandler,
  deleteV1UsersUserIdPreferencesIdHandler,
  postV1ObjectsCollectionBulkSubscriptionsAddHandler,
  postV1UsersUserIdPreferenceCenterSignedUrlHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/objects/:collection/:id',
    getV1ObjectsCollectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/objects/:collection/:id',
    putV1ObjectsCollectionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/objects/:collection/:id',
    deleteV1ObjectsCollectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/users/:user_id/guides/messages/interacted',
    putV1UsersUserIdGuidesMessagesInteractedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/integrations/census/custom-destination',
    postV1IntegrationsCensusCustomDestinationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/:user_id/subscriptions',
    getV1UsersUserIdSubscriptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/:key/cancel',
    postV1WorkflowsKeyCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/users/:user_id/guides/messages/archived',
    putV1UsersUserIdGuidesMessagesArchivedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/users/:user_id/guides/messages/archived',
    deleteV1UsersUserIdGuidesMessagesArchivedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/users/:user_id/preferences/:id/channel_types',
    putV1UsersUserIdPreferencesIdChannelTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/objects/:collection/:object_id/preferences/:id/categories',
    putV1ObjectsCollectionObjectIdPreferencesIdCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/messages',
    getV1MessagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/users/:user_id/preferences/:id/channel_types/:type',
    putV1UsersUserIdPreferencesIdChannelTypesTypeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/providers/ms-teams/:channel_id/channels',
    getV1ProvidersMsTeamsChannelIdChannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/messages/:message_id/interacted',
    putV1MessagesMessageIdInteractedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/messages/:message_id/events',
    getV1MessagesMessageIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/:user_id/messages',
    getV1UsersUserIdMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/providers/slack/:channel_id/revoke_access',
    putV1ProvidersSlackChannelIdRevokeAccessHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/objects/:collection/bulk/delete',
    postV1ObjectsCollectionBulkDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/users/:user_id/preferences/:id/workflows',
    putV1UsersUserIdPreferencesIdWorkflowsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/:user_id/guides/:channel_id',
    getV1UsersUserIdGuidesChannelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/:user_id/schedules',
    getV1UsersUserIdSchedulesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/objects/:collection/:object_id/preferences/:id/categories/:key',
    putV1ObjectsCollectionObjectIdPreferencesIdCategoriesKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/users/:user_id/preferences/:id/categories/:key',
    putV1UsersUserIdPreferencesIdCategoriesKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/messages/:message_id/content',
    getV1MessagesMessageIdContentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/providers/ms-teams/:channel_id/auth_check',
    getV1ProvidersMsTeamsChannelIdAuthCheckHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/providers/ms-teams/:channel_id/revoke_access',
    putV1ProvidersMsTeamsChannelIdRevokeAccessHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/:user_id/feeds/:id/settings',
    getV1UsersUserIdFeedsIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/users/:user_id/guides/engagements/reset',
    putV1UsersUserIdGuidesEngagementsResetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/objects/:collection/:object_id/preferences',
    getV1ObjectsCollectionObjectIdPreferencesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/messages/:message_id/activities',
    getV1MessagesMessageIdActivitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tenants',
    getV1TenantsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/objects/:collection/:object_id/preferences/:id/workflows',
    putV1ObjectsCollectionObjectIdPreferencesIdWorkflowsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/objects/:collection/:id/messages',
    getV1ObjectsCollectionIdMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/notify',
    postV1NotifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/messages/batch/archived',
    postV1MessagesBatchArchivedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/:user_id/feeds/:id',
    getV1UsersUserIdFeedsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/messages/batch/unarchived',
    postV1MessagesBatchUnarchivedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/providers/ms-teams/:channel_id/teams',
    getV1ProvidersMsTeamsChannelIdTeamsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/users/:user_id/merge',
    postV1UsersUserIdMergeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/objects/:collection/bulk/subscriptions/delete',
    postV1ObjectsCollectionBulkSubscriptionsDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/users/:user_id/preferences/:id/categories',
    putV1UsersUserIdPreferencesIdCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/objects/:collection',
    getV1ObjectsCollectionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users',
    getV1UsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflow_recipient_runs/:id',
    getV1WorkflowRecipientRunsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/messages/:message_id/seen',
    putV1MessagesMessageIdSeenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/messages/:message_id/seen',
    deleteV1MessagesMessageIdSeenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/providers/slack/:channel_id/auth_check',
    getV1ProvidersSlackChannelIdAuthCheckHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/users/bulk/delete',
    postV1UsersBulkDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/notify/cancel',
    postV1NotifyCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/objects/:collection/:object_id/preferences/:id/channel_types/:type',
    putV1ObjectsCollectionObjectIdPreferencesIdChannelTypesTypeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/objects/:collection/:object_id/preferences/:id/channel_types',
    putV1ObjectsCollectionObjectIdPreferencesIdChannelTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/users/bulk/identify',
    postV1UsersBulkIdentifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tenants/bulk/set',
    postV1TenantsBulkSetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/audiences/:key/members',
    getV1AudiencesKeyMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/audiences/:key/members',
    postV1AudiencesKeyMembersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/audiences/:key/members',
    deleteV1AudiencesKeyMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/messages/:message_id/archived',
    putV1MessagesMessageIdArchivedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/messages/:message_id/archived',
    deleteV1MessagesMessageIdArchivedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workflows/:key/trigger',
    postV1WorkflowsKeyTriggerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/users/:user_id/guides/messages/:message_id/archived',
    putV1UsersUserIdGuidesMessagesMessageIdArchivedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tenants/bulk/delete',
    postV1TenantsBulkDeleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/messages/:message_id/unread',
    deleteV1MessagesMessageIdUnreadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/:user_id',
    getV1UsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/users/:user_id',
    putV1UsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/users/:user_id',
    deleteV1UsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/messages/batch/interacted',
    postV1MessagesBatchInteractedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tenants/:id',
    getV1TenantsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/tenants/:id',
    putV1TenantsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/tenants/:id',
    deleteV1TenantsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/users/:user_id/guides/messages/seen',
    putV1UsersUserIdGuidesMessagesSeenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/messages/:message_id/unseen',
    deleteV1MessagesMessageIdUnseenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/objects/:collection/:object_id/subscriptions',
    getV1ObjectsCollectionObjectIdSubscriptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/objects/:collection/:object_id/subscriptions',
    postV1ObjectsCollectionObjectIdSubscriptionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/objects/:collection/:object_id/subscriptions',
    deleteV1ObjectsCollectionObjectIdSubscriptionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/objects/:collection/:object_id/preferences/:id/workflows/:key',
    putV1ObjectsCollectionObjectIdPreferencesIdWorkflowsKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/messages/:message_id/read',
    putV1MessagesMessageIdReadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/messages/:message_id/read',
    deleteV1MessagesMessageIdReadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/:user_id/preference_center/config',
    getV1UsersUserIdPreferenceCenterConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/:user_id/channel_data/:channel_id',
    getV1UsersUserIdChannelDataChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/users/:user_id/channel_data/:channel_id',
    putV1UsersUserIdChannelDataChannelIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/users/:user_id/channel_data/:channel_id',
    deleteV1UsersUserIdChannelDataChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/users/:user_id/preferences/:id/workflows/:key',
    putV1UsersUserIdPreferencesIdWorkflowsKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/schedules',
    getV1SchedulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/schedules',
    putV1SchedulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/schedules',
    postV1SchedulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/schedules',
    deleteV1SchedulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/objects/:collection/:object_id/preferences/:id',
    getV1ObjectsCollectionObjectIdPreferencesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/objects/:collection/:object_id/preferences/:id',
    putV1ObjectsCollectionObjectIdPreferencesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/objects/:collection/:object_id/preferences/:id',
    deleteV1ObjectsCollectionObjectIdPreferencesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/users/:user_id/guides/messages/:message_id/seen',
    putV1UsersUserIdGuidesMessagesMessageIdSeenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/objects/:collection/bulk/set',
    postV1ObjectsCollectionBulkSetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/integrations/hightouch/embedded-destination',
    postV1IntegrationsHightouchEmbeddedDestinationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/messages/batch/unseen',
    postV1MessagesBatchUnseenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/objects/:collection/:id/schedules',
    getV1ObjectsCollectionIdSchedulesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/schedules/bulk/create',
    postV1SchedulesBulkCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/objects/:collection/:object_id/channel_data/:channel_id',
    getV1ObjectsCollectionObjectIdChannelDataChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/objects/:collection/:object_id/channel_data/:channel_id',
    putV1ObjectsCollectionObjectIdChannelDataChannelIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/objects/:collection/:object_id/channel_data/:channel_id',
    deleteV1ObjectsCollectionObjectIdChannelDataChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/messages/batch/unread',
    postV1MessagesBatchUnreadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/providers/slack/:channel_id/channels',
    getV1ProvidersSlackChannelIdChannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workflow_recipient_runs',
    getV1WorkflowRecipientRunsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/messages/batch/seen',
    postV1MessagesBatchSeenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/users/bulk/preferences',
    postV1UsersBulkPreferencesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/messages/batch/read',
    postV1MessagesBatchReadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/messages/batch/content',
    getV1MessagesBatchContentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/messages/:message_id/delivery_logs',
    getV1MessagesMessageIdDeliveryLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/users/:user_id/guides/messages/:message_id/interacted',
    putV1UsersUserIdGuidesMessagesMessageIdInteractedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/messages/:message_id',
    getV1MessagesMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/channels/:channel_id/messages/bulk/:action',
    postV1ChannelsChannelIdMessagesBulkActionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/messages/:message_id/unarchived',
    deleteV1MessagesMessageIdUnarchivedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/bulk_operations/:id',
    getV1BulkOperationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/:user_id/preferences',
    getV1UsersUserIdPreferencesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/:user_id/preferences/:id',
    getV1UsersUserIdPreferencesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/users/:user_id/preferences/:id',
    putV1UsersUserIdPreferencesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/users/:user_id/preferences/:id',
    deleteV1UsersUserIdPreferencesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/objects/:collection/bulk/subscriptions/add',
    postV1ObjectsCollectionBulkSubscriptionsAddHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/users/:user_id/preference_center/signed_url',
    postV1UsersUserIdPreferenceCenterSignedUrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
