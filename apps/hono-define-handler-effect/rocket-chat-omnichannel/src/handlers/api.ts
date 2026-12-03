import { Hono } from 'hono'
import {
  getApiV1LivechatUsersTypeHandler,
  postApiV1LivechatUsersTypeHandler,
  getApiV1LivechatUsersTypeIdHandler,
  deleteApiV1LivechatUsersTypeIdHandler,
  getApiV1LivechatAgentInfoRidTokenHandler,
  getApiV1LivechatAgentNextTokenHandler,
  postApiV1LivechatAgentsSaveInfoHandler,
  postApiV1LivechatAgentStatusHandler,
  getApiV1OmnichannelContactHandler,
  postApiV1OmnichannelContactHandler,
  getApiV1OmnichannelContactSearchHandler,
  postApiV1OmnichannelContactsHandler,
  postApiV1OmnichannelContactsUpdateHandler,
  postApiV1OmnichannelContactsConflictsHandler,
  getApiV1OmnichannelContactsGetHandler,
  getApiV1OmnichannelContactsSearchHandler,
  getApiV1OmnichannelContactsChannelsHandler,
  getApiV1OmnichannelContactsHistoryHandler,
  getApiV1OmnichannelContactsCheckExistenceHandler,
  postApiV1OmnichannelContactsBlockHandler,
  postApiV1OmnichannelContactsUnblockHandler,
  getApiV1LivechatAnalyticsAgentOverviewHandler,
  getApiV1LivechatAnalyticsOverviewHandler,
  getApiV1LivechatConfigHandler,
  getApiV1LivechatRoomsHandler,
  getApiV1LivechatRoomHandler,
  postApiV1LivechatRoomCloseHandler,
  postApiV1LivechatRoomCloseByUserHandler,
  getApiV1LivechatRoomJoinHandler,
  postApiV1LivechatRoomSaveInfoHandler,
  postApiV1LivechatRoomForwardHandler,
  getApiV1LivechatTransferHistoryRidHandler,
  postApiV1LivechatRoomSurveyHandler,
  postApiV1LivechatRoomOnHoldHandler,
  postApiV1LivechatUploadRidHandler,
  postApiV1LivechatRoomRidPriorityHandler,
  deleteApiV1LivechatRoomRidPriorityHandler,
  postApiV1LivechatRoomsRemoveAllClosedRoomsHandler,
  postApiV1LivechatRoomsDeleteHandler,
  postApiV1LivechatRoomResumeOnHoldHandler,
  getApiV1LivechatRoomsFiltersHandler,
  postApiV1LivechatVisitorDepartmentTransferHandler,
  getApiV1LivechatDepartmentHandler,
  postApiV1LivechatDepartmentHandler,
  getApiV1LivechatDepartmentIdHandler,
  putApiV1LivechatDepartmentIdHandler,
  deleteApiV1LivechatDepartmentIdHandler,
  getApiV1LivechatDepartmentAutocompleteHandler,
  getApiV1LivechatDepartmentIdAgentsHandler,
  postApiV1LivechatDepartmentIdAgentsHandler,
  getApiV1LivechatDepartmentListByIdsHandler,
  getApiV1LivechatAnalyticsDepartmentsAmountOfChatsHandler,
  getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeHandler,
  getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeHandler,
  getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeHandler,
  getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeHandler,
  getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsHandler,
  getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsHandler,
  getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsHandler,
  getApiV1LivechatDepartmentsArchivedHandler,
  postApiV1LivechatDepartmentIdArchiveHandler,
  postApiV1LivechatDepartmentIdUnarchiveHandler,
  getApiV1LivechatDepartmentIsDepartmentCreationAvailableHandler,
  postApiV1LivechatCustomFieldsSaveHandler,
  postApiV1LivechatCustomFieldHandler,
  postApiV1LivechatCustomFieldsHandler,
  getApiV1LivechatCustomFieldsHandler,
  getApiV1LivechatCustomFieldsIdHandler,
  postApiV1LivechatCustomFieldsDeleteHandler,
  postApiV1LivechatPageVisitedHandler,
  postApiV1LivechatTranscriptHandler,
  postApiV1LivechatTranscriptRidHandler,
  deleteApiV1LivechatTranscriptRidHandler,
  postApiV1OmnichannelRidRequestTranscriptHandler,
  getApiV1LivechatAgentsAgentIdDepartmentsHandler,
  getApiV1LivechatAnalyticsAgentsAverageServiceTimeHandler,
  getApiV1LivechatAnalyticsAgentsTotalServiceTimeHandler,
  getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryHandler,
  getApiV1LivechatAppearanceHandler,
  postApiV1LivechatAppearanceHandler,
  getApiV1LivechatBusinessHoursHandler,
  getApiV1LivechatBusinessHourHandler,
  postApiV1LivechatBusinessHoursRemoveHandler,
  postApiV1LivechatBusinessHoursSaveHandler,
  getApiV1LivechatAnalyticsDashboardsConversationTotalizersHandler,
  getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersHandler,
  getApiV1LivechatAnalyticsDashboardsChatsTotalizersHandler,
  getApiV1LivechatAnalyticsDashboardsProductivityTotalizersHandler,
  getApiV1LivechatAnalyticsDashboardsChartsChatsHandler,
  getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentHandler,
  getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusHandler,
  getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentHandler,
  getApiV1LivechatAnalyticsDashboardsChartsTimingsHandler,
  getApiV1LivechatLivechatAnalyticsDashboardsChartsDataHandler,
  getApiV1LivechatInquiriesListHandler,
  postApiV1LivechatInquiriesTakeHandler,
  getApiV1LivechatInquiriesQueuedForUserHandler,
  getApiV1LivechatInquiriesGetOneHandler,
  putApiV1LivechatInquirySetSLAHandler,
  postApiV1LivechatInquiriesReturnAsInquiryHandler,
  getApiV1LivechatIntegrationsSettingsHandler,
  getApiV1LivechatQueueHandler,
  postApiV1LivechatSmsIncomingServiceHandler,
  getApiV1LivechatConfigRoutingHandler,
  getApiV1LivechatTriggersHandler,
  postApiV1LivechatTriggersHandler,
  getApiV1LivechatTriggersIdHandler,
  deleteApiV1LivechatTriggersIdHandler,
  postApiV1LivechatTriggersExternalServiceTestHandler,
  getApiV1LivechatMonitorsHandler,
  getApiV1LivechatMonitorsUsernameHandler,
  postApiV1LivechatMonitorsDeleteHandler,
  postApiV1LivechatMonitorsCreateHandler,
  getApiV1LivechatPrioritiesHandler,
  getApiV1LivechatPrioritiesPriorityIdHandler,
  putApiV1LivechatPrioritiesPriorityIdHandler,
  getApiV1LivechatPrioritiesResetHandler,
  postApiV1LivechatPrioritiesResetHandler,
  getApiV1LivechatTagsHandler,
  getApiV1LivechatTagsTagIdHandler,
  postApiV1LivechatTagsDeleteHandler,
  postApiV1LivechatTagsSaveHandler,
  getApiV1LivechatUnitsHandler,
  postApiV1LivechatUnitsHandler,
  getApiV1LivechatUnitsIdHandler,
  postApiV1LivechatUnitsIdHandler,
  deleteApiV1LivechatUnitsIdHandler,
  getApiV1LivechatUnitsUnitIdMonitorsHandler,
  getApiV1LivechatUnitsUnitIdDepartmentsAvailableHandler,
  getApiV1LivechatUnitsUnitIdDepartmentsHandler,
  getApiV1LivechatAnalyticsDashboardsConversationsByStatusHandler,
  getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentHandler,
  getApiV1LivechatAnalyticsDashboardsConversationsByTagsHandler,
  getApiV1LivechatAnalyticsDashboardsConversationsByAgentHandler,
  getApiV1LivechatAnalyticsDashboardsConversationsBySourceHandler,
  getApiV1LivechatSlaHandler,
  postApiV1LivechatSlaHandler,
  getApiV1LivechatSlaSlaIdHandler,
  putApiV1LivechatSlaSlaIdHandler,
  deleteApiV1LivechatSlaSlaIdHandler,
  postApiV1LivechatVisitorHandler,
  getApiV1LivechatVisitorTokenHandler,
  deleteApiV1LivechatVisitorTokenHandler,
  getApiV1LivechatVisitorsInfoHandler,
  getApiV1LivechatVisitorTokenRoomHandler,
  getApiV1LivechatVisitorsSearchHandler,
  getApiV1LivechatVisitorsPagesVisitedRoomIdHandler,
  getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdHandler,
  getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdHandler,
  getApiV1LivechatVisitorsAutocompleteHandler,
  postApiV1LivechatVisitorStatusHandler,
  getApiV1CannedResponsesHandler,
  postApiV1CannedResponsesHandler,
  getApiV1CannedResponsesGetHandler,
  getApiV1CannedResponsesIdHandler,
  deleteApiV1CannedResponsesIdHandler,
  postApiV1LivechatMessageHandler,
  postApiV1LivechatMessagesHandler,
  getApiV1LivechatMessageIdHandler,
  putApiV1LivechatMessageIdHandler,
  deleteApiV1LivechatMessageIdHandler,
  getApiV1LivechatMessagesHistoryRidHandler,
  postApiV1LivechatOfflineMessageHandler,
  getApiV1LivechatRidMessagesHandler,
  postApiV1OmnichannelIntegrationsHandler,
  postApiV1LivechatWebhookTestHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/livechat/users/:type',
    getApiV1LivechatUsersTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/users/:type',
    postApiV1LivechatUsersTypeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/users/:type/:_id',
    getApiV1LivechatUsersTypeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/livechat/users/:type/:_id',
    deleteApiV1LivechatUsersTypeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/agent.info/:rid/:token',
    getApiV1LivechatAgentInfoRidTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/agent.next/:token',
    getApiV1LivechatAgentNextTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/agents.saveInfo',
    postApiV1LivechatAgentsSaveInfoHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/agent.status',
    postApiV1LivechatAgentStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/omnichannel/contact',
    getApiV1OmnichannelContactHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/omnichannel/contact',
    postApiV1OmnichannelContactHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/omnichannel/contact.search',
    getApiV1OmnichannelContactSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/omnichannel/contacts',
    postApiV1OmnichannelContactsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/omnichannel/contacts.update',
    postApiV1OmnichannelContactsUpdateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/omnichannel/contacts.conflicts',
    postApiV1OmnichannelContactsConflictsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/omnichannel/contacts.get',
    getApiV1OmnichannelContactsGetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/omnichannel/contacts.search',
    getApiV1OmnichannelContactsSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/omnichannel/contacts.channels',
    getApiV1OmnichannelContactsChannelsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/omnichannel/contacts.history',
    getApiV1OmnichannelContactsHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/omnichannel/contacts.checkExistence',
    getApiV1OmnichannelContactsCheckExistenceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/omnichannel/contacts.block',
    postApiV1OmnichannelContactsBlockHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/omnichannel/contacts.unblock',
    postApiV1OmnichannelContactsUnblockHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/analytics/agent-overview',
    getApiV1LivechatAnalyticsAgentOverviewHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/analytics/overview',
    getApiV1LivechatAnalyticsOverviewHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/config',
    getApiV1LivechatConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/rooms',
    getApiV1LivechatRoomsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/room',
    getApiV1LivechatRoomHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/room.close',
    postApiV1LivechatRoomCloseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/room.closeByUser',
    postApiV1LivechatRoomCloseByUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/room.join',
    getApiV1LivechatRoomJoinHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/room.saveInfo',
    postApiV1LivechatRoomSaveInfoHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/room.forward',
    postApiV1LivechatRoomForwardHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/transfer.history/:rid',
    getApiV1LivechatTransferHistoryRidHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/room.survey',
    postApiV1LivechatRoomSurveyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/room.onHold',
    postApiV1LivechatRoomOnHoldHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/upload/:rid',
    postApiV1LivechatUploadRidHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/room/:rid/priority',
    postApiV1LivechatRoomRidPriorityHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/livechat/room/:rid/priority',
    deleteApiV1LivechatRoomRidPriorityHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/rooms.removeAllClosedRooms',
    postApiV1LivechatRoomsRemoveAllClosedRoomsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/rooms.delete',
    postApiV1LivechatRoomsDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/room.resumeOnHold',
    postApiV1LivechatRoomResumeOnHoldHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/rooms/filters',
    getApiV1LivechatRoomsFiltersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/visitor/department.transfer',
    postApiV1LivechatVisitorDepartmentTransferHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/department',
    getApiV1LivechatDepartmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/department',
    postApiV1LivechatDepartmentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/department/:_id',
    getApiV1LivechatDepartmentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/livechat/department/:_id',
    putApiV1LivechatDepartmentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/livechat/department/:_id',
    deleteApiV1LivechatDepartmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/department.autocomplete',
    getApiV1LivechatDepartmentAutocompleteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/department/:_id/agents',
    getApiV1LivechatDepartmentIdAgentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/department/:_id/agents',
    postApiV1LivechatDepartmentIdAgentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/department.listByIds',
    getApiV1LivechatDepartmentListByIdsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/analytics/departments/amount-of-chats',
    getApiV1LivechatAnalyticsDepartmentsAmountOfChatsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/analytics/departments/average-service-time',
    getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/analytics/departments/average-chat-duration-time',
    getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/analytics/departments/total-service-time',
    getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/analytics/departments/average-waiting-time',
    getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/analytics/departments/total-transferred-chats',
    getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/analytics/departments/total-abandoned-chats',
    getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/analytics/departments/percentage-abandoned-chats',
    getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/departments/archived',
    getApiV1LivechatDepartmentsArchivedHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/department/:_id/archive',
    postApiV1LivechatDepartmentIdArchiveHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/department/:_id/unarchive',
    postApiV1LivechatDepartmentIdUnarchiveHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/department/isDepartmentCreationAvailable',
    getApiV1LivechatDepartmentIsDepartmentCreationAvailableHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/custom-fields.save',
    postApiV1LivechatCustomFieldsSaveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/custom.field',
    postApiV1LivechatCustomFieldHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/custom.fields',
    postApiV1LivechatCustomFieldsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/custom-fields',
    getApiV1LivechatCustomFieldsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/custom-fields/:_id',
    getApiV1LivechatCustomFieldsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/custom-fields.delete',
    postApiV1LivechatCustomFieldsDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/page.visited',
    postApiV1LivechatPageVisitedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/transcript',
    postApiV1LivechatTranscriptHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/transcript/:rid',
    postApiV1LivechatTranscriptRidHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/livechat/transcript/:rid',
    deleteApiV1LivechatTranscriptRidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/omnichannel/:rid/request-transcript',
    postApiV1OmnichannelRidRequestTranscriptHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/agents/:agentId/departments',
    getApiV1LivechatAgentsAgentIdDepartmentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/analytics/agents/average-service-time',
    getApiV1LivechatAnalyticsAgentsAverageServiceTimeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/analytics/agents/total-service-time',
    getApiV1LivechatAnalyticsAgentsTotalServiceTimeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/analytics/agents/available-for-service-history',
    getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/appearance',
    getApiV1LivechatAppearanceHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/appearance',
    postApiV1LivechatAppearanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/business-hours',
    getApiV1LivechatBusinessHoursHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/business-hour',
    getApiV1LivechatBusinessHourHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/business-hours.remove',
    postApiV1LivechatBusinessHoursRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/business-hours.save',
    postApiV1LivechatBusinessHoursSaveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversation-totalizers',
    getApiV1LivechatAnalyticsDashboardsConversationTotalizersHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/agents-productivity-totalizers',
    getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/chats-totalizers',
    getApiV1LivechatAnalyticsDashboardsChatsTotalizersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/productivity-totalizers',
    getApiV1LivechatAnalyticsDashboardsProductivityTotalizersHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/chats',
    getApiV1LivechatAnalyticsDashboardsChartsChatsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/chats-per-agent',
    getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/agents-status',
    getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/chats-per-department',
    getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/timings',
    getApiV1LivechatAnalyticsDashboardsChartsTimingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/livechat/analytics/dashboards/charts-data',
    getApiV1LivechatLivechatAnalyticsDashboardsChartsDataHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/inquiries.list',
    getApiV1LivechatInquiriesListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/inquiries.take',
    postApiV1LivechatInquiriesTakeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/inquiries.queuedForUser',
    getApiV1LivechatInquiriesQueuedForUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/inquiries.getOne',
    getApiV1LivechatInquiriesGetOneHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/livechat/inquiry.setSLA',
    putApiV1LivechatInquirySetSLAHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/inquiries.returnAsInquiry',
    postApiV1LivechatInquiriesReturnAsInquiryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/integrations.settings',
    getApiV1LivechatIntegrationsSettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/queue',
    getApiV1LivechatQueueHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/sms-incoming/:service',
    postApiV1LivechatSmsIncomingServiceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/config/routing',
    getApiV1LivechatConfigRoutingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/triggers',
    getApiV1LivechatTriggersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/triggers',
    postApiV1LivechatTriggersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/triggers/:_id',
    getApiV1LivechatTriggersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/livechat/triggers/:_id',
    deleteApiV1LivechatTriggersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/triggers/external-service/test',
    postApiV1LivechatTriggersExternalServiceTestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/monitors',
    getApiV1LivechatMonitorsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/monitors/:username',
    getApiV1LivechatMonitorsUsernameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/monitors.delete',
    postApiV1LivechatMonitorsDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/monitors.create',
    postApiV1LivechatMonitorsCreateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/priorities',
    getApiV1LivechatPrioritiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/priorities/:priorityId',
    getApiV1LivechatPrioritiesPriorityIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/livechat/priorities/:priorityId',
    putApiV1LivechatPrioritiesPriorityIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/priorities.reset',
    getApiV1LivechatPrioritiesResetHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/priorities.reset',
    postApiV1LivechatPrioritiesResetHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/tags',
    getApiV1LivechatTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/tags/:tagId',
    getApiV1LivechatTagsTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/tags.delete',
    postApiV1LivechatTagsDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/tags.save',
    postApiV1LivechatTagsSaveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/units',
    getApiV1LivechatUnitsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/units',
    postApiV1LivechatUnitsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/units/:id',
    getApiV1LivechatUnitsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/units/:id',
    postApiV1LivechatUnitsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/livechat/units/:id',
    deleteApiV1LivechatUnitsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/units/:unitId/monitors',
    getApiV1LivechatUnitsUnitIdMonitorsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/units/:unitId/departments/available',
    getApiV1LivechatUnitsUnitIdDepartmentsAvailableHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/units/:unitId/departments',
    getApiV1LivechatUnitsUnitIdDepartmentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-status',
    getApiV1LivechatAnalyticsDashboardsConversationsByStatusHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-department',
    getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-tags',
    getApiV1LivechatAnalyticsDashboardsConversationsByTagsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-agent',
    getApiV1LivechatAnalyticsDashboardsConversationsByAgentHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-source',
    getApiV1LivechatAnalyticsDashboardsConversationsBySourceHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/sla',
    getApiV1LivechatSlaHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/sla',
    postApiV1LivechatSlaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/sla/:slaId',
    getApiV1LivechatSlaSlaIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/livechat/sla/:slaId',
    putApiV1LivechatSlaSlaIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/livechat/sla/:slaId',
    deleteApiV1LivechatSlaSlaIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/visitor',
    postApiV1LivechatVisitorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/visitor/:token',
    getApiV1LivechatVisitorTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/livechat/visitor/:token',
    deleteApiV1LivechatVisitorTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/visitors.info',
    getApiV1LivechatVisitorsInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/visitor/:token/room',
    getApiV1LivechatVisitorTokenRoomHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/visitors.search',
    getApiV1LivechatVisitorsSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/visitors.pagesVisited/:roomId',
    getApiV1LivechatVisitorsPagesVisitedRoomIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/visitors.chatHistory/room/:roomId/visitor/:visitorId',
    getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/visitors.searchChats/room/:roomId/visitor/:visitorId',
    getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/livechat/visitors.autocomplete',
    getApiV1LivechatVisitorsAutocompleteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/visitor.status',
    postApiV1LivechatVisitorStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/canned-responses',
    getApiV1CannedResponsesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/canned-responses',
    postApiV1CannedResponsesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/canned-responses.get',
    getApiV1CannedResponsesGetHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/canned-responses/:_id',
    getApiV1CannedResponsesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/canned-responses/:_id',
    deleteApiV1CannedResponsesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/message',
    postApiV1LivechatMessageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/messages',
    postApiV1LivechatMessagesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/message/:_id',
    getApiV1LivechatMessageIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/livechat/message/:_id',
    putApiV1LivechatMessageIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/livechat/message/:_id',
    deleteApiV1LivechatMessageIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/messages.history/:rid',
    getApiV1LivechatMessagesHistoryRidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/offline.message',
    postApiV1LivechatOfflineMessageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/livechat/:rid/messages',
    getApiV1LivechatRidMessagesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/omnichannel/integrations',
    postApiV1OmnichannelIntegrationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/livechat/webhook.test',
    postApiV1LivechatWebhookTestHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
