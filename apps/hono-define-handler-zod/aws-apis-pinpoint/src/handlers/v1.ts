import { Hono } from 'hono'
import {
  getV1AppsHandler,
  postV1AppsHandler,
  getV1AppsApplicationIdCampaignsHandler,
  postV1AppsApplicationIdCampaignsHandler,
  getV1TemplatesTemplateNameEmailHandler,
  putV1TemplatesTemplateNameEmailHandler,
  postV1TemplatesTemplateNameEmailHandler,
  deleteV1TemplatesTemplateNameEmailHandler,
  getV1AppsApplicationIdJobsExportHandler,
  postV1AppsApplicationIdJobsExportHandler,
  getV1AppsApplicationIdJobsImportHandler,
  postV1AppsApplicationIdJobsImportHandler,
  getV1TemplatesTemplateNameInappHandler,
  putV1TemplatesTemplateNameInappHandler,
  postV1TemplatesTemplateNameInappHandler,
  deleteV1TemplatesTemplateNameInappHandler,
  getV1AppsApplicationIdJourneysHandler,
  postV1AppsApplicationIdJourneysHandler,
  getV1TemplatesTemplateNamePushHandler,
  putV1TemplatesTemplateNamePushHandler,
  postV1TemplatesTemplateNamePushHandler,
  deleteV1TemplatesTemplateNamePushHandler,
  getV1RecommendersHandler,
  postV1RecommendersHandler,
  getV1AppsApplicationIdSegmentsHandler,
  postV1AppsApplicationIdSegmentsHandler,
  getV1TemplatesTemplateNameSmsHandler,
  putV1TemplatesTemplateNameSmsHandler,
  postV1TemplatesTemplateNameSmsHandler,
  deleteV1TemplatesTemplateNameSmsHandler,
  getV1TemplatesTemplateNameVoiceHandler,
  putV1TemplatesTemplateNameVoiceHandler,
  postV1TemplatesTemplateNameVoiceHandler,
  deleteV1TemplatesTemplateNameVoiceHandler,
  getV1AppsApplicationIdChannelsAdmHandler,
  putV1AppsApplicationIdChannelsAdmHandler,
  deleteV1AppsApplicationIdChannelsAdmHandler,
  getV1AppsApplicationIdChannelsApnsHandler,
  putV1AppsApplicationIdChannelsApnsHandler,
  deleteV1AppsApplicationIdChannelsApnsHandler,
  getV1AppsApplicationIdChannelsApnsSandboxHandler,
  putV1AppsApplicationIdChannelsApnsSandboxHandler,
  deleteV1AppsApplicationIdChannelsApnsSandboxHandler,
  getV1AppsApplicationIdChannelsApnsVoipHandler,
  putV1AppsApplicationIdChannelsApnsVoipHandler,
  deleteV1AppsApplicationIdChannelsApnsVoipHandler,
  getV1AppsApplicationIdChannelsApnsVoipSandboxHandler,
  putV1AppsApplicationIdChannelsApnsVoipSandboxHandler,
  deleteV1AppsApplicationIdChannelsApnsVoipSandboxHandler,
  getV1AppsApplicationIdHandler,
  deleteV1AppsApplicationIdHandler,
  getV1AppsApplicationIdChannelsBaiduHandler,
  putV1AppsApplicationIdChannelsBaiduHandler,
  deleteV1AppsApplicationIdChannelsBaiduHandler,
  getV1AppsApplicationIdCampaignsCampaignIdHandler,
  putV1AppsApplicationIdCampaignsCampaignIdHandler,
  deleteV1AppsApplicationIdCampaignsCampaignIdHandler,
  getV1AppsApplicationIdChannelsEmailHandler,
  putV1AppsApplicationIdChannelsEmailHandler,
  deleteV1AppsApplicationIdChannelsEmailHandler,
  getV1AppsApplicationIdEndpointsEndpointIdHandler,
  putV1AppsApplicationIdEndpointsEndpointIdHandler,
  deleteV1AppsApplicationIdEndpointsEndpointIdHandler,
  getV1AppsApplicationIdEventstreamHandler,
  postV1AppsApplicationIdEventstreamHandler,
  deleteV1AppsApplicationIdEventstreamHandler,
  getV1AppsApplicationIdChannelsGcmHandler,
  putV1AppsApplicationIdChannelsGcmHandler,
  deleteV1AppsApplicationIdChannelsGcmHandler,
  getV1AppsApplicationIdJourneysJourneyIdHandler,
  putV1AppsApplicationIdJourneysJourneyIdHandler,
  deleteV1AppsApplicationIdJourneysJourneyIdHandler,
  getV1RecommendersRecommenderIdHandler,
  putV1RecommendersRecommenderIdHandler,
  deleteV1RecommendersRecommenderIdHandler,
  getV1AppsApplicationIdSegmentsSegmentIdHandler,
  putV1AppsApplicationIdSegmentsSegmentIdHandler,
  deleteV1AppsApplicationIdSegmentsSegmentIdHandler,
  getV1AppsApplicationIdChannelsSmsHandler,
  putV1AppsApplicationIdChannelsSmsHandler,
  deleteV1AppsApplicationIdChannelsSmsHandler,
  getV1AppsApplicationIdUsersUserIdHandler,
  deleteV1AppsApplicationIdUsersUserIdHandler,
  getV1AppsApplicationIdChannelsVoiceHandler,
  putV1AppsApplicationIdChannelsVoiceHandler,
  deleteV1AppsApplicationIdChannelsVoiceHandler,
  getV1AppsApplicationIdKpisDaterangeKpiNameHandler,
  getV1AppsApplicationIdSettingsHandler,
  putV1AppsApplicationIdSettingsHandler,
  getV1AppsApplicationIdCampaignsCampaignIdActivitiesHandler,
  getV1AppsApplicationIdCampaignsCampaignIdKpisDaterangeKpiNameHandler,
  getV1AppsApplicationIdCampaignsCampaignIdVersionsVersionHandler,
  getV1AppsApplicationIdCampaignsCampaignIdVersionsHandler,
  getV1AppsApplicationIdChannelsHandler,
  getV1AppsApplicationIdJobsExportJobIdHandler,
  getV1AppsApplicationIdJobsImportJobIdHandler,
  getV1AppsApplicationIdEndpointsEndpointIdInappmessagesHandler,
  getV1AppsApplicationIdJourneysJourneyIdKpisDaterangeKpiNameHandler,
  getV1AppsApplicationIdJourneysJourneyIdActivitiesJourneyActivityIdExecutionMetricsHandler,
  getV1AppsApplicationIdJourneysJourneyIdExecutionMetricsHandler,
  getV1AppsApplicationIdSegmentsSegmentIdJobsExportHandler,
  getV1AppsApplicationIdSegmentsSegmentIdJobsImportHandler,
  getV1AppsApplicationIdSegmentsSegmentIdVersionsVersionHandler,
  getV1AppsApplicationIdSegmentsSegmentIdVersionsHandler,
  getV1TagsResourceArnHandler,
  postV1TagsResourceArnHandler,
  getV1TemplatesTemplateNameTemplateTypeVersionsHandler,
  getV1TemplatesHandler,
  postV1PhoneNumberValidateHandler,
  postV1AppsApplicationIdEventsHandler,
  putV1AppsApplicationIdAttributesAttributeTypeHandler,
  postV1AppsApplicationIdMessagesHandler,
  postV1AppsApplicationIdOtpHandler,
  postV1AppsApplicationIdUsersMessagesHandler,
  deleteV1TagsResourceArnTagKeysHandler,
  putV1AppsApplicationIdEndpointsHandler,
  putV1AppsApplicationIdJourneysJourneyIdStateHandler,
  putV1TemplatesTemplateNameTemplateTypeActiveVersionHandler,
  postV1AppsApplicationIdVerifyOtpHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/apps',
    getV1AppsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apps',
    postV1AppsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/campaigns',
    getV1AppsApplicationIdCampaignsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apps/:application-id/campaigns',
    postV1AppsApplicationIdCampaignsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/templates/:template-name/email',
    getV1TemplatesTemplateNameEmailHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/templates/:template-name/email',
    putV1TemplatesTemplateNameEmailHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/templates/:template-name/email',
    postV1TemplatesTemplateNameEmailHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/templates/:template-name/email',
    deleteV1TemplatesTemplateNameEmailHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/jobs/export',
    getV1AppsApplicationIdJobsExportHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apps/:application-id/jobs/export',
    postV1AppsApplicationIdJobsExportHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/jobs/import',
    getV1AppsApplicationIdJobsImportHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apps/:application-id/jobs/import',
    postV1AppsApplicationIdJobsImportHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/templates/:template-name/inapp',
    getV1TemplatesTemplateNameInappHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/templates/:template-name/inapp',
    putV1TemplatesTemplateNameInappHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/templates/:template-name/inapp',
    postV1TemplatesTemplateNameInappHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/templates/:template-name/inapp',
    deleteV1TemplatesTemplateNameInappHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/journeys',
    getV1AppsApplicationIdJourneysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apps/:application-id/journeys',
    postV1AppsApplicationIdJourneysHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/templates/:template-name/push',
    getV1TemplatesTemplateNamePushHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/templates/:template-name/push',
    putV1TemplatesTemplateNamePushHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/templates/:template-name/push',
    postV1TemplatesTemplateNamePushHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/templates/:template-name/push',
    deleteV1TemplatesTemplateNamePushHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/recommenders',
    getV1RecommendersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/recommenders',
    postV1RecommendersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/segments',
    getV1AppsApplicationIdSegmentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apps/:application-id/segments',
    postV1AppsApplicationIdSegmentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/templates/:template-name/sms',
    getV1TemplatesTemplateNameSmsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/templates/:template-name/sms',
    putV1TemplatesTemplateNameSmsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/templates/:template-name/sms',
    postV1TemplatesTemplateNameSmsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/templates/:template-name/sms',
    deleteV1TemplatesTemplateNameSmsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/templates/:template-name/voice',
    getV1TemplatesTemplateNameVoiceHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/templates/:template-name/voice',
    putV1TemplatesTemplateNameVoiceHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/templates/:template-name/voice',
    postV1TemplatesTemplateNameVoiceHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/templates/:template-name/voice',
    deleteV1TemplatesTemplateNameVoiceHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/channels/adm',
    getV1AppsApplicationIdChannelsAdmHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/apps/:application-id/channels/adm',
    putV1AppsApplicationIdChannelsAdmHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apps/:application-id/channels/adm',
    deleteV1AppsApplicationIdChannelsAdmHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/channels/apns',
    getV1AppsApplicationIdChannelsApnsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/apps/:application-id/channels/apns',
    putV1AppsApplicationIdChannelsApnsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apps/:application-id/channels/apns',
    deleteV1AppsApplicationIdChannelsApnsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/channels/apns_sandbox',
    getV1AppsApplicationIdChannelsApnsSandboxHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/apps/:application-id/channels/apns_sandbox',
    putV1AppsApplicationIdChannelsApnsSandboxHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apps/:application-id/channels/apns_sandbox',
    deleteV1AppsApplicationIdChannelsApnsSandboxHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/channels/apns_voip',
    getV1AppsApplicationIdChannelsApnsVoipHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/apps/:application-id/channels/apns_voip',
    putV1AppsApplicationIdChannelsApnsVoipHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apps/:application-id/channels/apns_voip',
    deleteV1AppsApplicationIdChannelsApnsVoipHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/channels/apns_voip_sandbox',
    getV1AppsApplicationIdChannelsApnsVoipSandboxHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/apps/:application-id/channels/apns_voip_sandbox',
    putV1AppsApplicationIdChannelsApnsVoipSandboxHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apps/:application-id/channels/apns_voip_sandbox',
    deleteV1AppsApplicationIdChannelsApnsVoipSandboxHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id',
    getV1AppsApplicationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apps/:application-id',
    deleteV1AppsApplicationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/channels/baidu',
    getV1AppsApplicationIdChannelsBaiduHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/apps/:application-id/channels/baidu',
    putV1AppsApplicationIdChannelsBaiduHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apps/:application-id/channels/baidu',
    deleteV1AppsApplicationIdChannelsBaiduHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/campaigns/:campaign-id',
    getV1AppsApplicationIdCampaignsCampaignIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/apps/:application-id/campaigns/:campaign-id',
    putV1AppsApplicationIdCampaignsCampaignIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apps/:application-id/campaigns/:campaign-id',
    deleteV1AppsApplicationIdCampaignsCampaignIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/channels/email',
    getV1AppsApplicationIdChannelsEmailHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/apps/:application-id/channels/email',
    putV1AppsApplicationIdChannelsEmailHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apps/:application-id/channels/email',
    deleteV1AppsApplicationIdChannelsEmailHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/endpoints/:endpoint-id',
    getV1AppsApplicationIdEndpointsEndpointIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/apps/:application-id/endpoints/:endpoint-id',
    putV1AppsApplicationIdEndpointsEndpointIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apps/:application-id/endpoints/:endpoint-id',
    deleteV1AppsApplicationIdEndpointsEndpointIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/eventstream',
    getV1AppsApplicationIdEventstreamHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apps/:application-id/eventstream',
    postV1AppsApplicationIdEventstreamHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apps/:application-id/eventstream',
    deleteV1AppsApplicationIdEventstreamHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/channels/gcm',
    getV1AppsApplicationIdChannelsGcmHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/apps/:application-id/channels/gcm',
    putV1AppsApplicationIdChannelsGcmHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apps/:application-id/channels/gcm',
    deleteV1AppsApplicationIdChannelsGcmHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/journeys/:journey-id',
    getV1AppsApplicationIdJourneysJourneyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/apps/:application-id/journeys/:journey-id',
    putV1AppsApplicationIdJourneysJourneyIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apps/:application-id/journeys/:journey-id',
    deleteV1AppsApplicationIdJourneysJourneyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/recommenders/:recommender-id',
    getV1RecommendersRecommenderIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/recommenders/:recommender-id',
    putV1RecommendersRecommenderIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/recommenders/:recommender-id',
    deleteV1RecommendersRecommenderIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/segments/:segment-id',
    getV1AppsApplicationIdSegmentsSegmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/apps/:application-id/segments/:segment-id',
    putV1AppsApplicationIdSegmentsSegmentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apps/:application-id/segments/:segment-id',
    deleteV1AppsApplicationIdSegmentsSegmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/channels/sms',
    getV1AppsApplicationIdChannelsSmsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/apps/:application-id/channels/sms',
    putV1AppsApplicationIdChannelsSmsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apps/:application-id/channels/sms',
    deleteV1AppsApplicationIdChannelsSmsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/users/:user-id',
    getV1AppsApplicationIdUsersUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apps/:application-id/users/:user-id',
    deleteV1AppsApplicationIdUsersUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/channels/voice',
    getV1AppsApplicationIdChannelsVoiceHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/apps/:application-id/channels/voice',
    putV1AppsApplicationIdChannelsVoiceHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apps/:application-id/channels/voice',
    deleteV1AppsApplicationIdChannelsVoiceHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/kpis/daterange/:kpi-name',
    getV1AppsApplicationIdKpisDaterangeKpiNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/settings',
    getV1AppsApplicationIdSettingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/apps/:application-id/settings',
    putV1AppsApplicationIdSettingsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/campaigns/:campaign-id/activities',
    getV1AppsApplicationIdCampaignsCampaignIdActivitiesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/apps/:application-id/campaigns/:campaign-id/kpis/daterange/:kpi-name',
    getV1AppsApplicationIdCampaignsCampaignIdKpisDaterangeKpiNameHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/apps/:application-id/campaigns/:campaign-id/versions/:version',
    getV1AppsApplicationIdCampaignsCampaignIdVersionsVersionHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/apps/:application-id/campaigns/:campaign-id/versions',
    getV1AppsApplicationIdCampaignsCampaignIdVersionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/apps/:application-id/channels',
    getV1AppsApplicationIdChannelsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/jobs/export/:job-id',
    getV1AppsApplicationIdJobsExportJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/jobs/import/:job-id',
    getV1AppsApplicationIdJobsImportJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:application-id/endpoints/:endpoint-id/inappmessages',
    getV1AppsApplicationIdEndpointsEndpointIdInappmessagesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/apps/:application-id/journeys/:journey-id/kpis/daterange/:kpi-name',
    getV1AppsApplicationIdJourneysJourneyIdKpisDaterangeKpiNameHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/apps/:application-id/journeys/:journey-id/activities/:journey-activity-id/execution-metrics',
    getV1AppsApplicationIdJourneysJourneyIdActivitiesJourneyActivityIdExecutionMetricsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/apps/:application-id/journeys/:journey-id/execution-metrics',
    getV1AppsApplicationIdJourneysJourneyIdExecutionMetricsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/apps/:application-id/segments/:segment-id/jobs/export',
    getV1AppsApplicationIdSegmentsSegmentIdJobsExportHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/apps/:application-id/segments/:segment-id/jobs/import',
    getV1AppsApplicationIdSegmentsSegmentIdJobsImportHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/apps/:application-id/segments/:segment-id/versions/:version',
    getV1AppsApplicationIdSegmentsSegmentIdVersionsVersionHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/apps/:application-id/segments/:segment-id/versions',
    getV1AppsApplicationIdSegmentsSegmentIdVersionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/tags/:resource-arn',
    getV1TagsResourceArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tags/:resource-arn',
    postV1TagsResourceArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/templates/:template-name/:template-type/versions',
    getV1TemplatesTemplateNameTemplateTypeVersionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/templates',
    getV1TemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/phone/number/validate',
    postV1PhoneNumberValidateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apps/:application-id/events',
    postV1AppsApplicationIdEventsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/apps/:application-id/attributes/:attribute-type',
    putV1AppsApplicationIdAttributesAttributeTypeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apps/:application-id/messages',
    postV1AppsApplicationIdMessagesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apps/:application-id/otp',
    postV1AppsApplicationIdOtpHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/apps/:application-id/users-messages',
    postV1AppsApplicationIdUsersMessagesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/tags/:resource-arn#tagKeys',
    deleteV1TagsResourceArnTagKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/apps/:application-id/endpoints',
    putV1AppsApplicationIdEndpointsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/apps/:application-id/journeys/:journey-id/state',
    putV1AppsApplicationIdJourneysJourneyIdStateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/templates/:template-name/:template-type/active-version',
    putV1TemplatesTemplateNameTemplateTypeActiveVersionHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/apps/:application-id/verify-otp',
    postV1AppsApplicationIdVerifyOtpHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
