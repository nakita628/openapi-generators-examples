import { Hono } from 'hono'
import {
  getApiAlertLogHandler,
  getApiAlertLogStatusCodeHandler,
  getApiAlertLogStatusCodeIdHandler,
  getApiAlertLogIdHandler,
  getApiAlertServiceHandler,
  postApiAlertServiceHandler,
  getApiAlertServiceTransportCodeHandler,
  getApiAlertServiceTransportCodeIdHandler,
  getApiAlertServiceIdHandler,
  putApiAlertServiceIdHandler,
  deleteApiAlertServiceIdHandler,
  getApiCreditsConsumptionHandler,
  getApiCreditsConsumptionIdHandler,
  getApiHttpMethodCodeHandler,
  getApiHttpMethodCodeIdHandler,
  getApiMediaObjectHandler,
  postApiMediaObjectHandler,
  getApiMediaObjectIdHandler,
  deleteApiMediaObjectIdHandler,
  getApiMonitorHandler,
  postApiMonitorHandler,
  getApiMonitorStatusCodeHandler,
  getApiMonitorStatusCodeIdHandler,
  getApiMonitorStatusLogHandler,
  getApiMonitorStatusLogIdHandler,
  getApiMonitorTypeCodeHandler,
  getApiMonitorTypeCodeIdHandler,
  getApiMonitorIdHandler,
  putApiMonitorIdHandler,
  deleteApiMonitorIdHandler,
  getApiPartitionHandler,
  postApiPartitionHandler,
  getApiPartitionIdHandler,
  putApiPartitionIdHandler,
  deleteApiPartitionIdHandler,
  getApiPingHandler,
  postApiPingHandler,
  getApiPingMethodCodeHandler,
  getApiPingMethodCodeIdHandler,
  getApiPingIdHandler,
  getApiTeamInvitationHandler,
  postApiTeamInvitationHandler,
  getApiTeamInvitationIdHandler,
  deleteApiTeamInvitationIdHandler,
  getApiTeamMemberHandler,
  getApiTeamMemberRoleCodeHandler,
  getApiTeamMemberRoleCodeIdHandler,
  getApiTeamMemberIdHandler,
  putApiTeamMemberIdHandler,
  deleteApiTeamMemberIdHandler,
  getApiTimezoneCodeHandler,
  getApiTimezoneCodeIdHandler,
  getApiTransportAlertaHandler,
  postApiTransportAlertaHandler,
  getApiTransportAlertaIdHandler,
  putApiTransportAlertaIdHandler,
  deleteApiTransportAlertaIdHandler,
  getApiTransportAllMySmsHandler,
  postApiTransportAllMySmsHandler,
  getApiTransportAllMySmsIdHandler,
  putApiTransportAllMySmsIdHandler,
  deleteApiTransportAllMySmsIdHandler,
  getApiTransportAmazonSnsHandler,
  postApiTransportAmazonSnsHandler,
  getApiTransportAmazonSnsIdHandler,
  putApiTransportAmazonSnsIdHandler,
  deleteApiTransportAmazonSnsIdHandler,
  getApiTransportBandwidthHandler,
  postApiTransportBandwidthHandler,
  getApiTransportBandwidthIdHandler,
  putApiTransportBandwidthIdHandler,
  deleteApiTransportBandwidthIdHandler,
  getApiTransportChatworkHandler,
  postApiTransportChatworkHandler,
  getApiTransportChatworkIdHandler,
  putApiTransportChatworkIdHandler,
  deleteApiTransportChatworkIdHandler,
  getApiTransportClickSendHandler,
  postApiTransportClickSendHandler,
  getApiTransportClickSendIdHandler,
  putApiTransportClickSendIdHandler,
  deleteApiTransportClickSendIdHandler,
  getApiTransportClickatellHandler,
  postApiTransportClickatellHandler,
  getApiTransportClickatellIdHandler,
  putApiTransportClickatellIdHandler,
  deleteApiTransportClickatellIdHandler,
  getApiTransportContactEveryoneHandler,
  postApiTransportContactEveryoneHandler,
  getApiTransportContactEveryoneIdHandler,
  putApiTransportContactEveryoneIdHandler,
  deleteApiTransportContactEveryoneIdHandler,
  getApiTransportDiscordHandler,
  postApiTransportDiscordHandler,
  getApiTransportDiscordIdHandler,
  putApiTransportDiscordIdHandler,
  deleteApiTransportDiscordIdHandler,
  getApiTransportEmailHandler,
  postApiTransportEmailHandler,
  getApiTransportEmailIdHandler,
  putApiTransportEmailIdHandler,
  deleteApiTransportEmailIdHandler,
  getApiTransportEngagespotHandler,
  postApiTransportEngagespotHandler,
  getApiTransportEngagespotIdHandler,
  putApiTransportEngagespotIdHandler,
  deleteApiTransportEngagespotIdHandler,
  getApiTransportEsendexHandler,
  postApiTransportEsendexHandler,
  getApiTransportEsendexIdHandler,
  putApiTransportEsendexIdHandler,
  deleteApiTransportEsendexIdHandler,
  getApiTransportExpoHandler,
  postApiTransportExpoHandler,
  getApiTransportExpoIdHandler,
  putApiTransportExpoIdHandler,
  deleteApiTransportExpoIdHandler,
  getApiTransportFirebaseHandler,
  postApiTransportFirebaseHandler,
  getApiTransportFirebaseIdHandler,
  putApiTransportFirebaseIdHandler,
  deleteApiTransportFirebaseIdHandler,
  getApiTransportFortySixElksHandler,
  postApiTransportFortySixElksHandler,
  getApiTransportFortySixElksIdHandler,
  putApiTransportFortySixElksIdHandler,
  deleteApiTransportFortySixElksIdHandler,
  getApiTransportFreeMobileHandler,
  postApiTransportFreeMobileHandler,
  getApiTransportFreeMobileIdHandler,
  putApiTransportFreeMobileIdHandler,
  deleteApiTransportFreeMobileIdHandler,
  getApiTransportFreshdeskHandler,
  postApiTransportFreshdeskHandler,
  getApiTransportFreshdeskIdHandler,
  putApiTransportFreshdeskIdHandler,
  deleteApiTransportFreshdeskIdHandler,
  getApiTransportGatewayApiHandler,
  postApiTransportGatewayApiHandler,
  getApiTransportGatewayApiIdHandler,
  putApiTransportGatewayApiIdHandler,
  deleteApiTransportGatewayApiIdHandler,
  getApiTransportGitterHandler,
  postApiTransportGitterHandler,
  getApiTransportGitterIdHandler,
  putApiTransportGitterIdHandler,
  deleteApiTransportGitterIdHandler,
  getApiTransportGoogleChatHandler,
  postApiTransportGoogleChatHandler,
  getApiTransportGoogleChatIdHandler,
  putApiTransportGoogleChatIdHandler,
  deleteApiTransportGoogleChatIdHandler,
  getApiTransportGotifyHandler,
  postApiTransportGotifyHandler,
  getApiTransportGotifyIdHandler,
  putApiTransportGotifyIdHandler,
  deleteApiTransportGotifyIdHandler,
  getApiTransportHelpScoutHandler,
  postApiTransportHelpScoutHandler,
  getApiTransportHelpScoutIdHandler,
  putApiTransportHelpScoutIdHandler,
  deleteApiTransportHelpScoutIdHandler,
  getApiTransportInfobipHandler,
  postApiTransportInfobipHandler,
  getApiTransportInfobipIdHandler,
  putApiTransportInfobipIdHandler,
  deleteApiTransportInfobipIdHandler,
  getApiTransportIqsmsHandler,
  postApiTransportIqsmsHandler,
  getApiTransportIqsmsIdHandler,
  putApiTransportIqsmsIdHandler,
  deleteApiTransportIqsmsIdHandler,
  getApiTransportKazInfoTehHandler,
  postApiTransportKazInfoTehHandler,
  getApiTransportKazInfoTehIdHandler,
  putApiTransportKazInfoTehIdHandler,
  deleteApiTransportKazInfoTehIdHandler,
  getApiTransportLightSmsHandler,
  postApiTransportLightSmsHandler,
  getApiTransportLightSmsIdHandler,
  putApiTransportLightSmsIdHandler,
  deleteApiTransportLightSmsIdHandler,
  getApiTransportLineNotifyHandler,
  postApiTransportLineNotifyHandler,
  getApiTransportLineNotifyIdHandler,
  putApiTransportLineNotifyIdHandler,
  deleteApiTransportLineNotifyIdHandler,
  getApiTransportLinkedInHandler,
  postApiTransportLinkedInHandler,
  getApiTransportLinkedInIdHandler,
  putApiTransportLinkedInIdHandler,
  deleteApiTransportLinkedInIdHandler,
  getApiTransportMailjetHandler,
  postApiTransportMailjetHandler,
  getApiTransportMailjetIdHandler,
  putApiTransportMailjetIdHandler,
  deleteApiTransportMailjetIdHandler,
  getApiTransportMastodonHandler,
  postApiTransportMastodonHandler,
  getApiTransportMastodonIdHandler,
  putApiTransportMastodonIdHandler,
  deleteApiTransportMastodonIdHandler,
  getApiTransportMattermostHandler,
  postApiTransportMattermostHandler,
  getApiTransportMattermostIdHandler,
  putApiTransportMattermostIdHandler,
  deleteApiTransportMattermostIdHandler,
  getApiTransportMercureHandler,
  postApiTransportMercureHandler,
  getApiTransportMercureIdHandler,
  putApiTransportMercureIdHandler,
  deleteApiTransportMercureIdHandler,
  getApiTransportMessageBirdHandler,
  postApiTransportMessageBirdHandler,
  getApiTransportMessageBirdIdHandler,
  putApiTransportMessageBirdIdHandler,
  deleteApiTransportMessageBirdIdHandler,
  getApiTransportMessageMediaHandler,
  postApiTransportMessageMediaHandler,
  getApiTransportMessageMediaIdHandler,
  putApiTransportMessageMediaIdHandler,
  deleteApiTransportMessageMediaIdHandler,
  getApiTransportMicrosoftTeamsHandler,
  postApiTransportMicrosoftTeamsHandler,
  getApiTransportMicrosoftTeamsIdHandler,
  putApiTransportMicrosoftTeamsIdHandler,
  deleteApiTransportMicrosoftTeamsIdHandler,
  getApiTransportMobytHandler,
  postApiTransportMobytHandler,
  getApiTransportMobytIdHandler,
  putApiTransportMobytIdHandler,
  deleteApiTransportMobytIdHandler,
  getApiTransportOctopushHandler,
  postApiTransportOctopushHandler,
  getApiTransportOctopushIdHandler,
  putApiTransportOctopushIdHandler,
  deleteApiTransportOctopushIdHandler,
  getApiTransportOneSignalHandler,
  postApiTransportOneSignalHandler,
  getApiTransportOneSignalIdHandler,
  putApiTransportOneSignalIdHandler,
  deleteApiTransportOneSignalIdHandler,
  getApiTransportOpsgenieHandler,
  postApiTransportOpsgenieHandler,
  getApiTransportOpsgenieIdHandler,
  putApiTransportOpsgenieIdHandler,
  deleteApiTransportOpsgenieIdHandler,
  getApiTransportOrangeSmsHandler,
  postApiTransportOrangeSmsHandler,
  getApiTransportOrangeSmsIdHandler,
  putApiTransportOrangeSmsIdHandler,
  deleteApiTransportOrangeSmsIdHandler,
  getApiTransportOvhCloudHandler,
  postApiTransportOvhCloudHandler,
  getApiTransportOvhCloudIdHandler,
  putApiTransportOvhCloudIdHandler,
  deleteApiTransportOvhCloudIdHandler,
  getApiTransportPagerDutyHandler,
  postApiTransportPagerDutyHandler,
  getApiTransportPagerDutyIdHandler,
  putApiTransportPagerDutyIdHandler,
  deleteApiTransportPagerDutyIdHandler,
  getApiTransportPagerTreeHandler,
  postApiTransportPagerTreeHandler,
  getApiTransportPagerTreeIdHandler,
  putApiTransportPagerTreeIdHandler,
  deleteApiTransportPagerTreeIdHandler,
  getApiTransportPlivoHandler,
  postApiTransportPlivoHandler,
  getApiTransportPlivoIdHandler,
  putApiTransportPlivoIdHandler,
  deleteApiTransportPlivoIdHandler,
  getApiTransportPushbulletHandler,
  postApiTransportPushbulletHandler,
  getApiTransportPushbulletIdHandler,
  putApiTransportPushbulletIdHandler,
  deleteApiTransportPushbulletIdHandler,
  getApiTransportPushoverHandler,
  postApiTransportPushoverHandler,
  getApiTransportPushoverIdHandler,
  putApiTransportPushoverIdHandler,
  deleteApiTransportPushoverIdHandler,
  getApiTransportPushyHandler,
  postApiTransportPushyHandler,
  getApiTransportPushyIdHandler,
  putApiTransportPushyIdHandler,
  deleteApiTransportPushyIdHandler,
  getApiTransportRingCentralHandler,
  postApiTransportRingCentralHandler,
  getApiTransportRingCentralIdHandler,
  putApiTransportRingCentralIdHandler,
  deleteApiTransportRingCentralIdHandler,
  getApiTransportRocketChatHandler,
  postApiTransportRocketChatHandler,
  getApiTransportRocketChatIdHandler,
  putApiTransportRocketChatIdHandler,
  deleteApiTransportRocketChatIdHandler,
  getApiTransportSendberryHandler,
  postApiTransportSendberryHandler,
  getApiTransportSendberryIdHandler,
  putApiTransportSendberryIdHandler,
  deleteApiTransportSendberryIdHandler,
  getApiTransportSendinblueHandler,
  postApiTransportSendinblueHandler,
  getApiTransportSendinblueIdHandler,
  putApiTransportSendinblueIdHandler,
  deleteApiTransportSendinblueIdHandler,
  getApiTransportSimpleTextinHandler,
  postApiTransportSimpleTextinHandler,
  getApiTransportSimpleTextinIdHandler,
  putApiTransportSimpleTextinIdHandler,
  deleteApiTransportSimpleTextinIdHandler,
  getApiTransportSinchHandler,
  postApiTransportSinchHandler,
  getApiTransportSinchIdHandler,
  putApiTransportSinchIdHandler,
  deleteApiTransportSinchIdHandler,
  getApiTransportSlackHandler,
  postApiTransportSlackHandler,
  getApiTransportSlackIdHandler,
  putApiTransportSlackIdHandler,
  deleteApiTransportSlackIdHandler,
  getApiTransportSmsBiurasHandler,
  postApiTransportSmsBiurasHandler,
  getApiTransportSmsBiurasIdHandler,
  putApiTransportSmsBiurasIdHandler,
  deleteApiTransportSmsBiurasIdHandler,
  getApiTransportSmsFactorHandler,
  postApiTransportSmsFactorHandler,
  getApiTransportSmsFactorIdHandler,
  putApiTransportSmsFactorIdHandler,
  deleteApiTransportSmsFactorIdHandler,
  getApiTransportSms77Handler,
  postApiTransportSms77Handler,
  getApiTransportSms77IdHandler,
  putApiTransportSms77IdHandler,
  deleteApiTransportSms77IdHandler,
  getApiTransportSmsapiHandler,
  postApiTransportSmsapiHandler,
  getApiTransportSmsapiIdHandler,
  putApiTransportSmsapiIdHandler,
  deleteApiTransportSmsapiIdHandler,
  getApiTransportSmscHandler,
  postApiTransportSmscHandler,
  getApiTransportSmscIdHandler,
  putApiTransportSmscIdHandler,
  deleteApiTransportSmscIdHandler,
  getApiTransportSmsmodeHandler,
  postApiTransportSmsmodeHandler,
  getApiTransportSmsmodeIdHandler,
  putApiTransportSmsmodeIdHandler,
  deleteApiTransportSmsmodeIdHandler,
  getApiTransportSpotHitHandler,
  postApiTransportSpotHitHandler,
  getApiTransportSpotHitIdHandler,
  putApiTransportSpotHitIdHandler,
  deleteApiTransportSpotHitIdHandler,
  getApiTransportTelegramHandler,
  postApiTransportTelegramHandler,
  getApiTransportTelegramIdHandler,
  putApiTransportTelegramIdHandler,
  deleteApiTransportTelegramIdHandler,
  getApiTransportTelnyxHandler,
  postApiTransportTelnyxHandler,
  getApiTransportTelnyxIdHandler,
  putApiTransportTelnyxIdHandler,
  deleteApiTransportTelnyxIdHandler,
  getApiTransportTermiiHandler,
  postApiTransportTermiiHandler,
  getApiTransportTermiiIdHandler,
  putApiTransportTermiiIdHandler,
  deleteApiTransportTermiiIdHandler,
  getApiTransportTrelloHandler,
  postApiTransportTrelloHandler,
  getApiTransportTrelloIdHandler,
  putApiTransportTrelloIdHandler,
  deleteApiTransportTrelloIdHandler,
  getApiTransportTurboSmsHandler,
  postApiTransportTurboSmsHandler,
  getApiTransportTurboSmsIdHandler,
  putApiTransportTurboSmsIdHandler,
  deleteApiTransportTurboSmsIdHandler,
  getApiTransportTwilioHandler,
  postApiTransportTwilioHandler,
  getApiTransportTwilioIdHandler,
  putApiTransportTwilioIdHandler,
  deleteApiTransportTwilioIdHandler,
  getApiTransportTwitterHandler,
  postApiTransportTwitterHandler,
  getApiTransportTwitterIdHandler,
  putApiTransportTwitterIdHandler,
  deleteApiTransportTwitterIdHandler,
  getApiTransportVonageHandler,
  postApiTransportVonageHandler,
  getApiTransportVonageIdHandler,
  putApiTransportVonageIdHandler,
  deleteApiTransportVonageIdHandler,
  getApiTransportWebhookHandler,
  postApiTransportWebhookHandler,
  getApiTransportWebhookIdHandler,
  putApiTransportWebhookIdHandler,
  deleteApiTransportWebhookIdHandler,
  getApiTransportYunpianHandler,
  postApiTransportYunpianHandler,
  getApiTransportYunpianIdHandler,
  putApiTransportYunpianIdHandler,
  deleteApiTransportYunpianIdHandler,
  getApiTransportZendeskHandler,
  postApiTransportZendeskHandler,
  getApiTransportZendeskIdHandler,
  putApiTransportZendeskIdHandler,
  deleteApiTransportZendeskIdHandler,
  getApiTransportZulipHandler,
  postApiTransportZulipHandler,
  getApiTransportZulipIdHandler,
  putApiTransportZulipIdHandler,
  deleteApiTransportZulipIdHandler,
  getApiUserAccountHandler,
  getApiUserAccountLevelCodeHandler,
  getApiUserAccountLevelCodeIdHandler,
  getApiUserAccountIdHandler,
  putApiUserAccountIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/alert-log',
    getApiAlertLogHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/alert-log-status-code',
    getApiAlertLogStatusCodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/alert-log-status-code/:id',
    getApiAlertLogStatusCodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/alert-log/:id',
    getApiAlertLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/alert-service',
    getApiAlertServiceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/alert-service',
    postApiAlertServiceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/alert-service-transport-code',
    getApiAlertServiceTransportCodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/alert-service-transport-code/:id',
    getApiAlertServiceTransportCodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/alert-service/:id',
    getApiAlertServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/alert-service/:id',
    putApiAlertServiceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/alert-service/:id',
    deleteApiAlertServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/credits-consumption',
    getApiCreditsConsumptionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/credits-consumption/:id',
    getApiCreditsConsumptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/http-method-code',
    getApiHttpMethodCodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/http-method-code/:id',
    getApiHttpMethodCodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/media-object',
    getApiMediaObjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/media-object',
    postApiMediaObjectHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/media-object/:id',
    getApiMediaObjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/media-object/:id',
    deleteApiMediaObjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/monitor',
    getApiMonitorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/monitor',
    postApiMonitorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/monitor-status-code',
    getApiMonitorStatusCodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/monitor-status-code/:id',
    getApiMonitorStatusCodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/monitor-status-log',
    getApiMonitorStatusLogHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/monitor-status-log/:id',
    getApiMonitorStatusLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/monitor-type-code',
    getApiMonitorTypeCodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/monitor-type-code/:id',
    getApiMonitorTypeCodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/monitor/:id',
    getApiMonitorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/monitor/:id',
    putApiMonitorIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/monitor/:id',
    deleteApiMonitorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/partition',
    getApiPartitionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/partition',
    postApiPartitionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/partition/:id',
    getApiPartitionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/partition/:id',
    putApiPartitionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/partition/:id',
    deleteApiPartitionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ping',
    getApiPingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ping',
    postApiPingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ping-method-code',
    getApiPingMethodCodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ping-method-code/:id',
    getApiPingMethodCodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ping/:id',
    getApiPingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/team-invitation',
    getApiTeamInvitationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/team-invitation',
    postApiTeamInvitationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/team-invitation/:id',
    getApiTeamInvitationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/team-invitation/:id',
    deleteApiTeamInvitationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/team-member',
    getApiTeamMemberHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/team-member-role-code',
    getApiTeamMemberRoleCodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/team-member-role-code/:id',
    getApiTeamMemberRoleCodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/team-member/:id',
    getApiTeamMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/team-member/:id',
    putApiTeamMemberIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/team-member/:id',
    deleteApiTeamMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/timezone-code',
    getApiTimezoneCodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/timezone-code/:id',
    getApiTimezoneCodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-alerta',
    getApiTransportAlertaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-alerta',
    postApiTransportAlertaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-alerta/:id',
    getApiTransportAlertaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-alerta/:id',
    putApiTransportAlertaIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-alerta/:id',
    deleteApiTransportAlertaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-all-my-sms',
    getApiTransportAllMySmsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-all-my-sms',
    postApiTransportAllMySmsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-all-my-sms/:id',
    getApiTransportAllMySmsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-all-my-sms/:id',
    putApiTransportAllMySmsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-all-my-sms/:id',
    deleteApiTransportAllMySmsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-amazon-sns',
    getApiTransportAmazonSnsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-amazon-sns',
    postApiTransportAmazonSnsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-amazon-sns/:id',
    getApiTransportAmazonSnsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-amazon-sns/:id',
    putApiTransportAmazonSnsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-amazon-sns/:id',
    deleteApiTransportAmazonSnsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-bandwidth',
    getApiTransportBandwidthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-bandwidth',
    postApiTransportBandwidthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-bandwidth/:id',
    getApiTransportBandwidthIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-bandwidth/:id',
    putApiTransportBandwidthIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-bandwidth/:id',
    deleteApiTransportBandwidthIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-chatwork',
    getApiTransportChatworkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-chatwork',
    postApiTransportChatworkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-chatwork/:id',
    getApiTransportChatworkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-chatwork/:id',
    putApiTransportChatworkIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-chatwork/:id',
    deleteApiTransportChatworkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-click-send',
    getApiTransportClickSendHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-click-send',
    postApiTransportClickSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-click-send/:id',
    getApiTransportClickSendIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-click-send/:id',
    putApiTransportClickSendIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-click-send/:id',
    deleteApiTransportClickSendIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-clickatell',
    getApiTransportClickatellHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-clickatell',
    postApiTransportClickatellHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-clickatell/:id',
    getApiTransportClickatellIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-clickatell/:id',
    putApiTransportClickatellIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-clickatell/:id',
    deleteApiTransportClickatellIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-contact-everyone',
    getApiTransportContactEveryoneHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-contact-everyone',
    postApiTransportContactEveryoneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-contact-everyone/:id',
    getApiTransportContactEveryoneIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-contact-everyone/:id',
    putApiTransportContactEveryoneIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-contact-everyone/:id',
    deleteApiTransportContactEveryoneIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-discord',
    getApiTransportDiscordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-discord',
    postApiTransportDiscordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-discord/:id',
    getApiTransportDiscordIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-discord/:id',
    putApiTransportDiscordIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-discord/:id',
    deleteApiTransportDiscordIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-email',
    getApiTransportEmailHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-email',
    postApiTransportEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-email/:id',
    getApiTransportEmailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-email/:id',
    putApiTransportEmailIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-email/:id',
    deleteApiTransportEmailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-engagespot',
    getApiTransportEngagespotHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-engagespot',
    postApiTransportEngagespotHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-engagespot/:id',
    getApiTransportEngagespotIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-engagespot/:id',
    putApiTransportEngagespotIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-engagespot/:id',
    deleteApiTransportEngagespotIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-esendex',
    getApiTransportEsendexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-esendex',
    postApiTransportEsendexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-esendex/:id',
    getApiTransportEsendexIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-esendex/:id',
    putApiTransportEsendexIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-esendex/:id',
    deleteApiTransportEsendexIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-expo',
    getApiTransportExpoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-expo',
    postApiTransportExpoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-expo/:id',
    getApiTransportExpoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-expo/:id',
    putApiTransportExpoIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-expo/:id',
    deleteApiTransportExpoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-firebase',
    getApiTransportFirebaseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-firebase',
    postApiTransportFirebaseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-firebase/:id',
    getApiTransportFirebaseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-firebase/:id',
    putApiTransportFirebaseIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-firebase/:id',
    deleteApiTransportFirebaseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-forty-six-elks',
    getApiTransportFortySixElksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-forty-six-elks',
    postApiTransportFortySixElksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-forty-six-elks/:id',
    getApiTransportFortySixElksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-forty-six-elks/:id',
    putApiTransportFortySixElksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-forty-six-elks/:id',
    deleteApiTransportFortySixElksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-free-mobile',
    getApiTransportFreeMobileHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-free-mobile',
    postApiTransportFreeMobileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-free-mobile/:id',
    getApiTransportFreeMobileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-free-mobile/:id',
    putApiTransportFreeMobileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-free-mobile/:id',
    deleteApiTransportFreeMobileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-freshdesk',
    getApiTransportFreshdeskHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-freshdesk',
    postApiTransportFreshdeskHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-freshdesk/:id',
    getApiTransportFreshdeskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-freshdesk/:id',
    putApiTransportFreshdeskIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-freshdesk/:id',
    deleteApiTransportFreshdeskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-gateway-api',
    getApiTransportGatewayApiHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-gateway-api',
    postApiTransportGatewayApiHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-gateway-api/:id',
    getApiTransportGatewayApiIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-gateway-api/:id',
    putApiTransportGatewayApiIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-gateway-api/:id',
    deleteApiTransportGatewayApiIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-gitter',
    getApiTransportGitterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-gitter',
    postApiTransportGitterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-gitter/:id',
    getApiTransportGitterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-gitter/:id',
    putApiTransportGitterIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-gitter/:id',
    deleteApiTransportGitterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-google-chat',
    getApiTransportGoogleChatHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-google-chat',
    postApiTransportGoogleChatHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-google-chat/:id',
    getApiTransportGoogleChatIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-google-chat/:id',
    putApiTransportGoogleChatIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-google-chat/:id',
    deleteApiTransportGoogleChatIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-gotify',
    getApiTransportGotifyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-gotify',
    postApiTransportGotifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-gotify/:id',
    getApiTransportGotifyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-gotify/:id',
    putApiTransportGotifyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-gotify/:id',
    deleteApiTransportGotifyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-help-scout',
    getApiTransportHelpScoutHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-help-scout',
    postApiTransportHelpScoutHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-help-scout/:id',
    getApiTransportHelpScoutIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-help-scout/:id',
    putApiTransportHelpScoutIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-help-scout/:id',
    deleteApiTransportHelpScoutIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-infobip',
    getApiTransportInfobipHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-infobip',
    postApiTransportInfobipHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-infobip/:id',
    getApiTransportInfobipIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-infobip/:id',
    putApiTransportInfobipIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-infobip/:id',
    deleteApiTransportInfobipIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-iqsms',
    getApiTransportIqsmsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-iqsms',
    postApiTransportIqsmsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-iqsms/:id',
    getApiTransportIqsmsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-iqsms/:id',
    putApiTransportIqsmsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-iqsms/:id',
    deleteApiTransportIqsmsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-kaz-info-teh',
    getApiTransportKazInfoTehHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-kaz-info-teh',
    postApiTransportKazInfoTehHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-kaz-info-teh/:id',
    getApiTransportKazInfoTehIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-kaz-info-teh/:id',
    putApiTransportKazInfoTehIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-kaz-info-teh/:id',
    deleteApiTransportKazInfoTehIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-light-sms',
    getApiTransportLightSmsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-light-sms',
    postApiTransportLightSmsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-light-sms/:id',
    getApiTransportLightSmsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-light-sms/:id',
    putApiTransportLightSmsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-light-sms/:id',
    deleteApiTransportLightSmsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-line-notify',
    getApiTransportLineNotifyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-line-notify',
    postApiTransportLineNotifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-line-notify/:id',
    getApiTransportLineNotifyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-line-notify/:id',
    putApiTransportLineNotifyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-line-notify/:id',
    deleteApiTransportLineNotifyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-linked-in',
    getApiTransportLinkedInHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-linked-in',
    postApiTransportLinkedInHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-linked-in/:id',
    getApiTransportLinkedInIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-linked-in/:id',
    putApiTransportLinkedInIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-linked-in/:id',
    deleteApiTransportLinkedInIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-mailjet',
    getApiTransportMailjetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-mailjet',
    postApiTransportMailjetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-mailjet/:id',
    getApiTransportMailjetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-mailjet/:id',
    putApiTransportMailjetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-mailjet/:id',
    deleteApiTransportMailjetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-mastodon',
    getApiTransportMastodonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-mastodon',
    postApiTransportMastodonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-mastodon/:id',
    getApiTransportMastodonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-mastodon/:id',
    putApiTransportMastodonIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-mastodon/:id',
    deleteApiTransportMastodonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-mattermost',
    getApiTransportMattermostHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-mattermost',
    postApiTransportMattermostHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-mattermost/:id',
    getApiTransportMattermostIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-mattermost/:id',
    putApiTransportMattermostIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-mattermost/:id',
    deleteApiTransportMattermostIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-mercure',
    getApiTransportMercureHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-mercure',
    postApiTransportMercureHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-mercure/:id',
    getApiTransportMercureIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-mercure/:id',
    putApiTransportMercureIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-mercure/:id',
    deleteApiTransportMercureIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-message-bird',
    getApiTransportMessageBirdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-message-bird',
    postApiTransportMessageBirdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-message-bird/:id',
    getApiTransportMessageBirdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-message-bird/:id',
    putApiTransportMessageBirdIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-message-bird/:id',
    deleteApiTransportMessageBirdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-message-media',
    getApiTransportMessageMediaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-message-media',
    postApiTransportMessageMediaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-message-media/:id',
    getApiTransportMessageMediaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-message-media/:id',
    putApiTransportMessageMediaIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-message-media/:id',
    deleteApiTransportMessageMediaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-microsoft-teams',
    getApiTransportMicrosoftTeamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-microsoft-teams',
    postApiTransportMicrosoftTeamsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-microsoft-teams/:id',
    getApiTransportMicrosoftTeamsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-microsoft-teams/:id',
    putApiTransportMicrosoftTeamsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-microsoft-teams/:id',
    deleteApiTransportMicrosoftTeamsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-mobyt',
    getApiTransportMobytHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-mobyt',
    postApiTransportMobytHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-mobyt/:id',
    getApiTransportMobytIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-mobyt/:id',
    putApiTransportMobytIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-mobyt/:id',
    deleteApiTransportMobytIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-octopush',
    getApiTransportOctopushHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-octopush',
    postApiTransportOctopushHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-octopush/:id',
    getApiTransportOctopushIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-octopush/:id',
    putApiTransportOctopushIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-octopush/:id',
    deleteApiTransportOctopushIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-one-signal',
    getApiTransportOneSignalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-one-signal',
    postApiTransportOneSignalHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-one-signal/:id',
    getApiTransportOneSignalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-one-signal/:id',
    putApiTransportOneSignalIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-one-signal/:id',
    deleteApiTransportOneSignalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-opsgenie',
    getApiTransportOpsgenieHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-opsgenie',
    postApiTransportOpsgenieHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-opsgenie/:id',
    getApiTransportOpsgenieIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-opsgenie/:id',
    putApiTransportOpsgenieIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-opsgenie/:id',
    deleteApiTransportOpsgenieIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-orange-sms',
    getApiTransportOrangeSmsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-orange-sms',
    postApiTransportOrangeSmsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-orange-sms/:id',
    getApiTransportOrangeSmsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-orange-sms/:id',
    putApiTransportOrangeSmsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-orange-sms/:id',
    deleteApiTransportOrangeSmsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-ovh-cloud',
    getApiTransportOvhCloudHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-ovh-cloud',
    postApiTransportOvhCloudHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-ovh-cloud/:id',
    getApiTransportOvhCloudIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-ovh-cloud/:id',
    putApiTransportOvhCloudIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-ovh-cloud/:id',
    deleteApiTransportOvhCloudIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-pager-duty',
    getApiTransportPagerDutyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-pager-duty',
    postApiTransportPagerDutyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-pager-duty/:id',
    getApiTransportPagerDutyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-pager-duty/:id',
    putApiTransportPagerDutyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-pager-duty/:id',
    deleteApiTransportPagerDutyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-pager-tree',
    getApiTransportPagerTreeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-pager-tree',
    postApiTransportPagerTreeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-pager-tree/:id',
    getApiTransportPagerTreeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-pager-tree/:id',
    putApiTransportPagerTreeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-pager-tree/:id',
    deleteApiTransportPagerTreeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-plivo',
    getApiTransportPlivoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-plivo',
    postApiTransportPlivoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-plivo/:id',
    getApiTransportPlivoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-plivo/:id',
    putApiTransportPlivoIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-plivo/:id',
    deleteApiTransportPlivoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-pushbullet',
    getApiTransportPushbulletHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-pushbullet',
    postApiTransportPushbulletHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-pushbullet/:id',
    getApiTransportPushbulletIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-pushbullet/:id',
    putApiTransportPushbulletIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-pushbullet/:id',
    deleteApiTransportPushbulletIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-pushover',
    getApiTransportPushoverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-pushover',
    postApiTransportPushoverHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-pushover/:id',
    getApiTransportPushoverIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-pushover/:id',
    putApiTransportPushoverIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-pushover/:id',
    deleteApiTransportPushoverIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-pushy',
    getApiTransportPushyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-pushy',
    postApiTransportPushyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-pushy/:id',
    getApiTransportPushyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-pushy/:id',
    putApiTransportPushyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-pushy/:id',
    deleteApiTransportPushyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-ring-central',
    getApiTransportRingCentralHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-ring-central',
    postApiTransportRingCentralHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-ring-central/:id',
    getApiTransportRingCentralIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-ring-central/:id',
    putApiTransportRingCentralIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-ring-central/:id',
    deleteApiTransportRingCentralIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-rocket-chat',
    getApiTransportRocketChatHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-rocket-chat',
    postApiTransportRocketChatHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-rocket-chat/:id',
    getApiTransportRocketChatIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-rocket-chat/:id',
    putApiTransportRocketChatIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-rocket-chat/:id',
    deleteApiTransportRocketChatIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-sendberry',
    getApiTransportSendberryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-sendberry',
    postApiTransportSendberryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-sendberry/:id',
    getApiTransportSendberryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-sendberry/:id',
    putApiTransportSendberryIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-sendberry/:id',
    deleteApiTransportSendberryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-sendinblue',
    getApiTransportSendinblueHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-sendinblue',
    postApiTransportSendinblueHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-sendinblue/:id',
    getApiTransportSendinblueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-sendinblue/:id',
    putApiTransportSendinblueIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-sendinblue/:id',
    deleteApiTransportSendinblueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-simple-textin',
    getApiTransportSimpleTextinHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-simple-textin',
    postApiTransportSimpleTextinHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-simple-textin/:id',
    getApiTransportSimpleTextinIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-simple-textin/:id',
    putApiTransportSimpleTextinIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-simple-textin/:id',
    deleteApiTransportSimpleTextinIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-sinch',
    getApiTransportSinchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-sinch',
    postApiTransportSinchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-sinch/:id',
    getApiTransportSinchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-sinch/:id',
    putApiTransportSinchIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-sinch/:id',
    deleteApiTransportSinchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-slack',
    getApiTransportSlackHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-slack',
    postApiTransportSlackHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-slack/:id',
    getApiTransportSlackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-slack/:id',
    putApiTransportSlackIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-slack/:id',
    deleteApiTransportSlackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-sms-biuras',
    getApiTransportSmsBiurasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-sms-biuras',
    postApiTransportSmsBiurasHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-sms-biuras/:id',
    getApiTransportSmsBiurasIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-sms-biuras/:id',
    putApiTransportSmsBiurasIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-sms-biuras/:id',
    deleteApiTransportSmsBiurasIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-sms-factor',
    getApiTransportSmsFactorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-sms-factor',
    postApiTransportSmsFactorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-sms-factor/:id',
    getApiTransportSmsFactorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-sms-factor/:id',
    putApiTransportSmsFactorIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-sms-factor/:id',
    deleteApiTransportSmsFactorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-sms77',
    getApiTransportSms77Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-sms77',
    postApiTransportSms77Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-sms77/:id',
    getApiTransportSms77IdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-sms77/:id',
    putApiTransportSms77IdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-sms77/:id',
    deleteApiTransportSms77IdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-smsapi',
    getApiTransportSmsapiHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-smsapi',
    postApiTransportSmsapiHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-smsapi/:id',
    getApiTransportSmsapiIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-smsapi/:id',
    putApiTransportSmsapiIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-smsapi/:id',
    deleteApiTransportSmsapiIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-smsc',
    getApiTransportSmscHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-smsc',
    postApiTransportSmscHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-smsc/:id',
    getApiTransportSmscIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-smsc/:id',
    putApiTransportSmscIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-smsc/:id',
    deleteApiTransportSmscIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-smsmode',
    getApiTransportSmsmodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-smsmode',
    postApiTransportSmsmodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-smsmode/:id',
    getApiTransportSmsmodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-smsmode/:id',
    putApiTransportSmsmodeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-smsmode/:id',
    deleteApiTransportSmsmodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-spot-hit',
    getApiTransportSpotHitHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-spot-hit',
    postApiTransportSpotHitHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-spot-hit/:id',
    getApiTransportSpotHitIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-spot-hit/:id',
    putApiTransportSpotHitIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-spot-hit/:id',
    deleteApiTransportSpotHitIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-telegram',
    getApiTransportTelegramHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-telegram',
    postApiTransportTelegramHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-telegram/:id',
    getApiTransportTelegramIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-telegram/:id',
    putApiTransportTelegramIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-telegram/:id',
    deleteApiTransportTelegramIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-telnyx',
    getApiTransportTelnyxHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-telnyx',
    postApiTransportTelnyxHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-telnyx/:id',
    getApiTransportTelnyxIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-telnyx/:id',
    putApiTransportTelnyxIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-telnyx/:id',
    deleteApiTransportTelnyxIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-termii',
    getApiTransportTermiiHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-termii',
    postApiTransportTermiiHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-termii/:id',
    getApiTransportTermiiIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-termii/:id',
    putApiTransportTermiiIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-termii/:id',
    deleteApiTransportTermiiIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-trello',
    getApiTransportTrelloHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-trello',
    postApiTransportTrelloHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-trello/:id',
    getApiTransportTrelloIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-trello/:id',
    putApiTransportTrelloIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-trello/:id',
    deleteApiTransportTrelloIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-turbo-sms',
    getApiTransportTurboSmsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-turbo-sms',
    postApiTransportTurboSmsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-turbo-sms/:id',
    getApiTransportTurboSmsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-turbo-sms/:id',
    putApiTransportTurboSmsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-turbo-sms/:id',
    deleteApiTransportTurboSmsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-twilio',
    getApiTransportTwilioHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-twilio',
    postApiTransportTwilioHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-twilio/:id',
    getApiTransportTwilioIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-twilio/:id',
    putApiTransportTwilioIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-twilio/:id',
    deleteApiTransportTwilioIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-twitter',
    getApiTransportTwitterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-twitter',
    postApiTransportTwitterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-twitter/:id',
    getApiTransportTwitterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-twitter/:id',
    putApiTransportTwitterIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-twitter/:id',
    deleteApiTransportTwitterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-vonage',
    getApiTransportVonageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-vonage',
    postApiTransportVonageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-vonage/:id',
    getApiTransportVonageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-vonage/:id',
    putApiTransportVonageIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-vonage/:id',
    deleteApiTransportVonageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-webhook',
    getApiTransportWebhookHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-webhook',
    postApiTransportWebhookHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-webhook/:id',
    getApiTransportWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-webhook/:id',
    putApiTransportWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-webhook/:id',
    deleteApiTransportWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-yunpian',
    getApiTransportYunpianHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-yunpian',
    postApiTransportYunpianHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-yunpian/:id',
    getApiTransportYunpianIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-yunpian/:id',
    putApiTransportYunpianIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-yunpian/:id',
    deleteApiTransportYunpianIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-zendesk',
    getApiTransportZendeskHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-zendesk',
    postApiTransportZendeskHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-zendesk/:id',
    getApiTransportZendeskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-zendesk/:id',
    putApiTransportZendeskIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-zendesk/:id',
    deleteApiTransportZendeskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-zulip',
    getApiTransportZulipHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transport-zulip',
    postApiTransportZulipHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transport-zulip/:id',
    getApiTransportZulipIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/transport-zulip/:id',
    putApiTransportZulipIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transport-zulip/:id',
    deleteApiTransportZulipIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user-account',
    getApiUserAccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user-account-level-code',
    getApiUserAccountLevelCodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user-account-level-code/:id',
    getApiUserAccountLevelCodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user-account/:id',
    getApiUserAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/user-account/:id',
    putApiUserAccountIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
