import { Elysia, t } from 'elysia'
import {
  AlertLogGetSchema,
  AlertLogStatusCodeGetSchema,
  AlertServiceGetSchema,
  AlertServicePostSchema,
  AlertServicePutSchema,
  AlertServiceTransportCodeGetSchema,
  CreditsConsumptionGetSchema,
  HttpMethodCodeGetSchema,
  MediaObjectGetSchema,
  MonitorGetSchema,
  MonitorPostSchema,
  MonitorPutSchema,
  MonitorStatusCodeGetSchema,
  MonitorStatusLogGetSchema,
  MonitorTypeCodeGetSchema,
  PartitionGetSchema,
  PartitionPostSchema,
  PartitionPutSchema,
  PingGetSchema,
  PingPostSchema,
  PingMethodCodeGetSchema,
  TeamInvitationGetSchema,
  TeamInvitationPostSchema,
  TeamMemberGetSchema,
  TeamMemberPutSchema,
  TeamMemberRoleCodeGetSchema,
  TimezoneCodeGetSchema,
  TransportAlertaGetSchema,
  TransportAlertaPostSchema,
  TransportAlertaPutSchema,
  TransportAllMySmsGetSchema,
  TransportAllMySmsPostSchema,
  TransportAllMySmsPutSchema,
  TransportAmazonSnsGetSchema,
  TransportAmazonSnsPostSchema,
  TransportAmazonSnsPutSchema,
  TransportBandwidthGetSchema,
  TransportBandwidthPostSchema,
  TransportBandwidthPutSchema,
  TransportChatworkGetSchema,
  TransportChatworkPostSchema,
  TransportChatworkPutSchema,
  TransportClickSendGetSchema,
  TransportClickSendPostSchema,
  TransportClickSendPutSchema,
  TransportClickatellGetSchema,
  TransportClickatellPostSchema,
  TransportClickatellPutSchema,
  TransportContactEveryoneGetSchema,
  TransportContactEveryonePostSchema,
  TransportContactEveryonePutSchema,
  TransportDiscordGetSchema,
  TransportDiscordPostSchema,
  TransportDiscordPutSchema,
  TransportEmailGetSchema,
  TransportEmailPostSchema,
  TransportEmailPutSchema,
  TransportEngagespotGetSchema,
  TransportEngagespotPostSchema,
  TransportEngagespotPutSchema,
  TransportEsendexGetSchema,
  TransportEsendexPostSchema,
  TransportEsendexPutSchema,
  TransportExpoGetSchema,
  TransportExpoPostSchema,
  TransportExpoPutSchema,
  TransportFirebaseGetSchema,
  TransportFirebasePostSchema,
  TransportFirebasePutSchema,
  TransportFortySixElksGetSchema,
  TransportFortySixElksPostSchema,
  TransportFortySixElksPutSchema,
  TransportFreeMobileGetSchema,
  TransportFreeMobilePostSchema,
  TransportFreeMobilePutSchema,
  TransportFreshdeskGetSchema,
  TransportFreshdeskPostSchema,
  TransportFreshdeskPutSchema,
  TransportGatewayApiGetSchema,
  TransportGatewayApiPostSchema,
  TransportGatewayApiPutSchema,
  TransportGitterGetSchema,
  TransportGitterPostSchema,
  TransportGitterPutSchema,
  TransportGoogleChatGetSchema,
  TransportGoogleChatPostSchema,
  TransportGoogleChatPutSchema,
  TransportGotifyGetSchema,
  TransportGotifyPostSchema,
  TransportGotifyPutSchema,
  TransportHelpScoutGetSchema,
  TransportHelpScoutPostSchema,
  TransportHelpScoutPutSchema,
  TransportInfobipGetSchema,
  TransportInfobipPostSchema,
  TransportInfobipPutSchema,
  TransportIqsmsGetSchema,
  TransportIqsmsPostSchema,
  TransportIqsmsPutSchema,
  TransportKazInfoTehGetSchema,
  TransportKazInfoTehPostSchema,
  TransportKazInfoTehPutSchema,
  TransportLightSmsGetSchema,
  TransportLightSmsPostSchema,
  TransportLightSmsPutSchema,
  TransportLineNotifyGetSchema,
  TransportLineNotifyPostSchema,
  TransportLineNotifyPutSchema,
  TransportLinkedInGetSchema,
  TransportLinkedInPostSchema,
  TransportLinkedInPutSchema,
  TransportMailjetGetSchema,
  TransportMailjetPostSchema,
  TransportMailjetPutSchema,
  TransportMastodonGetSchema,
  TransportMastodonPostSchema,
  TransportMastodonPutSchema,
  TransportMattermostGetSchema,
  TransportMattermostPostSchema,
  TransportMattermostPutSchema,
  TransportMercureGetSchema,
  TransportMercurePostSchema,
  TransportMercurePutSchema,
  TransportMessageBirdGetSchema,
  TransportMessageBirdPostSchema,
  TransportMessageBirdPutSchema,
  TransportMessageMediaGetSchema,
  TransportMessageMediaPostSchema,
  TransportMessageMediaPutSchema,
  TransportMicrosoftTeamsGetSchema,
  TransportMicrosoftTeamsPostSchema,
  TransportMicrosoftTeamsPutSchema,
  TransportMobytGetSchema,
  TransportMobytPostSchema,
  TransportMobytPutSchema,
  TransportOctopushGetSchema,
  TransportOctopushPostSchema,
  TransportOctopushPutSchema,
  TransportOneSignalGetSchema,
  TransportOneSignalPostSchema,
  TransportOneSignalPutSchema,
  TransportOpsgenieGetSchema,
  TransportOpsgeniePostSchema,
  TransportOpsgeniePutSchema,
  TransportOrangeSmsGetSchema,
  TransportOrangeSmsPostSchema,
  TransportOrangeSmsPutSchema,
  TransportOvhCloudGetSchema,
  TransportOvhCloudPostSchema,
  TransportOvhCloudPutSchema,
  TransportPagerDutyGetSchema,
  TransportPagerDutyPostSchema,
  TransportPagerDutyPutSchema,
  TransportPagerTreeGetSchema,
  TransportPagerTreePostSchema,
  TransportPagerTreePutSchema,
  TransportPlivoGetSchema,
  TransportPlivoPostSchema,
  TransportPlivoPutSchema,
  TransportPushbulletGetSchema,
  TransportPushbulletPostSchema,
  TransportPushbulletPutSchema,
  TransportPushoverGetSchema,
  TransportPushoverPostSchema,
  TransportPushoverPutSchema,
  TransportPushyGetSchema,
  TransportPushyPostSchema,
  TransportPushyPutSchema,
  TransportRingCentralGetSchema,
  TransportRingCentralPostSchema,
  TransportRingCentralPutSchema,
  TransportRocketChatGetSchema,
  TransportRocketChatPostSchema,
  TransportRocketChatPutSchema,
  TransportSendberryGetSchema,
  TransportSendberryPostSchema,
  TransportSendberryPutSchema,
  TransportSendinblueGetSchema,
  TransportSendinbluePostSchema,
  TransportSendinbluePutSchema,
  TransportSimpleTextinGetSchema,
  TransportSimpleTextinPostSchema,
  TransportSimpleTextinPutSchema,
  TransportSinchGetSchema,
  TransportSinchPostSchema,
  TransportSinchPutSchema,
  TransportSlackGetSchema,
  TransportSlackPostSchema,
  TransportSlackPutSchema,
  TransportSms77GetSchema,
  TransportSms77PostSchema,
  TransportSms77PutSchema,
  TransportSmsBiurasGetSchema,
  TransportSmsBiurasPostSchema,
  TransportSmsBiurasPutSchema,
  TransportSmsFactorGetSchema,
  TransportSmsFactorPostSchema,
  TransportSmsFactorPutSchema,
  TransportSmsapiGetSchema,
  TransportSmsapiPostSchema,
  TransportSmsapiPutSchema,
  TransportSmscGetSchema,
  TransportSmscPostSchema,
  TransportSmscPutSchema,
  TransportSmsmodeGetSchema,
  TransportSmsmodePostSchema,
  TransportSmsmodePutSchema,
  TransportSpotHitGetSchema,
  TransportSpotHitPostSchema,
  TransportSpotHitPutSchema,
  TransportTelegramGetSchema,
  TransportTelegramPostSchema,
  TransportTelegramPutSchema,
  TransportTelnyxGetSchema,
  TransportTelnyxPostSchema,
  TransportTelnyxPutSchema,
  TransportTermiiGetSchema,
  TransportTermiiPostSchema,
  TransportTermiiPutSchema,
  TransportTrelloGetSchema,
  TransportTrelloPostSchema,
  TransportTrelloPutSchema,
  TransportTurboSmsGetSchema,
  TransportTurboSmsPostSchema,
  TransportTurboSmsPutSchema,
  TransportTwilioGetSchema,
  TransportTwilioPostSchema,
  TransportTwilioPutSchema,
  TransportTwitterGetSchema,
  TransportTwitterPostSchema,
  TransportTwitterPutSchema,
  TransportVonageGetSchema,
  TransportVonagePostSchema,
  TransportVonagePutSchema,
  TransportWebhookGetSchema,
  TransportWebhookPostSchema,
  TransportWebhookPutSchema,
  TransportYunpianGetSchema,
  TransportYunpianPostSchema,
  TransportYunpianPutSchema,
  TransportZendeskGetSchema,
  TransportZendeskPostSchema,
  TransportZendeskPutSchema,
  TransportZulipGetSchema,
  TransportZulipPostSchema,
  TransportZulipPutSchema,
  UserAccountGetSchema,
  UserAccountPutSchema,
  UserAccountLevelCodeGetSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AlertLogGet: AlertLogGetSchema,
    AlertLogStatusCodeGet: AlertLogStatusCodeGetSchema,
    AlertServiceGet: AlertServiceGetSchema,
    AlertServicePost: AlertServicePostSchema,
    AlertServicePut: AlertServicePutSchema,
    AlertServiceTransportCodeGet: AlertServiceTransportCodeGetSchema,
    CreditsConsumptionGet: CreditsConsumptionGetSchema,
    HttpMethodCodeGet: HttpMethodCodeGetSchema,
    MediaObjectGet: MediaObjectGetSchema,
    MonitorGet: MonitorGetSchema,
    MonitorPost: MonitorPostSchema,
    MonitorPut: MonitorPutSchema,
    MonitorStatusCodeGet: MonitorStatusCodeGetSchema,
    MonitorStatusLogGet: MonitorStatusLogGetSchema,
    MonitorTypeCodeGet: MonitorTypeCodeGetSchema,
    PartitionGet: PartitionGetSchema,
    PartitionPost: PartitionPostSchema,
    PartitionPut: PartitionPutSchema,
    PingGet: PingGetSchema,
    PingPost: PingPostSchema,
    PingMethodCodeGet: PingMethodCodeGetSchema,
    TeamInvitationGet: TeamInvitationGetSchema,
    TeamInvitationPost: TeamInvitationPostSchema,
    TeamMemberGet: TeamMemberGetSchema,
    TeamMemberPut: TeamMemberPutSchema,
    TeamMemberRoleCodeGet: TeamMemberRoleCodeGetSchema,
    TimezoneCodeGet: TimezoneCodeGetSchema,
    TransportAlertaGet: TransportAlertaGetSchema,
    TransportAlertaPost: TransportAlertaPostSchema,
    TransportAlertaPut: TransportAlertaPutSchema,
    TransportAllMySmsGet: TransportAllMySmsGetSchema,
    TransportAllMySmsPost: TransportAllMySmsPostSchema,
    TransportAllMySmsPut: TransportAllMySmsPutSchema,
    TransportAmazonSnsGet: TransportAmazonSnsGetSchema,
    TransportAmazonSnsPost: TransportAmazonSnsPostSchema,
    TransportAmazonSnsPut: TransportAmazonSnsPutSchema,
    TransportBandwidthGet: TransportBandwidthGetSchema,
    TransportBandwidthPost: TransportBandwidthPostSchema,
    TransportBandwidthPut: TransportBandwidthPutSchema,
    TransportChatworkGet: TransportChatworkGetSchema,
    TransportChatworkPost: TransportChatworkPostSchema,
    TransportChatworkPut: TransportChatworkPutSchema,
    TransportClickSendGet: TransportClickSendGetSchema,
    TransportClickSendPost: TransportClickSendPostSchema,
    TransportClickSendPut: TransportClickSendPutSchema,
    TransportClickatellGet: TransportClickatellGetSchema,
    TransportClickatellPost: TransportClickatellPostSchema,
    TransportClickatellPut: TransportClickatellPutSchema,
    TransportContactEveryoneGet: TransportContactEveryoneGetSchema,
    TransportContactEveryonePost: TransportContactEveryonePostSchema,
    TransportContactEveryonePut: TransportContactEveryonePutSchema,
    TransportDiscordGet: TransportDiscordGetSchema,
    TransportDiscordPost: TransportDiscordPostSchema,
    TransportDiscordPut: TransportDiscordPutSchema,
    TransportEmailGet: TransportEmailGetSchema,
    TransportEmailPost: TransportEmailPostSchema,
    TransportEmailPut: TransportEmailPutSchema,
    TransportEngagespotGet: TransportEngagespotGetSchema,
    TransportEngagespotPost: TransportEngagespotPostSchema,
    TransportEngagespotPut: TransportEngagespotPutSchema,
    TransportEsendexGet: TransportEsendexGetSchema,
    TransportEsendexPost: TransportEsendexPostSchema,
    TransportEsendexPut: TransportEsendexPutSchema,
    TransportExpoGet: TransportExpoGetSchema,
    TransportExpoPost: TransportExpoPostSchema,
    TransportExpoPut: TransportExpoPutSchema,
    TransportFirebaseGet: TransportFirebaseGetSchema,
    TransportFirebasePost: TransportFirebasePostSchema,
    TransportFirebasePut: TransportFirebasePutSchema,
    TransportFortySixElksGet: TransportFortySixElksGetSchema,
    TransportFortySixElksPost: TransportFortySixElksPostSchema,
    TransportFortySixElksPut: TransportFortySixElksPutSchema,
    TransportFreeMobileGet: TransportFreeMobileGetSchema,
    TransportFreeMobilePost: TransportFreeMobilePostSchema,
    TransportFreeMobilePut: TransportFreeMobilePutSchema,
    TransportFreshdeskGet: TransportFreshdeskGetSchema,
    TransportFreshdeskPost: TransportFreshdeskPostSchema,
    TransportFreshdeskPut: TransportFreshdeskPutSchema,
    TransportGatewayApiGet: TransportGatewayApiGetSchema,
    TransportGatewayApiPost: TransportGatewayApiPostSchema,
    TransportGatewayApiPut: TransportGatewayApiPutSchema,
    TransportGitterGet: TransportGitterGetSchema,
    TransportGitterPost: TransportGitterPostSchema,
    TransportGitterPut: TransportGitterPutSchema,
    TransportGoogleChatGet: TransportGoogleChatGetSchema,
    TransportGoogleChatPost: TransportGoogleChatPostSchema,
    TransportGoogleChatPut: TransportGoogleChatPutSchema,
    TransportGotifyGet: TransportGotifyGetSchema,
    TransportGotifyPost: TransportGotifyPostSchema,
    TransportGotifyPut: TransportGotifyPutSchema,
    TransportHelpScoutGet: TransportHelpScoutGetSchema,
    TransportHelpScoutPost: TransportHelpScoutPostSchema,
    TransportHelpScoutPut: TransportHelpScoutPutSchema,
    TransportInfobipGet: TransportInfobipGetSchema,
    TransportInfobipPost: TransportInfobipPostSchema,
    TransportInfobipPut: TransportInfobipPutSchema,
    TransportIqsmsGet: TransportIqsmsGetSchema,
    TransportIqsmsPost: TransportIqsmsPostSchema,
    TransportIqsmsPut: TransportIqsmsPutSchema,
    TransportKazInfoTehGet: TransportKazInfoTehGetSchema,
    TransportKazInfoTehPost: TransportKazInfoTehPostSchema,
    TransportKazInfoTehPut: TransportKazInfoTehPutSchema,
    TransportLightSmsGet: TransportLightSmsGetSchema,
    TransportLightSmsPost: TransportLightSmsPostSchema,
    TransportLightSmsPut: TransportLightSmsPutSchema,
    TransportLineNotifyGet: TransportLineNotifyGetSchema,
    TransportLineNotifyPost: TransportLineNotifyPostSchema,
    TransportLineNotifyPut: TransportLineNotifyPutSchema,
    TransportLinkedInGet: TransportLinkedInGetSchema,
    TransportLinkedInPost: TransportLinkedInPostSchema,
    TransportLinkedInPut: TransportLinkedInPutSchema,
    TransportMailjetGet: TransportMailjetGetSchema,
    TransportMailjetPost: TransportMailjetPostSchema,
    TransportMailjetPut: TransportMailjetPutSchema,
    TransportMastodonGet: TransportMastodonGetSchema,
    TransportMastodonPost: TransportMastodonPostSchema,
    TransportMastodonPut: TransportMastodonPutSchema,
    TransportMattermostGet: TransportMattermostGetSchema,
    TransportMattermostPost: TransportMattermostPostSchema,
    TransportMattermostPut: TransportMattermostPutSchema,
    TransportMercureGet: TransportMercureGetSchema,
    TransportMercurePost: TransportMercurePostSchema,
    TransportMercurePut: TransportMercurePutSchema,
    TransportMessageBirdGet: TransportMessageBirdGetSchema,
    TransportMessageBirdPost: TransportMessageBirdPostSchema,
    TransportMessageBirdPut: TransportMessageBirdPutSchema,
    TransportMessageMediaGet: TransportMessageMediaGetSchema,
    TransportMessageMediaPost: TransportMessageMediaPostSchema,
    TransportMessageMediaPut: TransportMessageMediaPutSchema,
    TransportMicrosoftTeamsGet: TransportMicrosoftTeamsGetSchema,
    TransportMicrosoftTeamsPost: TransportMicrosoftTeamsPostSchema,
    TransportMicrosoftTeamsPut: TransportMicrosoftTeamsPutSchema,
    TransportMobytGet: TransportMobytGetSchema,
    TransportMobytPost: TransportMobytPostSchema,
    TransportMobytPut: TransportMobytPutSchema,
    TransportOctopushGet: TransportOctopushGetSchema,
    TransportOctopushPost: TransportOctopushPostSchema,
    TransportOctopushPut: TransportOctopushPutSchema,
    TransportOneSignalGet: TransportOneSignalGetSchema,
    TransportOneSignalPost: TransportOneSignalPostSchema,
    TransportOneSignalPut: TransportOneSignalPutSchema,
    TransportOpsgenieGet: TransportOpsgenieGetSchema,
    TransportOpsgeniePost: TransportOpsgeniePostSchema,
    TransportOpsgeniePut: TransportOpsgeniePutSchema,
    TransportOrangeSmsGet: TransportOrangeSmsGetSchema,
    TransportOrangeSmsPost: TransportOrangeSmsPostSchema,
    TransportOrangeSmsPut: TransportOrangeSmsPutSchema,
    TransportOvhCloudGet: TransportOvhCloudGetSchema,
    TransportOvhCloudPost: TransportOvhCloudPostSchema,
    TransportOvhCloudPut: TransportOvhCloudPutSchema,
    TransportPagerDutyGet: TransportPagerDutyGetSchema,
    TransportPagerDutyPost: TransportPagerDutyPostSchema,
    TransportPagerDutyPut: TransportPagerDutyPutSchema,
    TransportPagerTreeGet: TransportPagerTreeGetSchema,
    TransportPagerTreePost: TransportPagerTreePostSchema,
    TransportPagerTreePut: TransportPagerTreePutSchema,
    TransportPlivoGet: TransportPlivoGetSchema,
    TransportPlivoPost: TransportPlivoPostSchema,
    TransportPlivoPut: TransportPlivoPutSchema,
    TransportPushbulletGet: TransportPushbulletGetSchema,
    TransportPushbulletPost: TransportPushbulletPostSchema,
    TransportPushbulletPut: TransportPushbulletPutSchema,
    TransportPushoverGet: TransportPushoverGetSchema,
    TransportPushoverPost: TransportPushoverPostSchema,
    TransportPushoverPut: TransportPushoverPutSchema,
    TransportPushyGet: TransportPushyGetSchema,
    TransportPushyPost: TransportPushyPostSchema,
    TransportPushyPut: TransportPushyPutSchema,
    TransportRingCentralGet: TransportRingCentralGetSchema,
    TransportRingCentralPost: TransportRingCentralPostSchema,
    TransportRingCentralPut: TransportRingCentralPutSchema,
    TransportRocketChatGet: TransportRocketChatGetSchema,
    TransportRocketChatPost: TransportRocketChatPostSchema,
    TransportRocketChatPut: TransportRocketChatPutSchema,
    TransportSendberryGet: TransportSendberryGetSchema,
    TransportSendberryPost: TransportSendberryPostSchema,
    TransportSendberryPut: TransportSendberryPutSchema,
    TransportSendinblueGet: TransportSendinblueGetSchema,
    TransportSendinbluePost: TransportSendinbluePostSchema,
    TransportSendinbluePut: TransportSendinbluePutSchema,
    TransportSimpleTextinGet: TransportSimpleTextinGetSchema,
    TransportSimpleTextinPost: TransportSimpleTextinPostSchema,
    TransportSimpleTextinPut: TransportSimpleTextinPutSchema,
    TransportSinchGet: TransportSinchGetSchema,
    TransportSinchPost: TransportSinchPostSchema,
    TransportSinchPut: TransportSinchPutSchema,
    TransportSlackGet: TransportSlackGetSchema,
    TransportSlackPost: TransportSlackPostSchema,
    TransportSlackPut: TransportSlackPutSchema,
    TransportSms77Get: TransportSms77GetSchema,
    TransportSms77Post: TransportSms77PostSchema,
    TransportSms77Put: TransportSms77PutSchema,
    TransportSmsBiurasGet: TransportSmsBiurasGetSchema,
    TransportSmsBiurasPost: TransportSmsBiurasPostSchema,
    TransportSmsBiurasPut: TransportSmsBiurasPutSchema,
    TransportSmsFactorGet: TransportSmsFactorGetSchema,
    TransportSmsFactorPost: TransportSmsFactorPostSchema,
    TransportSmsFactorPut: TransportSmsFactorPutSchema,
    TransportSmsapiGet: TransportSmsapiGetSchema,
    TransportSmsapiPost: TransportSmsapiPostSchema,
    TransportSmsapiPut: TransportSmsapiPutSchema,
    TransportSmscGet: TransportSmscGetSchema,
    TransportSmscPost: TransportSmscPostSchema,
    TransportSmscPut: TransportSmscPutSchema,
    TransportSmsmodeGet: TransportSmsmodeGetSchema,
    TransportSmsmodePost: TransportSmsmodePostSchema,
    TransportSmsmodePut: TransportSmsmodePutSchema,
    TransportSpotHitGet: TransportSpotHitGetSchema,
    TransportSpotHitPost: TransportSpotHitPostSchema,
    TransportSpotHitPut: TransportSpotHitPutSchema,
    TransportTelegramGet: TransportTelegramGetSchema,
    TransportTelegramPost: TransportTelegramPostSchema,
    TransportTelegramPut: TransportTelegramPutSchema,
    TransportTelnyxGet: TransportTelnyxGetSchema,
    TransportTelnyxPost: TransportTelnyxPostSchema,
    TransportTelnyxPut: TransportTelnyxPutSchema,
    TransportTermiiGet: TransportTermiiGetSchema,
    TransportTermiiPost: TransportTermiiPostSchema,
    TransportTermiiPut: TransportTermiiPutSchema,
    TransportTrelloGet: TransportTrelloGetSchema,
    TransportTrelloPost: TransportTrelloPostSchema,
    TransportTrelloPut: TransportTrelloPutSchema,
    TransportTurboSmsGet: TransportTurboSmsGetSchema,
    TransportTurboSmsPost: TransportTurboSmsPostSchema,
    TransportTurboSmsPut: TransportTurboSmsPutSchema,
    TransportTwilioGet: TransportTwilioGetSchema,
    TransportTwilioPost: TransportTwilioPostSchema,
    TransportTwilioPut: TransportTwilioPutSchema,
    TransportTwitterGet: TransportTwitterGetSchema,
    TransportTwitterPost: TransportTwitterPostSchema,
    TransportTwitterPut: TransportTwitterPutSchema,
    TransportVonageGet: TransportVonageGetSchema,
    TransportVonagePost: TransportVonagePostSchema,
    TransportVonagePut: TransportVonagePutSchema,
    TransportWebhookGet: TransportWebhookGetSchema,
    TransportWebhookPost: TransportWebhookPostSchema,
    TransportWebhookPut: TransportWebhookPutSchema,
    TransportYunpianGet: TransportYunpianGetSchema,
    TransportYunpianPost: TransportYunpianPostSchema,
    TransportYunpianPut: TransportYunpianPutSchema,
    TransportZendeskGet: TransportZendeskGetSchema,
    TransportZendeskPost: TransportZendeskPostSchema,
    TransportZendeskPut: TransportZendeskPutSchema,
    TransportZulipGet: TransportZulipGetSchema,
    TransportZulipPost: TransportZulipPostSchema,
    TransportZulipPut: TransportZulipPutSchema,
    UserAccountGet: UserAccountGetSchema,
    UserAccountPut: UserAccountPutSchema,
    UserAccountLevelCodeGet: UserAccountLevelCodeGetSchema,
  })
  .get('/api/alert-log', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiAlertLogGetCollectionQuery,
    response: {
      200: ApiModel.apiAlertLogGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['AlertLog'],
      summary: 'Retrieves the collection of AlertLog resources.',
      description: 'Retrieves the collection of AlertLog resources.',
      operationId: 'api_alert-log_get_collection',
    },
  })
  .get('/api/alert-log-status-code', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiAlertLogStatusCodeGetCollectionQuery,
    response: {
      200: ApiModel.apiAlertLogStatusCodeGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['AlertLogStatusCode'],
      summary: 'Retrieves the collection of AlertLogStatusCode resources.',
      description: 'Retrieves the collection of AlertLogStatusCode resources.',
      operationId: 'api_alert-log-status-code_get_collection',
    },
  })
  .get('/api/alert-log-status-code/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiAlertLogStatusCodeIdGetParams,
    response: {
      200: 'AlertLogStatusCodeGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['AlertLogStatusCode'],
      summary: 'Retrieves a AlertLogStatusCode resource.',
      description: 'Retrieves a AlertLogStatusCode resource.',
      operationId: 'api_alert-log-status-code_id_get',
    },
  })
  .get('/api/alert-log/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiAlertLogIdGetParams,
    response: { 200: 'AlertLogGet', 401: t.Void(), 403: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['AlertLog'],
      summary: 'Retrieves a AlertLog resource.',
      description: 'Retrieves a AlertLog resource.',
      operationId: 'api_alert-log_id_get',
    },
  })
  .get('/api/alert-service', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiAlertServiceGetCollectionQuery,
    response: {
      200: ApiModel.apiAlertServiceGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['AlertService'],
      summary: 'Retrieves the collection of AlertService resources.',
      description: 'Retrieves the collection of AlertService resources.',
      operationId: 'api_alert-service_get_collection',
    },
  })
  .post('/api/alert-service', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AlertServicePost',
    response: {
      201: 'AlertServiceGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['AlertService'],
      summary: 'Creates a AlertService resource.',
      description: 'Creates a AlertService resource.',
      operationId: 'api_alert-service_post',
    },
  })
  .get('/api/alert-service-transport-code', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiAlertServiceTransportCodeGetCollectionQuery,
    response: {
      200: ApiModel.apiAlertServiceTransportCodeGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['AlertServiceTransportCode'],
      summary: 'Retrieves the collection of AlertServiceTransportCode resources.',
      description: 'Retrieves the collection of AlertServiceTransportCode resources.',
      operationId: 'api_alert-service-transport-code_get_collection',
    },
  })
  .get('/api/alert-service-transport-code/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiAlertServiceTransportCodeIdGetParams,
    response: {
      200: 'AlertServiceTransportCodeGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['AlertServiceTransportCode'],
      summary: 'Retrieves a AlertServiceTransportCode resource.',
      description: 'Retrieves a AlertServiceTransportCode resource.',
      operationId: 'api_alert-service-transport-code_id_get',
    },
  })
  .get('/api/alert-service/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiAlertServiceIdGetParams,
    response: {
      200: 'AlertServiceGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['AlertService'],
      summary: 'Retrieves a AlertService resource.',
      description: 'Retrieves a AlertService resource.',
      operationId: 'api_alert-service_id_get',
    },
  })
  .put('/api/alert-service/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiAlertServiceIdPutParams,
    body: 'AlertServicePut',
    response: {
      200: 'AlertServiceGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['AlertService'],
      summary: 'Replaces the AlertService resource.',
      description: 'Replaces the AlertService resource.',
      operationId: 'api_alert-service_id_put',
    },
  })
  .delete('/api/alert-service/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiAlertServiceIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['AlertService'],
      summary: 'Removes the AlertService resource.',
      description: 'Removes the AlertService resource.',
      operationId: 'api_alert-service_id_delete',
    },
  })
  .get('/api/credits-consumption', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiCreditsConsumptionGetCollectionQuery,
    response: {
      200: ApiModel.apiCreditsConsumptionGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['CreditsConsumption'],
      summary: 'Retrieves the collection of CreditsConsumption resources.',
      description: 'Retrieves the collection of CreditsConsumption resources.',
      operationId: 'api_credits-consumption_get_collection',
    },
  })
  .get('/api/credits-consumption/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiCreditsConsumptionIdGetParams,
    response: {
      200: 'CreditsConsumptionGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['CreditsConsumption'],
      summary: 'Retrieves a CreditsConsumption resource.',
      description: 'Retrieves a CreditsConsumption resource.',
      operationId: 'api_credits-consumption_id_get',
    },
  })
  .get('/api/http-method-code', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiHttpMethodCodeGetCollectionQuery,
    response: {
      200: ApiModel.apiHttpMethodCodeGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['HttpMethodCode'],
      summary: 'Retrieves the collection of HttpMethodCode resources.',
      description: 'Retrieves the collection of HttpMethodCode resources.',
      operationId: 'api_http-method-code_get_collection',
    },
  })
  .get('/api/http-method-code/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiHttpMethodCodeIdGetParams,
    response: {
      200: 'HttpMethodCodeGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['HttpMethodCode'],
      summary: 'Retrieves a HttpMethodCode resource.',
      description: 'Retrieves a HttpMethodCode resource.',
      operationId: 'api_http-method-code_id_get',
    },
  })
  .get('/api/media-object', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiMediaObjectGetCollectionQuery,
    response: {
      200: ApiModel.apiMediaObjectGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['MediaObject'],
      summary: 'Retrieves the collection of MediaObject resources.',
      description: 'Retrieves the collection of MediaObject resources.',
      operationId: 'api_media-object_get_collection',
    },
  })
  .post('/api/media-object', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.apiMediaObjectPostBody,
    response: {
      201: 'MediaObjectGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['MediaObject'],
      summary: 'Creates a MediaObject resource.',
      description: 'Creates a MediaObject resource.',
      operationId: 'api_media-object_post',
    },
  })
  .get('/api/media-object/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiMediaObjectIdGetParams,
    response: { 200: 'MediaObjectGet', 401: t.Void(), 403: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['MediaObject'],
      summary: 'Retrieves a MediaObject resource.',
      description: 'Retrieves a MediaObject resource.',
      operationId: 'api_media-object_id_get',
    },
  })
  .delete('/api/media-object/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiMediaObjectIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['MediaObject'],
      summary: 'Removes the MediaObject resource.',
      description: 'Removes the MediaObject resource.',
      operationId: 'api_media-object_id_delete',
    },
  })
  .get('/api/monitor', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.api_monitor_get_collectionQuery,
    response: {
      200: ApiModel.api_monitor_get_collectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Monitor'],
      summary: 'Retrieves the collection of Monitor resources.',
      description: 'Retrieves the collection of Monitor resources.',
      operationId: 'api_monitor_get_collection',
    },
  })
  .post('/api/monitor', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MonitorPost',
    response: {
      201: 'MonitorGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Monitor'],
      summary: 'Creates a Monitor resource.',
      description: 'Creates a Monitor resource.',
      operationId: 'api_monitor_post',
    },
  })
  .get('/api/monitor-status-code', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiMonitorStatusCodeGetCollectionQuery,
    response: {
      200: ApiModel.apiMonitorStatusCodeGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['MonitorStatusCode'],
      summary: 'Retrieves the collection of MonitorStatusCode resources.',
      description: 'Retrieves the collection of MonitorStatusCode resources.',
      operationId: 'api_monitor-status-code_get_collection',
    },
  })
  .get('/api/monitor-status-code/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiMonitorStatusCodeIdGetParams,
    response: {
      200: 'MonitorStatusCodeGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['MonitorStatusCode'],
      summary: 'Retrieves a MonitorStatusCode resource.',
      description: 'Retrieves a MonitorStatusCode resource.',
      operationId: 'api_monitor-status-code_id_get',
    },
  })
  .get('/api/monitor-status-log', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiMonitorStatusLogGetCollectionQuery,
    response: {
      200: ApiModel.apiMonitorStatusLogGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['MonitorStatusLog'],
      summary: 'Retrieves the collection of MonitorStatusLog resources.',
      description: 'Retrieves the collection of MonitorStatusLog resources.',
      operationId: 'api_monitor-status-log_get_collection',
    },
  })
  .get('/api/monitor-status-log/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiMonitorStatusLogIdGetParams,
    response: {
      200: 'MonitorStatusLogGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['MonitorStatusLog'],
      summary: 'Retrieves a MonitorStatusLog resource.',
      description: 'Retrieves a MonitorStatusLog resource.',
      operationId: 'api_monitor-status-log_id_get',
    },
  })
  .get('/api/monitor-type-code', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiMonitorTypeCodeGetCollectionQuery,
    response: {
      200: ApiModel.apiMonitorTypeCodeGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['MonitorTypeCode'],
      summary: 'Retrieves the collection of MonitorTypeCode resources.',
      description: 'Retrieves the collection of MonitorTypeCode resources.',
      operationId: 'api_monitor-type-code_get_collection',
    },
  })
  .get('/api/monitor-type-code/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiMonitorTypeCodeIdGetParams,
    response: {
      200: 'MonitorTypeCodeGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['MonitorTypeCode'],
      summary: 'Retrieves a MonitorTypeCode resource.',
      description: 'Retrieves a MonitorTypeCode resource.',
      operationId: 'api_monitor-type-code_id_get',
    },
  })
  .get('/api/monitor/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.api_monitor_id_getParams,
    response: { 200: 'MonitorGet', 401: t.Void(), 403: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Monitor'],
      summary: 'Retrieves a Monitor resource.',
      description: 'Retrieves a Monitor resource.',
      operationId: 'api_monitor_id_get',
    },
  })
  .put('/api/monitor/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.api_monitor_id_putParams,
    body: 'MonitorPut',
    response: {
      200: 'MonitorGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Monitor'],
      summary: 'Replaces the Monitor resource.',
      description: 'Replaces the Monitor resource.',
      operationId: 'api_monitor_id_put',
    },
  })
  .delete('/api/monitor/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.api_monitor_id_deleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Monitor'],
      summary: 'Removes the Monitor resource.',
      description: 'Removes the Monitor resource.',
      operationId: 'api_monitor_id_delete',
    },
  })
  .get('/api/partition', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.api_partition_get_collectionQuery,
    response: {
      200: ApiModel.api_partition_get_collectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Partition'],
      summary: 'Retrieves the collection of Partition resources.',
      description: 'Retrieves the collection of Partition resources.',
      operationId: 'api_partition_get_collection',
    },
  })
  .post('/api/partition', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PartitionPost',
    response: {
      201: 'PartitionGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Partition'],
      summary: 'Creates a Partition resource.',
      description: 'Creates a Partition resource.',
      operationId: 'api_partition_post',
    },
  })
  .get('/api/partition/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.api_partition_id_getParams,
    response: { 200: 'PartitionGet', 401: t.Void(), 403: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Partition'],
      summary: 'Retrieves a Partition resource.',
      description: 'Retrieves a Partition resource.',
      operationId: 'api_partition_id_get',
    },
  })
  .put('/api/partition/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.api_partition_id_putParams,
    body: 'PartitionPut',
    response: {
      200: 'PartitionGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Partition'],
      summary: 'Replaces the Partition resource.',
      description: 'Replaces the Partition resource.',
      operationId: 'api_partition_id_put',
    },
  })
  .delete('/api/partition/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.api_partition_id_deleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Partition'],
      summary: 'Removes the Partition resource.',
      description: 'Removes the Partition resource.',
      operationId: 'api_partition_id_delete',
    },
  })
  .get('/api/ping', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.api_ping_get_collectionQuery,
    response: {
      200: ApiModel.api_ping_get_collectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Ping'],
      summary: 'Retrieves the collection of Ping resources.',
      description: 'Retrieves the collection of Ping resources.',
      operationId: 'api_ping_get_collection',
    },
  })
  .post('/api/ping', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PingPost',
    response: {
      201: 'PingGet',
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Ping'],
      summary: 'Creates a Ping resource.',
      description: 'Creates a Ping resource.',
      operationId: 'api_ping_post',
    },
  })
  .get('/api/ping-method-code', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiPingMethodCodeGetCollectionQuery,
    response: {
      200: ApiModel.apiPingMethodCodeGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['PingMethodCode'],
      summary: 'Retrieves the collection of PingMethodCode resources.',
      description: 'Retrieves the collection of PingMethodCode resources.',
      operationId: 'api_ping-method-code_get_collection',
    },
  })
  .get('/api/ping-method-code/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiPingMethodCodeIdGetParams,
    response: {
      200: 'PingMethodCodeGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['PingMethodCode'],
      summary: 'Retrieves a PingMethodCode resource.',
      description: 'Retrieves a PingMethodCode resource.',
      operationId: 'api_ping-method-code_id_get',
    },
  })
  .get('/api/ping/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.api_ping_id_getParams,
    response: { 200: 'PingGet', 401: t.Void(), 403: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Ping'],
      summary: 'Retrieves a Ping resource.',
      description: 'Retrieves a Ping resource.',
      operationId: 'api_ping_id_get',
    },
  })
  .get('/api/team-invitation', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTeamInvitationGetCollectionQuery,
    response: {
      200: ApiModel.apiTeamInvitationGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TeamInvitation'],
      summary: 'Retrieves the collection of TeamInvitation resources.',
      description: 'Retrieves the collection of TeamInvitation resources.',
      operationId: 'api_team-invitation_get_collection',
    },
  })
  .post('/api/team-invitation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TeamInvitationPost',
    response: {
      201: 'TeamInvitationGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TeamInvitation'],
      summary: 'Creates a TeamInvitation resource.',
      description: 'Creates a TeamInvitation resource.',
      operationId: 'api_team-invitation_post',
    },
  })
  .get('/api/team-invitation/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTeamInvitationIdGetParams,
    response: {
      200: 'TeamInvitationGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TeamInvitation'],
      summary: 'Retrieves a TeamInvitation resource.',
      description: 'Retrieves a TeamInvitation resource.',
      operationId: 'api_team-invitation_id_get',
    },
  })
  .delete('/api/team-invitation/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTeamInvitationIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TeamInvitation'],
      summary: 'Removes the TeamInvitation resource.',
      description: 'Removes the TeamInvitation resource.',
      operationId: 'api_team-invitation_id_delete',
    },
  })
  .get('/api/team-member', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTeamMemberGetCollectionQuery,
    response: {
      200: ApiModel.apiTeamMemberGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TeamMember'],
      summary: 'Retrieves the collection of TeamMember resources.',
      description: 'Retrieves the collection of TeamMember resources.',
      operationId: 'api_team-member_get_collection',
    },
  })
  .get('/api/team-member-role-code', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTeamMemberRoleCodeGetCollectionQuery,
    response: {
      200: ApiModel.apiTeamMemberRoleCodeGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TeamMemberRoleCode'],
      summary: 'Retrieves the collection of TeamMemberRoleCode resources.',
      description: 'Retrieves the collection of TeamMemberRoleCode resources.',
      operationId: 'api_team-member-role-code_get_collection',
    },
  })
  .get('/api/team-member-role-code/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTeamMemberRoleCodeIdGetParams,
    response: {
      200: 'TeamMemberRoleCodeGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TeamMemberRoleCode'],
      summary: 'Retrieves a TeamMemberRoleCode resource.',
      description: 'Retrieves a TeamMemberRoleCode resource.',
      operationId: 'api_team-member-role-code_id_get',
    },
  })
  .get('/api/team-member/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTeamMemberIdGetParams,
    response: { 200: 'TeamMemberGet', 401: t.Void(), 403: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['TeamMember'],
      summary: 'Retrieves a TeamMember resource.',
      description: 'Retrieves a TeamMember resource.',
      operationId: 'api_team-member_id_get',
    },
  })
  .put('/api/team-member/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTeamMemberIdPutParams,
    body: 'TeamMemberPut',
    response: {
      200: 'TeamMemberGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TeamMember'],
      summary: 'Replaces the TeamMember resource.',
      description: 'Replaces the TeamMember resource.',
      operationId: 'api_team-member_id_put',
    },
  })
  .delete('/api/team-member/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTeamMemberIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TeamMember'],
      summary: 'Removes the TeamMember resource.',
      description: 'Removes the TeamMember resource.',
      operationId: 'api_team-member_id_delete',
    },
  })
  .get('/api/timezone-code', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTimezoneCodeGetCollectionQuery,
    response: {
      200: ApiModel.apiTimezoneCodeGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TimezoneCode'],
      summary: 'Retrieves the collection of TimezoneCode resources.',
      description: 'Retrieves the collection of TimezoneCode resources.',
      operationId: 'api_timezone-code_get_collection',
    },
  })
  .get('/api/timezone-code/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTimezoneCodeIdGetParams,
    response: {
      200: 'TimezoneCodeGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TimezoneCode'],
      summary: 'Retrieves a TimezoneCode resource.',
      description: 'Retrieves a TimezoneCode resource.',
      operationId: 'api_timezone-code_id_get',
    },
  })
  .get('/api/transport-alerta', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportAlertaGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportAlertaGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportAlerta'],
      summary: 'Retrieves the collection of TransportAlerta resources.',
      description: 'Retrieves the collection of TransportAlerta resources.',
      operationId: 'api_transport-alerta_get_collection',
    },
  })
  .post('/api/transport-alerta', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportAlertaPost',
    response: {
      201: 'TransportAlertaGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportAlerta'],
      summary: 'Creates a TransportAlerta resource.',
      description: 'Creates a TransportAlerta resource.',
      operationId: 'api_transport-alerta_post',
    },
  })
  .get('/api/transport-alerta/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportAlertaIdGetParams,
    response: {
      200: 'TransportAlertaGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportAlerta'],
      summary: 'Retrieves a TransportAlerta resource.',
      description: 'Retrieves a TransportAlerta resource.',
      operationId: 'api_transport-alerta_id_get',
    },
  })
  .put('/api/transport-alerta/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportAlertaIdPutParams,
    body: 'TransportAlertaPut',
    response: {
      200: 'TransportAlertaGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportAlerta'],
      summary: 'Replaces the TransportAlerta resource.',
      description: 'Replaces the TransportAlerta resource.',
      operationId: 'api_transport-alerta_id_put',
    },
  })
  .delete('/api/transport-alerta/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportAlertaIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportAlerta'],
      summary: 'Removes the TransportAlerta resource.',
      description: 'Removes the TransportAlerta resource.',
      operationId: 'api_transport-alerta_id_delete',
    },
  })
  .get('/api/transport-all-my-sms', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportAllMySmsGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportAllMySmsGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportAllMySms'],
      summary: 'Retrieves the collection of TransportAllMySms resources.',
      description: 'Retrieves the collection of TransportAllMySms resources.',
      operationId: 'api_transport-all-my-sms_get_collection',
    },
  })
  .post('/api/transport-all-my-sms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportAllMySmsPost',
    response: {
      201: 'TransportAllMySmsGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportAllMySms'],
      summary: 'Creates a TransportAllMySms resource.',
      description: 'Creates a TransportAllMySms resource.',
      operationId: 'api_transport-all-my-sms_post',
    },
  })
  .get('/api/transport-all-my-sms/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportAllMySmsIdGetParams,
    response: {
      200: 'TransportAllMySmsGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportAllMySms'],
      summary: 'Retrieves a TransportAllMySms resource.',
      description: 'Retrieves a TransportAllMySms resource.',
      operationId: 'api_transport-all-my-sms_id_get',
    },
  })
  .put('/api/transport-all-my-sms/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportAllMySmsIdPutParams,
    body: 'TransportAllMySmsPut',
    response: {
      200: 'TransportAllMySmsGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportAllMySms'],
      summary: 'Replaces the TransportAllMySms resource.',
      description: 'Replaces the TransportAllMySms resource.',
      operationId: 'api_transport-all-my-sms_id_put',
    },
  })
  .delete('/api/transport-all-my-sms/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportAllMySmsIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportAllMySms'],
      summary: 'Removes the TransportAllMySms resource.',
      description: 'Removes the TransportAllMySms resource.',
      operationId: 'api_transport-all-my-sms_id_delete',
    },
  })
  .get('/api/transport-amazon-sns', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportAmazonSnsGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportAmazonSnsGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportAmazonSns'],
      summary: 'Retrieves the collection of TransportAmazonSns resources.',
      description: 'Retrieves the collection of TransportAmazonSns resources.',
      operationId: 'api_transport-amazon-sns_get_collection',
    },
  })
  .post('/api/transport-amazon-sns', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportAmazonSnsPost',
    response: {
      201: 'TransportAmazonSnsGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportAmazonSns'],
      summary: 'Creates a TransportAmazonSns resource.',
      description: 'Creates a TransportAmazonSns resource.',
      operationId: 'api_transport-amazon-sns_post',
    },
  })
  .get('/api/transport-amazon-sns/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportAmazonSnsIdGetParams,
    response: {
      200: 'TransportAmazonSnsGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportAmazonSns'],
      summary: 'Retrieves a TransportAmazonSns resource.',
      description: 'Retrieves a TransportAmazonSns resource.',
      operationId: 'api_transport-amazon-sns_id_get',
    },
  })
  .put('/api/transport-amazon-sns/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportAmazonSnsIdPutParams,
    body: 'TransportAmazonSnsPut',
    response: {
      200: 'TransportAmazonSnsGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportAmazonSns'],
      summary: 'Replaces the TransportAmazonSns resource.',
      description: 'Replaces the TransportAmazonSns resource.',
      operationId: 'api_transport-amazon-sns_id_put',
    },
  })
  .delete('/api/transport-amazon-sns/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportAmazonSnsIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportAmazonSns'],
      summary: 'Removes the TransportAmazonSns resource.',
      description: 'Removes the TransportAmazonSns resource.',
      operationId: 'api_transport-amazon-sns_id_delete',
    },
  })
  .get('/api/transport-bandwidth', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportBandwidthGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportBandwidthGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportBandwidth'],
      summary: 'Retrieves the collection of TransportBandwidth resources.',
      description: 'Retrieves the collection of TransportBandwidth resources.',
      operationId: 'api_transport-bandwidth_get_collection',
    },
  })
  .post('/api/transport-bandwidth', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportBandwidthPost',
    response: {
      201: 'TransportBandwidthGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportBandwidth'],
      summary: 'Creates a TransportBandwidth resource.',
      description: 'Creates a TransportBandwidth resource.',
      operationId: 'api_transport-bandwidth_post',
    },
  })
  .get('/api/transport-bandwidth/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportBandwidthIdGetParams,
    response: {
      200: 'TransportBandwidthGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportBandwidth'],
      summary: 'Retrieves a TransportBandwidth resource.',
      description: 'Retrieves a TransportBandwidth resource.',
      operationId: 'api_transport-bandwidth_id_get',
    },
  })
  .put('/api/transport-bandwidth/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportBandwidthIdPutParams,
    body: 'TransportBandwidthPut',
    response: {
      200: 'TransportBandwidthGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportBandwidth'],
      summary: 'Replaces the TransportBandwidth resource.',
      description: 'Replaces the TransportBandwidth resource.',
      operationId: 'api_transport-bandwidth_id_put',
    },
  })
  .delete('/api/transport-bandwidth/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportBandwidthIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportBandwidth'],
      summary: 'Removes the TransportBandwidth resource.',
      description: 'Removes the TransportBandwidth resource.',
      operationId: 'api_transport-bandwidth_id_delete',
    },
  })
  .get('/api/transport-chatwork', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportChatworkGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportChatworkGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportChatwork'],
      summary: 'Retrieves the collection of TransportChatwork resources.',
      description: 'Retrieves the collection of TransportChatwork resources.',
      operationId: 'api_transport-chatwork_get_collection',
    },
  })
  .post('/api/transport-chatwork', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportChatworkPost',
    response: {
      201: 'TransportChatworkGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportChatwork'],
      summary: 'Creates a TransportChatwork resource.',
      description: 'Creates a TransportChatwork resource.',
      operationId: 'api_transport-chatwork_post',
    },
  })
  .get('/api/transport-chatwork/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportChatworkIdGetParams,
    response: {
      200: 'TransportChatworkGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportChatwork'],
      summary: 'Retrieves a TransportChatwork resource.',
      description: 'Retrieves a TransportChatwork resource.',
      operationId: 'api_transport-chatwork_id_get',
    },
  })
  .put('/api/transport-chatwork/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportChatworkIdPutParams,
    body: 'TransportChatworkPut',
    response: {
      200: 'TransportChatworkGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportChatwork'],
      summary: 'Replaces the TransportChatwork resource.',
      description: 'Replaces the TransportChatwork resource.',
      operationId: 'api_transport-chatwork_id_put',
    },
  })
  .delete('/api/transport-chatwork/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportChatworkIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportChatwork'],
      summary: 'Removes the TransportChatwork resource.',
      description: 'Removes the TransportChatwork resource.',
      operationId: 'api_transport-chatwork_id_delete',
    },
  })
  .get('/api/transport-click-send', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportClickSendGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportClickSendGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportClickSend'],
      summary: 'Retrieves the collection of TransportClickSend resources.',
      description: 'Retrieves the collection of TransportClickSend resources.',
      operationId: 'api_transport-click-send_get_collection',
    },
  })
  .post('/api/transport-click-send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportClickSendPost',
    response: {
      201: 'TransportClickSendGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportClickSend'],
      summary: 'Creates a TransportClickSend resource.',
      description: 'Creates a TransportClickSend resource.',
      operationId: 'api_transport-click-send_post',
    },
  })
  .get('/api/transport-click-send/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportClickSendIdGetParams,
    response: {
      200: 'TransportClickSendGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportClickSend'],
      summary: 'Retrieves a TransportClickSend resource.',
      description: 'Retrieves a TransportClickSend resource.',
      operationId: 'api_transport-click-send_id_get',
    },
  })
  .put('/api/transport-click-send/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportClickSendIdPutParams,
    body: 'TransportClickSendPut',
    response: {
      200: 'TransportClickSendGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportClickSend'],
      summary: 'Replaces the TransportClickSend resource.',
      description: 'Replaces the TransportClickSend resource.',
      operationId: 'api_transport-click-send_id_put',
    },
  })
  .delete('/api/transport-click-send/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportClickSendIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportClickSend'],
      summary: 'Removes the TransportClickSend resource.',
      description: 'Removes the TransportClickSend resource.',
      operationId: 'api_transport-click-send_id_delete',
    },
  })
  .get('/api/transport-clickatell', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportClickatellGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportClickatellGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportClickatell'],
      summary: 'Retrieves the collection of TransportClickatell resources.',
      description: 'Retrieves the collection of TransportClickatell resources.',
      operationId: 'api_transport-clickatell_get_collection',
    },
  })
  .post('/api/transport-clickatell', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportClickatellPost',
    response: {
      201: 'TransportClickatellGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportClickatell'],
      summary: 'Creates a TransportClickatell resource.',
      description: 'Creates a TransportClickatell resource.',
      operationId: 'api_transport-clickatell_post',
    },
  })
  .get('/api/transport-clickatell/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportClickatellIdGetParams,
    response: {
      200: 'TransportClickatellGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportClickatell'],
      summary: 'Retrieves a TransportClickatell resource.',
      description: 'Retrieves a TransportClickatell resource.',
      operationId: 'api_transport-clickatell_id_get',
    },
  })
  .put('/api/transport-clickatell/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportClickatellIdPutParams,
    body: 'TransportClickatellPut',
    response: {
      200: 'TransportClickatellGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportClickatell'],
      summary: 'Replaces the TransportClickatell resource.',
      description: 'Replaces the TransportClickatell resource.',
      operationId: 'api_transport-clickatell_id_put',
    },
  })
  .delete('/api/transport-clickatell/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportClickatellIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportClickatell'],
      summary: 'Removes the TransportClickatell resource.',
      description: 'Removes the TransportClickatell resource.',
      operationId: 'api_transport-clickatell_id_delete',
    },
  })
  .get('/api/transport-contact-everyone', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportContactEveryoneGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportContactEveryoneGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportContactEveryone'],
      summary: 'Retrieves the collection of TransportContactEveryone resources.',
      description: 'Retrieves the collection of TransportContactEveryone resources.',
      operationId: 'api_transport-contact-everyone_get_collection',
    },
  })
  .post('/api/transport-contact-everyone', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportContactEveryonePost',
    response: {
      201: 'TransportContactEveryoneGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportContactEveryone'],
      summary: 'Creates a TransportContactEveryone resource.',
      description: 'Creates a TransportContactEveryone resource.',
      operationId: 'api_transport-contact-everyone_post',
    },
  })
  .get('/api/transport-contact-everyone/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportContactEveryoneIdGetParams,
    response: {
      200: 'TransportContactEveryoneGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportContactEveryone'],
      summary: 'Retrieves a TransportContactEveryone resource.',
      description: 'Retrieves a TransportContactEveryone resource.',
      operationId: 'api_transport-contact-everyone_id_get',
    },
  })
  .put('/api/transport-contact-everyone/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportContactEveryoneIdPutParams,
    body: 'TransportContactEveryonePut',
    response: {
      200: 'TransportContactEveryoneGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportContactEveryone'],
      summary: 'Replaces the TransportContactEveryone resource.',
      description: 'Replaces the TransportContactEveryone resource.',
      operationId: 'api_transport-contact-everyone_id_put',
    },
  })
  .delete('/api/transport-contact-everyone/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportContactEveryoneIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportContactEveryone'],
      summary: 'Removes the TransportContactEveryone resource.',
      description: 'Removes the TransportContactEveryone resource.',
      operationId: 'api_transport-contact-everyone_id_delete',
    },
  })
  .get('/api/transport-discord', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportDiscordGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportDiscordGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportDiscord'],
      summary: 'Retrieves the collection of TransportDiscord resources.',
      description: 'Retrieves the collection of TransportDiscord resources.',
      operationId: 'api_transport-discord_get_collection',
    },
  })
  .post('/api/transport-discord', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportDiscordPost',
    response: {
      201: 'TransportDiscordGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportDiscord'],
      summary: 'Creates a TransportDiscord resource.',
      description: 'Creates a TransportDiscord resource.',
      operationId: 'api_transport-discord_post',
    },
  })
  .get('/api/transport-discord/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportDiscordIdGetParams,
    response: {
      200: 'TransportDiscordGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportDiscord'],
      summary: 'Retrieves a TransportDiscord resource.',
      description: 'Retrieves a TransportDiscord resource.',
      operationId: 'api_transport-discord_id_get',
    },
  })
  .put('/api/transport-discord/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportDiscordIdPutParams,
    body: 'TransportDiscordPut',
    response: {
      200: 'TransportDiscordGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportDiscord'],
      summary: 'Replaces the TransportDiscord resource.',
      description: 'Replaces the TransportDiscord resource.',
      operationId: 'api_transport-discord_id_put',
    },
  })
  .delete('/api/transport-discord/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportDiscordIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportDiscord'],
      summary: 'Removes the TransportDiscord resource.',
      description: 'Removes the TransportDiscord resource.',
      operationId: 'api_transport-discord_id_delete',
    },
  })
  .get('/api/transport-email', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportEmailGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportEmailGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportEmail'],
      summary: 'Retrieves the collection of TransportEmail resources.',
      description: 'Retrieves the collection of TransportEmail resources.',
      operationId: 'api_transport-email_get_collection',
    },
  })
  .post('/api/transport-email', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportEmailPost',
    response: {
      201: 'TransportEmailGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportEmail'],
      summary: 'Creates a TransportEmail resource.',
      description: 'Creates a TransportEmail resource.',
      operationId: 'api_transport-email_post',
    },
  })
  .get('/api/transport-email/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportEmailIdGetParams,
    response: {
      200: 'TransportEmailGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportEmail'],
      summary: 'Retrieves a TransportEmail resource.',
      description: 'Retrieves a TransportEmail resource.',
      operationId: 'api_transport-email_id_get',
    },
  })
  .put('/api/transport-email/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportEmailIdPutParams,
    body: 'TransportEmailPut',
    response: {
      200: 'TransportEmailGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportEmail'],
      summary: 'Replaces the TransportEmail resource.',
      description: 'Replaces the TransportEmail resource.',
      operationId: 'api_transport-email_id_put',
    },
  })
  .delete('/api/transport-email/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportEmailIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportEmail'],
      summary: 'Removes the TransportEmail resource.',
      description: 'Removes the TransportEmail resource.',
      operationId: 'api_transport-email_id_delete',
    },
  })
  .get('/api/transport-engagespot', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportEngagespotGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportEngagespotGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportEngagespot'],
      summary: 'Retrieves the collection of TransportEngagespot resources.',
      description: 'Retrieves the collection of TransportEngagespot resources.',
      operationId: 'api_transport-engagespot_get_collection',
    },
  })
  .post('/api/transport-engagespot', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportEngagespotPost',
    response: {
      201: 'TransportEngagespotGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportEngagespot'],
      summary: 'Creates a TransportEngagespot resource.',
      description: 'Creates a TransportEngagespot resource.',
      operationId: 'api_transport-engagespot_post',
    },
  })
  .get('/api/transport-engagespot/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportEngagespotIdGetParams,
    response: {
      200: 'TransportEngagespotGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportEngagespot'],
      summary: 'Retrieves a TransportEngagespot resource.',
      description: 'Retrieves a TransportEngagespot resource.',
      operationId: 'api_transport-engagespot_id_get',
    },
  })
  .put('/api/transport-engagespot/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportEngagespotIdPutParams,
    body: 'TransportEngagespotPut',
    response: {
      200: 'TransportEngagespotGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportEngagespot'],
      summary: 'Replaces the TransportEngagespot resource.',
      description: 'Replaces the TransportEngagespot resource.',
      operationId: 'api_transport-engagespot_id_put',
    },
  })
  .delete('/api/transport-engagespot/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportEngagespotIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportEngagespot'],
      summary: 'Removes the TransportEngagespot resource.',
      description: 'Removes the TransportEngagespot resource.',
      operationId: 'api_transport-engagespot_id_delete',
    },
  })
  .get('/api/transport-esendex', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportEsendexGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportEsendexGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportEsendex'],
      summary: 'Retrieves the collection of TransportEsendex resources.',
      description: 'Retrieves the collection of TransportEsendex resources.',
      operationId: 'api_transport-esendex_get_collection',
    },
  })
  .post('/api/transport-esendex', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportEsendexPost',
    response: {
      201: 'TransportEsendexGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportEsendex'],
      summary: 'Creates a TransportEsendex resource.',
      description: 'Creates a TransportEsendex resource.',
      operationId: 'api_transport-esendex_post',
    },
  })
  .get('/api/transport-esendex/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportEsendexIdGetParams,
    response: {
      200: 'TransportEsendexGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportEsendex'],
      summary: 'Retrieves a TransportEsendex resource.',
      description: 'Retrieves a TransportEsendex resource.',
      operationId: 'api_transport-esendex_id_get',
    },
  })
  .put('/api/transport-esendex/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportEsendexIdPutParams,
    body: 'TransportEsendexPut',
    response: {
      200: 'TransportEsendexGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportEsendex'],
      summary: 'Replaces the TransportEsendex resource.',
      description: 'Replaces the TransportEsendex resource.',
      operationId: 'api_transport-esendex_id_put',
    },
  })
  .delete('/api/transport-esendex/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportEsendexIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportEsendex'],
      summary: 'Removes the TransportEsendex resource.',
      description: 'Removes the TransportEsendex resource.',
      operationId: 'api_transport-esendex_id_delete',
    },
  })
  .get('/api/transport-expo', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportExpoGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportExpoGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportExpo'],
      summary: 'Retrieves the collection of TransportExpo resources.',
      description: 'Retrieves the collection of TransportExpo resources.',
      operationId: 'api_transport-expo_get_collection',
    },
  })
  .post('/api/transport-expo', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportExpoPost',
    response: {
      201: 'TransportExpoGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportExpo'],
      summary: 'Creates a TransportExpo resource.',
      description: 'Creates a TransportExpo resource.',
      operationId: 'api_transport-expo_post',
    },
  })
  .get('/api/transport-expo/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportExpoIdGetParams,
    response: {
      200: 'TransportExpoGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportExpo'],
      summary: 'Retrieves a TransportExpo resource.',
      description: 'Retrieves a TransportExpo resource.',
      operationId: 'api_transport-expo_id_get',
    },
  })
  .put('/api/transport-expo/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportExpoIdPutParams,
    body: 'TransportExpoPut',
    response: {
      200: 'TransportExpoGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportExpo'],
      summary: 'Replaces the TransportExpo resource.',
      description: 'Replaces the TransportExpo resource.',
      operationId: 'api_transport-expo_id_put',
    },
  })
  .delete('/api/transport-expo/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportExpoIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportExpo'],
      summary: 'Removes the TransportExpo resource.',
      description: 'Removes the TransportExpo resource.',
      operationId: 'api_transport-expo_id_delete',
    },
  })
  .get('/api/transport-firebase', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportFirebaseGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportFirebaseGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportFirebase'],
      summary: 'Retrieves the collection of TransportFirebase resources.',
      description: 'Retrieves the collection of TransportFirebase resources.',
      operationId: 'api_transport-firebase_get_collection',
    },
  })
  .post('/api/transport-firebase', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportFirebasePost',
    response: {
      201: 'TransportFirebaseGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportFirebase'],
      summary: 'Creates a TransportFirebase resource.',
      description: 'Creates a TransportFirebase resource.',
      operationId: 'api_transport-firebase_post',
    },
  })
  .get('/api/transport-firebase/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportFirebaseIdGetParams,
    response: {
      200: 'TransportFirebaseGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportFirebase'],
      summary: 'Retrieves a TransportFirebase resource.',
      description: 'Retrieves a TransportFirebase resource.',
      operationId: 'api_transport-firebase_id_get',
    },
  })
  .put('/api/transport-firebase/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportFirebaseIdPutParams,
    body: 'TransportFirebasePut',
    response: {
      200: 'TransportFirebaseGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportFirebase'],
      summary: 'Replaces the TransportFirebase resource.',
      description: 'Replaces the TransportFirebase resource.',
      operationId: 'api_transport-firebase_id_put',
    },
  })
  .delete('/api/transport-firebase/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportFirebaseIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportFirebase'],
      summary: 'Removes the TransportFirebase resource.',
      description: 'Removes the TransportFirebase resource.',
      operationId: 'api_transport-firebase_id_delete',
    },
  })
  .get('/api/transport-forty-six-elks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportFortySixElksGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportFortySixElksGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportFortySixElks'],
      summary: 'Retrieves the collection of TransportFortySixElks resources.',
      description: 'Retrieves the collection of TransportFortySixElks resources.',
      operationId: 'api_transport-forty-six-elks_get_collection',
    },
  })
  .post('/api/transport-forty-six-elks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportFortySixElksPost',
    response: {
      201: 'TransportFortySixElksGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportFortySixElks'],
      summary: 'Creates a TransportFortySixElks resource.',
      description: 'Creates a TransportFortySixElks resource.',
      operationId: 'api_transport-forty-six-elks_post',
    },
  })
  .get('/api/transport-forty-six-elks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportFortySixElksIdGetParams,
    response: {
      200: 'TransportFortySixElksGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportFortySixElks'],
      summary: 'Retrieves a TransportFortySixElks resource.',
      description: 'Retrieves a TransportFortySixElks resource.',
      operationId: 'api_transport-forty-six-elks_id_get',
    },
  })
  .put('/api/transport-forty-six-elks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportFortySixElksIdPutParams,
    body: 'TransportFortySixElksPut',
    response: {
      200: 'TransportFortySixElksGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportFortySixElks'],
      summary: 'Replaces the TransportFortySixElks resource.',
      description: 'Replaces the TransportFortySixElks resource.',
      operationId: 'api_transport-forty-six-elks_id_put',
    },
  })
  .delete('/api/transport-forty-six-elks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportFortySixElksIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportFortySixElks'],
      summary: 'Removes the TransportFortySixElks resource.',
      description: 'Removes the TransportFortySixElks resource.',
      operationId: 'api_transport-forty-six-elks_id_delete',
    },
  })
  .get('/api/transport-free-mobile', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportFreeMobileGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportFreeMobileGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportFreeMobile'],
      summary: 'Retrieves the collection of TransportFreeMobile resources.',
      description: 'Retrieves the collection of TransportFreeMobile resources.',
      operationId: 'api_transport-free-mobile_get_collection',
    },
  })
  .post('/api/transport-free-mobile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportFreeMobilePost',
    response: {
      201: 'TransportFreeMobileGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportFreeMobile'],
      summary: 'Creates a TransportFreeMobile resource.',
      description: 'Creates a TransportFreeMobile resource.',
      operationId: 'api_transport-free-mobile_post',
    },
  })
  .get('/api/transport-free-mobile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportFreeMobileIdGetParams,
    response: {
      200: 'TransportFreeMobileGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportFreeMobile'],
      summary: 'Retrieves a TransportFreeMobile resource.',
      description: 'Retrieves a TransportFreeMobile resource.',
      operationId: 'api_transport-free-mobile_id_get',
    },
  })
  .put('/api/transport-free-mobile/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportFreeMobileIdPutParams,
    body: 'TransportFreeMobilePut',
    response: {
      200: 'TransportFreeMobileGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportFreeMobile'],
      summary: 'Replaces the TransportFreeMobile resource.',
      description: 'Replaces the TransportFreeMobile resource.',
      operationId: 'api_transport-free-mobile_id_put',
    },
  })
  .delete('/api/transport-free-mobile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportFreeMobileIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportFreeMobile'],
      summary: 'Removes the TransportFreeMobile resource.',
      description: 'Removes the TransportFreeMobile resource.',
      operationId: 'api_transport-free-mobile_id_delete',
    },
  })
  .get('/api/transport-freshdesk', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportFreshdeskGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportFreshdeskGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportFreshdesk'],
      summary: 'Retrieves the collection of TransportFreshdesk resources.',
      description: 'Retrieves the collection of TransportFreshdesk resources.',
      operationId: 'api_transport-freshdesk_get_collection',
    },
  })
  .post('/api/transport-freshdesk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportFreshdeskPost',
    response: {
      201: 'TransportFreshdeskGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportFreshdesk'],
      summary: 'Creates a TransportFreshdesk resource.',
      description: 'Creates a TransportFreshdesk resource.',
      operationId: 'api_transport-freshdesk_post',
    },
  })
  .get('/api/transport-freshdesk/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportFreshdeskIdGetParams,
    response: {
      200: 'TransportFreshdeskGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportFreshdesk'],
      summary: 'Retrieves a TransportFreshdesk resource.',
      description: 'Retrieves a TransportFreshdesk resource.',
      operationId: 'api_transport-freshdesk_id_get',
    },
  })
  .put('/api/transport-freshdesk/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportFreshdeskIdPutParams,
    body: 'TransportFreshdeskPut',
    response: {
      200: 'TransportFreshdeskGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportFreshdesk'],
      summary: 'Replaces the TransportFreshdesk resource.',
      description: 'Replaces the TransportFreshdesk resource.',
      operationId: 'api_transport-freshdesk_id_put',
    },
  })
  .delete('/api/transport-freshdesk/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportFreshdeskIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportFreshdesk'],
      summary: 'Removes the TransportFreshdesk resource.',
      description: 'Removes the TransportFreshdesk resource.',
      operationId: 'api_transport-freshdesk_id_delete',
    },
  })
  .get('/api/transport-gateway-api', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportGatewayApiGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportGatewayApiGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportGatewayApi'],
      summary: 'Retrieves the collection of TransportGatewayApi resources.',
      description: 'Retrieves the collection of TransportGatewayApi resources.',
      operationId: 'api_transport-gateway-api_get_collection',
    },
  })
  .post('/api/transport-gateway-api', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportGatewayApiPost',
    response: {
      201: 'TransportGatewayApiGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportGatewayApi'],
      summary: 'Creates a TransportGatewayApi resource.',
      description: 'Creates a TransportGatewayApi resource.',
      operationId: 'api_transport-gateway-api_post',
    },
  })
  .get('/api/transport-gateway-api/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportGatewayApiIdGetParams,
    response: {
      200: 'TransportGatewayApiGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportGatewayApi'],
      summary: 'Retrieves a TransportGatewayApi resource.',
      description: 'Retrieves a TransportGatewayApi resource.',
      operationId: 'api_transport-gateway-api_id_get',
    },
  })
  .put('/api/transport-gateway-api/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportGatewayApiIdPutParams,
    body: 'TransportGatewayApiPut',
    response: {
      200: 'TransportGatewayApiGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportGatewayApi'],
      summary: 'Replaces the TransportGatewayApi resource.',
      description: 'Replaces the TransportGatewayApi resource.',
      operationId: 'api_transport-gateway-api_id_put',
    },
  })
  .delete('/api/transport-gateway-api/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportGatewayApiIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportGatewayApi'],
      summary: 'Removes the TransportGatewayApi resource.',
      description: 'Removes the TransportGatewayApi resource.',
      operationId: 'api_transport-gateway-api_id_delete',
    },
  })
  .get('/api/transport-gitter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportGitterGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportGitterGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportGitter'],
      summary: 'Retrieves the collection of TransportGitter resources.',
      description: 'Retrieves the collection of TransportGitter resources.',
      operationId: 'api_transport-gitter_get_collection',
    },
  })
  .post('/api/transport-gitter', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportGitterPost',
    response: {
      201: 'TransportGitterGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportGitter'],
      summary: 'Creates a TransportGitter resource.',
      description: 'Creates a TransportGitter resource.',
      operationId: 'api_transport-gitter_post',
    },
  })
  .get('/api/transport-gitter/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportGitterIdGetParams,
    response: {
      200: 'TransportGitterGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportGitter'],
      summary: 'Retrieves a TransportGitter resource.',
      description: 'Retrieves a TransportGitter resource.',
      operationId: 'api_transport-gitter_id_get',
    },
  })
  .put('/api/transport-gitter/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportGitterIdPutParams,
    body: 'TransportGitterPut',
    response: {
      200: 'TransportGitterGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportGitter'],
      summary: 'Replaces the TransportGitter resource.',
      description: 'Replaces the TransportGitter resource.',
      operationId: 'api_transport-gitter_id_put',
    },
  })
  .delete('/api/transport-gitter/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportGitterIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportGitter'],
      summary: 'Removes the TransportGitter resource.',
      description: 'Removes the TransportGitter resource.',
      operationId: 'api_transport-gitter_id_delete',
    },
  })
  .get('/api/transport-google-chat', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportGoogleChatGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportGoogleChatGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportGoogleChat'],
      summary: 'Retrieves the collection of TransportGoogleChat resources.',
      description: 'Retrieves the collection of TransportGoogleChat resources.',
      operationId: 'api_transport-google-chat_get_collection',
    },
  })
  .post('/api/transport-google-chat', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportGoogleChatPost',
    response: {
      201: 'TransportGoogleChatGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportGoogleChat'],
      summary: 'Creates a TransportGoogleChat resource.',
      description: 'Creates a TransportGoogleChat resource.',
      operationId: 'api_transport-google-chat_post',
    },
  })
  .get('/api/transport-google-chat/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportGoogleChatIdGetParams,
    response: {
      200: 'TransportGoogleChatGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportGoogleChat'],
      summary: 'Retrieves a TransportGoogleChat resource.',
      description: 'Retrieves a TransportGoogleChat resource.',
      operationId: 'api_transport-google-chat_id_get',
    },
  })
  .put('/api/transport-google-chat/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportGoogleChatIdPutParams,
    body: 'TransportGoogleChatPut',
    response: {
      200: 'TransportGoogleChatGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportGoogleChat'],
      summary: 'Replaces the TransportGoogleChat resource.',
      description: 'Replaces the TransportGoogleChat resource.',
      operationId: 'api_transport-google-chat_id_put',
    },
  })
  .delete('/api/transport-google-chat/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportGoogleChatIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportGoogleChat'],
      summary: 'Removes the TransportGoogleChat resource.',
      description: 'Removes the TransportGoogleChat resource.',
      operationId: 'api_transport-google-chat_id_delete',
    },
  })
  .get('/api/transport-gotify', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportGotifyGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportGotifyGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportGotify'],
      summary: 'Retrieves the collection of TransportGotify resources.',
      description: 'Retrieves the collection of TransportGotify resources.',
      operationId: 'api_transport-gotify_get_collection',
    },
  })
  .post('/api/transport-gotify', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportGotifyPost',
    response: {
      201: 'TransportGotifyGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportGotify'],
      summary: 'Creates a TransportGotify resource.',
      description: 'Creates a TransportGotify resource.',
      operationId: 'api_transport-gotify_post',
    },
  })
  .get('/api/transport-gotify/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportGotifyIdGetParams,
    response: {
      200: 'TransportGotifyGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportGotify'],
      summary: 'Retrieves a TransportGotify resource.',
      description: 'Retrieves a TransportGotify resource.',
      operationId: 'api_transport-gotify_id_get',
    },
  })
  .put('/api/transport-gotify/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportGotifyIdPutParams,
    body: 'TransportGotifyPut',
    response: {
      200: 'TransportGotifyGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportGotify'],
      summary: 'Replaces the TransportGotify resource.',
      description: 'Replaces the TransportGotify resource.',
      operationId: 'api_transport-gotify_id_put',
    },
  })
  .delete('/api/transport-gotify/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportGotifyIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportGotify'],
      summary: 'Removes the TransportGotify resource.',
      description: 'Removes the TransportGotify resource.',
      operationId: 'api_transport-gotify_id_delete',
    },
  })
  .get('/api/transport-help-scout', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportHelpScoutGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportHelpScoutGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportHelpScout'],
      summary: 'Retrieves the collection of TransportHelpScout resources.',
      description: 'Retrieves the collection of TransportHelpScout resources.',
      operationId: 'api_transport-help-scout_get_collection',
    },
  })
  .post('/api/transport-help-scout', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportHelpScoutPost',
    response: {
      201: 'TransportHelpScoutGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportHelpScout'],
      summary: 'Creates a TransportHelpScout resource.',
      description: 'Creates a TransportHelpScout resource.',
      operationId: 'api_transport-help-scout_post',
    },
  })
  .get('/api/transport-help-scout/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportHelpScoutIdGetParams,
    response: {
      200: 'TransportHelpScoutGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportHelpScout'],
      summary: 'Retrieves a TransportHelpScout resource.',
      description: 'Retrieves a TransportHelpScout resource.',
      operationId: 'api_transport-help-scout_id_get',
    },
  })
  .put('/api/transport-help-scout/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportHelpScoutIdPutParams,
    body: 'TransportHelpScoutPut',
    response: {
      200: 'TransportHelpScoutGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportHelpScout'],
      summary: 'Replaces the TransportHelpScout resource.',
      description: 'Replaces the TransportHelpScout resource.',
      operationId: 'api_transport-help-scout_id_put',
    },
  })
  .delete('/api/transport-help-scout/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportHelpScoutIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportHelpScout'],
      summary: 'Removes the TransportHelpScout resource.',
      description: 'Removes the TransportHelpScout resource.',
      operationId: 'api_transport-help-scout_id_delete',
    },
  })
  .get('/api/transport-infobip', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportInfobipGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportInfobipGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportInfobip'],
      summary: 'Retrieves the collection of TransportInfobip resources.',
      description: 'Retrieves the collection of TransportInfobip resources.',
      operationId: 'api_transport-infobip_get_collection',
    },
  })
  .post('/api/transport-infobip', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportInfobipPost',
    response: {
      201: 'TransportInfobipGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportInfobip'],
      summary: 'Creates a TransportInfobip resource.',
      description: 'Creates a TransportInfobip resource.',
      operationId: 'api_transport-infobip_post',
    },
  })
  .get('/api/transport-infobip/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportInfobipIdGetParams,
    response: {
      200: 'TransportInfobipGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportInfobip'],
      summary: 'Retrieves a TransportInfobip resource.',
      description: 'Retrieves a TransportInfobip resource.',
      operationId: 'api_transport-infobip_id_get',
    },
  })
  .put('/api/transport-infobip/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportInfobipIdPutParams,
    body: 'TransportInfobipPut',
    response: {
      200: 'TransportInfobipGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportInfobip'],
      summary: 'Replaces the TransportInfobip resource.',
      description: 'Replaces the TransportInfobip resource.',
      operationId: 'api_transport-infobip_id_put',
    },
  })
  .delete('/api/transport-infobip/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportInfobipIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportInfobip'],
      summary: 'Removes the TransportInfobip resource.',
      description: 'Removes the TransportInfobip resource.',
      operationId: 'api_transport-infobip_id_delete',
    },
  })
  .get('/api/transport-iqsms', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportIqsmsGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportIqsmsGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportIqsms'],
      summary: 'Retrieves the collection of TransportIqsms resources.',
      description: 'Retrieves the collection of TransportIqsms resources.',
      operationId: 'api_transport-iqsms_get_collection',
    },
  })
  .post('/api/transport-iqsms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportIqsmsPost',
    response: {
      201: 'TransportIqsmsGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportIqsms'],
      summary: 'Creates a TransportIqsms resource.',
      description: 'Creates a TransportIqsms resource.',
      operationId: 'api_transport-iqsms_post',
    },
  })
  .get('/api/transport-iqsms/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportIqsmsIdGetParams,
    response: {
      200: 'TransportIqsmsGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportIqsms'],
      summary: 'Retrieves a TransportIqsms resource.',
      description: 'Retrieves a TransportIqsms resource.',
      operationId: 'api_transport-iqsms_id_get',
    },
  })
  .put('/api/transport-iqsms/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportIqsmsIdPutParams,
    body: 'TransportIqsmsPut',
    response: {
      200: 'TransportIqsmsGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportIqsms'],
      summary: 'Replaces the TransportIqsms resource.',
      description: 'Replaces the TransportIqsms resource.',
      operationId: 'api_transport-iqsms_id_put',
    },
  })
  .delete('/api/transport-iqsms/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportIqsmsIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportIqsms'],
      summary: 'Removes the TransportIqsms resource.',
      description: 'Removes the TransportIqsms resource.',
      operationId: 'api_transport-iqsms_id_delete',
    },
  })
  .get('/api/transport-kaz-info-teh', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportKazInfoTehGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportKazInfoTehGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportKazInfoTeh'],
      summary: 'Retrieves the collection of TransportKazInfoTeh resources.',
      description: 'Retrieves the collection of TransportKazInfoTeh resources.',
      operationId: 'api_transport-kaz-info-teh_get_collection',
    },
  })
  .post('/api/transport-kaz-info-teh', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportKazInfoTehPost',
    response: {
      201: 'TransportKazInfoTehGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportKazInfoTeh'],
      summary: 'Creates a TransportKazInfoTeh resource.',
      description: 'Creates a TransportKazInfoTeh resource.',
      operationId: 'api_transport-kaz-info-teh_post',
    },
  })
  .get('/api/transport-kaz-info-teh/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportKazInfoTehIdGetParams,
    response: {
      200: 'TransportKazInfoTehGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportKazInfoTeh'],
      summary: 'Retrieves a TransportKazInfoTeh resource.',
      description: 'Retrieves a TransportKazInfoTeh resource.',
      operationId: 'api_transport-kaz-info-teh_id_get',
    },
  })
  .put('/api/transport-kaz-info-teh/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportKazInfoTehIdPutParams,
    body: 'TransportKazInfoTehPut',
    response: {
      200: 'TransportKazInfoTehGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportKazInfoTeh'],
      summary: 'Replaces the TransportKazInfoTeh resource.',
      description: 'Replaces the TransportKazInfoTeh resource.',
      operationId: 'api_transport-kaz-info-teh_id_put',
    },
  })
  .delete('/api/transport-kaz-info-teh/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportKazInfoTehIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportKazInfoTeh'],
      summary: 'Removes the TransportKazInfoTeh resource.',
      description: 'Removes the TransportKazInfoTeh resource.',
      operationId: 'api_transport-kaz-info-teh_id_delete',
    },
  })
  .get('/api/transport-light-sms', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportLightSmsGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportLightSmsGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportLightSms'],
      summary: 'Retrieves the collection of TransportLightSms resources.',
      description: 'Retrieves the collection of TransportLightSms resources.',
      operationId: 'api_transport-light-sms_get_collection',
    },
  })
  .post('/api/transport-light-sms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportLightSmsPost',
    response: {
      201: 'TransportLightSmsGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportLightSms'],
      summary: 'Creates a TransportLightSms resource.',
      description: 'Creates a TransportLightSms resource.',
      operationId: 'api_transport-light-sms_post',
    },
  })
  .get('/api/transport-light-sms/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportLightSmsIdGetParams,
    response: {
      200: 'TransportLightSmsGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportLightSms'],
      summary: 'Retrieves a TransportLightSms resource.',
      description: 'Retrieves a TransportLightSms resource.',
      operationId: 'api_transport-light-sms_id_get',
    },
  })
  .put('/api/transport-light-sms/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportLightSmsIdPutParams,
    body: 'TransportLightSmsPut',
    response: {
      200: 'TransportLightSmsGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportLightSms'],
      summary: 'Replaces the TransportLightSms resource.',
      description: 'Replaces the TransportLightSms resource.',
      operationId: 'api_transport-light-sms_id_put',
    },
  })
  .delete('/api/transport-light-sms/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportLightSmsIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportLightSms'],
      summary: 'Removes the TransportLightSms resource.',
      description: 'Removes the TransportLightSms resource.',
      operationId: 'api_transport-light-sms_id_delete',
    },
  })
  .get('/api/transport-line-notify', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportLineNotifyGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportLineNotifyGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportLineNotify'],
      summary: 'Retrieves the collection of TransportLineNotify resources.',
      description: 'Retrieves the collection of TransportLineNotify resources.',
      operationId: 'api_transport-line-notify_get_collection',
    },
  })
  .post('/api/transport-line-notify', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportLineNotifyPost',
    response: {
      201: 'TransportLineNotifyGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportLineNotify'],
      summary: 'Creates a TransportLineNotify resource.',
      description: 'Creates a TransportLineNotify resource.',
      operationId: 'api_transport-line-notify_post',
    },
  })
  .get('/api/transport-line-notify/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportLineNotifyIdGetParams,
    response: {
      200: 'TransportLineNotifyGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportLineNotify'],
      summary: 'Retrieves a TransportLineNotify resource.',
      description: 'Retrieves a TransportLineNotify resource.',
      operationId: 'api_transport-line-notify_id_get',
    },
  })
  .put('/api/transport-line-notify/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportLineNotifyIdPutParams,
    body: 'TransportLineNotifyPut',
    response: {
      200: 'TransportLineNotifyGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportLineNotify'],
      summary: 'Replaces the TransportLineNotify resource.',
      description: 'Replaces the TransportLineNotify resource.',
      operationId: 'api_transport-line-notify_id_put',
    },
  })
  .delete('/api/transport-line-notify/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportLineNotifyIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportLineNotify'],
      summary: 'Removes the TransportLineNotify resource.',
      description: 'Removes the TransportLineNotify resource.',
      operationId: 'api_transport-line-notify_id_delete',
    },
  })
  .get('/api/transport-linked-in', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportLinkedInGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportLinkedInGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportLinkedIn'],
      summary: 'Retrieves the collection of TransportLinkedIn resources.',
      description: 'Retrieves the collection of TransportLinkedIn resources.',
      operationId: 'api_transport-linked-in_get_collection',
    },
  })
  .post('/api/transport-linked-in', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportLinkedInPost',
    response: {
      201: 'TransportLinkedInGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportLinkedIn'],
      summary: 'Creates a TransportLinkedIn resource.',
      description: 'Creates a TransportLinkedIn resource.',
      operationId: 'api_transport-linked-in_post',
    },
  })
  .get('/api/transport-linked-in/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportLinkedInIdGetParams,
    response: {
      200: 'TransportLinkedInGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportLinkedIn'],
      summary: 'Retrieves a TransportLinkedIn resource.',
      description: 'Retrieves a TransportLinkedIn resource.',
      operationId: 'api_transport-linked-in_id_get',
    },
  })
  .put('/api/transport-linked-in/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportLinkedInIdPutParams,
    body: 'TransportLinkedInPut',
    response: {
      200: 'TransportLinkedInGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportLinkedIn'],
      summary: 'Replaces the TransportLinkedIn resource.',
      description: 'Replaces the TransportLinkedIn resource.',
      operationId: 'api_transport-linked-in_id_put',
    },
  })
  .delete('/api/transport-linked-in/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportLinkedInIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportLinkedIn'],
      summary: 'Removes the TransportLinkedIn resource.',
      description: 'Removes the TransportLinkedIn resource.',
      operationId: 'api_transport-linked-in_id_delete',
    },
  })
  .get('/api/transport-mailjet', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportMailjetGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportMailjetGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMailjet'],
      summary: 'Retrieves the collection of TransportMailjet resources.',
      description: 'Retrieves the collection of TransportMailjet resources.',
      operationId: 'api_transport-mailjet_get_collection',
    },
  })
  .post('/api/transport-mailjet', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportMailjetPost',
    response: {
      201: 'TransportMailjetGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMailjet'],
      summary: 'Creates a TransportMailjet resource.',
      description: 'Creates a TransportMailjet resource.',
      operationId: 'api_transport-mailjet_post',
    },
  })
  .get('/api/transport-mailjet/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMailjetIdGetParams,
    response: {
      200: 'TransportMailjetGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMailjet'],
      summary: 'Retrieves a TransportMailjet resource.',
      description: 'Retrieves a TransportMailjet resource.',
      operationId: 'api_transport-mailjet_id_get',
    },
  })
  .put('/api/transport-mailjet/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMailjetIdPutParams,
    body: 'TransportMailjetPut',
    response: {
      200: 'TransportMailjetGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMailjet'],
      summary: 'Replaces the TransportMailjet resource.',
      description: 'Replaces the TransportMailjet resource.',
      operationId: 'api_transport-mailjet_id_put',
    },
  })
  .delete('/api/transport-mailjet/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMailjetIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMailjet'],
      summary: 'Removes the TransportMailjet resource.',
      description: 'Removes the TransportMailjet resource.',
      operationId: 'api_transport-mailjet_id_delete',
    },
  })
  .get('/api/transport-mastodon', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportMastodonGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportMastodonGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMastodon'],
      summary: 'Retrieves the collection of TransportMastodon resources.',
      description: 'Retrieves the collection of TransportMastodon resources.',
      operationId: 'api_transport-mastodon_get_collection',
    },
  })
  .post('/api/transport-mastodon', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportMastodonPost',
    response: {
      201: 'TransportMastodonGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMastodon'],
      summary: 'Creates a TransportMastodon resource.',
      description: 'Creates a TransportMastodon resource.',
      operationId: 'api_transport-mastodon_post',
    },
  })
  .get('/api/transport-mastodon/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMastodonIdGetParams,
    response: {
      200: 'TransportMastodonGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMastodon'],
      summary: 'Retrieves a TransportMastodon resource.',
      description: 'Retrieves a TransportMastodon resource.',
      operationId: 'api_transport-mastodon_id_get',
    },
  })
  .put('/api/transport-mastodon/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMastodonIdPutParams,
    body: 'TransportMastodonPut',
    response: {
      200: 'TransportMastodonGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMastodon'],
      summary: 'Replaces the TransportMastodon resource.',
      description: 'Replaces the TransportMastodon resource.',
      operationId: 'api_transport-mastodon_id_put',
    },
  })
  .delete('/api/transport-mastodon/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMastodonIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMastodon'],
      summary: 'Removes the TransportMastodon resource.',
      description: 'Removes the TransportMastodon resource.',
      operationId: 'api_transport-mastodon_id_delete',
    },
  })
  .get('/api/transport-mattermost', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportMattermostGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportMattermostGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMattermost'],
      summary: 'Retrieves the collection of TransportMattermost resources.',
      description: 'Retrieves the collection of TransportMattermost resources.',
      operationId: 'api_transport-mattermost_get_collection',
    },
  })
  .post('/api/transport-mattermost', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportMattermostPost',
    response: {
      201: 'TransportMattermostGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMattermost'],
      summary: 'Creates a TransportMattermost resource.',
      description: 'Creates a TransportMattermost resource.',
      operationId: 'api_transport-mattermost_post',
    },
  })
  .get('/api/transport-mattermost/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMattermostIdGetParams,
    response: {
      200: 'TransportMattermostGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMattermost'],
      summary: 'Retrieves a TransportMattermost resource.',
      description: 'Retrieves a TransportMattermost resource.',
      operationId: 'api_transport-mattermost_id_get',
    },
  })
  .put('/api/transport-mattermost/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMattermostIdPutParams,
    body: 'TransportMattermostPut',
    response: {
      200: 'TransportMattermostGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMattermost'],
      summary: 'Replaces the TransportMattermost resource.',
      description: 'Replaces the TransportMattermost resource.',
      operationId: 'api_transport-mattermost_id_put',
    },
  })
  .delete('/api/transport-mattermost/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMattermostIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMattermost'],
      summary: 'Removes the TransportMattermost resource.',
      description: 'Removes the TransportMattermost resource.',
      operationId: 'api_transport-mattermost_id_delete',
    },
  })
  .get('/api/transport-mercure', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportMercureGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportMercureGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMercure'],
      summary: 'Retrieves the collection of TransportMercure resources.',
      description: 'Retrieves the collection of TransportMercure resources.',
      operationId: 'api_transport-mercure_get_collection',
    },
  })
  .post('/api/transport-mercure', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportMercurePost',
    response: {
      201: 'TransportMercureGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMercure'],
      summary: 'Creates a TransportMercure resource.',
      description: 'Creates a TransportMercure resource.',
      operationId: 'api_transport-mercure_post',
    },
  })
  .get('/api/transport-mercure/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMercureIdGetParams,
    response: {
      200: 'TransportMercureGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMercure'],
      summary: 'Retrieves a TransportMercure resource.',
      description: 'Retrieves a TransportMercure resource.',
      operationId: 'api_transport-mercure_id_get',
    },
  })
  .put('/api/transport-mercure/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMercureIdPutParams,
    body: 'TransportMercurePut',
    response: {
      200: 'TransportMercureGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMercure'],
      summary: 'Replaces the TransportMercure resource.',
      description: 'Replaces the TransportMercure resource.',
      operationId: 'api_transport-mercure_id_put',
    },
  })
  .delete('/api/transport-mercure/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMercureIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMercure'],
      summary: 'Removes the TransportMercure resource.',
      description: 'Removes the TransportMercure resource.',
      operationId: 'api_transport-mercure_id_delete',
    },
  })
  .get('/api/transport-message-bird', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportMessageBirdGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportMessageBirdGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMessageBird'],
      summary: 'Retrieves the collection of TransportMessageBird resources.',
      description: 'Retrieves the collection of TransportMessageBird resources.',
      operationId: 'api_transport-message-bird_get_collection',
    },
  })
  .post('/api/transport-message-bird', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportMessageBirdPost',
    response: {
      201: 'TransportMessageBirdGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMessageBird'],
      summary: 'Creates a TransportMessageBird resource.',
      description: 'Creates a TransportMessageBird resource.',
      operationId: 'api_transport-message-bird_post',
    },
  })
  .get('/api/transport-message-bird/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMessageBirdIdGetParams,
    response: {
      200: 'TransportMessageBirdGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMessageBird'],
      summary: 'Retrieves a TransportMessageBird resource.',
      description: 'Retrieves a TransportMessageBird resource.',
      operationId: 'api_transport-message-bird_id_get',
    },
  })
  .put('/api/transport-message-bird/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMessageBirdIdPutParams,
    body: 'TransportMessageBirdPut',
    response: {
      200: 'TransportMessageBirdGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMessageBird'],
      summary: 'Replaces the TransportMessageBird resource.',
      description: 'Replaces the TransportMessageBird resource.',
      operationId: 'api_transport-message-bird_id_put',
    },
  })
  .delete('/api/transport-message-bird/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMessageBirdIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMessageBird'],
      summary: 'Removes the TransportMessageBird resource.',
      description: 'Removes the TransportMessageBird resource.',
      operationId: 'api_transport-message-bird_id_delete',
    },
  })
  .get('/api/transport-message-media', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportMessageMediaGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportMessageMediaGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMessageMedia'],
      summary: 'Retrieves the collection of TransportMessageMedia resources.',
      description: 'Retrieves the collection of TransportMessageMedia resources.',
      operationId: 'api_transport-message-media_get_collection',
    },
  })
  .post('/api/transport-message-media', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportMessageMediaPost',
    response: {
      201: 'TransportMessageMediaGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMessageMedia'],
      summary: 'Creates a TransportMessageMedia resource.',
      description: 'Creates a TransportMessageMedia resource.',
      operationId: 'api_transport-message-media_post',
    },
  })
  .get('/api/transport-message-media/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMessageMediaIdGetParams,
    response: {
      200: 'TransportMessageMediaGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMessageMedia'],
      summary: 'Retrieves a TransportMessageMedia resource.',
      description: 'Retrieves a TransportMessageMedia resource.',
      operationId: 'api_transport-message-media_id_get',
    },
  })
  .put('/api/transport-message-media/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMessageMediaIdPutParams,
    body: 'TransportMessageMediaPut',
    response: {
      200: 'TransportMessageMediaGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMessageMedia'],
      summary: 'Replaces the TransportMessageMedia resource.',
      description: 'Replaces the TransportMessageMedia resource.',
      operationId: 'api_transport-message-media_id_put',
    },
  })
  .delete('/api/transport-message-media/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMessageMediaIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMessageMedia'],
      summary: 'Removes the TransportMessageMedia resource.',
      description: 'Removes the TransportMessageMedia resource.',
      operationId: 'api_transport-message-media_id_delete',
    },
  })
  .get('/api/transport-microsoft-teams', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportMicrosoftTeamsGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportMicrosoftTeamsGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMicrosoftTeams'],
      summary: 'Retrieves the collection of TransportMicrosoftTeams resources.',
      description: 'Retrieves the collection of TransportMicrosoftTeams resources.',
      operationId: 'api_transport-microsoft-teams_get_collection',
    },
  })
  .post('/api/transport-microsoft-teams', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportMicrosoftTeamsPost',
    response: {
      201: 'TransportMicrosoftTeamsGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMicrosoftTeams'],
      summary: 'Creates a TransportMicrosoftTeams resource.',
      description: 'Creates a TransportMicrosoftTeams resource.',
      operationId: 'api_transport-microsoft-teams_post',
    },
  })
  .get('/api/transport-microsoft-teams/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMicrosoftTeamsIdGetParams,
    response: {
      200: 'TransportMicrosoftTeamsGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMicrosoftTeams'],
      summary: 'Retrieves a TransportMicrosoftTeams resource.',
      description: 'Retrieves a TransportMicrosoftTeams resource.',
      operationId: 'api_transport-microsoft-teams_id_get',
    },
  })
  .put('/api/transport-microsoft-teams/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMicrosoftTeamsIdPutParams,
    body: 'TransportMicrosoftTeamsPut',
    response: {
      200: 'TransportMicrosoftTeamsGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMicrosoftTeams'],
      summary: 'Replaces the TransportMicrosoftTeams resource.',
      description: 'Replaces the TransportMicrosoftTeams resource.',
      operationId: 'api_transport-microsoft-teams_id_put',
    },
  })
  .delete('/api/transport-microsoft-teams/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMicrosoftTeamsIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMicrosoftTeams'],
      summary: 'Removes the TransportMicrosoftTeams resource.',
      description: 'Removes the TransportMicrosoftTeams resource.',
      operationId: 'api_transport-microsoft-teams_id_delete',
    },
  })
  .get('/api/transport-mobyt', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportMobytGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportMobytGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMobyt'],
      summary: 'Retrieves the collection of TransportMobyt resources.',
      description: 'Retrieves the collection of TransportMobyt resources.',
      operationId: 'api_transport-mobyt_get_collection',
    },
  })
  .post('/api/transport-mobyt', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportMobytPost',
    response: {
      201: 'TransportMobytGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMobyt'],
      summary: 'Creates a TransportMobyt resource.',
      description: 'Creates a TransportMobyt resource.',
      operationId: 'api_transport-mobyt_post',
    },
  })
  .get('/api/transport-mobyt/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMobytIdGetParams,
    response: {
      200: 'TransportMobytGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMobyt'],
      summary: 'Retrieves a TransportMobyt resource.',
      description: 'Retrieves a TransportMobyt resource.',
      operationId: 'api_transport-mobyt_id_get',
    },
  })
  .put('/api/transport-mobyt/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMobytIdPutParams,
    body: 'TransportMobytPut',
    response: {
      200: 'TransportMobytGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMobyt'],
      summary: 'Replaces the TransportMobyt resource.',
      description: 'Replaces the TransportMobyt resource.',
      operationId: 'api_transport-mobyt_id_put',
    },
  })
  .delete('/api/transport-mobyt/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportMobytIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportMobyt'],
      summary: 'Removes the TransportMobyt resource.',
      description: 'Removes the TransportMobyt resource.',
      operationId: 'api_transport-mobyt_id_delete',
    },
  })
  .get('/api/transport-octopush', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportOctopushGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportOctopushGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOctopush'],
      summary: 'Retrieves the collection of TransportOctopush resources.',
      description: 'Retrieves the collection of TransportOctopush resources.',
      operationId: 'api_transport-octopush_get_collection',
    },
  })
  .post('/api/transport-octopush', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportOctopushPost',
    response: {
      201: 'TransportOctopushGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOctopush'],
      summary: 'Creates a TransportOctopush resource.',
      description: 'Creates a TransportOctopush resource.',
      operationId: 'api_transport-octopush_post',
    },
  })
  .get('/api/transport-octopush/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportOctopushIdGetParams,
    response: {
      200: 'TransportOctopushGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOctopush'],
      summary: 'Retrieves a TransportOctopush resource.',
      description: 'Retrieves a TransportOctopush resource.',
      operationId: 'api_transport-octopush_id_get',
    },
  })
  .put('/api/transport-octopush/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportOctopushIdPutParams,
    body: 'TransportOctopushPut',
    response: {
      200: 'TransportOctopushGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOctopush'],
      summary: 'Replaces the TransportOctopush resource.',
      description: 'Replaces the TransportOctopush resource.',
      operationId: 'api_transport-octopush_id_put',
    },
  })
  .delete('/api/transport-octopush/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportOctopushIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOctopush'],
      summary: 'Removes the TransportOctopush resource.',
      description: 'Removes the TransportOctopush resource.',
      operationId: 'api_transport-octopush_id_delete',
    },
  })
  .get('/api/transport-one-signal', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportOneSignalGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportOneSignalGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOneSignal'],
      summary: 'Retrieves the collection of TransportOneSignal resources.',
      description: 'Retrieves the collection of TransportOneSignal resources.',
      operationId: 'api_transport-one-signal_get_collection',
    },
  })
  .post('/api/transport-one-signal', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportOneSignalPost',
    response: {
      201: 'TransportOneSignalGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOneSignal'],
      summary: 'Creates a TransportOneSignal resource.',
      description: 'Creates a TransportOneSignal resource.',
      operationId: 'api_transport-one-signal_post',
    },
  })
  .get('/api/transport-one-signal/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportOneSignalIdGetParams,
    response: {
      200: 'TransportOneSignalGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOneSignal'],
      summary: 'Retrieves a TransportOneSignal resource.',
      description: 'Retrieves a TransportOneSignal resource.',
      operationId: 'api_transport-one-signal_id_get',
    },
  })
  .put('/api/transport-one-signal/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportOneSignalIdPutParams,
    body: 'TransportOneSignalPut',
    response: {
      200: 'TransportOneSignalGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOneSignal'],
      summary: 'Replaces the TransportOneSignal resource.',
      description: 'Replaces the TransportOneSignal resource.',
      operationId: 'api_transport-one-signal_id_put',
    },
  })
  .delete('/api/transport-one-signal/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportOneSignalIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOneSignal'],
      summary: 'Removes the TransportOneSignal resource.',
      description: 'Removes the TransportOneSignal resource.',
      operationId: 'api_transport-one-signal_id_delete',
    },
  })
  .get('/api/transport-opsgenie', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportOpsgenieGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportOpsgenieGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOpsgenie'],
      summary: 'Retrieves the collection of TransportOpsgenie resources.',
      description: 'Retrieves the collection of TransportOpsgenie resources.',
      operationId: 'api_transport-opsgenie_get_collection',
    },
  })
  .post('/api/transport-opsgenie', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportOpsgeniePost',
    response: {
      201: 'TransportOpsgenieGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOpsgenie'],
      summary: 'Creates a TransportOpsgenie resource.',
      description: 'Creates a TransportOpsgenie resource.',
      operationId: 'api_transport-opsgenie_post',
    },
  })
  .get('/api/transport-opsgenie/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportOpsgenieIdGetParams,
    response: {
      200: 'TransportOpsgenieGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOpsgenie'],
      summary: 'Retrieves a TransportOpsgenie resource.',
      description: 'Retrieves a TransportOpsgenie resource.',
      operationId: 'api_transport-opsgenie_id_get',
    },
  })
  .put('/api/transport-opsgenie/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportOpsgenieIdPutParams,
    body: 'TransportOpsgeniePut',
    response: {
      200: 'TransportOpsgenieGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOpsgenie'],
      summary: 'Replaces the TransportOpsgenie resource.',
      description: 'Replaces the TransportOpsgenie resource.',
      operationId: 'api_transport-opsgenie_id_put',
    },
  })
  .delete('/api/transport-opsgenie/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportOpsgenieIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOpsgenie'],
      summary: 'Removes the TransportOpsgenie resource.',
      description: 'Removes the TransportOpsgenie resource.',
      operationId: 'api_transport-opsgenie_id_delete',
    },
  })
  .get('/api/transport-orange-sms', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportOrangeSmsGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportOrangeSmsGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOrangeSms'],
      summary: 'Retrieves the collection of TransportOrangeSms resources.',
      description: 'Retrieves the collection of TransportOrangeSms resources.',
      operationId: 'api_transport-orange-sms_get_collection',
    },
  })
  .post('/api/transport-orange-sms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportOrangeSmsPost',
    response: {
      201: 'TransportOrangeSmsGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOrangeSms'],
      summary: 'Creates a TransportOrangeSms resource.',
      description: 'Creates a TransportOrangeSms resource.',
      operationId: 'api_transport-orange-sms_post',
    },
  })
  .get('/api/transport-orange-sms/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportOrangeSmsIdGetParams,
    response: {
      200: 'TransportOrangeSmsGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOrangeSms'],
      summary: 'Retrieves a TransportOrangeSms resource.',
      description: 'Retrieves a TransportOrangeSms resource.',
      operationId: 'api_transport-orange-sms_id_get',
    },
  })
  .put('/api/transport-orange-sms/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportOrangeSmsIdPutParams,
    body: 'TransportOrangeSmsPut',
    response: {
      200: 'TransportOrangeSmsGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOrangeSms'],
      summary: 'Replaces the TransportOrangeSms resource.',
      description: 'Replaces the TransportOrangeSms resource.',
      operationId: 'api_transport-orange-sms_id_put',
    },
  })
  .delete('/api/transport-orange-sms/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportOrangeSmsIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOrangeSms'],
      summary: 'Removes the TransportOrangeSms resource.',
      description: 'Removes the TransportOrangeSms resource.',
      operationId: 'api_transport-orange-sms_id_delete',
    },
  })
  .get('/api/transport-ovh-cloud', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportOvhCloudGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportOvhCloudGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOvhCloud'],
      summary: 'Retrieves the collection of TransportOvhCloud resources.',
      description: 'Retrieves the collection of TransportOvhCloud resources.',
      operationId: 'api_transport-ovh-cloud_get_collection',
    },
  })
  .post('/api/transport-ovh-cloud', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportOvhCloudPost',
    response: {
      201: 'TransportOvhCloudGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOvhCloud'],
      summary: 'Creates a TransportOvhCloud resource.',
      description: 'Creates a TransportOvhCloud resource.',
      operationId: 'api_transport-ovh-cloud_post',
    },
  })
  .get('/api/transport-ovh-cloud/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportOvhCloudIdGetParams,
    response: {
      200: 'TransportOvhCloudGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOvhCloud'],
      summary: 'Retrieves a TransportOvhCloud resource.',
      description: 'Retrieves a TransportOvhCloud resource.',
      operationId: 'api_transport-ovh-cloud_id_get',
    },
  })
  .put('/api/transport-ovh-cloud/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportOvhCloudIdPutParams,
    body: 'TransportOvhCloudPut',
    response: {
      200: 'TransportOvhCloudGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOvhCloud'],
      summary: 'Replaces the TransportOvhCloud resource.',
      description: 'Replaces the TransportOvhCloud resource.',
      operationId: 'api_transport-ovh-cloud_id_put',
    },
  })
  .delete('/api/transport-ovh-cloud/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportOvhCloudIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportOvhCloud'],
      summary: 'Removes the TransportOvhCloud resource.',
      description: 'Removes the TransportOvhCloud resource.',
      operationId: 'api_transport-ovh-cloud_id_delete',
    },
  })
  .get('/api/transport-pager-duty', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportPagerDutyGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportPagerDutyGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPagerDuty'],
      summary: 'Retrieves the collection of TransportPagerDuty resources.',
      description: 'Retrieves the collection of TransportPagerDuty resources.',
      operationId: 'api_transport-pager-duty_get_collection',
    },
  })
  .post('/api/transport-pager-duty', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportPagerDutyPost',
    response: {
      201: 'TransportPagerDutyGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPagerDuty'],
      summary: 'Creates a TransportPagerDuty resource.',
      description: 'Creates a TransportPagerDuty resource.',
      operationId: 'api_transport-pager-duty_post',
    },
  })
  .get('/api/transport-pager-duty/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportPagerDutyIdGetParams,
    response: {
      200: 'TransportPagerDutyGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPagerDuty'],
      summary: 'Retrieves a TransportPagerDuty resource.',
      description: 'Retrieves a TransportPagerDuty resource.',
      operationId: 'api_transport-pager-duty_id_get',
    },
  })
  .put('/api/transport-pager-duty/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportPagerDutyIdPutParams,
    body: 'TransportPagerDutyPut',
    response: {
      200: 'TransportPagerDutyGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPagerDuty'],
      summary: 'Replaces the TransportPagerDuty resource.',
      description: 'Replaces the TransportPagerDuty resource.',
      operationId: 'api_transport-pager-duty_id_put',
    },
  })
  .delete('/api/transport-pager-duty/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportPagerDutyIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPagerDuty'],
      summary: 'Removes the TransportPagerDuty resource.',
      description: 'Removes the TransportPagerDuty resource.',
      operationId: 'api_transport-pager-duty_id_delete',
    },
  })
  .get('/api/transport-pager-tree', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportPagerTreeGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportPagerTreeGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPagerTree'],
      summary: 'Retrieves the collection of TransportPagerTree resources.',
      description: 'Retrieves the collection of TransportPagerTree resources.',
      operationId: 'api_transport-pager-tree_get_collection',
    },
  })
  .post('/api/transport-pager-tree', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportPagerTreePost',
    response: {
      201: 'TransportPagerTreeGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPagerTree'],
      summary: 'Creates a TransportPagerTree resource.',
      description: 'Creates a TransportPagerTree resource.',
      operationId: 'api_transport-pager-tree_post',
    },
  })
  .get('/api/transport-pager-tree/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportPagerTreeIdGetParams,
    response: {
      200: 'TransportPagerTreeGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPagerTree'],
      summary: 'Retrieves a TransportPagerTree resource.',
      description: 'Retrieves a TransportPagerTree resource.',
      operationId: 'api_transport-pager-tree_id_get',
    },
  })
  .put('/api/transport-pager-tree/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportPagerTreeIdPutParams,
    body: 'TransportPagerTreePut',
    response: {
      200: 'TransportPagerTreeGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPagerTree'],
      summary: 'Replaces the TransportPagerTree resource.',
      description: 'Replaces the TransportPagerTree resource.',
      operationId: 'api_transport-pager-tree_id_put',
    },
  })
  .delete('/api/transport-pager-tree/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportPagerTreeIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPagerTree'],
      summary: 'Removes the TransportPagerTree resource.',
      description: 'Removes the TransportPagerTree resource.',
      operationId: 'api_transport-pager-tree_id_delete',
    },
  })
  .get('/api/transport-plivo', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportPlivoGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportPlivoGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPlivo'],
      summary: 'Retrieves the collection of TransportPlivo resources.',
      description: 'Retrieves the collection of TransportPlivo resources.',
      operationId: 'api_transport-plivo_get_collection',
    },
  })
  .post('/api/transport-plivo', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportPlivoPost',
    response: {
      201: 'TransportPlivoGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPlivo'],
      summary: 'Creates a TransportPlivo resource.',
      description: 'Creates a TransportPlivo resource.',
      operationId: 'api_transport-plivo_post',
    },
  })
  .get('/api/transport-plivo/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportPlivoIdGetParams,
    response: {
      200: 'TransportPlivoGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPlivo'],
      summary: 'Retrieves a TransportPlivo resource.',
      description: 'Retrieves a TransportPlivo resource.',
      operationId: 'api_transport-plivo_id_get',
    },
  })
  .put('/api/transport-plivo/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportPlivoIdPutParams,
    body: 'TransportPlivoPut',
    response: {
      200: 'TransportPlivoGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPlivo'],
      summary: 'Replaces the TransportPlivo resource.',
      description: 'Replaces the TransportPlivo resource.',
      operationId: 'api_transport-plivo_id_put',
    },
  })
  .delete('/api/transport-plivo/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportPlivoIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPlivo'],
      summary: 'Removes the TransportPlivo resource.',
      description: 'Removes the TransportPlivo resource.',
      operationId: 'api_transport-plivo_id_delete',
    },
  })
  .get('/api/transport-pushbullet', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportPushbulletGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportPushbulletGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPushbullet'],
      summary: 'Retrieves the collection of TransportPushbullet resources.',
      description: 'Retrieves the collection of TransportPushbullet resources.',
      operationId: 'api_transport-pushbullet_get_collection',
    },
  })
  .post('/api/transport-pushbullet', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportPushbulletPost',
    response: {
      201: 'TransportPushbulletGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPushbullet'],
      summary: 'Creates a TransportPushbullet resource.',
      description: 'Creates a TransportPushbullet resource.',
      operationId: 'api_transport-pushbullet_post',
    },
  })
  .get('/api/transport-pushbullet/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportPushbulletIdGetParams,
    response: {
      200: 'TransportPushbulletGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPushbullet'],
      summary: 'Retrieves a TransportPushbullet resource.',
      description: 'Retrieves a TransportPushbullet resource.',
      operationId: 'api_transport-pushbullet_id_get',
    },
  })
  .put('/api/transport-pushbullet/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportPushbulletIdPutParams,
    body: 'TransportPushbulletPut',
    response: {
      200: 'TransportPushbulletGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPushbullet'],
      summary: 'Replaces the TransportPushbullet resource.',
      description: 'Replaces the TransportPushbullet resource.',
      operationId: 'api_transport-pushbullet_id_put',
    },
  })
  .delete('/api/transport-pushbullet/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportPushbulletIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPushbullet'],
      summary: 'Removes the TransportPushbullet resource.',
      description: 'Removes the TransportPushbullet resource.',
      operationId: 'api_transport-pushbullet_id_delete',
    },
  })
  .get('/api/transport-pushover', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportPushoverGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportPushoverGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPushover'],
      summary: 'Retrieves the collection of TransportPushover resources.',
      description: 'Retrieves the collection of TransportPushover resources.',
      operationId: 'api_transport-pushover_get_collection',
    },
  })
  .post('/api/transport-pushover', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportPushoverPost',
    response: {
      201: 'TransportPushoverGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPushover'],
      summary: 'Creates a TransportPushover resource.',
      description: 'Creates a TransportPushover resource.',
      operationId: 'api_transport-pushover_post',
    },
  })
  .get('/api/transport-pushover/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportPushoverIdGetParams,
    response: {
      200: 'TransportPushoverGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPushover'],
      summary: 'Retrieves a TransportPushover resource.',
      description: 'Retrieves a TransportPushover resource.',
      operationId: 'api_transport-pushover_id_get',
    },
  })
  .put('/api/transport-pushover/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportPushoverIdPutParams,
    body: 'TransportPushoverPut',
    response: {
      200: 'TransportPushoverGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPushover'],
      summary: 'Replaces the TransportPushover resource.',
      description: 'Replaces the TransportPushover resource.',
      operationId: 'api_transport-pushover_id_put',
    },
  })
  .delete('/api/transport-pushover/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportPushoverIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPushover'],
      summary: 'Removes the TransportPushover resource.',
      description: 'Removes the TransportPushover resource.',
      operationId: 'api_transport-pushover_id_delete',
    },
  })
  .get('/api/transport-pushy', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportPushyGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportPushyGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPushy'],
      summary: 'Retrieves the collection of TransportPushy resources.',
      description: 'Retrieves the collection of TransportPushy resources.',
      operationId: 'api_transport-pushy_get_collection',
    },
  })
  .post('/api/transport-pushy', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportPushyPost',
    response: {
      201: 'TransportPushyGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPushy'],
      summary: 'Creates a TransportPushy resource.',
      description: 'Creates a TransportPushy resource.',
      operationId: 'api_transport-pushy_post',
    },
  })
  .get('/api/transport-pushy/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportPushyIdGetParams,
    response: {
      200: 'TransportPushyGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPushy'],
      summary: 'Retrieves a TransportPushy resource.',
      description: 'Retrieves a TransportPushy resource.',
      operationId: 'api_transport-pushy_id_get',
    },
  })
  .put('/api/transport-pushy/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportPushyIdPutParams,
    body: 'TransportPushyPut',
    response: {
      200: 'TransportPushyGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPushy'],
      summary: 'Replaces the TransportPushy resource.',
      description: 'Replaces the TransportPushy resource.',
      operationId: 'api_transport-pushy_id_put',
    },
  })
  .delete('/api/transport-pushy/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportPushyIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportPushy'],
      summary: 'Removes the TransportPushy resource.',
      description: 'Removes the TransportPushy resource.',
      operationId: 'api_transport-pushy_id_delete',
    },
  })
  .get('/api/transport-ring-central', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportRingCentralGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportRingCentralGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportRingCentral'],
      summary: 'Retrieves the collection of TransportRingCentral resources.',
      description: 'Retrieves the collection of TransportRingCentral resources.',
      operationId: 'api_transport-ring-central_get_collection',
    },
  })
  .post('/api/transport-ring-central', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportRingCentralPost',
    response: {
      201: 'TransportRingCentralGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportRingCentral'],
      summary: 'Creates a TransportRingCentral resource.',
      description: 'Creates a TransportRingCentral resource.',
      operationId: 'api_transport-ring-central_post',
    },
  })
  .get('/api/transport-ring-central/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportRingCentralIdGetParams,
    response: {
      200: 'TransportRingCentralGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportRingCentral'],
      summary: 'Retrieves a TransportRingCentral resource.',
      description: 'Retrieves a TransportRingCentral resource.',
      operationId: 'api_transport-ring-central_id_get',
    },
  })
  .put('/api/transport-ring-central/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportRingCentralIdPutParams,
    body: 'TransportRingCentralPut',
    response: {
      200: 'TransportRingCentralGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportRingCentral'],
      summary: 'Replaces the TransportRingCentral resource.',
      description: 'Replaces the TransportRingCentral resource.',
      operationId: 'api_transport-ring-central_id_put',
    },
  })
  .delete('/api/transport-ring-central/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportRingCentralIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportRingCentral'],
      summary: 'Removes the TransportRingCentral resource.',
      description: 'Removes the TransportRingCentral resource.',
      operationId: 'api_transport-ring-central_id_delete',
    },
  })
  .get('/api/transport-rocket-chat', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportRocketChatGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportRocketChatGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportRocketChat'],
      summary: 'Retrieves the collection of TransportRocketChat resources.',
      description: 'Retrieves the collection of TransportRocketChat resources.',
      operationId: 'api_transport-rocket-chat_get_collection',
    },
  })
  .post('/api/transport-rocket-chat', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportRocketChatPost',
    response: {
      201: 'TransportRocketChatGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportRocketChat'],
      summary: 'Creates a TransportRocketChat resource.',
      description: 'Creates a TransportRocketChat resource.',
      operationId: 'api_transport-rocket-chat_post',
    },
  })
  .get('/api/transport-rocket-chat/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportRocketChatIdGetParams,
    response: {
      200: 'TransportRocketChatGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportRocketChat'],
      summary: 'Retrieves a TransportRocketChat resource.',
      description: 'Retrieves a TransportRocketChat resource.',
      operationId: 'api_transport-rocket-chat_id_get',
    },
  })
  .put('/api/transport-rocket-chat/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportRocketChatIdPutParams,
    body: 'TransportRocketChatPut',
    response: {
      200: 'TransportRocketChatGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportRocketChat'],
      summary: 'Replaces the TransportRocketChat resource.',
      description: 'Replaces the TransportRocketChat resource.',
      operationId: 'api_transport-rocket-chat_id_put',
    },
  })
  .delete('/api/transport-rocket-chat/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportRocketChatIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportRocketChat'],
      summary: 'Removes the TransportRocketChat resource.',
      description: 'Removes the TransportRocketChat resource.',
      operationId: 'api_transport-rocket-chat_id_delete',
    },
  })
  .get('/api/transport-sendberry', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportSendberryGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportSendberryGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSendberry'],
      summary: 'Retrieves the collection of TransportSendberry resources.',
      description: 'Retrieves the collection of TransportSendberry resources.',
      operationId: 'api_transport-sendberry_get_collection',
    },
  })
  .post('/api/transport-sendberry', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportSendberryPost',
    response: {
      201: 'TransportSendberryGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSendberry'],
      summary: 'Creates a TransportSendberry resource.',
      description: 'Creates a TransportSendberry resource.',
      operationId: 'api_transport-sendberry_post',
    },
  })
  .get('/api/transport-sendberry/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSendberryIdGetParams,
    response: {
      200: 'TransportSendberryGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSendberry'],
      summary: 'Retrieves a TransportSendberry resource.',
      description: 'Retrieves a TransportSendberry resource.',
      operationId: 'api_transport-sendberry_id_get',
    },
  })
  .put('/api/transport-sendberry/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSendberryIdPutParams,
    body: 'TransportSendberryPut',
    response: {
      200: 'TransportSendberryGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSendberry'],
      summary: 'Replaces the TransportSendberry resource.',
      description: 'Replaces the TransportSendberry resource.',
      operationId: 'api_transport-sendberry_id_put',
    },
  })
  .delete('/api/transport-sendberry/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSendberryIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSendberry'],
      summary: 'Removes the TransportSendberry resource.',
      description: 'Removes the TransportSendberry resource.',
      operationId: 'api_transport-sendberry_id_delete',
    },
  })
  .get('/api/transport-sendinblue', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportSendinblueGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportSendinblueGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSendinblue'],
      summary: 'Retrieves the collection of TransportSendinblue resources.',
      description: 'Retrieves the collection of TransportSendinblue resources.',
      operationId: 'api_transport-sendinblue_get_collection',
    },
  })
  .post('/api/transport-sendinblue', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportSendinbluePost',
    response: {
      201: 'TransportSendinblueGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSendinblue'],
      summary: 'Creates a TransportSendinblue resource.',
      description: 'Creates a TransportSendinblue resource.',
      operationId: 'api_transport-sendinblue_post',
    },
  })
  .get('/api/transport-sendinblue/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSendinblueIdGetParams,
    response: {
      200: 'TransportSendinblueGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSendinblue'],
      summary: 'Retrieves a TransportSendinblue resource.',
      description: 'Retrieves a TransportSendinblue resource.',
      operationId: 'api_transport-sendinblue_id_get',
    },
  })
  .put('/api/transport-sendinblue/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSendinblueIdPutParams,
    body: 'TransportSendinbluePut',
    response: {
      200: 'TransportSendinblueGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSendinblue'],
      summary: 'Replaces the TransportSendinblue resource.',
      description: 'Replaces the TransportSendinblue resource.',
      operationId: 'api_transport-sendinblue_id_put',
    },
  })
  .delete('/api/transport-sendinblue/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSendinblueIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSendinblue'],
      summary: 'Removes the TransportSendinblue resource.',
      description: 'Removes the TransportSendinblue resource.',
      operationId: 'api_transport-sendinblue_id_delete',
    },
  })
  .get('/api/transport-simple-textin', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportSimpleTextinGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportSimpleTextinGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSimpleTextin'],
      summary: 'Retrieves the collection of TransportSimpleTextin resources.',
      description: 'Retrieves the collection of TransportSimpleTextin resources.',
      operationId: 'api_transport-simple-textin_get_collection',
    },
  })
  .post('/api/transport-simple-textin', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportSimpleTextinPost',
    response: {
      201: 'TransportSimpleTextinGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSimpleTextin'],
      summary: 'Creates a TransportSimpleTextin resource.',
      description: 'Creates a TransportSimpleTextin resource.',
      operationId: 'api_transport-simple-textin_post',
    },
  })
  .get('/api/transport-simple-textin/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSimpleTextinIdGetParams,
    response: {
      200: 'TransportSimpleTextinGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSimpleTextin'],
      summary: 'Retrieves a TransportSimpleTextin resource.',
      description: 'Retrieves a TransportSimpleTextin resource.',
      operationId: 'api_transport-simple-textin_id_get',
    },
  })
  .put('/api/transport-simple-textin/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSimpleTextinIdPutParams,
    body: 'TransportSimpleTextinPut',
    response: {
      200: 'TransportSimpleTextinGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSimpleTextin'],
      summary: 'Replaces the TransportSimpleTextin resource.',
      description: 'Replaces the TransportSimpleTextin resource.',
      operationId: 'api_transport-simple-textin_id_put',
    },
  })
  .delete('/api/transport-simple-textin/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSimpleTextinIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSimpleTextin'],
      summary: 'Removes the TransportSimpleTextin resource.',
      description: 'Removes the TransportSimpleTextin resource.',
      operationId: 'api_transport-simple-textin_id_delete',
    },
  })
  .get('/api/transport-sinch', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportSinchGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportSinchGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSinch'],
      summary: 'Retrieves the collection of TransportSinch resources.',
      description: 'Retrieves the collection of TransportSinch resources.',
      operationId: 'api_transport-sinch_get_collection',
    },
  })
  .post('/api/transport-sinch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportSinchPost',
    response: {
      201: 'TransportSinchGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSinch'],
      summary: 'Creates a TransportSinch resource.',
      description: 'Creates a TransportSinch resource.',
      operationId: 'api_transport-sinch_post',
    },
  })
  .get('/api/transport-sinch/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSinchIdGetParams,
    response: {
      200: 'TransportSinchGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSinch'],
      summary: 'Retrieves a TransportSinch resource.',
      description: 'Retrieves a TransportSinch resource.',
      operationId: 'api_transport-sinch_id_get',
    },
  })
  .put('/api/transport-sinch/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSinchIdPutParams,
    body: 'TransportSinchPut',
    response: {
      200: 'TransportSinchGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSinch'],
      summary: 'Replaces the TransportSinch resource.',
      description: 'Replaces the TransportSinch resource.',
      operationId: 'api_transport-sinch_id_put',
    },
  })
  .delete('/api/transport-sinch/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSinchIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSinch'],
      summary: 'Removes the TransportSinch resource.',
      description: 'Removes the TransportSinch resource.',
      operationId: 'api_transport-sinch_id_delete',
    },
  })
  .get('/api/transport-slack', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportSlackGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportSlackGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSlack'],
      summary: 'Retrieves the collection of TransportSlack resources.',
      description: 'Retrieves the collection of TransportSlack resources.',
      operationId: 'api_transport-slack_get_collection',
    },
  })
  .post('/api/transport-slack', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportSlackPost',
    response: {
      201: 'TransportSlackGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSlack'],
      summary: 'Creates a TransportSlack resource.',
      description: 'Creates a TransportSlack resource.',
      operationId: 'api_transport-slack_post',
    },
  })
  .get('/api/transport-slack/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSlackIdGetParams,
    response: {
      200: 'TransportSlackGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSlack'],
      summary: 'Retrieves a TransportSlack resource.',
      description: 'Retrieves a TransportSlack resource.',
      operationId: 'api_transport-slack_id_get',
    },
  })
  .put('/api/transport-slack/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSlackIdPutParams,
    body: 'TransportSlackPut',
    response: {
      200: 'TransportSlackGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSlack'],
      summary: 'Replaces the TransportSlack resource.',
      description: 'Replaces the TransportSlack resource.',
      operationId: 'api_transport-slack_id_put',
    },
  })
  .delete('/api/transport-slack/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSlackIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSlack'],
      summary: 'Removes the TransportSlack resource.',
      description: 'Removes the TransportSlack resource.',
      operationId: 'api_transport-slack_id_delete',
    },
  })
  .get('/api/transport-sms-biuras', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportSmsBiurasGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportSmsBiurasGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsBiuras'],
      summary: 'Retrieves the collection of TransportSmsBiuras resources.',
      description: 'Retrieves the collection of TransportSmsBiuras resources.',
      operationId: 'api_transport-sms-biuras_get_collection',
    },
  })
  .post('/api/transport-sms-biuras', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportSmsBiurasPost',
    response: {
      201: 'TransportSmsBiurasGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsBiuras'],
      summary: 'Creates a TransportSmsBiuras resource.',
      description: 'Creates a TransportSmsBiuras resource.',
      operationId: 'api_transport-sms-biuras_post',
    },
  })
  .get('/api/transport-sms-biuras/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSmsBiurasIdGetParams,
    response: {
      200: 'TransportSmsBiurasGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsBiuras'],
      summary: 'Retrieves a TransportSmsBiuras resource.',
      description: 'Retrieves a TransportSmsBiuras resource.',
      operationId: 'api_transport-sms-biuras_id_get',
    },
  })
  .put('/api/transport-sms-biuras/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSmsBiurasIdPutParams,
    body: 'TransportSmsBiurasPut',
    response: {
      200: 'TransportSmsBiurasGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsBiuras'],
      summary: 'Replaces the TransportSmsBiuras resource.',
      description: 'Replaces the TransportSmsBiuras resource.',
      operationId: 'api_transport-sms-biuras_id_put',
    },
  })
  .delete('/api/transport-sms-biuras/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSmsBiurasIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsBiuras'],
      summary: 'Removes the TransportSmsBiuras resource.',
      description: 'Removes the TransportSmsBiuras resource.',
      operationId: 'api_transport-sms-biuras_id_delete',
    },
  })
  .get('/api/transport-sms-factor', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportSmsFactorGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportSmsFactorGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsFactor'],
      summary: 'Retrieves the collection of TransportSmsFactor resources.',
      description: 'Retrieves the collection of TransportSmsFactor resources.',
      operationId: 'api_transport-sms-factor_get_collection',
    },
  })
  .post('/api/transport-sms-factor', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportSmsFactorPost',
    response: {
      201: 'TransportSmsFactorGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsFactor'],
      summary: 'Creates a TransportSmsFactor resource.',
      description: 'Creates a TransportSmsFactor resource.',
      operationId: 'api_transport-sms-factor_post',
    },
  })
  .get('/api/transport-sms-factor/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSmsFactorIdGetParams,
    response: {
      200: 'TransportSmsFactorGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsFactor'],
      summary: 'Retrieves a TransportSmsFactor resource.',
      description: 'Retrieves a TransportSmsFactor resource.',
      operationId: 'api_transport-sms-factor_id_get',
    },
  })
  .put('/api/transport-sms-factor/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSmsFactorIdPutParams,
    body: 'TransportSmsFactorPut',
    response: {
      200: 'TransportSmsFactorGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsFactor'],
      summary: 'Replaces the TransportSmsFactor resource.',
      description: 'Replaces the TransportSmsFactor resource.',
      operationId: 'api_transport-sms-factor_id_put',
    },
  })
  .delete('/api/transport-sms-factor/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSmsFactorIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsFactor'],
      summary: 'Removes the TransportSmsFactor resource.',
      description: 'Removes the TransportSmsFactor resource.',
      operationId: 'api_transport-sms-factor_id_delete',
    },
  })
  .get('/api/transport-sms77', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportSms77GetCollectionQuery,
    response: {
      200: ApiModel.apiTransportSms77GetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSms77'],
      summary: 'Retrieves the collection of TransportSms77 resources.',
      description: 'Retrieves the collection of TransportSms77 resources.',
      operationId: 'api_transport-sms77_get_collection',
    },
  })
  .post('/api/transport-sms77', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportSms77Post',
    response: {
      201: 'TransportSms77Get',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSms77'],
      summary: 'Creates a TransportSms77 resource.',
      description: 'Creates a TransportSms77 resource.',
      operationId: 'api_transport-sms77_post',
    },
  })
  .get('/api/transport-sms77/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSms77IdGetParams,
    response: {
      200: 'TransportSms77Get',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSms77'],
      summary: 'Retrieves a TransportSms77 resource.',
      description: 'Retrieves a TransportSms77 resource.',
      operationId: 'api_transport-sms77_id_get',
    },
  })
  .put('/api/transport-sms77/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSms77IdPutParams,
    body: 'TransportSms77Put',
    response: {
      200: 'TransportSms77Get',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSms77'],
      summary: 'Replaces the TransportSms77 resource.',
      description: 'Replaces the TransportSms77 resource.',
      operationId: 'api_transport-sms77_id_put',
    },
  })
  .delete('/api/transport-sms77/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSms77IdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSms77'],
      summary: 'Removes the TransportSms77 resource.',
      description: 'Removes the TransportSms77 resource.',
      operationId: 'api_transport-sms77_id_delete',
    },
  })
  .get('/api/transport-smsapi', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportSmsapiGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportSmsapiGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsapi'],
      summary: 'Retrieves the collection of TransportSmsapi resources.',
      description: 'Retrieves the collection of TransportSmsapi resources.',
      operationId: 'api_transport-smsapi_get_collection',
    },
  })
  .post('/api/transport-smsapi', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportSmsapiPost',
    response: {
      201: 'TransportSmsapiGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsapi'],
      summary: 'Creates a TransportSmsapi resource.',
      description: 'Creates a TransportSmsapi resource.',
      operationId: 'api_transport-smsapi_post',
    },
  })
  .get('/api/transport-smsapi/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSmsapiIdGetParams,
    response: {
      200: 'TransportSmsapiGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsapi'],
      summary: 'Retrieves a TransportSmsapi resource.',
      description: 'Retrieves a TransportSmsapi resource.',
      operationId: 'api_transport-smsapi_id_get',
    },
  })
  .put('/api/transport-smsapi/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSmsapiIdPutParams,
    body: 'TransportSmsapiPut',
    response: {
      200: 'TransportSmsapiGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsapi'],
      summary: 'Replaces the TransportSmsapi resource.',
      description: 'Replaces the TransportSmsapi resource.',
      operationId: 'api_transport-smsapi_id_put',
    },
  })
  .delete('/api/transport-smsapi/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSmsapiIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsapi'],
      summary: 'Removes the TransportSmsapi resource.',
      description: 'Removes the TransportSmsapi resource.',
      operationId: 'api_transport-smsapi_id_delete',
    },
  })
  .get('/api/transport-smsc', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportSmscGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportSmscGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsc'],
      summary: 'Retrieves the collection of TransportSmsc resources.',
      description: 'Retrieves the collection of TransportSmsc resources.',
      operationId: 'api_transport-smsc_get_collection',
    },
  })
  .post('/api/transport-smsc', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportSmscPost',
    response: {
      201: 'TransportSmscGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsc'],
      summary: 'Creates a TransportSmsc resource.',
      description: 'Creates a TransportSmsc resource.',
      operationId: 'api_transport-smsc_post',
    },
  })
  .get('/api/transport-smsc/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSmscIdGetParams,
    response: {
      200: 'TransportSmscGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsc'],
      summary: 'Retrieves a TransportSmsc resource.',
      description: 'Retrieves a TransportSmsc resource.',
      operationId: 'api_transport-smsc_id_get',
    },
  })
  .put('/api/transport-smsc/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSmscIdPutParams,
    body: 'TransportSmscPut',
    response: {
      200: 'TransportSmscGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsc'],
      summary: 'Replaces the TransportSmsc resource.',
      description: 'Replaces the TransportSmsc resource.',
      operationId: 'api_transport-smsc_id_put',
    },
  })
  .delete('/api/transport-smsc/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSmscIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsc'],
      summary: 'Removes the TransportSmsc resource.',
      description: 'Removes the TransportSmsc resource.',
      operationId: 'api_transport-smsc_id_delete',
    },
  })
  .get('/api/transport-smsmode', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportSmsmodeGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportSmsmodeGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsmode'],
      summary: 'Retrieves the collection of TransportSmsmode resources.',
      description: 'Retrieves the collection of TransportSmsmode resources.',
      operationId: 'api_transport-smsmode_get_collection',
    },
  })
  .post('/api/transport-smsmode', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportSmsmodePost',
    response: {
      201: 'TransportSmsmodeGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsmode'],
      summary: 'Creates a TransportSmsmode resource.',
      description: 'Creates a TransportSmsmode resource.',
      operationId: 'api_transport-smsmode_post',
    },
  })
  .get('/api/transport-smsmode/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSmsmodeIdGetParams,
    response: {
      200: 'TransportSmsmodeGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsmode'],
      summary: 'Retrieves a TransportSmsmode resource.',
      description: 'Retrieves a TransportSmsmode resource.',
      operationId: 'api_transport-smsmode_id_get',
    },
  })
  .put('/api/transport-smsmode/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSmsmodeIdPutParams,
    body: 'TransportSmsmodePut',
    response: {
      200: 'TransportSmsmodeGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsmode'],
      summary: 'Replaces the TransportSmsmode resource.',
      description: 'Replaces the TransportSmsmode resource.',
      operationId: 'api_transport-smsmode_id_put',
    },
  })
  .delete('/api/transport-smsmode/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSmsmodeIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSmsmode'],
      summary: 'Removes the TransportSmsmode resource.',
      description: 'Removes the TransportSmsmode resource.',
      operationId: 'api_transport-smsmode_id_delete',
    },
  })
  .get('/api/transport-spot-hit', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportSpotHitGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportSpotHitGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSpotHit'],
      summary: 'Retrieves the collection of TransportSpotHit resources.',
      description: 'Retrieves the collection of TransportSpotHit resources.',
      operationId: 'api_transport-spot-hit_get_collection',
    },
  })
  .post('/api/transport-spot-hit', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportSpotHitPost',
    response: {
      201: 'TransportSpotHitGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSpotHit'],
      summary: 'Creates a TransportSpotHit resource.',
      description: 'Creates a TransportSpotHit resource.',
      operationId: 'api_transport-spot-hit_post',
    },
  })
  .get('/api/transport-spot-hit/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSpotHitIdGetParams,
    response: {
      200: 'TransportSpotHitGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSpotHit'],
      summary: 'Retrieves a TransportSpotHit resource.',
      description: 'Retrieves a TransportSpotHit resource.',
      operationId: 'api_transport-spot-hit_id_get',
    },
  })
  .put('/api/transport-spot-hit/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSpotHitIdPutParams,
    body: 'TransportSpotHitPut',
    response: {
      200: 'TransportSpotHitGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSpotHit'],
      summary: 'Replaces the TransportSpotHit resource.',
      description: 'Replaces the TransportSpotHit resource.',
      operationId: 'api_transport-spot-hit_id_put',
    },
  })
  .delete('/api/transport-spot-hit/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportSpotHitIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportSpotHit'],
      summary: 'Removes the TransportSpotHit resource.',
      description: 'Removes the TransportSpotHit resource.',
      operationId: 'api_transport-spot-hit_id_delete',
    },
  })
  .get('/api/transport-telegram', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportTelegramGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportTelegramGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTelegram'],
      summary: 'Retrieves the collection of TransportTelegram resources.',
      description: 'Retrieves the collection of TransportTelegram resources.',
      operationId: 'api_transport-telegram_get_collection',
    },
  })
  .post('/api/transport-telegram', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportTelegramPost',
    response: {
      201: 'TransportTelegramGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTelegram'],
      summary: 'Creates a TransportTelegram resource.',
      description: 'Creates a TransportTelegram resource.',
      operationId: 'api_transport-telegram_post',
    },
  })
  .get('/api/transport-telegram/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTelegramIdGetParams,
    response: {
      200: 'TransportTelegramGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTelegram'],
      summary: 'Retrieves a TransportTelegram resource.',
      description: 'Retrieves a TransportTelegram resource.',
      operationId: 'api_transport-telegram_id_get',
    },
  })
  .put('/api/transport-telegram/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTelegramIdPutParams,
    body: 'TransportTelegramPut',
    response: {
      200: 'TransportTelegramGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTelegram'],
      summary: 'Replaces the TransportTelegram resource.',
      description: 'Replaces the TransportTelegram resource.',
      operationId: 'api_transport-telegram_id_put',
    },
  })
  .delete('/api/transport-telegram/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTelegramIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTelegram'],
      summary: 'Removes the TransportTelegram resource.',
      description: 'Removes the TransportTelegram resource.',
      operationId: 'api_transport-telegram_id_delete',
    },
  })
  .get('/api/transport-telnyx', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportTelnyxGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportTelnyxGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTelnyx'],
      summary: 'Retrieves the collection of TransportTelnyx resources.',
      description: 'Retrieves the collection of TransportTelnyx resources.',
      operationId: 'api_transport-telnyx_get_collection',
    },
  })
  .post('/api/transport-telnyx', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportTelnyxPost',
    response: {
      201: 'TransportTelnyxGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTelnyx'],
      summary: 'Creates a TransportTelnyx resource.',
      description: 'Creates a TransportTelnyx resource.',
      operationId: 'api_transport-telnyx_post',
    },
  })
  .get('/api/transport-telnyx/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTelnyxIdGetParams,
    response: {
      200: 'TransportTelnyxGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTelnyx'],
      summary: 'Retrieves a TransportTelnyx resource.',
      description: 'Retrieves a TransportTelnyx resource.',
      operationId: 'api_transport-telnyx_id_get',
    },
  })
  .put('/api/transport-telnyx/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTelnyxIdPutParams,
    body: 'TransportTelnyxPut',
    response: {
      200: 'TransportTelnyxGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTelnyx'],
      summary: 'Replaces the TransportTelnyx resource.',
      description: 'Replaces the TransportTelnyx resource.',
      operationId: 'api_transport-telnyx_id_put',
    },
  })
  .delete('/api/transport-telnyx/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTelnyxIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTelnyx'],
      summary: 'Removes the TransportTelnyx resource.',
      description: 'Removes the TransportTelnyx resource.',
      operationId: 'api_transport-telnyx_id_delete',
    },
  })
  .get('/api/transport-termii', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportTermiiGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportTermiiGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTermii'],
      summary: 'Retrieves the collection of TransportTermii resources.',
      description: 'Retrieves the collection of TransportTermii resources.',
      operationId: 'api_transport-termii_get_collection',
    },
  })
  .post('/api/transport-termii', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportTermiiPost',
    response: {
      201: 'TransportTermiiGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTermii'],
      summary: 'Creates a TransportTermii resource.',
      description: 'Creates a TransportTermii resource.',
      operationId: 'api_transport-termii_post',
    },
  })
  .get('/api/transport-termii/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTermiiIdGetParams,
    response: {
      200: 'TransportTermiiGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTermii'],
      summary: 'Retrieves a TransportTermii resource.',
      description: 'Retrieves a TransportTermii resource.',
      operationId: 'api_transport-termii_id_get',
    },
  })
  .put('/api/transport-termii/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTermiiIdPutParams,
    body: 'TransportTermiiPut',
    response: {
      200: 'TransportTermiiGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTermii'],
      summary: 'Replaces the TransportTermii resource.',
      description: 'Replaces the TransportTermii resource.',
      operationId: 'api_transport-termii_id_put',
    },
  })
  .delete('/api/transport-termii/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTermiiIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTermii'],
      summary: 'Removes the TransportTermii resource.',
      description: 'Removes the TransportTermii resource.',
      operationId: 'api_transport-termii_id_delete',
    },
  })
  .get('/api/transport-trello', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportTrelloGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportTrelloGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTrello'],
      summary: 'Retrieves the collection of TransportTrello resources.',
      description: 'Retrieves the collection of TransportTrello resources.',
      operationId: 'api_transport-trello_get_collection',
    },
  })
  .post('/api/transport-trello', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportTrelloPost',
    response: {
      201: 'TransportTrelloGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTrello'],
      summary: 'Creates a TransportTrello resource.',
      description: 'Creates a TransportTrello resource.',
      operationId: 'api_transport-trello_post',
    },
  })
  .get('/api/transport-trello/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTrelloIdGetParams,
    response: {
      200: 'TransportTrelloGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTrello'],
      summary: 'Retrieves a TransportTrello resource.',
      description: 'Retrieves a TransportTrello resource.',
      operationId: 'api_transport-trello_id_get',
    },
  })
  .put('/api/transport-trello/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTrelloIdPutParams,
    body: 'TransportTrelloPut',
    response: {
      200: 'TransportTrelloGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTrello'],
      summary: 'Replaces the TransportTrello resource.',
      description: 'Replaces the TransportTrello resource.',
      operationId: 'api_transport-trello_id_put',
    },
  })
  .delete('/api/transport-trello/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTrelloIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTrello'],
      summary: 'Removes the TransportTrello resource.',
      description: 'Removes the TransportTrello resource.',
      operationId: 'api_transport-trello_id_delete',
    },
  })
  .get('/api/transport-turbo-sms', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportTurboSmsGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportTurboSmsGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTurboSms'],
      summary: 'Retrieves the collection of TransportTurboSms resources.',
      description: 'Retrieves the collection of TransportTurboSms resources.',
      operationId: 'api_transport-turbo-sms_get_collection',
    },
  })
  .post('/api/transport-turbo-sms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportTurboSmsPost',
    response: {
      201: 'TransportTurboSmsGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTurboSms'],
      summary: 'Creates a TransportTurboSms resource.',
      description: 'Creates a TransportTurboSms resource.',
      operationId: 'api_transport-turbo-sms_post',
    },
  })
  .get('/api/transport-turbo-sms/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTurboSmsIdGetParams,
    response: {
      200: 'TransportTurboSmsGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTurboSms'],
      summary: 'Retrieves a TransportTurboSms resource.',
      description: 'Retrieves a TransportTurboSms resource.',
      operationId: 'api_transport-turbo-sms_id_get',
    },
  })
  .put('/api/transport-turbo-sms/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTurboSmsIdPutParams,
    body: 'TransportTurboSmsPut',
    response: {
      200: 'TransportTurboSmsGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTurboSms'],
      summary: 'Replaces the TransportTurboSms resource.',
      description: 'Replaces the TransportTurboSms resource.',
      operationId: 'api_transport-turbo-sms_id_put',
    },
  })
  .delete('/api/transport-turbo-sms/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTurboSmsIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTurboSms'],
      summary: 'Removes the TransportTurboSms resource.',
      description: 'Removes the TransportTurboSms resource.',
      operationId: 'api_transport-turbo-sms_id_delete',
    },
  })
  .get('/api/transport-twilio', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportTwilioGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportTwilioGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTwilio'],
      summary: 'Retrieves the collection of TransportTwilio resources.',
      description: 'Retrieves the collection of TransportTwilio resources.',
      operationId: 'api_transport-twilio_get_collection',
    },
  })
  .post('/api/transport-twilio', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportTwilioPost',
    response: {
      201: 'TransportTwilioGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTwilio'],
      summary: 'Creates a TransportTwilio resource.',
      description: 'Creates a TransportTwilio resource.',
      operationId: 'api_transport-twilio_post',
    },
  })
  .get('/api/transport-twilio/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTwilioIdGetParams,
    response: {
      200: 'TransportTwilioGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTwilio'],
      summary: 'Retrieves a TransportTwilio resource.',
      description: 'Retrieves a TransportTwilio resource.',
      operationId: 'api_transport-twilio_id_get',
    },
  })
  .put('/api/transport-twilio/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTwilioIdPutParams,
    body: 'TransportTwilioPut',
    response: {
      200: 'TransportTwilioGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTwilio'],
      summary: 'Replaces the TransportTwilio resource.',
      description: 'Replaces the TransportTwilio resource.',
      operationId: 'api_transport-twilio_id_put',
    },
  })
  .delete('/api/transport-twilio/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTwilioIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTwilio'],
      summary: 'Removes the TransportTwilio resource.',
      description: 'Removes the TransportTwilio resource.',
      operationId: 'api_transport-twilio_id_delete',
    },
  })
  .get('/api/transport-twitter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportTwitterGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportTwitterGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTwitter'],
      summary: 'Retrieves the collection of TransportTwitter resources.',
      description: 'Retrieves the collection of TransportTwitter resources.',
      operationId: 'api_transport-twitter_get_collection',
    },
  })
  .post('/api/transport-twitter', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportTwitterPost',
    response: {
      201: 'TransportTwitterGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTwitter'],
      summary: 'Creates a TransportTwitter resource.',
      description: 'Creates a TransportTwitter resource.',
      operationId: 'api_transport-twitter_post',
    },
  })
  .get('/api/transport-twitter/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTwitterIdGetParams,
    response: {
      200: 'TransportTwitterGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTwitter'],
      summary: 'Retrieves a TransportTwitter resource.',
      description: 'Retrieves a TransportTwitter resource.',
      operationId: 'api_transport-twitter_id_get',
    },
  })
  .put('/api/transport-twitter/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTwitterIdPutParams,
    body: 'TransportTwitterPut',
    response: {
      200: 'TransportTwitterGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTwitter'],
      summary: 'Replaces the TransportTwitter resource.',
      description: 'Replaces the TransportTwitter resource.',
      operationId: 'api_transport-twitter_id_put',
    },
  })
  .delete('/api/transport-twitter/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportTwitterIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportTwitter'],
      summary: 'Removes the TransportTwitter resource.',
      description: 'Removes the TransportTwitter resource.',
      operationId: 'api_transport-twitter_id_delete',
    },
  })
  .get('/api/transport-vonage', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportVonageGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportVonageGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportVonage'],
      summary: 'Retrieves the collection of TransportVonage resources.',
      description: 'Retrieves the collection of TransportVonage resources.',
      operationId: 'api_transport-vonage_get_collection',
    },
  })
  .post('/api/transport-vonage', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportVonagePost',
    response: {
      201: 'TransportVonageGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportVonage'],
      summary: 'Creates a TransportVonage resource.',
      description: 'Creates a TransportVonage resource.',
      operationId: 'api_transport-vonage_post',
    },
  })
  .get('/api/transport-vonage/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportVonageIdGetParams,
    response: {
      200: 'TransportVonageGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportVonage'],
      summary: 'Retrieves a TransportVonage resource.',
      description: 'Retrieves a TransportVonage resource.',
      operationId: 'api_transport-vonage_id_get',
    },
  })
  .put('/api/transport-vonage/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportVonageIdPutParams,
    body: 'TransportVonagePut',
    response: {
      200: 'TransportVonageGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportVonage'],
      summary: 'Replaces the TransportVonage resource.',
      description: 'Replaces the TransportVonage resource.',
      operationId: 'api_transport-vonage_id_put',
    },
  })
  .delete('/api/transport-vonage/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportVonageIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportVonage'],
      summary: 'Removes the TransportVonage resource.',
      description: 'Removes the TransportVonage resource.',
      operationId: 'api_transport-vonage_id_delete',
    },
  })
  .get('/api/transport-webhook', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportWebhookGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportWebhookGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportWebhook'],
      summary: 'Retrieves the collection of TransportWebhook resources.',
      description: 'Retrieves the collection of TransportWebhook resources.',
      operationId: 'api_transport-webhook_get_collection',
    },
  })
  .post('/api/transport-webhook', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportWebhookPost',
    response: {
      201: 'TransportWebhookGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportWebhook'],
      summary: 'Creates a TransportWebhook resource.',
      description: 'Creates a TransportWebhook resource.',
      operationId: 'api_transport-webhook_post',
    },
  })
  .get('/api/transport-webhook/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportWebhookIdGetParams,
    response: {
      200: 'TransportWebhookGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportWebhook'],
      summary: 'Retrieves a TransportWebhook resource.',
      description: 'Retrieves a TransportWebhook resource.',
      operationId: 'api_transport-webhook_id_get',
    },
  })
  .put('/api/transport-webhook/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportWebhookIdPutParams,
    body: 'TransportWebhookPut',
    response: {
      200: 'TransportWebhookGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportWebhook'],
      summary: 'Replaces the TransportWebhook resource.',
      description: 'Replaces the TransportWebhook resource.',
      operationId: 'api_transport-webhook_id_put',
    },
  })
  .delete('/api/transport-webhook/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportWebhookIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportWebhook'],
      summary: 'Removes the TransportWebhook resource.',
      description: 'Removes the TransportWebhook resource.',
      operationId: 'api_transport-webhook_id_delete',
    },
  })
  .get('/api/transport-yunpian', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportYunpianGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportYunpianGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportYunpian'],
      summary: 'Retrieves the collection of TransportYunpian resources.',
      description: 'Retrieves the collection of TransportYunpian resources.',
      operationId: 'api_transport-yunpian_get_collection',
    },
  })
  .post('/api/transport-yunpian', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportYunpianPost',
    response: {
      201: 'TransportYunpianGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportYunpian'],
      summary: 'Creates a TransportYunpian resource.',
      description: 'Creates a TransportYunpian resource.',
      operationId: 'api_transport-yunpian_post',
    },
  })
  .get('/api/transport-yunpian/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportYunpianIdGetParams,
    response: {
      200: 'TransportYunpianGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportYunpian'],
      summary: 'Retrieves a TransportYunpian resource.',
      description: 'Retrieves a TransportYunpian resource.',
      operationId: 'api_transport-yunpian_id_get',
    },
  })
  .put('/api/transport-yunpian/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportYunpianIdPutParams,
    body: 'TransportYunpianPut',
    response: {
      200: 'TransportYunpianGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportYunpian'],
      summary: 'Replaces the TransportYunpian resource.',
      description: 'Replaces the TransportYunpian resource.',
      operationId: 'api_transport-yunpian_id_put',
    },
  })
  .delete('/api/transport-yunpian/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportYunpianIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportYunpian'],
      summary: 'Removes the TransportYunpian resource.',
      description: 'Removes the TransportYunpian resource.',
      operationId: 'api_transport-yunpian_id_delete',
    },
  })
  .get('/api/transport-zendesk', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportZendeskGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportZendeskGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportZendesk'],
      summary: 'Retrieves the collection of TransportZendesk resources.',
      description: 'Retrieves the collection of TransportZendesk resources.',
      operationId: 'api_transport-zendesk_get_collection',
    },
  })
  .post('/api/transport-zendesk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportZendeskPost',
    response: {
      201: 'TransportZendeskGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportZendesk'],
      summary: 'Creates a TransportZendesk resource.',
      description: 'Creates a TransportZendesk resource.',
      operationId: 'api_transport-zendesk_post',
    },
  })
  .get('/api/transport-zendesk/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportZendeskIdGetParams,
    response: {
      200: 'TransportZendeskGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportZendesk'],
      summary: 'Retrieves a TransportZendesk resource.',
      description: 'Retrieves a TransportZendesk resource.',
      operationId: 'api_transport-zendesk_id_get',
    },
  })
  .put('/api/transport-zendesk/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportZendeskIdPutParams,
    body: 'TransportZendeskPut',
    response: {
      200: 'TransportZendeskGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportZendesk'],
      summary: 'Replaces the TransportZendesk resource.',
      description: 'Replaces the TransportZendesk resource.',
      operationId: 'api_transport-zendesk_id_put',
    },
  })
  .delete('/api/transport-zendesk/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportZendeskIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportZendesk'],
      summary: 'Removes the TransportZendesk resource.',
      description: 'Removes the TransportZendesk resource.',
      operationId: 'api_transport-zendesk_id_delete',
    },
  })
  .get('/api/transport-zulip', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiTransportZulipGetCollectionQuery,
    response: {
      200: ApiModel.apiTransportZulipGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportZulip'],
      summary: 'Retrieves the collection of TransportZulip resources.',
      description: 'Retrieves the collection of TransportZulip resources.',
      operationId: 'api_transport-zulip_get_collection',
    },
  })
  .post('/api/transport-zulip', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransportZulipPost',
    response: {
      201: 'TransportZulipGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportZulip'],
      summary: 'Creates a TransportZulip resource.',
      description: 'Creates a TransportZulip resource.',
      operationId: 'api_transport-zulip_post',
    },
  })
  .get('/api/transport-zulip/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportZulipIdGetParams,
    response: {
      200: 'TransportZulipGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportZulip'],
      summary: 'Retrieves a TransportZulip resource.',
      description: 'Retrieves a TransportZulip resource.',
      operationId: 'api_transport-zulip_id_get',
    },
  })
  .put('/api/transport-zulip/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportZulipIdPutParams,
    body: 'TransportZulipPut',
    response: {
      200: 'TransportZulipGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportZulip'],
      summary: 'Replaces the TransportZulip resource.',
      description: 'Replaces the TransportZulip resource.',
      operationId: 'api_transport-zulip_id_put',
    },
  })
  .delete('/api/transport-zulip/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTransportZulipIdDeleteParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['TransportZulip'],
      summary: 'Removes the TransportZulip resource.',
      description: 'Removes the TransportZulip resource.',
      operationId: 'api_transport-zulip_id_delete',
    },
  })
  .get('/api/user-account', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiUserAccountGetCollectionQuery,
    response: {
      200: ApiModel.apiUserAccountGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['UserAccount'],
      summary: 'Retrieves the collection of UserAccount resources.',
      description: 'Retrieves the collection of UserAccount resources.',
      operationId: 'api_user-account_get_collection',
    },
  })
  .get('/api/user-account-level-code', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiUserAccountLevelCodeGetCollectionQuery,
    response: {
      200: ApiModel.apiUserAccountLevelCodeGetCollectionResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['UserAccountLevelCode'],
      summary: 'Retrieves the collection of UserAccountLevelCode resources.',
      description: 'Retrieves the collection of UserAccountLevelCode resources.',
      operationId: 'api_user-account-level-code_get_collection',
    },
  })
  .get('/api/user-account-level-code/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiUserAccountLevelCodeIdGetParams,
    response: {
      200: 'UserAccountLevelCodeGet',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['UserAccountLevelCode'],
      summary: 'Retrieves a UserAccountLevelCode resource.',
      description: 'Retrieves a UserAccountLevelCode resource.',
      operationId: 'api_user-account-level-code_id_get',
    },
  })
  .get('/api/user-account/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiUserAccountIdGetParams,
    response: { 200: 'UserAccountGet', 401: t.Void(), 403: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['UserAccount'],
      summary: 'Retrieves a UserAccount resource.',
      description: 'Retrieves a UserAccount resource.',
      operationId: 'api_user-account_id_get',
    },
  })
  .put('/api/user-account/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiUserAccountIdPutParams,
    body: 'UserAccountPut',
    response: {
      200: 'UserAccountGet',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['UserAccount'],
      summary: 'Replaces the UserAccount resource.',
      description: 'Replaces the UserAccount resource.',
      operationId: 'api_user-account_id_put',
    },
  })
